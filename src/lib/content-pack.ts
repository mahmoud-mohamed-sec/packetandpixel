import "server-only";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { Readable } from "node:stream";
import { get, list } from "@vercel/blob";
import { client } from "@/db";

/**
 * All course files travel in one private "content pack", made on the owner's computer by
 * scripts/make-content-pack.cjs and dropped once into the private Blob store.
 * Layout: 8 magic bytes, 8 digits with the length of the JSON index, the JSON index, then the files back to back.
 * A file's key is pack:<pack name>:<offset>:<size>, so one lesson is read with a single range request.
 */
const PREFIX = "packetandpixel-content";
const MAGIC = "PPPACK01";
const HEAD = 16;

type Row = Record<string, string | number | null>;
type Index = {
  courses: Row[];
  lessons: Row[];
  questions: Row[];
  files: { id: string; name: string; mime: string; size: number; at: number; cover?: string }[];
};

export function parsePackKey(key: string) {
  const m = /^pack:([^:]+):(\d+):(\d+)$/.exec(key);
  return m ? { pack: m[1], offset: Number(m[2]), size: Number(m[3]) } : null;
}

/** Bytes start..end (both included) of a pack. CONTENT_PACK_FILE points at a pack on disk, for local testing. */
export async function readPack(pack: string, start: number, end: number): Promise<ReadableStream> {
  const local = process.env.CONTENT_PACK_FILE;
  if (local) return Readable.toWeb(createReadStream(local, { start, end })) as unknown as ReadableStream;
  const result = await get(pack, { access: "private", headers: { Range: `bytes=${start}-${end}` } });
  if (!result || result.statusCode !== 200) throw new Error("Content pack not found");
  // Without this check a store that ignored Range would hand a student the whole library.
  if (Number(result.headers.get("content-length")) !== end - start + 1) {
    await result.stream.cancel();
    throw new Error("Range not honoured");
  }
  return result.stream;
}

const readText = async (pack: string, start: number, end: number) => new Response(await readPack(pack, start, end)).text();

async function newestPack(): Promise<{ name: string; tag: string; size: number } | null> {
  const local = process.env.CONTENT_PACK_FILE;
  if (local) {
    const s = await stat(local);
    return { name: "local", tag: `${s.size}-${s.mtimeMs}`, size: s.size };
  }
  if (!process.env.BLOB_STORE_ID && !process.env.BLOB_READ_WRITE_TOKEN) return null;
  const { blobs } = await list({ prefix: PREFIX });
  const top = blobs.sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime())[0];
  return top ? { name: top.pathname, tag: `${top.pathname}-${top.size}-${top.uploadedAt.getTime()}`, size: top.size } : null;
}

const COURSE = ["title_en", "title_ar", "summary_en", "summary_ar", "description_en", "description_ar", "level", "track", "price_cents", "published", "cover_file_id"];
const LESSON = ["id", "course_id", "position", "kind", "title_en", "title_ar", "body_en", "body_ar", "video_ref", "pdf_file_id", "video_file_id", "minutes", "free_preview"];
const QUESTION = ["id", "lesson_id", "position", "prompt_en", "prompt_ar", "options_en", "options_ar", "correct_index", "explanation_en", "explanation_ar"];

const upsert = (table: string, cols: string[], row: Row) => ({
  sql: `INSERT INTO ${table} (${cols.join(",")}) VALUES (${cols.map(() => "?").join(",")})
        ON CONFLICT(id) DO UPDATE SET ${cols.filter((c) => c !== "id").map((c) => `${c}=excluded.${c}`).join(",")}`,
  args: cols.map((c) => row[c] ?? null),
});

/** Imports the newest pack once. Safe to call by anyone: it only reads what the owner put in the private store. */
export async function syncContent(): Promise<"none" | "current" | "wait" | "imported"> {
  // At most one look per minute, so the public address can't be used to burn through the store's quota.
  await client.execute("INSERT OR IGNORE INTO content_sync (id, checked_at) VALUES (1, 0)");
  const turn = await client.execute("UPDATE content_sync SET checked_at = unixepoch() WHERE id = 1 AND checked_at < unixepoch() - 60");
  if (turn.rowsAffected === 0) return "wait";

  const pack = await newestPack();
  if (!pack) return "none";
  const seen = await client.execute("SELECT etag FROM content_sync WHERE id = 1");
  if (seen.rows[0]?.etag === pack.tag) return "current";

  const head = await readText(pack.name, 0, HEAD - 1);
  if (!head.startsWith(MAGIC)) throw new Error("Not a content pack");
  const base = HEAD + Number(head.slice(8));
  const index = JSON.parse(await readText(pack.name, HEAD, base - 1)) as Index;
  const last = index.files.reduce((n, f) => Math.max(n, f.cover ? 0 : f.at + f.size), 0);
  if (base + last !== pack.size) throw new Error("The content pack is incomplete");

  const existing = await client.execute("SELECT id, slug FROM courses");
  const idOf = new Map(existing.rows.map((r) => [String(r.slug), String(r.id)]));
  const courseId = new Map(index.courses.map((c) => [String(c.id), idOf.get(String(c.slug)) ?? String(c.id)]));

  const steps: { sql: string; args: (string | number | null)[] }[] = [];
  for (const f of index.files) {
    const key = f.cover ? `public/covers/${f.cover}` : `pack:${pack.name}:${base + f.at}:${f.size}`;
    steps.push({
      sql: "INSERT INTO files (id, key, original_name, mime, size) VALUES (?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET key=excluded.key, size=excluded.size",
      args: [f.id, key, f.name, f.mime, f.size],
    });
  }
  for (const c of index.courses) {
    steps.push(upsert("courses", ["id", "slug", ...COURSE], { ...c, id: courseId.get(String(c.id))! }));
  }
  // Replace the starter outline lessons, but never a lesson that a student already has progress in.
  const keep = JSON.stringify(index.lessons.map((l) => l.id));
  for (const id of courseId.values()) {
    steps.push({
      sql: `DELETE FROM lessons WHERE course_id = ? AND id NOT IN (SELECT value FROM json_each(?))
            AND id NOT IN (SELECT lesson_id FROM lesson_progress)`,
      args: [id, keep],
    });
  }
  for (const l of index.lessons) steps.push(upsert("lessons", LESSON, { ...l, course_id: courseId.get(String(l.course_id))! }));
  for (const q of index.questions) steps.push(upsert("quiz_questions", QUESTION, q));
  steps.push({ sql: "UPDATE content_sync SET etag = ? WHERE id = 1", args: [pack.tag] });
  await client.batch(steps, "write");
  return "imported";
}
