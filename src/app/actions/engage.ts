"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db, schema } from "@/db";
import { getUser, isAdmin } from "@/lib/auth";
import { isEnrolled } from "@/lib/courses";
import { engage } from "@/lib/engage-i18n";
import { hasLocale, type Locale } from "@/lib/i18n";
import { limit } from "@/lib/throttle";

export type EngageState = { error?: string; ok?: boolean };
const localeOf = (v: FormDataEntryValue | null): Locale => (hasLocale(String(v)) ? (String(v) as Locale) : "ar");

/** Saves or updates the signed-in student's review. Only students enrolled in the course may review it. */
export async function saveReviewAction(_: EngageState, formData: FormData): Promise<EngageState> {
  const lang = localeOf(formData.get("lang"));
  const e = engage(lang);
  const user = await getUser();
  if (!user) return { error: e.needLogin };

  const courseId = String(formData.get("courseId") ?? "");
  const [course] = await db.select().from(schema.courses).where(eq(schema.courses.id, courseId)).limit(1);
  if (!course) return { error: e.forbidden };
  if (!(await isEnrolled(user.id, course.id))) return { error: e.needEnroll };

  const rating = Number(formData.get("rating"));
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return { error: e.chooseRating };
  const comment = String(formData.get("comment") ?? "").replace(/\r\n/g, "\n").trim();
  if (comment.length > 1000) return { error: e.tooLong };
  if (await limit(`review:${user.id}`, 10, 3600)) return { error: e.tooMany };

  await db
    .insert(schema.courseReviews)
    .values({ userId: user.id, courseId, rating, comment })
    .onConflictDoUpdate({
      target: [schema.courseReviews.userId, schema.courseReviews.courseId],
      set: { rating, comment, updatedAt: new Date() },
    });
  revalidatePath(`/${lang}/courses/${course.slug}`);
  return { ok: true };
}

/** A student can delete their own review; an admin can delete any. */
export async function deleteReviewAction(formData: FormData): Promise<void> {
  const lang = localeOf(formData.get("lang"));
  const user = await getUser();
  if (!user) return;
  const id = String(formData.get("id") ?? "");
  const [row] = await db.select().from(schema.courseReviews).where(eq(schema.courseReviews.id, id)).limit(1);
  if (!row) return;
  if (row.userId !== user.id && !isAdmin(user)) return;
  const [course] = await db.select().from(schema.courses).where(eq(schema.courses.id, row.courseId)).limit(1);
  await db.delete(schema.courseReviews).where(eq(schema.courseReviews.id, id));
  if (course) revalidatePath(`/${lang}/courses/${course.slug}`);
}

/** Saves a private note for a lesson. An empty note removes it. */
export async function saveNoteAction(lessonId: string, body: string): Promise<EngageState> {
  const user = await getUser();
  if (!user) return { error: "auth" };
  const [lesson] = await db.select().from(schema.lessons).where(eq(schema.lessons.id, lessonId)).limit(1);
  if (!lesson) return { error: "not_found" };
  if (!(await isEnrolled(user.id, lesson.courseId)) && !isAdmin(user)) return { error: "forbidden" };

  const text = String(body ?? "").replace(/\r\n/g, "\n");
  if (text.length > 10000) return { error: "too_long" };
  if (await limit(`note:${user.id}`, 120, 3600)) return { error: "too_many" };

  if (!text.trim()) {
    await db.delete(schema.lessonNotes).where(and(eq(schema.lessonNotes.userId, user.id), eq(schema.lessonNotes.lessonId, lessonId)));
    return { ok: true };
  }
  await db
    .insert(schema.lessonNotes)
    .values({ userId: user.id, lessonId, body: text })
    .onConflictDoUpdate({ target: [schema.lessonNotes.userId, schema.lessonNotes.lessonId], set: { body: text, updatedAt: new Date() } });
  return { ok: true };
}
