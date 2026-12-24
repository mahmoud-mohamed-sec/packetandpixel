import "server-only";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { engage } from "@/lib/engage-i18n";
import { pick } from "@/lib/i18n";
import { sendMail } from "@/lib/mail";
import { siteUrl } from "@/lib/payments/config";

/** Best-effort congratulation email with the certificate link. Never throws, so it cannot break issuing. */
export async function notifyCertificate(userId: string, courseId: string, code: string) {
  try {
    const [user] = await db.select().from(schema.users).where(eq(schema.users.id, userId)).limit(1);
    const [course] = await db.select().from(schema.courses).where(eq(schema.courses.id, courseId)).limit(1);
    if (!user || !course) return;
    // The account has no stored language, so the message goes out in Arabic and English.
    const parts = (["ar", "en"] as const).map((lang) => {
      const e = engage(lang);
      const title = pick(course, "title", lang);
      return { subject: e.certSubject(title), body: e.certBody(user.name, title, `${siteUrl()}/${lang}/certificate/${code}`, code) };
    });
    await sendMail(user.email, parts.map((p) => p.subject).join(" / "), parts.map((p) => p.body).join("\n\n----------\n\n"));
  } catch (error) {
    console.error("[cert-mail]", error);
  }
}
