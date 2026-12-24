import type { Metadata } from "next";
import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db, schema } from "@/db";
import { extras } from "@/lib/extras-i18n";
import { formatDate, hasLocale, pick } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: extras(lang).blogTitle, description: extras(lang).blogSub };
}

export default async function BlogPage({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const e = extras(lang);
  const rows = await db.select().from(schema.articles).where(eq(schema.articles.published, true)).orderBy(desc(schema.articles.createdAt));

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-bold sm:text-4xl">{e.blogTitle}</h1>
      <p className="mt-2 text-muted">{e.blogSub}</p>
      {rows.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-line p-10 text-center text-muted">{e.blogEmpty}</p>
      ) : (
        <ul className="mt-10 space-y-5">
          {rows.map((a) => (
            <li key={a.id}>
              <Link href={`/${lang}/blog/${a.slug}`} className="block rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-brand">
                <h2 className="text-xl font-semibold">{pick(a, "title", lang)}</h2>
                <p className="mt-1 text-sm text-muted">{formatDate(a.createdAt, lang)}</p>
                {pick(a, "summary", lang) && <p className="mt-3 text-muted">{pick(a, "summary", lang)}</p>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
