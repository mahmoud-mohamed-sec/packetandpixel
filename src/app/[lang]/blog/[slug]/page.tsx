import type { Metadata } from "next";
import { and, eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@/components/rich-text";
import { db, schema } from "@/db";
import { extras } from "@/lib/extras-i18n";
import { formatDate, hasLocale, pick } from "@/lib/i18n";

async function load(slug: string) {
  const [row] = await db.select().from(schema.articles).where(and(eq(schema.articles.slug, slug), eq(schema.articles.published, true))).limit(1);
  return row;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const a = await load(slug);
  if (!a) return {};
  return {
    title: pick(a, "title", lang),
    description: pick(a, "summary", lang),
    alternates: { canonical: `/${lang}/blog/${slug}`, languages: { ar: `/ar/blog/${slug}`, en: `/en/blog/${slug}` } },
  };
}

export default async function ArticlePage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const a = await load(slug);
  if (!a) notFound();
  const e = extras(lang);
  const body = pick(a, "body", lang);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: pick(a, "title", lang),
            description: pick(a, "summary", lang),
            inLanguage: lang,
            datePublished: a.createdAt.toISOString(),
            author: { "@type": "Organization", name: "Packet And Pixel" },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Link href={`/${lang}/blog`} className="text-sm text-accent underline underline-offset-4">
        {e.blogBack}
      </Link>
      <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">{pick(a, "title", lang)}</h1>
      <p className="mt-2 text-sm text-muted">{formatDate(a.createdAt, lang)}</p>
      <div className="mt-8">{body && <RichText text={body} />}</div>
    </article>
  );
}
