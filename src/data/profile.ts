export const profile = {
  name: "Ahmed Harraz",
  location: "Cairo",
  availability: "Available",
  role: "Software Engineer",
  specialty: "Backend Developer",
  intro:
    "I build backend systems that verify payments, track orders in real time, and prevent double bookings.",
  about:
    "I work on the parts of an application where timing matters. What happens if two guests try to book the same property, or a payment provider sends the same notification twice? At Penta-K, I use TypeScript, PostgreSQL, and Redis to handle cases like these.",
  github: "harraz63",
  linkedin: "https://www.linkedin.com/in/ahmed-harraz/",
  email: "aharraz63@gmail.com",
  phone: "+20 111 145 4364",
  contactIntro:
    "Have a project in mind, an engineering role to discuss, or a question about backend architecture? I’d love to hear from you.",
  resume: "/Ahmed-Harraz-CV.pdf",
  languages: "Arabic (native) and English (professional working proficiency)",
};

export const tools = [
  { area: "Languages", items: ["TypeScript", "JavaScript", "SQL"] },
  {
    area: "Backend & APIs",
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "Fastify",
      "REST APIs",
      "GraphQL",
      "OpenAPI",
      "Swagger",
    ],
  },
  {
    area: "Databases & ORMs",
    items: [
      "PostgreSQL",
      "Redis",
      "MongoDB",
      "MySQL",
      "Firebase",
      "TypeORM",
      "Prisma",
      "Mongoose",
    ],
  },
  {
    area: "Messaging & real-time",
    items: ["Socket.IO", "BullMQ", "WebSockets", "Event Emitters"],
  },
  {
    area: "Payments & authentication",
    items: ["Paymob", "Kashir", "OAuth2", "JWT"],
  },
  {
    area: "Frontend",
    items: ["Next.js", "React", "Tailwind CSS", "next-intl"],
  },
  {
    area: "Testing & delivery",
    items: [
      "Jest",
      "Prettier",
      "Git",
      "Postman",
      "Docker",
      "Docker Compose",
      "Jenkins",
    ],
  },
];

export const skills = [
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
];

export const experience = [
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
];

export const education = [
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
];
