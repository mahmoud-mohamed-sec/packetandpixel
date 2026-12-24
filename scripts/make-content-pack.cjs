// Gathers every published course (lessons, exams, PDFs, videos) into one file for the online site.
// Only course content goes in: no users, passwords, orders or receipts.
// Usage: node scripts/make-content-pack.cjs [output file]
const fs = require("node:fs");
const path = require("node:path");
const { createClient } = require("@libsql/client");

(async () => {
  const root = path.join(__dirname, "..");
  const out = process.argv[2] || path.join(root, "packetandpixel-content.pack");
  const uploads = path.join(root, "data", "uploads");
  const db = createClient({ url: "file:" + path.join(root, "data", "app.db").replace(/\\/g, "/") });
  const all = async (sql) => (await db.execute(sql)).rows.map((r) => ({ ...r }));

  const courses = await all("SELECT * FROM courses WHERE published = 1");
  const lessons = await all("SELECT * FROM lessons WHERE course_id IN (SELECT id FROM courses WHERE published = 1)");
  const ids = new Set(lessons.map((l) => l.id));
  const questions = (await all("SELECT * FROM quiz_questions")).filter((q) => ids.has(q.lesson_id));
  const rows = new Map((await all("SELECT * FROM files")).map((f) => [f.id, f]));
  courses.forEach((c) => delete c.created_at);

  const files = [];
  const parts = [];
  let at = 0;
  for (const c of courses) {
    const f = rows.get(c.cover_file_id);
    if (f) files.push({ id: f.id, name: f.original_name, mime: "image/webp", size: f.size, at: 0, cover: `${c.slug}.webp` });
  }
  const wanted = new Set(lessons.flatMap((l) => [l.pdf_file_id, l.video_file_id]).filter(Boolean));
  const missing = [];
  for (const id of wanted) {
    const f = rows.get(id);
    const file = f && path.join(uploads, f.key);
    if (!file || !fs.existsSync(file)) { missing.push(f ? f.original_name : id); continue; }
    const size = fs.statSync(file).size;
    files.push({ id, name: f.original_name, mime: f.mime, size, at });
    parts.push(file);
    at += size;
  }
  if (missing.length) throw new Error("Missing files: " + missing.join(", "));

  const index = Buffer.from(JSON.stringify({ courses, lessons, questions, files }));
  const fd = fs.openSync(out, "w");
  fs.writeSync(fd, "PPPACK01" + String(index.length).padStart(8, "0"));
  fs.writeSync(fd, index);
  for (const p of parts) fs.writeSync(fd, fs.readFileSync(p));
  fs.closeSync(fd);
  console.log(`${courses.length} courses, ${lessons.length} lessons, ${parts.length} files, ${(fs.statSync(out).size / 1e6).toFixed(0)} MB`);
  console.log(out);
})().catch((e) => { console.error(e.message); process.exit(1); });
