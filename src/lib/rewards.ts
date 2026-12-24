import "server-only";
import { randomBytes } from "node:crypto";
import { desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { extras } from "@/lib/extras-i18n";
import { mailEnabled, sendMail } from "@/lib/mail";

/** Percent off that the invite-code owner gets for each friend who pays. Override with REFERRAL_REWARD_PERCENT in .env. */
export const rewardPercent = () => {
  const n = Number(process.env.REFERRAL_REWARD_PERCENT ?? 20);
  return Number.isFinite(n) && n >= 1 && n <= 90 ? Math.round(n) : 20;
};

/**
 * When a paid order used somebody's invite code, gives that student a one-time discount code of their own.
 * Safe to call more than once for the same order: the unique order id means only the first call pays out.
 */
export async function grantReferralReward(orderId: string) {
  try {
    const [order] = await db.select().from(schema.orders).where(eq(schema.orders.id, orderId)).limit(1);
    if (!order || order.status !== "paid" || !order.promoCodeId) return;
    const [ref] = await db.select().from(schema.referralCodes).where(eq(schema.referralCodes.promoId, order.promoCodeId)).limit(1);
    if (!ref || ref.userId === order.userId) return;
    const [exists] = await db.select({ id: schema.referralRewards.id }).from(schema.referralRewards).where(eq(schema.referralRewards.orderId, orderId)).limit(1);
    if (exists) return;

    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const code = `THANKS-${[...randomBytes(6)].map((b) => alphabet[b % alphabet.length]).join("")}`;
    const expiresAt = new Date(Date.now() + 180 * 24 * 3600 * 1000);
    const [promo] = await db
      .insert(schema.promoCodes)
      .values({ code, kind: "percent", value: rewardPercent(), maxUses: 1, perUserLimit: 1, expiresAt })
      .returning();
    const inserted = await db
      .insert(schema.referralRewards)
      .values({ ownerId: ref.userId, orderId, promoId: promo.id })
      .onConflictDoNothing()
      .returning({ id: schema.referralRewards.id });
    if (inserted.length === 0) {
      await db.delete(schema.promoCodes).where(eq(schema.promoCodes.id, promo.id));
      return;
    }
    if (mailEnabled()) {
      const [owner] = await db.select().from(schema.users).where(eq(schema.users.id, ref.userId)).limit(1);
      if (owner) {
        const parts = (["ar", "en"] as const).map((l) => extras(l));
        await sendMail(owner.email, parts.map((e) => e.rewardSubject).join(" / "), parts.map((e) => e.rewardMail(owner.name, code, rewardPercent())).join("\n\n----------\n\n"));
      }
    }
  } catch (error) {
    console.error("[rewards] grant failed", error);
  }
}

/** The student's reward codes, newest first, with whether each one is still unused. */
export async function rewardsFor(userId: string) {
  const rows = await db
    .select({ code: schema.promoCodes.code, value: schema.promoCodes.value, expiresAt: schema.promoCodes.expiresAt, promoId: schema.promoCodes.id })
    .from(schema.referralRewards)
    .innerJoin(schema.promoCodes, eq(schema.promoCodes.id, schema.referralRewards.promoId))
    .where(eq(schema.referralRewards.ownerId, userId))
    .orderBy(desc(schema.referralRewards.createdAt))
    .limit(20);
  const used = new Set(
    (await db.select({ p: schema.orders.promoCodeId }).from(schema.orders).where(eq(schema.orders.userId, userId))).map((o) => o.p),
  );
  return rows.map((r) => ({ code: r.code, percent: r.value, expiresAt: r.expiresAt, used: used.has(r.promoId) }));
}
