import type { MetadataRoute } from "next";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { locales } from "@/lib/i18n";

const site = () => (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Public pages in both languages, each pointing at its twin so search engines pair them. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site();
  const entry = (path: string, priority: number, lastModified?: Date): MetadataRoute.Sitemap =>
    locales.map((l) => ({
      url: `${base}/${l}${path}`,
      lastModified,
      priority,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${base}/${x}${path}`])) },
    }));

  let courses: { slug: string; createdAt: Date }[] = [];
  try {
    courses = await db
      .select({ slug: schema.courses.slug, createdAt: schema.courses.createdAt })
      .from(schema.courses)
      .where(eq(schema.courses.published, true));
  } catch {
    // The database may be unreachable during a build; the static pages still go out.
  }

  let posts: { slug: string; createdAt: Date }[] = [];
  try {
    posts = await db
      .select({ slug: schema.articles.slug, createdAt: schema.articles.createdAt })
      .from(schema.articles)
      .where(eq(schema.articles.published, true));
  } catch {
    // The articles table may not exist yet before the first `npm run db:push`.
  }

  return [
    ...entry("", 1),
    ...entry("/blog", 0.6),
    ...posts.flatMap((a) => entry(`/blog/${a.slug}`, 0.6, a.createdAt)),
    ...entry("/courses", 0.9),
    ...entry("/roadmaps", 0.7),
    ...entry("/verify-certificate", 0.4),
    ...courses.flatMap((c) => entry(`/courses/${c.slug}`, 0.8, c.createdAt)),
  ];
}
