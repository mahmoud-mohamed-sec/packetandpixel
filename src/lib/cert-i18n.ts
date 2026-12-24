import type { Locale } from "@/lib/i18n";

const en = {
  title: "Certificate of Completion",
  awardedTo: "This certifies that",
  completed: "has successfully completed the course",
  issued: "Issued on",
  studentId: "Student ID",
  code: "Certificate code",
  verifyAt: "Verify this certificate at",
  academy: "Packet And Pixel Academy",
  downloadPdf: "Download PDF",
  downloadImage: "Download image",
  linkedin: "Add to LinkedIn",
  print: "Print",
  preparing: "Preparing...",
  adminIssue: "Issue certificate",
  adminReissue: "Reissue",
  adminReissueConfirm: "Reissue this certificate? The old code will stop working and a new one is created.",
  adminIssueConfirm: "Issue a certificate to this student now, even if the course is not finished?",
  adminIssued: "Certificate issued.",
};

const ar: typeof en = {
  title: "شهادة إتمام",
  awardedTo: "تشهد الأكاديمية بأن",
  completed: "قد أتمّ بنجاح كورس",
  issued: "تاريخ الإصدار",
  studentId: "رقم الطالب",
  code: "كود الشهادة",
  verifyAt: "تحقق من الشهادة على",
  academy: "أكاديمية Packet And Pixel",
  downloadPdf: "تحميل PDF",
  downloadImage: "تحميل صورة",
  linkedin: "أضفها على LinkedIn",
  print: "طباعة",
  preparing: "جارٍ التجهيز...",
  adminIssue: "إصدار شهادة",
  adminReissue: "إعادة إصدار",
  adminReissueConfirm: "تعيد إصدار الشهادة؟ الكود القديم هيبطّل يشتغل وهيتعمل كود جديد.",
  adminIssueConfirm: "تصدر شهادة للطالب ده دلوقتي حتى لو لسه ما خلّصش الكورس؟",
  adminIssued: "تم إصدار الشهادة.",
};

export type CertText = typeof en;
export const certText = (lang: Locale): CertText => (lang === "ar" ? ar : en);
