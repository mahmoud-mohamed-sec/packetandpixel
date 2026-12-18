// Adds an OUTLINE of text lessons (5 per course) to the 15 seeded courses, only to courses that have no lessons yet.
//   npm run seed:lessons
// The lessons are placeholders with titles and a short note. Open each lesson in the admin and replace it with
// your real video, PDF and text, or delete it. Courses stay unpublished until you publish them.

const { createClient } = require("@libsql/client");
const { randomUUID } = require("node:crypto");

const url = process.env.DATABASE_URL || "file:./data/app.db";

// [titleEn, titleAr]
const outline = {
  "fundamentals-beginner": [["What is cybersecurity", "ما هو الأمن السيبراني"], ["The CIA triad", "ثالوث السرية والسلامة والإتاحة"], ["Common threats and attackers", "التهديدات الشائعة والمهاجمون"], ["Passwords and accounts", "كلمات المرور والحسابات"], ["Safe habits online", "عادات آمنة على الإنترنت"]],
  "fundamentals-intermediate": [["Operating system basics for security", "أساسيات أنظمة التشغيل للأمن"], ["Linux command line", "سطر أوامر لينكس"], ["Cryptography essentials", "أساسيات التشفير"], ["Risk and security controls", "المخاطر وضوابط الأمن"], ["Security frameworks overview", "نظرة على أطر الأمن"]],
  "fundamentals-advanced": [["Threat modeling", "نمذجة التهديدات"], ["Security architecture principles", "مبادئ العمارة الأمنية"], ["Incident response lifecycle", "دورة الاستجابة للحوادث"], ["Governance, risk and compliance", "الحوكمة والمخاطر والامتثال"], ["Building a security program", "بناء برنامج أمني"]],
  "networking-beginner": [["How the internet works", "كيف يعمل الإنترنت"], ["IP addresses and subnets", "عناوين IP والشبكات الفرعية"], ["The OSI and TCP/IP models", "نموذجا OSI وTCP/IP"], ["Switches, routers and cables", "السويتشات والراوترات والكابلات"], ["DNS and DHCP", "DNS وDHCP"]],
  "networking-intermediate": [["VLANs and trunking", "VLAN والـ trunking"], ["Routing fundamentals", "أساسيات التوجيه"], ["Packet analysis with Wireshark", "تحليل الحزم بواسطة Wireshark"], ["NAT, ACLs and firewalls", "NAT وقوائم التحكم والجدران النارية"], ["Wireless networking", "الشبكات اللاسلكية"]],
  "networking-advanced": [["OSPF and BGP in depth", "OSPF وBGP بعمق"], ["VPN and tunneling", "VPN والأنفاق"], ["Network segmentation and zero trust", "تقسيم الشبكة ومفهوم Zero Trust"], ["Network monitoring and IDS/IPS", "مراقبة الشبكة وأنظمة كشف ومنع التسلل"], ["Designing a secure network", "تصميم شبكة آمنة"]],
  "defensive-beginner": [["The role of a SOC", "دور مركز العمليات الأمنية SOC"], ["Understanding logs", "فهم السجلات"], ["Antivirus, EDR and firewalls", "مضادات الفيروسات وEDR والجدران النارية"], ["Phishing and how to spot it", "التصيد وكيف تكتشفه"], ["Basic hardening", "التحصين الأساسي للأنظمة"]],
  "defensive-intermediate": [["SIEM fundamentals", "أساسيات SIEM"], ["Detection rules and use cases", "قواعد الكشف وحالات الاستخدام"], ["Malware analysis basics", "أساسيات تحليل البرمجيات الخبيثة"], ["Digital forensics basics", "أساسيات التحقيق الجنائي الرقمي"], ["Vulnerability management", "إدارة الثغرات"]],
  "defensive-advanced": [["Threat hunting", "صيد التهديدات"], ["Threat intelligence", "استخبارات التهديدات"], ["Advanced incident response", "استجابة متقدمة للحوادث"], ["Detection engineering", "هندسة الكشف"], ["Purple teaming", "الفريق البنفسجي"]],
  "offensive-beginner": [["What is ethical hacking", "ما هو الاختراق الأخلاقي"], ["Setting up a safe lab", "تجهيز معمل آمن"], ["Reconnaissance", "جمع المعلومات"], ["Scanning with Nmap", "الفحص بواسطة Nmap"], ["Rules, scope and reporting", "القواعد والنطاق وكتابة التقارير"]],
  "offensive-intermediate": [["Vulnerability scanning and exploitation", "فحص الثغرات واستغلالها"], ["Password attacks", "هجمات كلمات المرور"], ["Privilege escalation", "رفع الصلاحيات"], ["Network attacks", "هجمات الشبكات"], ["Writing a pentest report", "كتابة تقرير اختبار الاختراق"]],
  "offensive-advanced": [["Active Directory attacks", "هجمات Active Directory"], ["Post-exploitation and persistence", "ما بعد الاستغلال والاستمرارية"], ["Evasion techniques", "تقنيات التخفي"], ["Red team operations", "عمليات الفريق الأحمر"], ["Reporting for clients", "التقارير للعملاء"]],
  "web-beginner": [["How the web works", "كيف يعمل الويب"], ["HTTP requests and responses", "طلبات واستجابات HTTP"], ["Cookies and sessions", "الكوكيز والجلسات"], ["Intro to OWASP Top 10", "مقدمة في OWASP Top 10"], ["Browser developer tools", "أدوات المطور في المتصفح"]],
  "web-intermediate": [["SQL injection", "حقن SQL"], ["Cross-site scripting (XSS)", "XSS"], ["CSRF and broken access control", "CSRF وكسر التحكم في الوصول"], ["Using Burp Suite", "استخدام Burp Suite"], ["Authentication flaws", "ثغرات المصادقة"]],
  "web-advanced": [["Server-side request forgery", "SSRF"], ["Deserialization and RCE", "Deserialization وتنفيذ الأوامر عن بعد"], ["API security testing", "اختبار أمان الـ API"], ["Secure coding and code review", "الكتابة الآمنة ومراجعة الكود"], ["Bug bounty workflow", "منهجية Bug Bounty"]],
};

(async () => {
  const db = createClient({ url });
  let added = 0;
  for (const [slug, items] of Object.entries(outline)) {
    const c = (await db.execute({ sql: "select id from courses where slug = ?", args: [slug] })).rows[0];
    if (!c) continue;
    const has = (await db.execute({ sql: "select count(*) n from lessons where course_id = ?", args: [c.id] })).rows[0].n;
    if (has > 0) continue;
    for (const [i, [en, ar]] of items.entries()) {
      await db.execute({
        sql: "insert into lessons (id, course_id, position, kind, title_en, title_ar, body_en, body_ar, minutes, free_preview) values (?, ?, ?, 'text', ?, ?, ?, ?, 10, ?)",
        args: [randomUUID(), c.id, i, en, ar, "Content coming soon.", "المحتوى قريباً.", i === 0 ? 1 : 0],
      });
      added++;
    }
  }
  console.log(`Done. ${added} placeholder lesson(s) added. Replace them with your real content in the admin.`);
  process.exit(0);
})();
