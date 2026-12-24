"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db, schema } from "@/db";
import { audit } from "@/lib/audit";
import { getUser, isAdmin } from "@/lib/auth";
import { hasLocale } from "@/lib/i18n";
import { issueCertificateManually } from "@/lib/learning";

/** Admin only: issues a certificate for a student's course, or replaces the existing one with a new code. */
export async function issueCertificateAdminAction(formData: FormData): Promise<void> {
  const admin = await getUser();
  if (!admin || !isAdmin(admin)) throw new Error("forbidden");

  const lang = String(formData.get("lang"));
  const userId = String(formData.get("userId") ?? "");
  const courseId = String(formData.get("courseId") ?? "");
  const replace = formData.get("replace") === "1";
  if (!hasLocale(lang) || !userId || !courseId) return;

  // Both must exist; a certificate is only for a real student and a real course.
  const [u] = await db.select({ id: schema.users.id }).from(schema.users).where(eq(schema.users.id, userId)).limit(1);
  const [c] = await db.select({ id: schema.courses.id }).from(schema.courses).where(and(eq(schema.courses.id, courseId))).limit(1);
  if (!u || !c) return;

  const code = await issueCertificateManually(userId, courseId, replace);
  await audit(replace ? "certificate.reissue" : "certificate.issue", { userId: admin.id, detail: `${code} user=${userId} course=${courseId}` });
  revalidatePath(`/${lang}/admin/students/${userId}`);
  revalidatePath(`/${lang}/dashboard`);
}
