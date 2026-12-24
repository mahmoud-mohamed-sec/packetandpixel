import { desc, eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { createAnnouncementAction, deleteAnnouncementAction, sendRemindersAction } from "@/app/actions/extras";
import { Field, inputClass } from "@/components/admin/admin-form";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { db, schema } from "@/db";
import { extras } from "@/lib/extras-i18n";
import { formatDate, hasLocale, pick } from "@/lib/i18n";
import { ExtraForm } from "@/components/extra-form";

export default async function AnnouncementsAdmin({ params }: PageProps<"/[lang]/admin/announcements">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const e = extras(lang);
  const courses = await db.select().from(schema.courses).orderBy(schema.courses.titleEn);
  const rows = await db
    .select({ a: schema.announcements, course: schema.courses })
    .from(schema.announcements)
    .leftJoin(schema.courses, eq(schema.courses.id, schema.announcements.courseId))
    .orderBy(desc(schema.announcements.createdAt))
    .limit(50);

  return (
    <div className="space-y-12">
      <section>
        <h2 className="text-xl font-semibold">{e.annNew}</h2>
        <ExtraForm action={createAnnouncementAction} submitLabel={e.annPublish} savedLabel={e.annSaved} loadingLabel={e.saving} className="mt-4 max-w-2xl">
          <input type="hidden" name="lang" value={lang} />
          <Field label={e.annAudience}>
            <select name="courseId" className={inputClass} defaultValue="">
              <option value="">{e.annEveryone}</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>{pick(c, "title", lang)}</option>
              ))}
            </select>
          </Field>
          <Field label={e.annTitleField}>
            <input name="title" required maxLength={160} className={inputClass} />
          </Field>
          <Field label={e.annBodyField}>
            <textarea name="body" required maxLength={4000} rows={5} className={inputClass} />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="email" /> {e.annSendEmail}
          </label>
        </ExtraForm>
      </section>

      <section>
        <h2 className="text-xl font-semibold">{e.remTitle}</h2>
        <p className="mt-1 max-w-2xl text-muted">{e.remBody(14)}</p>
        <ExtraForm action={sendRemindersAction} submitLabel={e.remSend} savedLabel="" loadingLabel={e.saving} className="mt-4">
          <input type="hidden" name="lang" value={lang} />
        </ExtraForm>
      </section>

      <section>
        <h2 className="text-xl font-semibold">{e.annTitle}</h2>
        {rows.length === 0 ? (
          <p className="mt-3 text-muted">{e.annEmpty}</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {rows.map(({ a, course }) => (
              <li key={a.id} className="rounded-2xl border border-line bg-surface p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-semibold">{a.title}</span>
                  <span className="text-sm text-muted">{course ? pick(course, "title", lang) : e.annEveryone} · {formatDate(a.createdAt, lang)}</span>
                  <form action={deleteAnnouncementAction} className="ms-auto">
                    <input type="hidden" name="lang" value={lang} />
                    <input type="hidden" name="id" value={a.id} />
                    <ConfirmButton message={e.annDeleteConfirm} className="text-sm text-muted underline underline-offset-4 hover:text-text">{e.annDelete}</ConfirmButton>
                  </form>
                </div>
                <p className="mt-2 whitespace-pre-line text-muted">{a.body}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
