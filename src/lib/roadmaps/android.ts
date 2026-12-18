import type { Roadmap } from "./types";

export const android: Roadmap = {
  slug: "android",
  kind: "track",
  courseTrack: "android",
  title: ["Android Development", "تطوير تطبيقات Android"],
  summary: [
    "Kotlin first, then modern Android with Jetpack Compose, data, networking, testing and publishing on Google Play.",
    "تبدأ بـ Kotlin، وبعدها Android الحديث بـ Jetpack Compose والبيانات والشبكة والاختبار والنشر على Google Play.",
  ],
  audience: [
    "Beginners who want to build phone apps, and web developers moving to mobile.",
    "للمبتدئين اللي عايزين يبنوا تطبيقات موبايل، ومطوري الويب اللي بينتقلوا للموبايل.",
  ],
  months: 10,
  sources: [
    ["roadmap.sh Android", "https://roadmap.sh/android"],
    ["Android Developers: courses and training", "https://developer.android.com/courses"],
    ["Kotlin documentation", "https://kotlinlang.org/docs/home.html"],
  ],
  stages: [
    {
      id: "zero",
      goal: ["Learn to program with Kotlin.", "تتعلم البرمجة بـ Kotlin."],
      skills: [
        [ "Kotlin: variables, functions, conditions, loops", "Kotlin: المتغيرات والدوال والشروط والتكرار" ],
        [ "Collections, null safety and lambdas", "المجموعات والـ null safety والـ lambdas" ],
        [ "Classes, objects and interfaces", "الـ classes والـ objects والـ interfaces" ],
        [ "Using Android Studio", "استخدام Android Studio" ],
      ],
      projects: [
        [ "A command-line quiz or calculator in Kotlin", "اختبار أو آلة حاسبة بـ Kotlin في الـ terminal" ],
        [ "A small bank-account model with classes", "نموذج حساب بنكي صغير بالـ classes" ],
      ],
      certs: [],
      resources: [
        ["Kotlin Koans and Kotlin Playground", "https://play.kotlinlang.org"],
        ["Android Developers: Android Basics with Compose", "https://developer.android.com/courses/android-basics-compose/course"],
        ["roadmap.sh Kotlin", "https://roadmap.sh/kotlin"],
      ],
    },
    {
      id: "foundation",
      goal: ["Build your first screens with Jetpack Compose.", "تبني أول شاشات بـ Jetpack Compose."],
      skills: [
        [ "Composables, layouts, state and recomposition", "الـ Composables والـ layouts والـ state وإعادة التركيب" ],
        [ "Navigation between screens", "التنقل بين الشاشات" ],
        [ "Material 3 design and themes", "تصميم Material 3 والثيمات" ],
        [ "Activity lifecycle and permissions", "دورة حياة الـ Activity والأذونات" ],
      ],
      projects: [
        [ "A notes app with a list screen and an edit screen", "تطبيق ملاحظات بشاشة قائمة وشاشة تعديل" ],
        [ "A unit converter with a clean Material 3 design", "محوّل وحدات بتصميم Material 3 نظيف" ],
      ],
      certs: [],
      resources: [
        ["Android Developers: Jetpack Compose course", "https://developer.android.com/courses/jetpack-compose/course"],
        ["Compose samples on GitHub", "https://github.com/android/compose-samples"],
      ],
    },
    {
      id: "intermediate",
      goal: ["Build real apps with data, networking and good architecture.", "تبني تطبيقات حقيقية بالبيانات والشبكة وهيكلة سليمة."],
      skills: [
        [ "ViewModel, StateFlow and the recommended app architecture", "الـ ViewModel وStateFlow وهيكلة التطبيق الموصى بها" ],
        [ "Room database and DataStore", "قاعدة Room وDataStore" ],
        [ "Networking with Retrofit or Ktor and JSON", "الشبكة بـ Retrofit أو Ktor وJSON" ],
        [ "Coroutines and Flow", "الـ Coroutines وFlow" ],
        [ "Dependency injection with Hilt", "حقن الاعتمادات بـ Hilt" ],
      ],
      projects: [
        [ "A news or recipes app that works offline", "تطبيق أخبار أو وصفات بيشتغل من غير نت" ],
        [ "A habit tracker with a database and reminders", "متتبع عادات بقاعدة بيانات وتنبيهات" ],
      ],
      certs: [],
      resources: [
        ["Android Developers: Architecture guide", "https://developer.android.com/topic/architecture"],
        ["Android Developers: Advanced Android in Kotlin", "https://developer.android.com/courses"],
      ],
    },
    {
      id: "advanced",
      goal: ["Make apps fast, tested, secure and ready to publish.", "تخلّي التطبيقات سريعة ومختبرة وآمنة وجاهزة للنشر."],
      skills: [
        [ "Testing: unit, UI tests and Compose testing", "الاختبار: unit وUI وCompose testing" ],
        [ "Background work with WorkManager and notifications", "الشغل في الخلفية بـ WorkManager والإشعارات" ],
        [ "App security: secure storage, Keystore, biometric login, network security", "أمن التطبيق: التخزين الآمن وKeystore وبصمة الدخول وأمن الشبكة" ],
        [ "Performance and profiling", "الأداء والـ profiling" ],
        [ "Firebase or a custom backend (auth, database, push)", "Firebase أو backend خاص (مصادقة وقاعدة بيانات وpush)" ],
      ],
      projects: [
        [ "A secure vault or password app with biometric unlock", "تطبيق خزنة أو كلمات مرور بفتح بالبصمة" ],
        [ "Add CI that runs tests on every commit", "ضيف CI بيشغّل الاختبارات مع كل commit" ],
      ],
      certs: [],
      resources: [
        ["Android Developers: Testing", "https://developer.android.com/training/testing"],
        ["OWASP Mobile Application Security (MASVS)", "https://mas.owasp.org"],
      ],
    },
    {
      id: "pro",
      goal: ["Publish, grow and work as an Android developer.", "تنشر وتكبر وتشتغل كمطور Android."],
      skills: [
        [ "Publishing on Google Play: signing, app bundles, store listing", "النشر على Google Play: التوقيع وapp bundles وصفحة المتجر" ],
        [ "Kotlin Multiplatform basics", "أساسيات Kotlin Multiplatform" ],
        [ "Code review, Git workflow and working in a team", "مراجعة الكود وGit والشغل في فريق" ],
        [ "Interview preparation: Kotlin, coroutines, architecture, Compose", "التحضير للمقابلات: Kotlin وcoroutines والهيكلة وCompose" ],
      ],
      projects: [
        [ "Publish one app on Google Play", "انشر تطبيق واحد على Google Play" ],
        [ "A portfolio with two polished apps and their source code", "بورتفوليو بتطبيقين متقنين وكودهم" ],
      ],
      certs: ["Note: the Google Associate Android Developer exam is retired. Published apps and a portfolio are the best proof of skill."],
      resources: [
        ["Android Developers: publish your app", "https://developer.android.com/studio/publish"],
        ["roadmap.sh Android", "https://roadmap.sh/android"],
      ],
    },
  ],
};
