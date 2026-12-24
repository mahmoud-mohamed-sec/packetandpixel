import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteArticleAction, saveArticleAction } from "@/app/actions/extras";
import { Field, inputClass } from "@/components/admin/admin-form";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { ExtraForm } from "@/components/extra-form";
import { db, schema } from "@/db";
import { extras } from "@/lib/extras-i18n";
import { formatDate, hasLocale, pick } from "@/lib/i18n";

export default async function ArticlesAdmin({ params, searchParams }: PageProps<"/[lang]/admin/articles">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const sp = await searchParams;
  const editId = Array.isArray(sp.edit) ? sp.edit[0] : sp.edit;
  const e = extras(lang);
  const rows = await db.select().from(schema.articles).orderBy(desc(schema.articles.createdAt));
  const cur = editId ? rows.find((r) => r.id === editId) : undefined;

  return (
    <div className="space-y-12">
      <section>
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold">{cur ? e.artEdit : e.artNew}</h2>
          {cur && (
            <Link href={`/${lang}/admin/articles`} className="text-sm text-accent underline underline-offset-4">
              {e.artCancel}
            </Link>
          )}
        </div>
        <ExtraForm key={cur?.id ?? "new"} action={saveArticleAction} submitLabel={e.artSave} savedLabel={e.artSaved} loadingLabel={e.saving} className="mt-4 max-w-3xl">
          <input type="hidden" name="lang" value={lang} />
          {cur && <input type="hidden" name="id" value={cur.id} />}
          <Field label={e.artSlug}>
            <input name="slug" required defaultValue={cur?.slug} dir="ltr" pattern="[a-z0-9]+(-[a-z0-9]+)*" className={inputClass} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={e.artTitleAr}>
              <input name="titleAr" defaultValue={cur?.titleAr} maxLength={200} className={inputClass} />
            </Field>
            <Field label={e.artTitleEn}>
              <input name="titleEn" defaultValue={cur?.titleEn} maxLength={200} dir="ltr" className={inputClass} />
            </Field>
            <Field label={e.artSummaryAr}>
              <textarea name="summaryAr" defaultValue={cur?.summaryAr} maxLength={400} rows={2} className={inputClass} />
            </Field>
            <Field label={e.artSummaryEn}>
              <textarea name="summaryEn" defaultValue={cur?.summaryEn} maxLength={400} rows={2} dir="ltr" className={inputClass} />
            </Field>
          </div>
          <Field label={e.artBodyAr} hint={e.artBodyHint}>
            <textarea name="bodyAr" defaultValue={cur?.bodyAr} rows={10} className={inputClass} />
          </Field>
          <Field label={e.artBodyEn}>
            <textarea name="bodyEn" defaultValue={cur?.bodyEn} rows={10} dir="ltr" className={inputClass} />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="published" defaultChecked={cur?.published ?? false} /> {e.artPublished}
          </label>
        </ExtraForm>
      </section>

      <section>
        <h2 className="text-xl font-semibold">{e.artTitle}</h2>
        {rows.length === 0 ? (
          <p className="mt-3 text-muted">{e.artEmpty}</p>
        ) : (
          <ul className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
            {rows.map((a) => (
              <li key={a.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                <span className="font-medium">{pick(a, "title", lang)}</span>
                <span className="text-sm text-muted">
                  {a.published ? formatDate(a.createdAt, lang) : e.artDraft}
                </span>
                <span className="ms-auto flex items-center gap-4 text-sm">
                  {a.published && (
                    <Link href={`/${lang}/blog/${a.slug}`} className="text-accent underline underline-offset-4">
                      {e.blogRead}
                    </Link>
                  )}
                  <Link href={`/${lang}/admin/articles?edit=${a.id}`} className="text-accent underline underline-offset-4">
                    {e.artEdit}
                  </Link>
                  <form action={deleteArticleAction}>
                    <input type="hidden" name="lang" value={lang} />
                    <input type="hidden" name="id" value={a.id} />
                    <ConfirmButton message={e.artDeleteConfirm} className="text-muted underline underline-offset-4 hover:text-text">
                      {e.artDelete}
                    </ConfirmButton>
                  </form>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
