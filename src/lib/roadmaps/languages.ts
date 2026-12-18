import type { Roadmap } from "./types";

export const python: Roadmap = {
  slug: "python",
  kind: "language",
  courseTrack: "programming",
  title: ["Python", "Python"],
  summary: [
    "The friendliest first language, used in automation, data, AI, web and security tools.",
    "أسهل لغة للبداية، بتُستخدم في الأتمتة والبيانات والـ AI والويب وأدوات الأمن.",
  ],
  audience: [
    "Beginners, and security or network people who want to automate their work.",
    "للمبتدئين، وناس الأمن والشبكات اللي عايزين يعملوا أتمتة لشغلهم.",
  ],
  months: 6,
  sources: [
    ["roadmap.sh Python", "https://roadmap.sh/python"],
    ["Python official tutorial", "https://docs.python.org/3/tutorial/"],
    ["Python Institute certification tracks", "https://pythoninstitute.org/certification-tracks"],
  ],
  stages: [
    {
      id: "zero",
      goal: ["Write your first programs.", "تكتب أول برامجك."],
      skills: [
        [ "Installing Python and running scripts", "تثبيت Python وتشغيل السكريبتات" ],
        [ "Variables, types, input and output", "المتغيرات والأنواع والإدخال والإخراج" ],
        [ "Conditions and loops", "الشروط والتكرار" ],
        [ "Functions", "الدوال" ],
      ],
      projects: [
        [ "A number-guessing game", "لعبة تخمين رقم" ],
        [ "A tip and bill calculator", "حاسبة بقشيش وفاتورة" ],
      ],
      certs: ["Python Institute PCEP"],
      resources: [
        ["CS50's Introduction to Programming with Python", "https://cs50.harvard.edu/python"],
        ["Automate the Boring Stuff with Python (free)", "https://automatetheboringstuff.com"],
      ],
    },
    {
      id: "foundation",
      goal: ["Handle data and files confidently.", "تتعامل مع البيانات والملفات بثقة."],
      skills: [
        [ "Lists, dictionaries, sets and tuples", "القوائم والقواميس والـ sets والـ tuples" ],
        [ "Files, JSON and CSV", "الملفات وJSON وCSV" ],
        [ "Errors and exceptions", "الأخطاء والاستثناءات" ],
        [ "Modules, pip and virtual environments", "الـ modules وpip والبيئات الافتراضية" ],
      ],
      projects: [
        [ "A contacts book saved to a JSON file", "دفتر عناوين محفوظ في ملف JSON" ],
        [ "A script that renames and sorts files in a folder", "سكريبت يغيّر أسماء الملفات ويرتبها في فولدر" ],
      ],
      certs: ["Python Institute PCAP (after intermediate topics)"],
      resources: [
        ["Real Python tutorials", "https://realpython.com"],
        ["Python official tutorial", "https://docs.python.org/3/tutorial/"],
      ],
    },
    {
      id: "intermediate",
      goal: ["Structure larger programs.", "تنظّم برامج أكبر."],
      skills: [
        [ "Object-oriented programming", "البرمجة الكائنية OOP" ],
        [ "Comprehensions, generators and decorators", "الـ comprehensions والـ generators والـ decorators" ],
        [ "Testing with pytest", "الاختبار بـ pytest" ],
        [ "HTTP requests and working with APIs", "طلبات HTTP والتعامل مع الـ APIs" ],
        [ "Git and code style (PEP 8)", "Git وأسلوب الكود (PEP 8)" ],
      ],
      projects: [
        [ "A command-line app with classes and tests", "تطبيق سطر أوامر بـ classes واختبارات" ],
        [ "A script that pulls data from a public API and reports it", "سكريبت يجيب بيانات من API عام ويعرضها" ],
      ],
      certs: ["Python Institute PCAP"],
      resources: [
        ["Python Institute free courses (Edube)", "https://pythoninstitute.org"],
        ["pytest documentation", "https://docs.pytest.org"],
      ],
    },
    {
      id: "advanced",
      goal: ["Pick a field and build in it.", "تختار مجال وتبني فيه."],
      skills: [
        [ "Web: Flask or FastAPI", "الويب: Flask أو FastAPI" ],
        [ "Data: pandas and Jupyter", "البيانات: pandas وJupyter" ],
        [ "Automation and security tooling: sockets, scapy, subprocess", "الأتمتة وأدوات الأمن: sockets وscapy وsubprocess" ],
        [ "Concurrency and async basics", "أساسيات التزامن وasync" ],
      ],
      projects: [
        [ "A REST API with FastAPI and a database", "REST API بـ FastAPI وقاعدة بيانات" ],
        [ "A port scanner or log analyzer for your lab", "ماسح بورتات أو محلل سجلات لمعملك" ],
      ],
      certs: ["Python Institute PCPP1 or a field certificate (PCAD, PCAS)"],
      resources: [
        ["FastAPI documentation", "https://fastapi.tiangolo.com"],
        ["roadmap.sh Python", "https://roadmap.sh/python"],
      ],
    },
    {
      id: "pro",
      goal: ["Write production-quality Python.", "تكتب Python بجودة الإنتاج."],
      skills: [
        [ "Packaging, type hints and static checks", "التغليف والـ type hints والفحص الثابت" ],
        [ "Logging, configuration and error handling in production", "السجلات والإعدادات ومعالجة الأخطاء في الإنتاج" ],
        [ "Docker and deployment", "Docker والنشر" ],
        [ "Open source contribution and interview practice", "المساهمة في المصادر المفتوحة والتحضير للمقابلات" ],
      ],
      projects: [
        [ "Publish a small package or tool on GitHub with a README and tests", "انشر مكتبة أو أداة صغيرة على GitHub بـ README واختبارات" ],
      ],
      certs: ["Python Institute PCPP1"],
      resources: [
        ["Python Packaging User Guide", "https://packaging.python.org"],
        ["Awesome Python", "https://github.com/vinta/awesome-python"],
      ],
    },
  ],
};

