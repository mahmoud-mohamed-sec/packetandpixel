import "server-only";
import { randomBytes } from "node:crypto";
import { and, count, desc, eq, gt, inArray, isNull, or } from "drizzle-orm";
import { db, schema } from "@/db";
import { extras } from "@/lib/extras-i18n";
import { pick } from "@/lib/i18n";
import { mailEnabled, sendMail } from "@/lib/mail";
import { siteUrl } from "@/lib/payments/config";

/** Percent off that a friend gets with an invite code. Override with REFERRAL_PERCENT in .env. */
export const referralPercent = () => {
  const n = Number(process.env.REFERRAL_PERCENT ?? 10);
  return Number.isFinite(n) && n >= 1 && n <= 90 ? Math.round(n) : 10;
};

/** The student's invite code, created the first time it is asked for. */
export async function ensureReferral(userId: string) {
  const find = async () => {
    const [row] = await db
      .select({ code: schema.promoCodes.code, promoId: schema.promoCodes.id })
      .from(schema.referralCodes)
      .innerJoin(schema.promoCodes, eq(schema.promoCodes.id, schema.referralCodes.promoId))
      .where(eq(schema.referralCodes.userId, userId))
      .limit(1);
    return row;
  };
  let row = await find();
  if (!row) {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const bytes = randomBytes(6);
    const code = `FRIEND-${[...bytes].map((b) => alphabet[b % alphabet.length]).join("")}`;
    const [promo] = await db
      .insert(schema.promoCodes)
      .values({ code, kind: "percent", value: referralPercent(), maxUses: null, perUserLimit: 1 })
      .returning();
    await db.insert(schema.referralCodes).values({ userId, promoId: promo.id }).onConflictDoNothing();
    row = await find();
  }
  const [used] = await db
    .select({ c: count() })
    .from(schema.orders)
    .where(and(eq(schema.orders.promoCodeId, row!.promoId), eq(schema.orders.status, "paid")));
  return { code: row!.code, used: used?.c ?? 0, percent: referralPercent() };
}

/** Announcements a student should see: for everyone, or for a course they are in. */
export async function announcementsFor(userId: string) {
  const mine = await db
    .select({ courseId: schema.enrollments.courseId })
    .from(schema.enrollments)
    .where(eq(schema.enrollments.userId, userId));
  const ids = mine.map((m) => m.courseId);
  const cutoff = new Date(Date.now() - 60 * 24 * 3600 * 1000);
  return db
    .select()
    .from(schema.announcements)
    .where(
      and(
        gt(schema.announcements.createdAt, cutoff),
        ids.length ? or(isNull(schema.announcements.courseId), inArray(schema.announcements.courseId, ids)) : isNull(schema.announcements.courseId),
      ),
    )
    .orderBy(desc(schema.announcements.createdAt))
    .limit(5);
}

const DAY = 24 * 3600 * 1000;

/**
 * Emails students who have an unfinished course and have been inactive for `days` days.
 * One reminder per student and course every 14 days. Returns how many were sent.
 */
export async function sendInactiveReminders(days = 14): Promise<{ sent: number; mail: boolean }> {
  if (!mailEnabled()) return { sent: 0, mail: false };
  const now = Date.now();
  const enr = await db
    .select({ user: schema.users, course: schema.courses, since: schema.enrollments.createdAt })
    .from(schema.enrollments)
    .innerJoin(schema.users, eq(schema.users.id, schema.enrollments.userId))
    .innerJoin(schema.courses, eq(schema.courses.id, schema.enrollments.courseId))
    .where(eq(schema.courses.published, true));
  if (enr.length === 0) return { sent: 0, mail: true };

  const certs = await db.select({ u: schema.certificates.userId, c: schema.certificates.courseId }).from(schema.certificates);
  const certified = new Set(certs.map((c) => `${c.u}:${c.c}`));
  const totals = new Map(
    (await db.select({ c: schema.lessons.courseId, n: count() }).from(schema.lessons).groupBy(schema.lessons.courseId)).map((r) => [r.c, r.n]),
  );
  const prog = await db
    .select({ u: schema.lessonProgress.userId, c: schema.lessons.courseId, at: schema.lessonProgress.completedAt })
    .from(schema.lessonProgress)
    .innerJoin(schema.lessons, eq(schema.lessons.id, schema.lessonProgress.lessonId));
  const stat = new Map<string, { n: number; last: number }>();
  for (const p of prog) {
    const k = `${p.u}:${p.c}`;
    const cur = stat.get(k) ?? { n: 0, last: 0 };
    cur.n++;
    cur.last = Math.max(cur.last, p.at.getTime());
    stat.set(k, cur);
  }
  const log = await db.select().from(schema.reminderLog);
  const sentAt = new Map(log.map((l) => [`${l.userId}:${l.courseId}`, l.sentAt.getTime()]));

  let sent = 0;
  for (const r of enr) {
    if (sent >= 200) break; // one batch at a time, so the mail server is not flooded
    const k = `${r.user.id}:${r.course.id}`;
    const total = totals.get(r.course.id) ?? 0;
    if (!total || certified.has(k)) continue;
    const s = stat.get(k);
    const lastActive = s?.last || r.since.getTime();
    if (now - lastActive < days * DAY) continue;
    if (now - (sentAt.get(k) ?? 0) < 14 * DAY) continue;
    const pct = Math.min(100, Math.round(((s?.n ?? 0) / total) * 100));
    const parts = (["ar", "en"] as const).map((lang) => {
      const e = extras(lang);
      const title = pick(r.course, "title", lang);
      return { subject: e.remSubject(title), body: e.remMail(r.user.name, title, pct, `${siteUrl()}/${lang}/courses/${r.course.slug}/learn`) };
    });
    const ok = await sendMail(r.user.email, parts.map((p) => p.subject).join(" / "), parts.map((p) => p.body).join("\n\n----------\n\n"));
    if (ok) {
      await db
        .insert(schema.reminderLog)
        .values({ userId: r.user.id, courseId: r.course.id })
        .onConflictDoUpdate({ target: [schema.reminderLog.userId, schema.reminderLog.courseId], set: { sentAt: new Date() } });
      sent++;
    }
  }
  return { sent, mail: true };
}
