import type { Locale } from "@/i18n/config";

export const profile = {
  name: "Ahmed Haitham Harraz",
  github: "harraz63",
  linkedin: "https://www.linkedin.com/in/ahmed-harraz/",
  email: "aharraz63@gmail.com",
  phone: "+20 111 145 4364",
  resume: "/Ahmed-Harraz-CV.pdf",
};

const profileText = {
  en: {
    name: profile.name,
    location: "Cairo · Remote",
    availability: "Open to backend roles",
    role: "Software Engineer",
    specialty: "Backend Developer",
    // Shown under the role in the hero and in the page title.
    aiFocus: "AI-assisted development",
    // Text between ** markers is emphasized in the hero.
    intro:
      "I build backend systems that **verify payments**, **track orders in real time**, and **prevent double bookings**.",
    about:
      "I work on the parts of an application where timing matters. What happens if two guests try to book the same property, or a payment provider sends the same notification twice? At Penta-K, I use TypeScript, PostgreSQL, and Redis to handle cases like these.",
    contactIntro:
      "Have a project in mind, an engineering role to discuss, or a question about backend architecture? I’d love to hear from you.",
    languages: "Arabic (native) and English (professional working proficiency)",
  },
  ar: {
    name: "أحمد هيثم حراز",
    location: "القاهرة · عن بُعد",
    availability: "متاح للعمل في تطوير الخوادم",
    role: "مهندس برمجيات",
    specialty: "مطوّر برمجيات خلفية",
    aiFocus: "التطوير بمساعدة الذكاء الاصطناعي",
    intro:
      "أبني أنظمة **تتحقق من المدفوعات**، و**تتابع الطلبات لحظيًا**، و**تمنع الحجز المزدوج**.",
    about:
      "أعمل على أجزاء التطبيق التي يكون فيها التوقيت حاسمًا. ماذا يحدث لو حاول ضيفان حجز العقار نفسه في اللحظة نفسها، أو أرسلت بوابة الدفع الإشعار نفسه مرتين؟ في Penta-K أستخدم TypeScript وPostgreSQL وRedis للتعامل مع حالات كهذه.",
    contactIntro:
      "لديك مشروع، أو وظيفة هندسية تود مناقشتها، أو سؤال عن تصميم الأنظمة الخلفية؟ يسعدني أن أسمع منك.",
    languages: "العربية (اللغة الأم) والإنجليزية (إجادة مهنية)",
  },
} satisfies Record<Locale, unknown>;

export const getProfile = (locale: Locale) => ({
  ...profile,
  ...profileText[locale],
});

const toolItems = {
  languages: ["TypeScript", "JavaScript", "SQL"],
  backend: [
    "Node.js",
    "NestJS",
    "Express.js",
    "Fastify",
    "REST APIs",
    "GraphQL",
    "OpenAPI",
    "Swagger",
  ],
  databases: [
    "PostgreSQL",
    "Redis",
    "MongoDB",
    "MySQL",
    "Firebase",
    "TypeORM",
    "Prisma",
    "Mongoose",
  ],
  messaging: ["Socket.IO", "BullMQ", "WebSockets", "Event Emitters"],
  payments: ["Paymob", "Kashir", "OAuth2", "JWT"],
  frontend: ["Next.js", "React", "Tailwind CSS", "next-intl"],
  ai: ["Claude Code", "OpenCode", "ChatGPT", "DeepSeek"],
  delivery: [
    "Jest",
    "Prettier",
    "Git",
    "Postman",
    "Docker",
    "Docker Compose",
    "Jenkins",
  ],
};

