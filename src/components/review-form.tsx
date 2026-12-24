"use client";

import { Star } from "lucide-react";
import { useActionState, useState } from "react";
import { saveReviewAction, type EngageState } from "@/app/actions/engage";

export type ReviewFormLabels = {
  rating: string;
  commentPh: string;
  submit: string;
  saved: string;
  stars: string[]; // accessible label per star count, index 0 = 1 star
};

export function ReviewForm({
  lang,
  courseId,
  initialRating,
  initialComment,
  labels,
}: {
  lang: string;
  courseId: string;
  initialRating: number;
  initialComment: string;
  labels: ReviewFormLabels;
}) {
  const [state, action, pending] = useActionState<EngageState, FormData>(saveReviewAction, {});
  const [rating, setRating] = useState(initialRating);

  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="courseId" value={courseId} />
      <fieldset>
        <legend className="mb-1 text-sm text-muted">{labels.rating}</legend>
        <div className="flex gap-1" dir="ltr">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer" title={labels.stars[n - 1]}>
              <input
                type="radio"
                name="rating"
                value={n}
                checked={rating === n}
                onChange={() => setRating(n)}
                className="peer sr-only"
                aria-label={labels.stars[n - 1]}
              />
              <Star
                size={30}
                aria-hidden
                className={`${n <= rating ? "fill-brand text-brand" : "text-muted"} rounded peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-brand`}
              />
            </label>
          ))}
        </div>
      </fieldset>
      <textarea
        name="comment"
        defaultValue={initialComment}
        maxLength={1000}
        rows={3}
        placeholder={labels.commentPh}
        aria-label={labels.commentPh}
        className="w-full rounded-lg border border-line bg-surface p-3 focus:border-brand focus:outline-none"
      />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="h-11 rounded-lg bg-brand px-5 font-semibold text-on-brand hover:bg-brand-strong disabled:opacity-60"
        >
          {labels.submit}
        </button>
        {state.error && <p role="alert" className="text-sm text-bad">{state.error}</p>}
        {state.ok && <p role="status" className="text-sm text-ok">{labels.saved}</p>}
      </div>
    </form>
  );
}
