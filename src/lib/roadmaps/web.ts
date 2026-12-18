import type { Roadmap } from "./types";

export const web: Roadmap = {
  slug: "web",
  kind: "track",
  courseTrack: "web",
  title: ["Web Development", "تطوير الويب"],
  summary: [
    "HTML, CSS and JavaScript, then frontend frameworks, backend and databases, and finally deployment and security.",
    "HTML وCSS وJavaScript، بعدين الـ frameworks والـ backend وقواعد البيانات، وأخيراً النشر والأمان.",
  ],
  audience: [
    "Beginners who want to build websites and apps, and developers adding backend or security skills.",
    "للمبتدئين اللي عايزين يبنوا مواقع وتطبيقات، والمطورين اللي عايزين يضيفوا الـ backend أو الأمن.",
  ],
  months: 12,
  sources: [
    ["roadmap.sh Frontend", "https://roadmap.sh/frontend"],
    ["roadmap.sh Backend", "https://roadmap.sh/backend"],
    ["MDN Web Docs", "https://developer.mozilla.org"],
    ["OWASP Top 10", "https://owasp.org/www-project-top-ten/"],
  ],
  stages: [
    {
      id: "zero",
      goal: ["Build your first static pages.", "تبني أول صفحات ثابتة."],
      skills: [
        [ "How the web works: browser, server, URL, HTTP", "إزاي بيشتغل الويب: المتصفح والسيرفر وURL وHTTP" ],
        [ "HTML: structure, forms, accessibility basics", "HTML: الهيكل والفورم وأساسيات إمكانية الوصول" ],
        [ "CSS: selectors, box model, flexbox, grid", "CSS: الـ selectors والـ box model والـ flexbox والـ grid" ],
        [ "Git and GitHub basics", "أساسيات Git وGitHub" ],
      ],
      projects: [
        [ "A personal page published on GitHub Pages", "صفحة شخصية منشورة على GitHub Pages" ],
        [ "A responsive landing page for a made-up product", "صفحة هبوط متجاوبة لمنتج من خيالك" ],
      ],
      certs: ["freeCodeCamp Responsive Web Design"],
      resources: [
        ["freeCodeCamp", "https://www.freecodecamp.org"],
        ["MDN Learn web development", "https://developer.mozilla.org/en-US/docs/Learn_web_development"],
        ["The Odin Project", "https://www.theodinproject.com"],
      ],
    },
    {
      id: "foundation",
      goal: ["Make pages interactive with JavaScript.", "تخلي الصفحات تفاعلية بـ JavaScript."],
      skills: [
        [ "JavaScript: variables, functions, arrays, objects, async/await", "JavaScript: المتغيرات والدوال والمصفوفات والكائنات وasync/await" ],
        [ "The DOM and events", "الـ DOM والأحداث" ],
        [ "Fetching data from APIs (fetch, JSON)", "جلب البيانات من الـ APIs (fetch وJSON)" ],
        [ "Browser developer tools and debugging", "أدوات المطور في المتصفح والتصحيح" ],
      ],
      projects: [
        [ "A to-do app that saves to localStorage", "تطبيق مهام بيحفظ في localStorage" ],
        [ "A weather or movie search app using a public API", "تطبيق طقس أو بحث أفلام بـ API عام" ],
      ],
      certs: ["freeCodeCamp JavaScript Algorithms and Data Structures"],
      resources: [
        ["javascript.info", "https://javascript.info"],
        ["Eloquent JavaScript (free book)", "https://eloquentjavascript.net"],
      ],
    },
    {
      id: "intermediate",
      goal: ["Build full apps with a frontend framework and a backend.", "تبني تطبيقات كاملة بـ framework وbackend."],
      skills: [
        [ "TypeScript", "TypeScript" ],
        [ "React and a meta-framework such as Next.js", "React وframework مثل Next.js" ],
        [ "Backend with Node.js: routes, validation, authentication", "الـ Backend بـ Node.js: المسارات والتحقق والمصادقة" ],
        [ "Databases: SQL, relations, an ORM", "قواعد البيانات: SQL والعلاقات وORM" ],
        [ "Tailwind CSS or a design system", "Tailwind CSS أو نظام تصميم" ],
      ],
      projects: [
        [ "A blog or course site with login and an admin page", "مدونة أو موقع كورسات بتسجيل دخول وصفحة أدمن" ],
        [ "A REST API with tests and documentation", "REST API بتستات وتوثيق" ],
      ],
      certs: ["Meta Front-End or Back-End Developer certificate (Coursera)", "Microsoft or Google developer fundamentals certificates"],
      resources: [
        ["Next.js Learn", "https://nextjs.org/learn"],
        ["React documentation", "https://react.dev/learn"],
        ["roadmap.sh Frontend and Backend", "https://roadmap.sh/backend"],
      ],
    },
    {
      id: "advanced",
      goal: ["Make it fast, safe and reliable in production.", "تخلّيه سريع وآمن وموثوق في الإنتاج."],
      skills: [
        [ "Web security: XSS, CSRF, SQL injection, authentication flaws, OWASP Top 10", "أمن الويب: XSS وCSRF وSQL injection وثغرات المصادقة وOWASP Top 10" ],
        [ "Performance: Core Web Vitals, caching, images", "الأداء: Core Web Vitals والـ caching والصور" ],
        [ "Automated testing (unit, integration, end-to-end)", "الاختبار الآلي (unit وintegration وend-to-end)" ],
        [ "Docker, CI/CD and cloud deployment", "Docker وCI/CD والنشر على السحابة" ],
        [ "Payments, file uploads and email in real products", "الدفع ورفع الملفات والإيميل في منتجات حقيقية" ],
      ],
      projects: [
        [ "Deploy a full app with HTTPS, a database and automatic backups", "انشر تطبيق كامل بـ HTTPS وقاعدة بيانات ونسخ احتياطي تلقائي" ],
        [ "Run the PortSwigger labs on your own app's weak spots and fix them", "جرّب معامل PortSwigger على نقاط الضعف في تطبيقك وصلّحها" ],
      ],
      certs: ["AWS Cloud Practitioner or Azure Fundamentals", "PortSwigger Burp Suite Certified Practitioner (security focus)"],
      resources: [
        ["PortSwigger Web Security Academy", "https://portswigger.net/web-security"],
        ["web.dev (performance and best practices)", "https://web.dev"],
        ["Docker documentation", "https://docs.docker.com/get-started/"],
      ],
    },
    {
      id: "pro",
      goal: ["Work as a developer: ship products and grow.", "تشتغل كمطور: تطلّع منتجات وتكبر."],
      skills: [
        [ "System design basics: scaling, queues, caching", "أساسيات تصميم الأنظمة: التوسع والطوابير والـ caching" ],
        [ "Code review, clean code and working in a team", "مراجعة الكود والكود النظيف والشغل في فريق" ],
        [ "Open source contribution", "المساهمة في المصادر المفتوحة" ],
        [ "Freelancing or interview preparation", "الفريلانس أو التحضير للمقابلات" ],
      ],
      projects: [
        [ "A real product with real users, even if small", "منتج حقيقي بمستخدمين حقيقيين حتى لو صغير" ],
        [ "A portfolio site with three case studies", "موقع بورتفوليو بـ 3 دراسات حالة" ],
      ],
      certs: ["Cloud or security certificates matching the job you want"],
      resources: [
        ["roadmap.sh Backend", "https://roadmap.sh/backend"],
        ["The Odin Project (full-stack paths)", "https://www.theodinproject.com"],
      ],
    },
  ],
};
