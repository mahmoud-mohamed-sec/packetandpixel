import type { Roadmap } from "./types";

export const ai: Roadmap = {
  slug: "ai-ml",
  kind: "track",
  courseTrack: "ai",
  title: ["AI and Machine Learning", "الذكاء الاصطناعي وتعلم الآلة"],
  summary: [
    "Python and math, classic machine learning, deep learning, then modern AI: language models, building AI apps and deploying them.",
    "Python والرياضيات، وتعلم الآلة الكلاسيكي، والتعلم العميق، وبعدها الـ AI الحديث: النماذج اللغوية وبناء تطبيقات AI ونشرها.",
  ],
  audience: [
    "Beginners curious about AI, developers who want to build AI features, and students aiming for data or ML roles.",
    "للمبتدئين الفضوليين تجاه الـ AI، والمطورين اللي عايزين يبنوا مميزات AI، والطلبة اللي هدفهم وظائف بيانات أو ML.",
  ],
  months: 14,
  sources: [
    ["roadmap.sh AI and Data Scientist", "https://roadmap.sh/ai-data-scientist"],
    ["roadmap.sh AI Engineer", "https://roadmap.sh/ai-engineer"],
    ["roadmap.sh Machine Learning", "https://roadmap.sh/machine-learning"],
  ],
  stages: [
    {
      id: "zero",
      goal: ["Learn Python and the basic math behind AI.", "تتعلم Python والرياضيات الأساسية وراء الـ AI."],
      skills: [
        [ "Python basics: variables, functions, lists, dictionaries", "أساسيات Python: المتغيرات والدوال والقوائم والقواميس" ],
        [ "Basic statistics: mean, variance, probability", "إحصاء أساسي: المتوسط والتباين والاحتمالات" ],
        [ "Linear algebra: vectors and matrices (intuition first)", "الجبر الخطي: المتجهات والمصفوفات (الفكرة الأول)" ],
        [ "What AI, machine learning and deep learning mean", "يعني إيه AI وتعلم آلة وتعلم عميق" ],
      ],
      projects: [
        [ "Analyze a small CSV file with plain Python", "حلل ملف CSV صغير بـ Python عادي" ],
        [ "Explain in one page how a spam filter could learn", "اشرح في صفحة إزاي فلتر السبام ممكن يتعلم" ],
      ],
      certs: ["Python Institute PCEP"],
      resources: [
        ["CS50's Introduction to Programming with Python", "https://cs50.harvard.edu/python"],
        ["Kaggle Learn: Python", "https://www.kaggle.com/learn"],
        ["3Blue1Brown: Essence of Linear Algebra (YouTube)", "https://www.youtube.com/@3blue1brown"],
      ],
    },
    {
      id: "foundation",
      goal: ["Work with data using the standard Python tools.", "تشتغل مع البيانات بأدوات Python القياسية."],
      skills: [
        [ "NumPy and pandas for data handling", "NumPy وpandas للتعامل مع البيانات" ],
        [ "Data cleaning and exploratory analysis", "تنظيف البيانات والتحليل الاستكشافي" ],
        [ "Charts with Matplotlib", "الرسومات بـ Matplotlib" ],
        [ "SQL for data", "SQL للبيانات" ],
      ],
      projects: [
        [ "An exploratory analysis of a public dataset with a written conclusion", "تحليل استكشافي لبيانات عامة مع خلاصة مكتوبة" ],
        [ "A Jupyter notebook published on GitHub", "نوتبوك Jupyter منشور على GitHub" ],
      ],
      certs: ["Python Institute PCED (entry-level data analyst)"],
      resources: [
        ["Kaggle Learn: Pandas, Data Visualization, SQL", "https://www.kaggle.com/learn"],
        ["Python Data Science Handbook (free online)", "https://jakevdp.github.io/PythonDataScienceHandbook/"],
      ],
    },
    {
      id: "intermediate",
      goal: ["Understand and build classic machine learning models.", "تفهم وتبني نماذج تعلم الآلة الكلاسيكية."],
      skills: [
        [ "Supervised learning: regression, classification, trees, ensembles", "التعلم الموجّه: الانحدار والتصنيف والأشجار والـ ensembles" ],
        [ "Unsupervised learning: clustering and dimensionality reduction", "التعلم غير الموجّه: التجميع وتقليل الأبعاد" ],
        [ "Evaluation: train/test split, cross-validation, metrics, overfitting", "التقييم: تقسيم البيانات والـ cross-validation والمقاييس والـ overfitting" ],
        [ "scikit-learn and feature engineering", "scikit-learn وهندسة الخصائص" ],
      ],
      projects: [
        [ "Predict prices or churn on a Kaggle dataset and compare three models", "توقع أسعار أو فقدان عملاء من داتا Kaggle وقارن 3 نماذج" ],
        [ "A Kaggle competition entry for beginners", "مشاركة في مسابقة Kaggle للمبتدئين" ],
      ],
      certs: ["Python Institute PCAD", "Microsoft Azure AI Fundamentals"],
      resources: [
        ["Google Machine Learning Crash Course", "https://developers.google.com/machine-learning/crash-course"],
        ["Andrew Ng: Machine Learning Specialization (Coursera)", "https://www.coursera.org/specializations/machine-learning-introduction"],
        ["Kaggle Learn: Intro and Intermediate ML", "https://www.kaggle.com/learn"],
      ],
    },
    {
      id: "advanced",
      goal: ["Go deep with neural networks and modern language models.", "تتعمق في الشبكات العصبية والنماذج اللغوية الحديثة."],
      skills: [
        [ "Neural networks with PyTorch", "الشبكات العصبية بـ PyTorch" ],
        [ "Computer vision and sequence models basics", "أساسيات الرؤية الحاسوبية ونماذج التسلسل" ],
        [ "Transformers and large language models", "الـ Transformers والنماذج اللغوية الكبيرة" ],
        [ "Using pretrained models and fine-tuning (Hugging Face)", "استخدام النماذج الجاهزة والـ fine-tuning (Hugging Face)" ],
        [ "Prompting, evaluation and the limits of AI", "كتابة الـ prompts والتقييم وحدود الـ AI" ],
      ],
      projects: [
        [ "Train an image classifier and publish a demo", "درّب مصنّف صور وانشر نسخة تجريبية" ],
        [ "Fine-tune a small language model on your own data", "اعمل fine-tune لنموذج لغوي صغير على بياناتك" ],
      ],
      certs: ["Python Institute PCEI (entry-level AI engineer)", "DeepLearning.AI specializations (Coursera)"],
      resources: [
        ["fast.ai Practical Deep Learning (free)", "https://course.fast.ai"],
        ["Hugging Face Learn (free courses)", "https://huggingface.co/learn"],
        ["CS50's Introduction to AI with Python", "https://cs50.harvard.edu/ai"],
      ],
    },
    {
      id: "pro",
      goal: ["Build and run AI products responsibly.", "تبني وتشغّل منتجات AI بمسؤولية."],
      skills: [
        [ "AI applications: retrieval (RAG), tool use and agents with APIs", "تطبيقات AI: الاسترجاع (RAG) واستخدام الأدوات والـ agents عبر APIs" ],
        [ "MLOps: versioning, deployment, monitoring and cost", "MLOps: الإصدارات والنشر والمراقبة والتكلفة" ],
        [ "AI security and safety: prompt injection, data leakage, bias", "أمن وسلامة الـ AI: prompt injection وتسريب البيانات والتحيز" ],
        [ "Cloud ML services (AWS, Azure, Google Cloud)", "خدمات ML السحابية (AWS وAzure وGoogle Cloud)" ],
      ],
      projects: [
        [ "An AI assistant over your own documents with sources and tests", "مساعد AI على مستنداتك بمصادر واختبارات" ],
        [ "Deploy a model behind an API with monitoring", "انشر نموذج خلف API مع مراقبة" ],
      ],
      certs: ["AWS Certified Machine Learning Engineer Associate or AI Practitioner", "Google Cloud Professional Machine Learning Engineer"],
      resources: [
        ["roadmap.sh AI Engineer", "https://roadmap.sh/ai-engineer"],
        ["OWASP Top 10 for LLM Applications", "https://genai.owasp.org"],
        ["Anthropic and OpenAI developer docs", "https://docs.claude.com"],
      ],
    },
  ],
};
