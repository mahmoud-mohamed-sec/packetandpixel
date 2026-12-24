import { Heart } from "lucide-react";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { toggleProfileAction, toggleWishlistAction } from "@/app/actions/extras";
import { CopyCode } from "@/components/copy-code";
import { db, schema } from "@/db";
import { announcementsFor, ensureReferral } from "@/lib/extras";
import { extras } from "@/lib/extras-i18n";
import { rewardPercent, rewardsFor } from "@/lib/rewards";
import { formatDate, pick, type Locale } from "@/lib/i18n";

/** Announcements, saved courses, invite code and the public profile switch, shown under the student's courses. */
export async function DashboardExtras({ lang, userId }: { lang: Locale; userId: string }) {
  const e = extras(lang);
  const [news, saved, ref, [profile], rewards] = await Promise.all([
    announcementsFor(userId),
    db
      .select({ course: schema.courses })
      .from(schema.wishlistItems)
      .innerJoin(schema.courses, eq(schema.courses.id, schema.wishlistItems.courseId))
      .where(eq(schema.wishlistItems.userId, userId)),
    ensureReferral(userId),
    db.select().from(schema.publicProfiles).where(eq(schema.publicProfiles.userId, userId)).limit(1),
    rewardsFor(userId),
  ]);
  const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
  const card = "rounded-2xl border border-line bg-surface p-5";

  return (
    <div className="mt-12 space-y-10">
      {news.length > 0 && (
        <section aria-labelledby="news-title">
          <h2 id="news-title" className="text-xl font-semibold">{e.annForStudents}</h2>
          <ul className="mt-4 space-y-3">
            {news.map((a) => (
              <li key={a.id} className={card}>
                <p className="font-semibold">{a.title}</p>
                <p className="text-sm text-muted">{formatDate(a.createdAt, lang)}</p>
                <p className="mt-2 whitespace-pre-line text-muted">{a.body}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {saved.length > 0 && (
        <section aria-labelledby="wish-title">
          <h2 id="wish-title" className="text-xl font-semibold">{e.wishTitle}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {saved.map(({ course }) => (
              <li key={course.id} className={`${card} flex items-center gap-3`}>
                <Link href={`/${lang}/courses/${course.slug}`} className="min-w-0 flex-1 truncate font-medium hover:text-accent">
                  {pick(course, "title", lang)}
                </Link>
                <form action={toggleWishlistAction}>
                  <input type="hidden" name="lang" value={lang} />
                  <input type="hidden" name="courseId" value={course.id} />
                  <button type="submit" aria-label={e.wishSaved} title={e.wishSaved} className="text-brand">
                    <Heart size={20} className="fill-brand" aria-hidden />
                  </button>
                </form>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <section className={card} aria-labelledby="ref-title">
          <h2 id="ref-title" className="font-semibold">{e.refTitle}</h2>
          <p className="mt-1 text-sm text-muted">{e.refBody(ref.percent)}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <code className="ltr rounded-lg bg-surface-2 px-3 py-2 font-mono text-sm">{ref.code}</code>
            <CopyCode value={ref.code} label={e.refCopy} done={e.refCopied} />
          </div>
          {ref.used > 0 && <p className="mt-3 text-sm text-muted">{e.refUsed(ref.used)}</p>}
          <p className="mt-3 text-sm text-muted">{e.rewardBody(rewardPercent())}</p>
          {rewards.length > 0 && (
            <div className="mt-4">
              <h3 className="text-sm font-semibold">{e.rewardTitle}</h3>
              <ul className="mt-2 space-y-2">
                {rewards.map((r) => (
                  <li key={r.code} className="flex flex-wrap items-center gap-3">
                    <code className={`ltr rounded-lg bg-surface-2 px-3 py-1.5 font-mono text-sm ${r.used ? "line-through opacity-60" : ""}`}>{r.code}</code>
                    {r.used ? (
                      <span className="text-sm text-muted">{e.rewardUsed}</span>
                    ) : (
                      <>
                        <CopyCode value={r.code} label={e.refCopy} done={e.refCopied} />
                        {r.expiresAt && <span className="text-sm text-muted">{e.rewardUntil} {formatDate(r.expiresAt, lang)}</span>}
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className={card} aria-labelledby="prof-title">
          <h2 id="prof-title" className="font-semibold">{e.profTitle}</h2>
          <p className="mt-1 text-sm text-muted">{e.profBody}</p>
          {profile?.enabled && (
            <p className="mt-3 text-sm">
              {e.profLink}:{" "}
              <Link href={`/${lang}/u/${profile.slug}`} className="ltr break-all text-accent underline underline-offset-4">
                {site ? `${site.replace(/^https?:\/\//, "")}/${lang}/u/${profile.slug}` : `/${lang}/u/${profile.slug}`}
              </Link>
            </p>
          )}
          <form action={toggleProfileAction} className="mt-4">
            <input type="hidden" name="lang" value={lang} />
            <button type="submit" className="h-10 rounded-lg border border-line px-4 text-sm hover:border-brand">
              {profile?.enabled ? e.profDisable : e.profEnable}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
