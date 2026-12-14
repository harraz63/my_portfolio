import {
  BookOpen,
  CarFront,
  CirclePlay,
  CloudUpload,
  CreditCard,
  Database,
  Film,
  GraduationCap,
  House,
  ListVideo,
  QrCode,
  Server,
  type LucideIcon,
} from "lucide-react";
import type { Locale } from "@/i18n/config";

type Localized<T = string> = Record<Locale, T>;

type Screenshot = {
  src: string;
  alt: Localized;
  width: number;
  height: number;
  label?: Localized;
};

/** How the project page illustrates the project. */
export type ProjectMedia =
  | { kind: "phones"; images: Screenshot[] }
  | { kind: "tabs"; images: Screenshot[] }
  | { kind: "browser"; url: string; image: Screenshot }
  | { kind: "sticker-allocation" };

type ProjectText = {
  context: string;
  highlight: string;
  summary: string;
  flow: {
    title: string;
    description: string;
    steps: { name: string; detail: string }[];
  };
  sections: { heading: string; text: string }[];
  /**
   * Measurable results, such as volumes, timings, or incidents avoided. The
   * "Results" block appears on the project page only when this has items.
   */
  outcomes?: string[];
};

type ProjectSource = {
  slug: string;
  title: Localized;
  icon: LucideIcon;
  iconStyle: { backgroundColor: string; color: string };
  stack: string[];
  flowIcons: LucideIcon[];
  media: ProjectMedia;
  links?: { label: Localized; href: string }[];
  /** A public repository that demonstrates the technique, if any. */
  repo?: string;
  text: Localized<ProjectText>;
};

