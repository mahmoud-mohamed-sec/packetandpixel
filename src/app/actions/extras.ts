"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db, schema } from "@/db";
import { audit } from "@/lib/audit";
import { getUser, isAdmin } from "@/lib/auth";
import { extras } from "@/lib/extras-i18n";
import { sendInactiveReminders } from "@/lib/extras";
import { hasLocale, type Locale } from "@/lib/i18n";
import { mailEnabled, sendMail } from "@/lib/mail";
import { limit } from "@/lib/throttle";

export type ExtraState = { error?: string; ok?: boolean; note?: string };
const localeOf = (v: FormDataEntryValue | null): Locale => (hasLocale(String(v)) ? (String(v) as Locale) : "ar");

async function assertAdmin() {
  const user = await getUser();
  if (!user || !isAdmin(user)) throw new Error("forbidden");
  return user;
}

/* ------------------------------- announcements ------------------------------ */

export async function createAnnouncementAction(_: ExtraState, formData: FormData): Promise<ExtraState> {
  const admin = await assertAdmin();
  const lang = localeOf(formData.get("lang"));
  const e = extras(lang);
  const parsed = z
    .object({ title: z.string().trim().min(2).max(160), body: z.string().trim().min(2).max(4000), courseId: z.string().trim().max(64).optional() })
    .safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: e.forbidden };
  const courseId = parsed.data.courseId || null;
  if (courseId) {
    const [c] = await db.select({ id: schema.courses.id }).from(schema.courses).where(eq(schema.courses.id, courseId)).limit(1);
    if (!c) return { error: e.forbidden };
  }
  await db.insert(schema.announcements).values({ courseId, title: parsed.data.title, body: parsed.data.body });
  await audit("announcement.create", { userId: admin.id, detail: parsed.data.title });

  let note: string | undefined;
  if (formData.get("email") === "on" && mailEnabled()) {
    const rows = courseId
      ? await db
          .select({ email: schema.users.email })
          .from(schema.enrollments)
          .innerJoin(schema.users, eq(schema.users.id, schema.enrollments.userId))
          .where(eq(schema.enrollments.courseId, courseId))
      : await db.select({ email: schema.users.email }).from(schema.users).where(eq(schema.users.role, "student"));
    let n = 0;
    for (const r of rows.slice(0, 500)) {
      if (await sendMail(r.email, parsed.data.title, `${parsed.data.body}\n\nPacket And Pixel`)) n++;
    }
    note = e.annEmailed(n);
  }
  revalidatePath(`/${lang}/admin/announcements`);
  revalidatePath(`/${lang}/dashboard`);
  return { ok: true, note };
}

export async function deleteAnnouncementAction(formData: FormData): Promise<void> {
  await assertAdmin();
  const lang = localeOf(formData.get("lang"));
  await db.delete(schema.announcements).where(eq(schema.announcements.id, String(formData.get("id") ?? "")));
  revalidatePath(`/${lang}/admin/announcements`);
  revalidatePath(`/${lang}/dashboard`);
}

export async function sendRemindersAction(_: ExtraState, formData: FormData): Promise<ExtraState> {
  const admin = await assertAdmin();
  const e = extras(localeOf(formData.get("lang")));
  const res = await sendInactiveReminders(14);
  if (!res.mail) return { error: e.remNeedMail };
  await audit("reminders.send", { userId: admin.id, detail: String(res.sent) });
  return { ok: true, note: e.remDone(res.sent) };
}

/* --------------------------------- wishlist --------------------------------- */

export async function toggleWishlistAction(formData: FormData): Promise<void> {
  const user = await getUser();
  if (!user) return;
  const courseId = String(formData.get("courseId") ?? "");
  const lang = localeOf(formData.get("lang"));
  const [course] = await db.select().from(schema.courses).where(eq(schema.courses.id, courseId)).limit(1);
  if (!course) return;
  const where = and(eq(schema.wishlistItems.userId, user.id), eq(schema.wishlistItems.courseId, courseId));
  const [has] = await db.select().from(schema.wishlistItems).where(where).limit(1);
  if (has) await db.delete(schema.wishlistItems).where(where);
  else if (!(await limit(`wish:${user.id}`, 60, 3600))) await db.insert(schema.wishlistItems).values({ userId: user.id, courseId }).onConflictDoNothing();
  revalidatePath(`/${lang}/courses/${course.slug}`);
  revalidatePath(`/${lang}/dashboard`);
}

/* ---------------------------- public profile page ---------------------------- */

export async function toggleProfileAction(formData: FormData): Promise<void> {
  const user = await getUser();
  if (!user) return;
  const lang = localeOf(formData.get("lang"));
  const [row] = await db.select().from(schema.publicProfiles).where(eq(schema.publicProfiles.userId, user.id)).limit(1);
  if (row) {
    await db.update(schema.publicProfiles).set({ enabled: !row.enabled }).where(eq(schema.publicProfiles.userId, user.id));
  } else {
    // The student ID is already unique, so it makes a safe, non-guessable-by-name page address.
    const slug = (user.publicId ?? user.id).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    await db.insert(schema.publicProfiles).values({ userId: user.id, slug, enabled: true }).onConflictDoNothing();
  }
  revalidatePath(`/${lang}/dashboard`);
}

/* ---------------------------------- articles --------------------------------- */

const articleSchema = z.object({
  id: z.string().trim().max(64).optional(),
  slug: z.string().trim().toLowerCase().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80),
  titleEn: z.string().trim().max(200),
  titleAr: z.string().trim().max(200),
  summaryEn: z.string().trim().max(400),
  summaryAr: z.string().trim().max(400),
  bodyEn: z.string().trim().max(30000),
  bodyAr: z.string().trim().max(30000),
});

export async function saveArticleAction(_: ExtraState, formData: FormData): Promise<ExtraState> {
  const admin = await assertAdmin();
  const lang = localeOf(formData.get("lang"));
  const e = extras(lang);
  const parsed = articleSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success || (!parsed.data.titleEn && !parsed.data.titleAr)) return { error: e.artInvalid };
  const { id, ...fields } = parsed.data;
  const published = formData.get("published") === "on";

  const [clash] = await db.select({ id: schema.articles.id }).from(schema.articles).where(eq(schema.articles.slug, fields.slug)).limit(1);
  if (clash && clash.id !== id) return { error: e.artSlugTaken };

  if (id) await db.update(schema.articles).set({ ...fields, published }).where(eq(schema.articles.id, id));
  else await db.insert(schema.articles).values({ ...fields, published });
  await audit("article.save", { userId: admin.id, detail: fields.slug });
  revalidatePath(`/${lang}/admin/articles`);
  revalidatePath(`/${lang}/blog`);
  return { ok: true };
}

export async function deleteArticleAction(formData: FormData): Promise<void> {
  const admin = await assertAdmin();
  const lang = localeOf(formData.get("lang"));
  const id = String(formData.get("id") ?? "");
  await db.delete(schema.articles).where(eq(schema.articles.id, id));
  await audit("article.delete", { userId: admin.id, detail: id });
  revalidatePath(`/${lang}/admin/articles`);
  revalidatePath(`/${lang}/blog`);
}
