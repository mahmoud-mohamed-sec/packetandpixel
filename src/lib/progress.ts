import "server-only";
import { eq, inArray, count } from "drizzle-orm";
import { db, schema } from "@/db";

export type Progress = { done: number; total: number; pct: number; courses: number };

/**
 * Overall progress per student: finished lessons divided by all lessons of the courses the student is enrolled in.
 * Lessons finished in a course the student is no longer enrolled in are not counted.
 */
export async function progressForUsers(userIds: string[]): Promise<Map<string, Progress>> {
  const out = new Map<string, Progress>();
  if (userIds.length === 0) return out;

  const enr = await db
    .select({ userId: schema.enrollments.userId, courseId: schema.enrollments.courseId })
    .from(schema.enrollments)
    .where(inArray(schema.enrollments.userId, userIds));
  const courseIds = [...new Set(enr.map((e) => e.courseId))];

  const totals = courseIds.length
    ? await db
        .select({ courseId: schema.lessons.courseId, n: count() })
        .from(schema.lessons)
        .where(inArray(schema.lessons.courseId, courseIds))
        .groupBy(schema.lessons.courseId)
    : [];
  const total = new Map(totals.map((t) => [t.courseId, t.n]));

  const done = await db
    .select({ userId: schema.lessonProgress.userId, courseId: schema.lessons.courseId })
    .from(schema.lessonProgress)
    .innerJoin(schema.lessons, eq(schema.lessons.id, schema.lessonProgress.lessonId))
    .where(inArray(schema.lessonProgress.userId, userIds));
  const doneKey = new Map<string, number>();
  for (const d of done) {
    const k = `${d.userId}:${d.courseId}`;
    doneKey.set(k, (doneKey.get(k) ?? 0) + 1);
  }

  for (const e of enr) {
    const cur = out.get(e.userId) ?? { done: 0, total: 0, pct: 0, courses: 0 };
    const t = total.get(e.courseId) ?? 0;
    cur.total += t;
    cur.done += Math.min(doneKey.get(`${e.userId}:${e.courseId}`) ?? 0, t);
    cur.courses += 1;
    out.set(e.userId, cur);
  }
  for (const v of out.values()) v.pct = v.total ? Math.round((v.done / v.total) * 100) : 0;
  return out;
}

export async function progressForUser(userId: string): Promise<Progress> {
  return (await progressForUsers([userId])).get(userId) ?? { done: 0, total: 0, pct: 0, courses: 0 };
}