const sources: ProjectSource[] = [
  {
    slug: "mabeet",
    title: { en: "Mabeet", ar: "Mabeet" },
    icon: House,
    iconStyle: { backgroundColor: "#fff0e8", color: "#c6460e" },
    stack: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "TypeScript",
      "OpenAPI",
    ],
    flowIcons: [House, Server, Database, BookOpen],
    media: {
      kind: "tabs",
      images: [
        {
          label: { en: "Home", ar: "الرئيسية" },
          src: "/mabeet-main.webp",
          alt: {
            en: "Mabeet search and accommodation categories in Arabic",
            ar: "البحث وفئات الإقامة في Mabeet",
          },
          width: 1366,
          height: 828,
        },
        {
          label: { en: "Stays", ar: "الإقامات" },
          src: "/mabeet-stays.webp",
          alt: {
            en: "City and coastal stays with prices and guest capacities",
            ar: "إقامات في المدن والساحل مع الأسعار وعدد الضيوف",
          },
          width: 1366,
          height: 828,
        },
        {
          label: { en: "Property", ar: "العقار" },
          src: "/mabeet-detail.webp",
          alt: {
            en: "Cairo property photos, amenities and booking options",
            ar: "صور عقار في القاهرة ومرافقه وخيارات الحجز",
          },
          width: 1366,
          height: 828,
        },
      ],
    },
    text: {
      en: {
        context: "Penta-K · Property booking",
        highlight:
          "I built a bilingual booking site and helped prevent double bookings when two guests request the same property.",
        summary:
          "I built a bilingual booking website and worked on the inventory controls that prevent two guests from reserving the same property.",
        flow: {
          title: "Booking a property",
          description:
            "Concurrent requests need a consistent view of the available inventory.",
          steps: [
            { name: "Property", detail: "Guest selects dates" },
            { name: "Booking API", detail: "Checks availability" },
            { name: "PostgreSQL", detail: "Locks inventory rows" },
            { name: "Reservation", detail: "Records the booking" },
          ],
        },
        sections: [
          {
            heading: "From map search to checkout",
            text: "Guests can find properties on a map, check out, manage bookings, and use chat in Arabic or English. I built the customer website in Next.js and used an OpenAPI-based TypeScript client to keep requests and responses consistent with the backend.",
          },
          {
            heading: "Two guests, one property",
            text: "A search result can be out of date by the time a guest reaches checkout. I contributed to booking logic that locks inventory rows while a reservation is being made. Idempotent requests let guests retry without creating a second booking.",
          },
          {
            heading: "Connecting the website to the API",
            text: "The customer website needs to remember who is signed in across search, checkout, bookings, and chat. I used encrypted sessions backed by Redis to keep that state on the server.",
          },
        ],
      },
      ar: {
        context: "Penta-K · حجز العقارات",
        highlight:
          "بنيت موقع حجز ثنائي اللغة، وساهمت في منع الحجز المزدوج عندما يطلب ضيفان العقار نفسه.",
        summary:
          "بنيت موقع حجز ثنائي اللغة، وعملت على ضوابط المخزون التي تمنع ضيفين من حجز العقار نفسه.",
        flow: {
          title: "حجز عقار",
          description: "الطلبات المتزامنة تحتاج إلى رؤية متسقة للمخزون المتاح.",
          steps: [
            { name: "العقار", detail: "يختار الضيف التواريخ" },
            { name: "Booking API", detail: "يتحقق من التوفر" },
            { name: "PostgreSQL", detail: "يقفل صفوف المخزون" },
            { name: "الحجز", detail: "يسجّل الحجز" },
          ],
        },
        sections: [
          {
            heading: "من البحث على الخريطة إلى الدفع",
            text: "يستطيع الضيوف إيجاد العقارات على الخريطة، وإتمام الدفع، وإدارة حجوزاتهم، والمحادثة بالعربية أو الإنجليزية. بنيت موقع العملاء باستخدام Next.js، واستخدمت عميلًا بلغة TypeScript مولّدًا من OpenAPI ليبقى شكل الطلبات والاستجابات متوافقًا مع الخادم.",
          },
          {
            heading: "ضيفان وعقار واحد",
            text: "قد تصبح نتيجة البحث قديمة عندما يصل الضيف إلى صفحة الدفع. ساهمت في منطق الحجز الذي يقفل صفوف المخزون أثناء إنشاء الحجز، ويتيح مفتاح فريد لكل طلب إعادة المحاولة دون تكرار الحجز.",
          },
          {
            heading: "ربط الموقع بواجهة البرمجة",
            text: "يحتاج موقع العملاء إلى تذكّر المستخدم المسجّل عبر البحث والدفع والحجوزات والمحادثة، فاستخدمت جلسات مشفّرة مخزّنة في Redis لإبقاء هذه الحالة على الخادم.",
          },
        ],
      },
    },
  },
  {
    slug: "qr-qar",
    title: { en: "QR QAR", ar: "QR QAR" },
    icon: QrCode,
    iconStyle: { backgroundColor: "#ebf0fe", color: "#3553a5" },
    stack: ["NestJS", "PostgreSQL", "TypeScript", "Redis"],
    flowIcons: [QrCode, Server, Database, BookOpen],
    media: { kind: "sticker-allocation" },
    text: {
      en: {
        context: "Penta-K · Vehicle QR platform",
        highlight:
          "I used PostgreSQL row locks to keep simultaneous orders from claiming the same QR sticker.",
        summary:
          "I contributed to a 26-module backend that manages QR sticker inventory, subscriptions, checkout, and commission wallets.",
        flow: {
          title: "Sticker allocation",
          description:
            "A second order skips locked rows and reserves another available sticker.",
          steps: [
            { name: "Sticker order", detail: "Requests inventory" },
            { name: "NestJS", detail: "Starts allocation" },
            { name: "PostgreSQL", detail: "Skips locked rows" },
            { name: "Reservation", detail: "Assigns a sticker" },
          ],
        },
        sections: [
          {
            heading: "Allocating stickers concurrently",
            text: "Two orders can request inventory at the same time. I used PostgreSQL’s FOR UPDATE SKIP LOCKED to reserve available rows while skipping ones another transaction was already processing. That lets the second order use a different sticker instead of waiting for the first one.",
          },
          {
            heading: "Sharing work between workers",
            text: "I applied the same locking pattern to background jobs. A worker selects and locks a job, while other workers skip that row and look for the next available task.",
          },
          {
            heading: "Organizing 26 modules",
            text: "The platform keeps inventory, subscriptions, checkout, and commission wallets in a single application. I worked within the team’s modular architecture, using separate layers for business rules and infrastructure.",
          },
        ],
      },
      ar: {
        context: "Penta-K · منصة QR للمركبات",
        highlight:
          "استخدمت أقفال الصفوف في PostgreSQL لمنع الطلبات المتزامنة من حجز ملصق QR نفسه.",
        summary:
          "ساهمت في بناء نظام خلفي مكوّن من 26 وحدة يدير مخزون ملصقات QR والاشتراكات والدفع ومحافظ العمولات.",
        flow: {
          title: "تخصيص الملصقات",
          description:
            "الطلب الثاني يتخطى الصفوف المقفلة ويحجز ملصقًا آخر متاحًا.",
          steps: [
            { name: "طلب ملصق", detail: "يطلب من المخزون" },
            { name: "NestJS", detail: "يبدأ التخصيص" },
            { name: "PostgreSQL", detail: "يتخطى الصفوف المقفلة" },
            { name: "الحجز", detail: "يخصّص ملصقًا" },
          ],
        },
        sections: [
          {
            heading: "تخصيص الملصقات بالتوازي",
            text: "قد يطلب طلبان المخزون في اللحظة نفسها. استخدمت FOR UPDATE SKIP LOCKED في PostgreSQL لحجز الصفوف المتاحة مع تخطي الصفوف التي تعالجها معاملة أخرى، فيحصل الطلب الثاني على ملصق مختلف بدلًا من انتظار الأول.",
          },
          {
            heading: "توزيع المهام الخلفية",
            text: "طبّقت نمط القفل نفسه على المهام الخلفية: تختار إحدى عمليات المعالجة مهمة وتقفلها، بينما تتخطى العمليات الأخرى هذا الصف وتبحث عن المهمة المتاحة التالية.",
          },
          {
            heading: "تنظيم 26 وحدة",
            text: "تجمع المنصة المخزون والاشتراكات والدفع ومحافظ العمولات في تطبيق واحد. عملت ضمن المعمارية المعيارية للفريق مع فصل طبقة قواعد العمل عن طبقة البنية التحتية.",
          },
        ],
      },
    },
  },
  {
    slug: "call99",
    title: { en: "Call99", ar: "Call99" },
    icon: CarFront,
    iconStyle: { backgroundColor: "#e1f5ef", color: "#19715d" },
    stack: ["NestJS", "Paymob", "BullMQ", "Socket.IO", "Redis", "TypeScript"],
    flowIcons: [CarFront, CreditCard, Server, Database],
    media: {
      kind: "phones",
      images: [
        {
          src: "/call99-home.webp",
          alt: {
            en: "Call99 service search and categories",
            ar: "البحث عن الخدمات وفئاتها في Call99",
          },
          width: 642,
          height: 1440,
        },
        {
          src: "/call99-map.webp",
          alt: {
            en: "Call99 map of nearby service providers",
            ar: "خريطة مقدمي الخدمة القريبين في Call99",
          },
          width: 642,
          height: 1440,
        },
        {
          src: "/call99-dashboard.webp",
          alt: {
            en: "Call99 provider earnings dashboard",
            ar: "لوحة أرباح مقدم الخدمة في Call99",
          },
          width: 600,
          height: 1300,
        },
      ],
    },
    links: [
      {
        label: { en: "Google Play", ar: "Google Play" },
        href: "https://play.google.com/store/apps/details?id=com.penta.call99",
      },
      {
        label: { en: "App Store", ar: "App Store" },
        href: "https://apps.apple.com/us/app/call99/id6808674979",
      },
    ],
    text: {
      en: {
        context: "Penta-K · Automotive services",
        highlight:
          "I built payment verification, refunds, and live tracking for an automotive marketplace.",
        summary:
          "I built payment workflows, background jobs, live tracking, and chat for an automotive services marketplace.",
        flow: {
          title: "Payment verification",
          description:
            "The service checks the callback signature before accepting the payment update.",
          steps: [
            { name: "Checkout", detail: "Customer pays" },
            { name: "Paymob", detail: "Sends a callback" },
            { name: "NestJS", detail: "Verifies the HMAC" },
            { name: "Payment record", detail: "Updates status" },
          ],
        },
        sections: [
          {
            heading: "Verifying payments",
            text: "I used HMAC signatures to verify callbacks from Paymob. I also implemented refunds and reconciliation so the marketplace could check its payment records against the provider’s transactions.",
          },
          {
            heading: "Working through interruptions",
            text: "I built BullMQ workers with retries for tasks that can run outside a request. Live tracking and chat have a different constraint. Customers need to see updates as they happen, so I used real-time connections for those features.",
          },
          {
            heading: "Controlling access",
            text: "I implemented one-time passcodes and refresh-token rotation. Role-based permissions determine which operations an authenticated user can perform.",
          },
        ],
      },
      ar: {
        context: "Penta-K · خدمات السيارات",
        highlight:
          "بنيت التحقق من المدفوعات والاسترداد والتتبع اللحظي لمنصة خدمات سيارات.",
        summary:
          "بنيت مسارات الدفع والمهام الخلفية والتتبع اللحظي والمحادثة لمنصة خدمات سيارات.",
        flow: {
          title: "التحقق من الدفع",
          description:
            "تتحقق الخدمة من توقيع الإشعار قبل قبول تحديث حالة الدفع.",
          steps: [
            { name: "الدفع", detail: "يدفع العميل" },
            { name: "Paymob", detail: "يرسل إشعارًا" },
            { name: "NestJS", detail: "يتحقق من توقيع HMAC" },
            { name: "سجل الدفع", detail: "يحدّث الحالة" },
          ],
        },
        sections: [
          {
            heading: "التحقق من المدفوعات",
            text: "استخدمت توقيعات HMAC للتحقق من الإشعارات القادمة من Paymob، ونفّذت الاسترداد والمطابقة لتتمكن المنصة من مقارنة سجلات الدفع لديها بمعاملات مزوّد الدفع.",
          },
          {
            heading: "الاستمرار رغم الانقطاعات",
            text: "بنيت BullMQ Workers مع إعادة المحاولة للمهام التي يمكن تنفيذها خارج الطلب. أما التتبع اللحظي والمحادثة فلهما قيد مختلف؛ يحتاج العملاء إلى رؤية التحديثات فور حدوثها، لذا استخدمت اتصالات لحظية لهذه الميزات.",
          },
          {
            heading: "التحكم في الصلاحيات",
            text: "نفّذت رموز التحقق لمرة واحدة (OTP) وتدوير رموز التحديث، وتحدد الصلاحيات المبنية على الأدوار العمليات المسموح بها لكل مستخدم.",
          },
        ],
      },
    },
  },
  {
    slug: "kfs-edu",
    title: {
      en: "Kafr El Sheikh Education Platform",
      ar: "منصة كفر الشيخ التعليمية",
    },
    icon: GraduationCap,
    iconStyle: { backgroundColor: "#f1edfc", color: "#7042ad" },
    stack: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "FFmpeg",
      "BullMQ",
      "Google OAuth",
    ],
    flowIcons: [CloudUpload, Server, ListVideo, Film, CirclePlay],
    media: {
      kind: "browser",
      url: "kfs-edu.penta-k.com",
      image: {
        src: "/kfs-edu.webp",
        alt: {
          en: "Arabic course and exam dashboard on the Kafr El Sheikh education platform",
          ar: "لوحة الكورسات والامتحانات في منصة كفر الشيخ التعليمية",
        },
        width: 1536,
        height: 790,
      },
    },
    links: [
      {
        label: { en: "Visit website", ar: "زيارة الموقع" },
        href: "https://kfs-edu.penta-k.com/",
      },
    ],
    text: {
      en: {
        context: "Penta-K · Online learning",
        highlight:
          "I moved video processing to background workers so teachers can finish uploading without waiting for conversion.",
        summary:
          "I built an education backend that processes lesson videos in the background and controls access to private course material.",
        flow: {
          title: "Lesson video processing",
          description:
            "Teachers can finish an upload while the video converts in the background.",
          steps: [
            { name: "Upload", detail: "Teacher sends a video" },
            { name: "Express API", detail: "Creates a job" },
            { name: "BullMQ", detail: "Queues the job" },
            { name: "FFmpeg", detail: "Converts the video" },
            { name: "Playback", detail: "Student streams it" },
          ],
        },
        sections: [
          {
            heading: "Processing video outside the request",
            text: "Processing a lesson video can take longer than the upload itself. I used BullMQ to queue the work and FFmpeg to process it asynchronously, so the teacher’s upload request doesn’t have to wait for conversion.",
          },
          {
            heading: "Delivering private lessons",
            text: "I used signed URLs to control access to media and byte-range streaming so students can seek within a video. For PDF materials, I added a watermark specific to each user.",
          },
          {
            heading: "Managing different user roles",
            text: "Students, parents, teachers, and administrators interact with different parts of the same platform. I used session-backed JWTs, Google sign-in, and role-based permissions across courses, exams, subscriptions, payments, and chat.",
          },
        ],
      },
      ar: {
        context: "Penta-K · التعليم الإلكتروني",
        highlight:
          "نقلت معالجة الفيديو إلى Workers في الخلفية ليُنهي المعلم الرفع دون انتظار التحويل.",
        summary:
          "بنيت نظامًا تعليميًا يعالج فيديوهات الدروس في الخلفية ويتحكم في الوصول إلى المحتوى الخاص بالدورات.",
        flow: {
          title: "معالجة فيديو الدرس",
          description: "يُنهي المعلم الرفع بينما يتحوّل الفيديو في الخلفية.",
          steps: [
            { name: "الرفع", detail: "يرسل المعلم الفيديو" },
            { name: "Express API", detail: "ينشئ مهمة" },
            { name: "BullMQ", detail: "يضع المهمة في الطابور" },
            { name: "FFmpeg", detail: "يحوّل الفيديو" },
            { name: "التشغيل", detail: "يشاهده الطالب" },
          ],
        },
        sections: [
          {
            heading: "معالجة الفيديو خارج الطلب",
            text: "قد تستغرق معالجة فيديو الدرس وقتًا أطول من رفعه. استخدمت BullMQ لوضع العمل في طابور وFFmpeg لمعالجته بشكل غير متزامن، فلا يضطر طلب الرفع إلى انتظار التحويل.",
          },
          {
            heading: "تقديم الدروس الخاصة",
            text: "استخدمت Signed URLs للتحكم في الوصول إلى الوسائط، والبث بنطاقات البايت (Byte-range) ليتمكن الطالب من التنقل داخل الفيديو. وأضفت لملفات PDF علامة مائية خاصة بكل مستخدم.",
          },
          {
            heading: "إدارة أدوار المستخدمين",
            text: "يتعامل الطلاب وأولياء الأمور والمعلمون والمسؤولون مع أجزاء مختلفة من المنصة نفسها. استخدمت JWT مرتبطًا بالجلسات وتسجيل الدخول عبر Google وصلاحيات مبنية على الأدوار عبر الكورسات والامتحانات والاشتراكات والمدفوعات والمحادثة.",
          },
        ],
      },
    },
  },
];

export type Project = ReturnType<typeof resolve>;

function resolve(source: ProjectSource, locale: Locale) {
  const text = source.text[locale];
  return {
    slug: source.slug,
    title: source.title[locale],
    icon: source.icon,
    iconStyle: source.iconStyle,
    stack: source.stack,
    media: source.media,
    repo: source.repo,
    links: source.links?.map(({ label, href }) => ({
      label: label[locale],
      href,
    })),
    ...text,
    flow: {
      ...text.flow,
      steps: text.flow.steps.map((step, index) => ({
        ...step,
        icon: source.flowIcons[index],
      })),
    },
  };
}

export const projectSlugs = sources.map(({ slug }) => slug);

export const getProjects = (locale: Locale) =>
  sources.map((source) => resolve(source, locale));

export const getProject = (locale: Locale, slug: string) =>
  getProjects(locale).find((project) => project.slug === slug);
