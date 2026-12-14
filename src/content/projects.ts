type Project = {
  slug: string;
  title: string;
  context: string;
  summary: string;
  stack: string[];
  links?: { label: string; href: string }[];
  sections: { heading: string; text: string }[];
};

export const projects: Project[] = [
  {
    slug: "mabeet",
    title: "Mabeet",
    context: "Penta-K · Property booking",
    summary:
      "I built a bilingual booking website and worked on the inventory controls that prevent two guests from reserving the same property.",
    stack: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "TypeScript",
      "OpenAPI",
    ],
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
  {
    slug: "qr-qar",
    title: "QR QAR",
    context: "Penta-K · Vehicle QR platform",
    summary:
      "I contributed to a 26-module backend that manages QR sticker inventory, subscriptions, checkout, and commission wallets.",
    stack: ["NestJS", "PostgreSQL", "TypeScript", "Redis"],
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
  {
    slug: "call99",
    title: "Call99",
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.penta.call99",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/call99/id6808674979",
      },
    ],
    context: "Penta-K · Automotive services",
    summary:
      "I built payment workflows, background jobs, live tracking, and chat for an automotive services marketplace.",
    stack: ["NestJS", "Paymob", "BullMQ", "Socket.IO", "Redis", "TypeScript"],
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
  {
    slug: "kfs-edu",
    title: "Kafr El Sheikh Education Platform",
    context: "Penta-K · Online learning",
    links: [{ label: "Visit website", href: "https://kfs-edu.penta-k.com/" }],
    summary:
      "I built an education backend that processes lesson videos in the background and controls access to private course material.",
    stack: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "FFmpeg",
      "BullMQ",
      "Google OAuth",
    ],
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
];
