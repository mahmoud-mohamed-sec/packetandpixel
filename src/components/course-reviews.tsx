import { Star } from "lucide-react";
import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { deleteReviewAction } from "@/app/actions/engage";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { ReviewForm } from "@/components/review-form";
import { db, schema } from "@/db";
import { engage } from "@/lib/engage-i18n";
import { formatDate, num, type Locale } from "@/lib/i18n";

function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5" dir="ltr" aria-hidden>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={size} className={n <= Math.round(value) ? "fill-brand text-brand" : "text-muted"} />
      ))}
    </span>
  );
}

/** Reviews of a course: average, the latest comments, and a form for enrolled students. */
export async function CourseReviews({
  lang,
  courseId,
  viewer,
  enrolled,
}: {
  lang: Locale;
  courseId: string;
  viewer: { id: string; role: string } | null;
  enrolled: boolean;
}) {
  const e = engage(lang);
  const rows = await db
    .select({
      id: schema.courseReviews.id,
      userId: schema.courseReviews.userId,
      rating: schema.courseReviews.rating,
      comment: schema.courseReviews.comment,
      at: schema.courseReviews.updatedAt,
      name: schema.users.name,
    })
    .from(schema.courseReviews)
    .innerJoin(schema.users, eq(schema.users.id, schema.courseReviews.userId))
    .where(eq(schema.courseReviews.courseId, courseId))
    .orderBy(desc(schema.courseReviews.updatedAt));

  const total = rows.length;
  const average = total ? rows.reduce((s, r) => s + r.rating, 0) / total : 0;
  const mine = viewer ? rows.find((r) => r.userId === viewer.id) : undefined;
  const isStaff = viewer?.role === "admin";
  const stars = [1, 2, 3, 4, 5].map((n) => e.star(n));

  return (
    <section className="mt-10" aria-labelledby="reviews-title">
      <h2 id="reviews-title" className="text-xl font-semibold">{e.reviewsTitle}</h2>

      {total === 0 ? (
        <p className="mt-3 text-muted">{e.noReviews}</p>
      ) : (
        <div className="mt-3 flex items-center gap-3">
          <span className="text-4xl font-bold">{num(Math.round(average * 10) / 10, lang)}</span>
          <div>
            <Stars value={average} size={20} />
            <p className="text-sm text-muted">
              {num(total, lang)} {e.reviewsWord}
            </p>
          </div>
        </div>
      )}

      <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
        <h3 className="mb-3 font-semibold">{e.yourReview}</h3>
        {!viewer ? (
          <p className="text-muted">
            <Link href={`/${lang}/login`} className="text-accent underline underline-offset-4">{e.needLogin}</Link>
          </p>
        ) : !enrolled ? (
          <p className="text-muted">{e.needEnroll}</p>
        ) : (
          <ReviewForm
            key={mine?.id ?? "new"}
            lang={lang}
            courseId={courseId}
            initialRating={mine?.rating ?? 0}
            initialComment={mine?.comment ?? ""}
            labels={{ rating: e.rating, commentPh: e.commentPh, submit: e.submit, saved: e.saved, stars }}
          />
        )}
      </div>

      {total > 0 && (
        <ul className="mt-6 space-y-4">
          {rows.slice(0, 20).map((r) => (
            <li key={r.id} className="rounded-2xl border border-line bg-surface p-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Stars value={r.rating} />
                <span className="sr-only">{e.star(r.rating)}</span>
                {/* Only the first name is shown publicly. */}
                <span className="font-medium">{r.name.trim().split(/\s+/)[0]}</span>
                <span className="text-sm text-muted">{formatDate(r.at, lang)}</span>
                {(isStaff || viewer?.id === r.userId) && (
                  <form action={deleteReviewAction} className="ms-auto">
                    <input type="hidden" name="lang" value={lang} />
                    <input type="hidden" name="id" value={r.id} />
                    <ConfirmButton message={e.deleteConfirm} className="text-sm text-muted underline underline-offset-4 hover:text-text">
                      {e.delete}
                    </ConfirmButton>
                  </form>
                )}
              </div>
              {r.comment && <p className="mt-2 whitespace-pre-line text-muted">{r.comment}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
