import { BadgeCheck } from "lucide-react";
import type { Metadata } from "next";
import { eq } from "drizzle-orm";
import QRCode from "qrcode";
import { notFound } from "next/navigation";
import { CertificateView } from "@/components/certificate-view";
import { certText } from "@/lib/cert-i18n";
import { db, schema } from "@/db";
import { ensurePublicId } from "@/lib/student-id";
import { formatDate, getDictionary, hasLocale, pick } from "@/lib/i18n";

export const metadata: Metadata = { robots: { index: false } };

export default async function CertificatePage({
  params,
}: PageProps<"/[lang]/certificate/[code]">) {
  const { lang, code } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  const [row] = await db
    .select({
      code: schema.certificates.code,
      issuedAt: schema.certificates.issuedAt,
      studentName: schema.users.name,
      studentId: schema.users.id,
      publicId: schema.users.publicId,
      course: schema.courses,
    })
    .from(schema.certificates)
    .innerJoin(schema.users, eq(schema.users.id, schema.certificates.userId))
    .innerJoin(schema.courses, eq(schema.courses.id, schema.certificates.courseId))
    .where(eq(schema.certificates.code, code.toUpperCase()))
    .limit(1);

  if (!row) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">{t.certificate.notFound}</h1>
        <p className="mt-2 text-muted">{t.certificate.notFoundBody}</p>
      </div>
    );
  }

  const publicId = row.publicId ?? (await ensurePublicId(row.studentId));
  // The QR points at this same page, so anyone holding a printout can confirm it is genuine.
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const verifyUrl = `${site}/${lang}/certificate/${row.code}`;
  const qr = await QRCode.toDataURL(verifyUrl, { margin: 1, width: 400 });

  const issued = row.issuedAt;
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="no-print mb-5 inline-flex items-center gap-2 rounded-full border border-ok/40 bg-ok/10 px-4 py-1.5 text-sm text-ok">
        <BadgeCheck size={16} aria-hidden />
        {t.certificate.valid}
      </p>
      <CertificateView
        t={certText(lang)}
        data={{
          lang,
          name: row.studentName,
          course: pick(row.course, "title", lang),
          dateText: formatDate(issued, lang),
          issueYear: issued.getFullYear(),
          issueMonth: issued.getMonth() + 1,
          studentId: publicId,
          code: row.code,
          verifyUrl,
          verifyShort: `${site.replace(/^https?:\/\//, "")}/${lang}/verify-certificate`,
          qr,
        }}
      />
    </div>
  );
}
