// Attaches PDF files to the lessons of the seeded courses.
//   npm run seed:pdfs                 (reads the folder seed/pdfs)
//   npm run seed:pdfs -- path\to\folder
// Name each file <course-slug>-<lesson-number>.pdf, for example  networking-beginner-3.pdf  (lesson 3 of that course).
// A sub-folder per course also works:  <course-slug>/3.pdf
// A lesson that already has a PDF is skipped. Add --replace to overwrite it. The lesson becomes a PDF lesson.
// Files are copied to data/uploads (local storage). With S3/R2, upload each PDF from the admin lesson page instead.

const { createClient } = require("@libsql/client");
const { randomUUID } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const url = process.env.DATABASE_URL || "file:./data/app.db";
const args = process.argv.slice(2);
const replace = args.includes("--replace");
const dir = path.resolve(args.find((a) => !a.startsWith("--")) || path.join("seed", "pdfs"));

function collect() {
  const found = [];
  if (!fs.existsSync(dir)) return found;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isFile()) {
      const m = /^(.+)-(\d+)\.pdf$/i.exec(entry.name);
      if (m) found.push({ slug: m[1].toLowerCase(), n: Number(m[2]), file: path.join(dir, entry.name) });
    } else if (entry.isDirectory()) {
      for (const f of fs.readdirSync(path.join(dir, entry.name))) {
        const m = /^(\d+)\.pdf$/i.exec(f);
        if (m) found.push({ slug: entry.name.toLowerCase(), n: Number(m[1]), file: path.join(dir, entry.name, f) });
      }
    }
  }
  return found;
}

(async () => {
  const items = collect();
  if (!items.length) {
    console.log(`No PDF files found in ${dir}. Name them like  networking-beginner-3.pdf`);
    process.exit(0);
  }
  const db = createClient({ url });
  let done = 0, skipped = 0, problems = [];
  for (const it of items) {
    const course = (await db.execute({ sql: "select id from courses where slug = ?", args: [it.slug] })).rows[0];
    if (!course) { problems.push(`${path.basename(it.file)}: no course with slug ${it.slug}`); continue; }
    const lesson = (await db.execute({ sql: "select id, pdf_file_id from lessons where course_id = ? order by position limit 1 offset ?", args: [course.id, it.n - 1] })).rows[0];
    if (!lesson) { problems.push(`${path.basename(it.file)}: ${it.slug} has no lesson number ${it.n} (run npm run seed:lessons first)`); continue; }
    if (lesson.pdf_file_id && !replace) { skipped++; continue; }

    const bytes = fs.readFileSync(it.file);
    if (bytes.subarray(0, 5).toString() !== "%PDF-") { problems.push(`${path.basename(it.file)}: not a PDF`); continue; }
    const key = `pdf/${randomUUID()}.pdf`;
    const dest = path.join("data", "uploads", key);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, bytes);
    const fileId = randomUUID();
    await db.execute({
      sql: "insert into files (id, key, original_name, mime, size, created_at) values (?, ?, ?, 'application/pdf', ?, ?)",
      args: [fileId, key, path.basename(it.file), bytes.length, Math.floor(Date.now() / 1000)],
    });
    await db.execute({ sql: "update lessons set pdf_file_id = ?, kind = 'pdf' where id = ?", args: [fileId, lesson.id] });
    done++;
  }
  console.log(`Attached ${done} PDF(s), skipped ${skipped} (already had one).`);
  problems.forEach((p) => console.log("Problem:", p));
  process.exit(0);
})();