const toolAreas: Record<Locale, Record<keyof typeof toolItems, string>> = {
  en: {
    languages: "Languages",
    backend: "Backend & APIs",
    databases: "Databases & ORMs",
    messaging: "Messaging & real-time",
    payments: "Payments & authentication",
    frontend: "Frontend",
    ai: "AI-assisted development",
    delivery: "Testing & delivery",
  },
  ar: {
    languages: "لغات البرمجة",
    backend: "الخوادم وواجهات البرمجة",
    databases: "قواعد البيانات وأدوات الربط",
    messaging: "الرسائل والاتصال اللحظي",
    payments: "المدفوعات والمصادقة",
    frontend: "الواجهات الأمامية",
    ai: "التطوير بمساعدة الذكاء الاصطناعي",
    delivery: "الاختبار والنشر",
  },
};

export const getTools = (locale: Locale) =>
  (Object.keys(toolItems) as (keyof typeof toolItems)[]).map((key) => ({
    area: toolAreas[locale][key],
    items: toolItems[key],
  }));

const skills: Record<Locale, { title: string; description: string }[]> = {
  en: [
    {
      title: "Backend architecture",
      description:
        "I use domain-driven design (DDD), SOLID principles, and Clean Architecture to keep business rules independent of databases and HTTP handlers.",
    },
    {
      title: "Concurrency & payments",
      description:
        "I use PostgreSQL row locks to allocate inventory and idempotent operations to handle retries. I also verify payment callbacks and reconcile transactions.",
    },
    {
      title: "Identity & access",
      description:
        "I build sign-in flows with JWT and OAuth 2.0, rotate refresh tokens, and enforce role-based permissions.",
    },
    {
      title: "Event-driven architecture (EDA)",
      description:
        "I use events to separate background tasks from incoming requests. BullMQ handles retries while Socket.IO delivers chat messages and live order updates.",
    },
    {
      title: "Code Review",
      description:
        "I review changes for edge cases, readability, and test coverage, especially where requests can fail or run concurrently.",
    },
    {
      title: "API Documentation",
      description:
        "I document request formats, responses, and error cases with OpenAPI and Swagger so frontend developers can integrate with the API.",
    },
    {
      title: "AI-assisted development",
      description:
        "I use AI coding assistants such as Claude Code, OpenCode, ChatGPT, and DeepSeek to explore unfamiliar code, draft tests, and speed up refactoring. I review every change myself and keep the decisions on design, security, and data integrity.",
    },
  ],
  ar: [
    {
      title: "تصميم الأنظمة الخلفية",
      description:
        "أستخدم التصميم الموجّه بالمجال (DDD) ومبادئ SOLID والعمارة النظيفة لأبقي قواعد العمل مستقلة عن قاعدة البيانات وعن طبقة HTTP.",
    },
    {
      title: "التزامن والمدفوعات",
      description:
        "أستخدم أقفال الصفوف في PostgreSQL لتخصيص المخزون، وعمليات Idempotent للتعامل مع إعادة المحاولة. كما أتحقق من إشعارات الدفع وأطابق المعاملات.",
    },
    {
      title: "الهوية والصلاحيات",
      description:
        "أبني مسارات تسجيل الدخول باستخدام JWT وOAuth 2.0، وأدوّر رموز التحديث، وأطبّق صلاحيات مبنية على الأدوار.",
    },
    {
      title: "المعمارية المبنية على الأحداث (EDA)",
      description:
        "أستخدم الأحداث لفصل المهام الخلفية عن الطلبات الواردة؛ يتولى BullMQ إعادة المحاولة بينما يوصل Socket.IO رسائل المحادثة وتحديثات الطلبات لحظيًا.",
    },
    {
      title: "مراجعة الكود",
      description:
        "أراجع التعديلات بحثًا عن الحالات الحدّية ووضوح الكود وتغطية الاختبارات، خاصةً حيث يمكن أن تفشل الطلبات أو تعمل بالتوازي.",
    },
    {
      title: "توثيق واجهات البرمجة",
      description:
        "أوثّق صيغ الطلبات والاستجابات وحالات الخطأ باستخدام OpenAPI وSwagger ليتمكن مطورو الواجهات من الربط مع الخدمة بسهولة.",
    },
    {
      title: "التطوير بمساعدة الذكاء الاصطناعي",
      description:
        "أستخدم مساعدات البرمجة بالذكاء الاصطناعي مثل Claude Code وOpenCode وChatGPT وDeepSeek لفهم الأكواد غير المألوفة، وكتابة مسودات الاختبارات، وتسريع إعادة الهيكلة. وأراجع كل تعديل بنفسي، وتبقى قرارات التصميم والأمان وسلامة البيانات مسؤوليتي.",
    },
  ],
};

