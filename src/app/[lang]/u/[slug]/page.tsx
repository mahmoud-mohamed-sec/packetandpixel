import { Award } from "lucide-react";
import type { Metadata } from "next";
import { and, eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db, schema } from "@/db";
import { extras } from "@/lib/extras-i18n";
import { formatDate, hasLocale, pick } from "@/lib/i18n";

async function load(slug: string) {
  const [p] = await db
    .select({ userId: schema.publicProfiles.userId, name: schema.users.name, publicId: schema.users.publicId })
    .from(schema.publicProfiles)
    .innerJoin(schema.users, eq(schema.users.id, schema.publicProfiles.userId))
    .where(and(eq(schema.publicProfiles.slug, slug), eq(schema.publicProfiles.enabled, true)))
    .limit(1);
  return p;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/u/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await load(slug);
  return p ? { title: p.name } : {};
}

export default async function ProfilePage({ params }: PageProps<"/[lang]/u/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const p = await load(slug);
  if (!p) notFound();
  const e = extras(lang);
  const certs = await db
    .select({ code: schema.certificates.code, issuedAt: schema.certificates.issuedAt, course: schema.courses })
    .from(schema.certificates)
    .innerJoin(schema.courses, eq(schema.courses.id, schema.certificates.courseId))
    .where(eq(schema.certificates.userId, p.userId));

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-bold sm:text-4xl">{p.name}</h1>
      <p className="ltr mt-1 font-mono text-sm text-muted">{p.publicId}</p>
      <h2 className="mt-10 text-xl font-semibold">{e.profBy}</h2>
      {certs.length === 0 ? (
        <p className="mt-3 text-muted">{e.profNone}</p>
      ) : (
        <ul className="mt-5 space-y-3">
          {certs.map((c) => (
            <li key={c.code}>
              <Link href={`/${lang}/certificate/${c.code}`} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-brand">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand text-on-brand">
                  <Award size={24} aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{pick(c.course, "title", lang)}</span>
                  <span className="block text-sm text-muted">{formatDate(c.issuedAt, lang)} · {e.profView}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