export const javascript: Roadmap = {
  slug: "javascript",
  kind: "language",
  courseTrack: "programming",
  title: ["JavaScript", "JavaScript"],
  summary: [
    "The language of the web: browsers, servers with Node.js, and apps with TypeScript.",
    "لغة الويب: المتصفحات والسيرفرات بـ Node.js والتطبيقات بـ TypeScript.",
  ],
  audience: [
    "Anyone who wants to build websites or web apps.",
    "أي حد عايز يبني مواقع أو تطبيقات ويب.",
  ],
  months: 6,
  sources: [
    ["roadmap.sh JavaScript", "https://roadmap.sh/javascript"],
    ["MDN JavaScript Guide", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"],
    ["javascript.info", "https://javascript.info"],
  ],
  stages: [
    {
      id: "zero",
      goal: ["Learn the core of the language.", "تتعلم أساس اللغة."],
      skills: [
        [ "Variables (let, const), types and operators", "المتغيرات (let وconst) والأنواع والعمليات" ],
        [ "Conditions, loops and functions", "الشروط والتكرار والدوال" ],
        [ "Arrays and objects", "المصفوفات والكائنات" ],
        [ "Running code in the browser console and Node.js", "تشغيل الكود في الـ console وNode.js" ],
      ],
      projects: [
        [ "A tip calculator", "حاسبة بقشيش" ],
        [ "A word-counter for pasted text", "عدّاد كلمات لنص" ],
      ],
      certs: [],
      resources: [
        ["javascript.info", "https://javascript.info"],
        ["freeCodeCamp JavaScript course", "https://www.freecodecamp.org"],
      ],
    },
    {
      id: "foundation",
      goal: ["Make web pages interactive.", "تخلي صفحات الويب تفاعلية."],
      skills: [
        [ "The DOM and events", "الـ DOM والأحداث" ],
        [ "Array methods: map, filter, reduce", "دوال المصفوفات map وfilter وreduce" ],
        [ "Modules, scope and closures", "الـ modules والـ scope والـ closures" ],
        [ "Debugging with browser dev tools", "التصحيح بأدوات المتصفح" ],
      ],
      projects: [
        [ "A to-do list and a quiz game", "قائمة مهام ولعبة أسئلة" ],
        [ "A page that fetches and displays data from an API", "صفحة تجيب بيانات من API وتعرضها" ],
      ],
      certs: ["freeCodeCamp JavaScript Algorithms and Data Structures"],
      resources: [
        ["Eloquent JavaScript (free book)", "https://eloquentjavascript.net"],
        ["MDN JavaScript Guide", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"],
      ],
    },
    {
      id: "intermediate",
      goal: ["Understand asynchronous JavaScript and use TypeScript.", "تفهم JavaScript غير المتزامن وتستخدم TypeScript."],
      skills: [
        [ "Promises, async/await and the event loop", "الـ Promises وasync/await والـ event loop" ],
        [ "TypeScript basics", "أساسيات TypeScript" ],
        [ "Node.js and npm", "Node.js وnpm" ],
        [ "Testing with Vitest or Jest", "الاختبار بـ Vitest أو Jest" ],
      ],
      projects: [
        [ "A REST API with Node.js and validation", "REST API بـ Node.js وتحقق من المدخلات" ],
        [ "Rewrite an earlier project in TypeScript", "أعد كتابة مشروع قديم بـ TypeScript" ],
      ],
      certs: [],
      resources: [
        ["TypeScript Handbook", "https://www.typescriptlang.org/docs/handbook/intro.html"],
        ["Node.js Learn", "https://nodejs.org/en/learn"],
      ],
    },
    {
      id: "advanced",
      goal: ["Build full applications.", "تبني تطبيقات كاملة."],
      skills: [
        [ "React and a framework such as Next.js", "React وframework مثل Next.js" ],
        [ "Databases from JavaScript (SQL and an ORM)", "قواعد البيانات من JavaScript (SQL وORM)" ],
        [ "Authentication and security basics: XSS, CSRF, input validation", "المصادقة وأساسيات الأمن: XSS وCSRF والتحقق من المدخلات" ],
        [ "Performance and bundling", "الأداء والـ bundling" ],
      ],
      projects: [
        [ "A full-stack app with login, database and deployment", "تطبيق full-stack بتسجيل دخول وقاعدة بيانات ونشر" ],
      ],
      certs: [],
      resources: [
        ["React documentation", "https://react.dev/learn"],
        ["Next.js Learn", "https://nextjs.org/learn"],
      ],
    },
    {
      id: "pro",
      goal: ["Work as a JavaScript developer.", "تشتغل كمطور JavaScript."],
      skills: [
        [ "Architecture, code review and clean code", "الهيكلة ومراجعة الكود والكود النظيف" ],
        [ "CI/CD and monitoring", "CI/CD والمراقبة" ],
        [ "Open source and interview practice", "المصادر المفتوحة والتحضير للمقابلات" ],
      ],
      projects: [
        [ "A portfolio with three deployed projects", "بورتفوليو بـ 3 مشاريع منشورة" ],
      ],
      certs: ["Cloud or developer certificates that match the job you want"],
      resources: [
        ["roadmap.sh JavaScript", "https://roadmap.sh/javascript"],
        ["The Odin Project", "https://www.theodinproject.com"],
      ],
    },
  ],
};

export const kotlin: Roadmap = {
  slug: "kotlin",
  kind: "language",
  courseTrack: "programming",
  title: ["Kotlin", "Kotlin"],
  summary: [
    "A modern language for Android and servers, with safe and short code.",
    "لغة حديثة للأندرويد والسيرفرات، كودها قصير وآمن.",
  ],
  audience: [
    "Android developers, and Java developers who want a modern language.",
    "مطوري Android، ومطوري Java اللي عايزين لغة حديثة.",
  ],
  months: 4,
  sources: [
    ["roadmap.sh Kotlin", "https://roadmap.sh/kotlin"],
    ["Kotlin documentation", "https://kotlinlang.org/docs/home.html"],
  ],
  stages: [
    {
      id: "zero",
      goal: ["Write simple Kotlin programs.", "تكتب برامج Kotlin بسيطة."],
      skills: [
        [ "val and var, types, string templates", "val وvar والأنواع والـ string templates" ],
        [ "Conditions with if and when", "الشروط بـ if وwhen" ],
        [ "Loops and functions", "التكرار والدوال" ],
      ],
      projects: [[ "A temperature converter and a number game", "محوّل درجات حرارة ولعبة أرقام" ]],
      certs: [],
      resources: [
        ["Kotlin Playground", "https://play.kotlinlang.org"],
        ["Kotlin Docs: Get started", "https://kotlinlang.org/docs/getting-started.html"],
      ],
    },
    {
      id: "foundation",
      goal: ["Model data and use collections.", "تنمذج البيانات وتستخدم المجموعات."],
      skills: [
        [ "Classes, data classes and objects", "الـ classes والـ data classes والـ objects" ],
        [ "Null safety", "الـ null safety" ],
        [ "Collections and lambdas (map, filter)", "المجموعات والـ lambdas (map وfilter)" ],
      ],
      projects: [[ "A library or inventory manager in the terminal", "مدير مكتبة أو مخزن في الـ terminal" ]],
      certs: [],
      resources: [["Kotlin Docs: Tour of Kotlin", "https://kotlinlang.org/docs/kotlin-tour-welcome.html"]],
    },
    {
      id: "intermediate",
      goal: ["Use idiomatic Kotlin.", "تستخدم Kotlin بالطريقة الصحيحة."],
      skills: [
        [ "Interfaces, sealed classes and generics", "الـ interfaces والـ sealed classes والـ generics" ],
        [ "Extension functions and scope functions", "دوال الإضافة والـ scope functions" ],
        [ "Coroutines and Flow", "الـ Coroutines وFlow" ],
        [ "Unit testing", "اختبار الوحدات" ],
      ],
      projects: [[ "A coroutine-based downloader that fetches data from an API", "برنامج تحميل بالـ coroutines يجيب بيانات من API" ]],
      certs: [],
      resources: [["Kotlin Docs: Coroutines guide", "https://kotlinlang.org/docs/coroutines-guide.html"]],
    },
    {
      id: "advanced",
      goal: ["Apply Kotlin to Android or the server.", "تطبّق Kotlin على Android أو السيرفر."],
      skills: [
        [ "Android with Jetpack Compose (see the Android roadmap)", "Android بـ Jetpack Compose (شوف رود ماب Android)" ],
        [ "Server-side Kotlin with Ktor", "Kotlin على السيرفر بـ Ktor" ],
        [ "Gradle basics", "أساسيات Gradle" ],
      ],
      projects: [[ "A small Android app or a Ktor REST API", "تطبيق Android صغير أو Ktor REST API" ]],
      certs: [],
      resources: [
        ["Ktor documentation", "https://ktor.io/docs/"],
        ["Android Developers courses", "https://developer.android.com/courses"],
      ],
    },
    {
      id: "pro",
      goal: ["Work as a Kotlin developer.", "تشتغل كمطور Kotlin."],
      skills: [
        [ "Kotlin Multiplatform basics", "أساسيات Kotlin Multiplatform" ],
        [ "Code review and clean architecture", "مراجعة الكود والهيكلة النظيفة" ],
        [ "Interview practice", "التحضير للمقابلات" ],
      ],
      projects: [[ "A published app or an open-source library", "تطبيق منشور أو مكتبة مفتوحة المصدر" ]],
      certs: [],
      resources: [["roadmap.sh Kotlin", "https://roadmap.sh/kotlin"]],
    },
  ],
};

export const cpp: Roadmap = {
  slug: "cpp",
  kind: "language",
  courseTrack: "programming",
  title: ["C++", "C++"],
  summary: [
    "A fast, low-level language used in systems, games, embedded devices and security tools. It teaches how computers really work.",
    "لغة سريعة ومنخفضة المستوى بتُستخدم في الأنظمة والألعاب والأجهزة المدمجة وأدوات الأمن، وبتعلمك إزاي الحاسب بيشتغل فعلاً.",
  ],
  audience: [
    "Students, embedded and systems developers, and security people who want to understand memory and binaries.",
    "الطلبة، ومطوري الأنظمة والأجهزة المدمجة، وناس الأمن اللي عايزين يفهموا الذاكرة والملفات التنفيذية.",
  ],
  months: 9,
  sources: [
    ["roadmap.sh C++", "https://roadmap.sh/cpp"],
    ["learncpp.com", "https://www.learncpp.com"],
    ["cppreference", "https://en.cppreference.com"],
    ["C++ Institute certifications", "https://cppinstitute.org/certification-exams"],
  ],
  stages: [
    {
      id: "zero",
      goal: ["Write and compile your first programs.", "تكتب وتترجم أول برامجك."],
      skills: [
        [ "Compiler setup and the build process", "تجهيز الـ compiler وعملية البناء" ],
        [ "Variables, types, input and output", "المتغيرات والأنواع والإدخال والإخراج" ],
        [ "Conditions, loops and functions", "الشروط والتكرار والدوال" ],
      ],
      projects: [
        [ "A calculator and a guessing game", "آلة حاسبة ولعبة تخمين" ],
      ],
      certs: ["C++ Institute CPE (entry level)"],
      resources: [
        ["learncpp.com (free, complete)", "https://www.learncpp.com"],
        ["CS50 (C and general programming)", "https://cs50.harvard.edu/x/"],
      ],
    },
    {
      id: "foundation",
      goal: ["Understand memory.", "تفهم الذاكرة."],
      skills: [
        [ "Arrays, strings and pointers", "المصفوفات والنصوص والـ pointers" ],
        [ "References and the stack versus the heap", "الـ references والـ stack مقابل الـ heap" ],
        [ "Structs and classes", "الـ structs والـ classes" ],
        [ "Debugging with a debugger (gdb or your IDE)", "التصحيح بالـ debugger (gdb أو الـ IDE)" ],
      ],
      projects: [
        [ "A text-based contact manager with structs", "مدير جهات اتصال نصي بالـ structs" ],
      ],
      certs: ["C++ Institute CPE"],
      resources: [["cppreference", "https://en.cppreference.com"]],
    },
    {
      id: "intermediate",
      goal: ["Write modern C++ safely.", "تكتب C++ حديث بأمان."],
      skills: [
        [ "RAII, smart pointers and move semantics", "RAII والـ smart pointers والـ move semantics" ],
        [ "The STL: vector, map, algorithms", "الـ STL: vector وmap والـ algorithms" ],
        [ "Inheritance, polymorphism and templates", "الوراثة وتعدد الأشكال والـ templates" ],
        [ "Build systems: CMake", "أنظمة البناء: CMake" ],
      ],
      projects: [
        [ "A small game or a data structure library with tests", "لعبة صغيرة أو مكتبة هياكل بيانات باختبارات" ],
      ],
      certs: ["C++ Institute CPA"],
      resources: [
        ["C++ Core Guidelines", "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"],
        ["Compiler Explorer", "https://godbolt.org"],
      ],
    },
    {
      id: "advanced",
      goal: ["Go into performance and systems.", "تدخل في الأداء والأنظمة."],
      skills: [
        [ "Concurrency: threads, mutexes, atomics", "التزامن: threads وmutexes وatomics" ],
        [ "Networking with sockets", "الشبكات بالـ sockets" ],
        [ "Memory safety: undefined behavior, sanitizers, common vulnerabilities", "أمان الذاكرة: undefined behavior وsanitizers والثغرات الشائعة" ],
        [ "Profiling and optimization", "الـ profiling والتحسين" ],
      ],
      projects: [
        [ "A multi-threaded TCP server or chat", "سيرفر TCP أو شات متعدد الـ threads" ],
      ],
      certs: ["C++ Institute CPP (after CPA)"],
      resources: [
        ["C++ Core Guidelines", "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"],
      ],
    },
    {
      id: "pro",
      goal: ["Work in systems, games or embedded.", "تشتغل في الأنظمة أو الألعاب أو الأجهزة المدمجة."],
      skills: [
        [ "Large codebases, code review and testing frameworks", "الكود الكبير ومراجعة الكود وأطر الاختبار" ],
        [ "A specialty: games (Unreal), embedded (microcontrollers), or security (reverse engineering)", "تخصص: ألعاب (Unreal) أو أجهزة مدمجة أو أمن (reverse engineering)" ],
        [ "Interview practice and open source", "التحضير للمقابلات والمصادر المفتوحة" ],
      ],
      projects: [
        [ "An open-source contribution or a polished project in your specialty", "مساهمة مفتوحة المصدر أو مشروع متقن في تخصصك" ],
      ],
      certs: ["C++ Institute CPP"],
      resources: [["roadmap.sh C++", "https://roadmap.sh/cpp"]],
    },
  ],
};
