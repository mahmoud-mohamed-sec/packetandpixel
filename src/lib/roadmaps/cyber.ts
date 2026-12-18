import type { Roadmap } from "./types";

export const cybersecurity: Roadmap = {
  slug: "cybersecurity",
  kind: "track",
  courseTrack: "fundamentals",
  title: ["Cybersecurity", "الأمن السيبراني"],
  summary: [
    "From how computers and networks work to defending systems, testing them, and responding to incidents.",
    "من فهم الحاسب والشبكات لحد حماية الأنظمة واختبارها والتعامل مع الحوادث.",
  ],
  audience: [
    "Anyone starting out, IT staff moving into security, and students aiming for SOC, pentest or GRC roles.",
    "للمبتدئين، وموظفي الـ IT اللي عايزين يدخلوا الأمن، والطلبة اللي هدفهم SOC أو اختبار اختراق أو GRC.",
  ],
  months: 14,
  sources: [
    ["roadmap.sh Cyber Security", "https://roadmap.sh/cyber-security"],
    ["NIST NICE Framework (work roles and skills)", "https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center"],
    ["OWASP Top 10", "https://owasp.org/www-project-top-ten/"],
  ],
  stages: [
    {
      id: "zero",
      goal: ["Get comfortable with computers, the internet and the vocabulary of security.", "تتعود على الحاسب والإنترنت ومصطلحات الأمن."],
      skills: [
        [ "How the internet, browsers and servers work", "إزاي بيشتغل الإنترنت والمتصفح والسيرفر" ],
        [ "Operating systems basics (Windows and Linux)", "أساسيات أنظمة التشغيل (Windows وLinux)" ],
        [ "CIA triad, threats, vulnerabilities and risk", "ثالوث السرية والسلامة والإتاحة، والتهديدات والثغرات والمخاطر" ],
        [ "Safe habits: passwords, MFA, phishing", "عادات آمنة: كلمات المرور وMFA والتصيد" ],
      ],
      projects: [
        [ "Secure your own accounts with a password manager and MFA", "أمّن حساباتك بمدير كلمات مرور وتحقق بخطوتين" ],
        [ "Write a one-page guide that teaches a friend to spot phishing", "اكتب صفحة واحدة تعلّم صاحبك يكتشف التصيد" ],
      ],
      certs: ["Google Cybersecurity Certificate (Coursera)", "ISC2 Certified in Cybersecurity (CC)"],
      resources: [
        ["TryHackMe: Pre Security path", "https://tryhackme.com"],
        ["Cisco Networking Academy (free intro courses)", "https://www.netacad.com"],
        ["roadmap.sh Cyber Security", "https://roadmap.sh/cyber-security"],
      ],
    },
    {
      id: "foundation",
      goal: ["Learn the technical base every security role relies on.", "تتعلم الأساس التقني اللي كل وظائف الأمن بتعتمد عليه."],
      skills: [
        [ "Networking: TCP/IP, DNS, HTTP, ports and common protocols", "الشبكات: TCP/IP وDNS وHTTP والبورتات والبروتوكولات الشائعة" ],
        [ "Linux command line and permissions", "سطر أوامر Linux والصلاحيات" ],
        [ "Cryptography basics: hashing, encryption, certificates", "أساسيات التشفير: الـ hashing والتشفير والشهادات" ],
        [ "Scripting with Python or Bash", "كتابة سكريبتات بـ Python أو Bash" ],
        [ "Security frameworks overview: NIST CSF, ISO 27001", "نظرة على أطر الأمن: NIST CSF وISO 27001" ],
      ],
      projects: [
        [ "Build a home lab with virtual machines (Kali and a vulnerable target)", "ابني معمل منزلي بأجهزة افتراضية (Kali وجهاز ضعيف للتجربة)" ],
        [ "Capture traffic with Wireshark and explain one full HTTP request", "التقط حركة شبكة بـ Wireshark واشرح طلب HTTP كامل" ],
      ],
      certs: ["CompTIA Security+ (latest version)", "CompTIA Network+ (latest version)"],
      resources: [
        ["Professor Messer (free Security+ and Network+ videos)", "https://www.professormesser.com"],
        ["OverTheWire: Bandit (Linux wargame)", "https://overthewire.org/wargames/"],
        ["TryHackMe", "https://tryhackme.com"],
      ],
    },
    {
      id: "intermediate",
      goal: ["Choose a direction: defend (blue team) or attack (red team), and practice both lightly.", "تختار اتجاهك: دفاع (blue team) أو هجوم (red team)، وتجرّب الاتنين."],
      skills: [
        [ "Defense: logs, SIEM concepts, detection and triage", "الدفاع: السجلات ومفاهيم SIEM والكشف والفرز" ],
        [ "Offense: reconnaissance, scanning, exploitation basics", "الهجوم: جمع المعلومات والفحص وأساسيات الاستغلال" ],
        [ "Web security: the OWASP Top 10", "أمن الويب: OWASP Top 10" ],
        [ "Vulnerability management and reporting", "إدارة الثغرات وكتابة التقارير" ],
        [ "Active Directory and Windows security basics", "أساسيات Active Directory وأمن Windows" ],
      ],
      projects: [
        [ "Solve 30 rooms or labs and write a short report on three of them", "حل 30 غرفة أو لاب واكتب تقرير قصير عن 3 منهم" ],
        [ "Set up a SIEM in your lab and detect a simulated brute-force attack", "ركّب SIEM في المعمل واكتشف هجوم brute-force تجريبي" ],
      ],
      certs: ["eJPT (INE)", "Blue Team Level 1 (Security Blue Team)", "CompTIA CySA+ (latest version)"],
      resources: [
        ["PortSwigger Web Security Academy (free)", "https://portswigger.net/web-security"],
        ["Hack The Box Academy", "https://academy.hackthebox.com"],
        ["OWASP Top 10", "https://owasp.org/www-project-top-ten/"],
      ],
    },
    {
      id: "advanced",
      goal: ["Go deep in one specialty and prove it with hands-on work.", "تتعمق في تخصص واحد وتثبته بشغل عملي."],
      skills: [
        [ "Penetration testing methodology and attacking Active Directory", "منهجية اختبار الاختراق وهجمات Active Directory" ],
        [ "Incident response, digital forensics and malware analysis basics", "الاستجابة للحوادث والتحقيق الجنائي الرقمي وأساسيات تحليل البرمجيات الخبيثة" ],
        [ "Cloud security (AWS, Azure) fundamentals", "أساسيات أمن السحابة (AWS وAzure)" ],
        [ "Threat modeling and secure design", "نمذجة التهديدات والتصميم الآمن" ],
      ],
      projects: [
        [ "Full practice penetration test of a lab network with a client-style report", "اختبار اختراق كامل لشبكة معمل مع تقرير بأسلوب العميل" ],
        [ "Investigate a public forensic image or PCAP and publish your write-up", "حقق في صورة جنائية أو PCAP عامة وانشر شرحك" ],
      ],
      certs: ["PNPT (TCM Security)", "OSCP (OffSec)", "GIAC or Azure/AWS security certifications"],
      resources: [
        ["Hack The Box", "https://www.hackthebox.com"],
        ["TryHackMe advanced paths", "https://tryhackme.com"],
        ["NIST NICE Framework", "https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center"],
      ],
    },
    {
      id: "pro",
      goal: ["Work professionally: build a public portfolio, apply, and keep learning.", "تشتغل باحتراف: تبني بورتفوليو علني وتقدّم وتكمل تعلم."],
      skills: [
        [ "Matching your skills to NICE work roles (SOC analyst, pentester, GRC, DFIR)", "مطابقة مهاراتك مع أدوار NICE (محلل SOC ومختبر اختراق وGRC وDFIR)" ],
        [ "Writing clear reports and explaining risk to non-technical people", "كتابة تقارير واضحة وشرح المخاطر لغير التقنيين" ],
        [ "Bug bounty or responsible disclosure", "برامج Bug Bounty والإفصاح المسؤول" ],
        [ "Interview practice and a security-focused CV", "التحضير للمقابلات وسيرة ذاتية تركز على الأمن" ],
      ],
      projects: [
        [ "A public portfolio: write-ups, lab notes and one tool you built", "بورتفوليو علني: شروحات وملاحظات معامل وأداة واحدة عملتها" ],
        [ "Contribute to an open-source security project or a CTF team", "ساهم في مشروع أمن مفتوح المصدر أو فريق CTF" ],
      ],
      certs: ["CISSP (after 5 years of experience)", "CISM or CISA for management and audit", "OSCP or equivalent for offensive roles"],
      resources: [
        ["HackerOne Hacktivity (real disclosed reports)", "https://hackerone.com/hacktivity"],
        ["roadmap.sh Cyber Security", "https://roadmap.sh/cyber-security"],
        ["Bugcrowd University", "https://www.bugcrowd.com"],
      ],
    },
  ],
};