export const getSkills = (locale: Locale) => skills[locale];

type Job = {
  organization: string;
  role: string;
  period: string;
  arrangement: string;
  details: string[];
};

const experience: Record<Locale, Job[]> = {
  en: [
    {
      organization: "Penta-K",
      role: "Software Engineer",
      period: "Jul 2026 – Present",
      arrangement: "On-site",
      details: [
        "Build backend services for Call99, QR QAR, and Mabeet, along with Mabeet’s Arabic and English booking website.",
        "Apply a shared NestJS architecture across products, including audit logs, feature flags, and localized responses.",
        "Set up a two-network Docker Compose environment for local development and refactored authentication flows.",
      ],
    },
  ],
  ar: [
    {
      organization: "Penta-K",
      role: "مهندس برمجيات",
      period: "يوليو 2026 – حتى الآن",
      arrangement: "من المقر",
      details: [
        "أبني الخدمات الخلفية لكل من Call99 وQR QAR وMabeet، إلى جانب موقع الحجز الخاص بـ Mabeet باللغتين العربية والإنجليزية.",
        "أطبّق معمارية NestJS موحّدة عبر المنتجات تشمل سجلات التدقيق والتحكم في تفعيل الميزات والاستجابات متعددة اللغات.",
        "أعددت بيئة Docker Compose بشبكتين للتطوير المحلي، وأعدت هيكلة مسارات المصادقة.",
      ],
    },
  ],
};

export const getExperience = (locale: Locale) => experience[locale];

type Study = { school: string; program: string; date: string; detail: string };

const education: Record<Locale, Study[]> = {
  en: [
    {
      school: "Tanta University",
      program: "B.Sc. in Computer Science",
      date: "Jun 2026",
      detail:
        "Faculty of Computers and Information. I graduated with a grade of Very Good and studied algorithms, data structures, databases, and object-oriented programming.",
    },
    {
      school: "Route Academy",
      program: "Backend Development Program",
      date: "2025",
      detail: "Backend development and REST API design.",
    },
    {
      school: "Coademy",
      program: "Competitive Programming Training",
      date: "Nov 2023",
      detail: "Problem solving, data structures, and algorithms.",
    },
  ],
  ar: [
    {
      school: "جامعة طنطا",
      program: "بكالوريوس علوم الحاسب",
      date: "يونيو 2026",
      detail:
        "كلية الحاسبات والمعلومات. تخرجت بتقدير جيد جدًا، ودرست الخوارزميات وهياكل البيانات وقواعد البيانات والبرمجة كائنية التوجه.",
    },
    {
      school: "Route Academy",
      program: "برنامج تطوير الأنظمة الخلفية",
      date: "2025",
      detail: "تطوير الأنظمة الخلفية وتصميم واجهات REST.",
    },
    {
      school: "Coademy",
      program: "تدريب البرمجة التنافسية",
      date: "نوفمبر 2023",
      detail: "حل المشكلات وهياكل البيانات والخوارزميات.",
    },
  ],
};

export const getEducation = (locale: Locale) => education[locale];

/**
 * Quotes from people you have worked with. The section stays hidden while
 * this list is empty. Only add quotes you have permission to publish.
 */
type Testimonial = {
  quote: Record<Locale, string>;
  name: string;
  title: Record<Locale, string>;
};

export const testimonials: Testimonial[] = [];
