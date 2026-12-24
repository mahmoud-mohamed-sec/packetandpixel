import "server-only";
import { avg, count, eq } from "drizzle-orm";
import { db, schema } from "@/db";

/** Average rating and number of reviews for a course. */
export async function reviewStats(courseId: string): Promise<{ average: number; count: number }> {
  const [row] = await db
    .select({ a: avg(schema.courseReviews.rating), n: count() })
    .from(schema.courseReviews)
    .where(eq(schema.courseReviews.courseId, courseId));
  return { average: row?.a ? Math.round(Number(row.a) * 10) / 10 : 0, count: row?.n ?? 0 };
}
