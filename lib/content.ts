// ---------------------------------------------------------------------------
// All content for the site lives in this file. Edit here, nowhere else.
// Anything marked TODO is a placeholder - replace it with your own details.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Gurvinder Singh",
  // Label used for the header logo.
  shortName: "Gurvinder Singh",
  role: "Software Engineer - Full-Stack Development",
  tagline:
    "Java, Python & React - scalable full-stack systems, from multi-service backends to fast, measurable frontends.",
  location: "New Delhi, India",
  phone: "+91 8447282704", // leave "" to hide the phone number everywhere
  email: "gurvindersinghofc@gmail.com",
  linkedin: "https://www.linkedin.com/in/gurvindersinghh",
  github: "https://github.com/Guri001",
  leetcode: "https://leetcode.com/gurvindersinghh/",
  instagram: "",
  // Drop your CV in public/ and put the filename here. Leave "" to hide the
  // download button.
  resume: "Gurvinder_Singh_Resume.pdf",
  // Drop your photo in public/ and put the filename here. Leave "" to show
  // your initials instead.
  headshot: "",
};

export const summary = {
  text: `I'm a Software Engineer with nearly three years of experience building scalable full-stack systems in Java, Python, and React. Most of my work has been replacing manual, error-prone workflows with automated, auditable pipelines - CRM and lead-processing systems that enterprise teams depend on every day.

I work comfortably across the stack and across services: a 12-service NestJS/RabbitMQ backend on PostgreSQL and Prisma, AI semantic search over pgvector and Gemini embeddings, and the Next.js/React frontends that sit in front of them. A lot of my value shows up in debugging the seams - cache invalidation bugs in a purchase flow, a missing embedding trigger in onboarding, gaps in an async moderation queue.

I lean hard on AI-assisted development (Cursor, Claude Code, Copilot) to move faster without giving up rigour, and I care about numbers I can point at: Core Web Vitals from 30–40 to 80+, lead response time down 40%, 600+ pages generated from a single template. Outside of shipping, I'm a competitive programmer - LeetCode Knight, top 3.65%.`,
  // Four headline numbers shown as cards under the summary.
  highlights: [
    { metric: "80+", label: "Core Web Vitals, up from 30–40" },
    { metric: "40%", label: "Faster lead response via custom CRM" },
    { metric: "600+", label: "Pages auto-generated per product" },
    { metric: "Top 3.65%", label: "LeetCode Knight · 1,589 problems" },
  ],
};

export const experiences = [
  {
    company: "Vegavid Technologies",
    role: "Software Development Engineer",
    duration: "Jun 2026 – Present",
    location: "Noida, India",
    projects: [
      {
        title: "AIGAGA (IQ3D) - 3D Content & Marketplace Platform",
        description:
          "Built features across a 12-service NestJS/RabbitMQ backend and a Next.js/React frontend, covering universe purchasing, credit-based commerce, and AI semantic search.",
        tech: [
          "NestJS",
          "RabbitMQ",
          "PostgreSQL",
          "Prisma",
          "pgvector",
          "Next.js",
          "React",
          "Google Gemini",
        ],
        outcomes: [
          "Universe purchasing and credit-based commerce flows",
          "AI semantic search powered by Gemini embeddings over pgvector",
          "Feature work spanning 12 services end to end",
        ],
      },
      {
        title: "Cross-Service Production Debugging",
        description:
          "Traced and fixed cross-cutting production issues end to end across microservices and message queues, where the root cause sat between services rather than inside any one of them.",
        tech: ["React Query", "RabbitMQ", "HuggingFace", "NLP"],
        outcomes: [
          "Fixed a React Query cache-invalidation bug in the purchase flow",
          "Restored a missing embedding-generation trigger in onboarding",
          "Closed gaps in an async AI content-moderation pipeline",
        ],
      },
    ],
  },
  {
    company: "Unbundl",
    role: "Full Stack Developer",
    duration: "Jan 2024 – Jun 2026",
    location: "New Delhi, India",
    projects: [
      {
        title: "Clove Dental & Whistle - Full-Stack Delivery",
        description:
          "Led full-stack development for two enterprise clients: real-time lead processing, CRM integration, SEO automation, and high-performance landing pages.",
        tech: ["React", "Next.js", "Node.js", "SEO", "Performance"],
        outcomes: [
          "Core Web Vitals lifted from 30–40 to 80+ via React optimization and pre-rendering",
          "Real-time lead processing wired into client CRMs",
          "Accelerated delivery by folding Cursor, Claude Code and Copilot into daily workflows",
        ],
      },
      {
        title: "Patient / Lead Relationship Management (PRM)",
        description:
          "Developed a real-time PRM system that eliminated duplicate and stale lead assignment - previously a manual, error-prone process.",
        tech: ["Node.js", "React", "MySQL", "OTP Verification"],
        outcomes: [
          "OTP verification and time-gap validation on every assignment",
          "Full audit logging for traceability",
          "Duplicate and stale lead assignment eliminated",
        ],
      },
      {
        title: "UTM Content Engine",
        description:
          "Engineered a content engine that auto-generates dynamic landing pages from a single template, replacing manual per-page authoring.",
        tech: ["Next.js", "SEO", "Templating"],
        outcomes: [
          "600+ dynamic pages generated per product",
          "Per-page manual authoring removed entirely",
        ],
      },
    ],
  },
  {
    company: "Vplak",
    role: "Software Developer Trainee",
    duration: "Nov 2023 – Jan 2024",
    location: "Gurgaon, India",
    projects: [
      {
        title: "Custom CRM & Real-Time Messaging",
        description:
          "Implemented a custom CRM system and integrated real-time WhatsApp messaging, with a parallel push on front-end performance.",
        tech: ["PHP", "MySQL", "Socket.IO", "REST APIs"],
        outcomes: [
          "Lead response time reduced 40% via optimized APIs and database design",
          "Query resolution up 35% with real-time WhatsApp messaging over Socket.IO",
          "Blog load time cut by 50%",
        ],
      },
    ],
  },
];

export const projects = [
  {
    title: "Smart AI Board",
    subtitle: "Collaborative AI Whiteboard",
    description:
      "A real-time collaborative whiteboard built to survive horizontal scaling - the interesting problems were state recovery and decoupling WebSocket memory from any single node.",
    tech: ["React", "Node.js", "MongoDB", "Socket.IO", "Redis"],
    highlights: [
      "Redis Pub/Sub layer decouples WebSocket memory, enabling fault-tolerant cursor sync and 400%+ horizontal scalability",
      "Event Sourcing schema in MongoDB powers a “Time Machine” scrubber - 85% smaller REST payloads with O(1) state recovery",
      "Math-based shape recognition converts raw brush coordinates into SVG primitives in under 10ms",
    ],
    live: "https://smart-ai-board.vercel.app/",
    repo: "https://github.com/Guri001/WhiteBoard",
  },
  {
    title: "Rubik's Cube Solver",
    subtitle: "Search & State-Space Optimization",
    description:
      "A 3×3 cube solver in C++ exploring the full ladder of search algorithms, ending at Korf's IDA* with pattern databases.",
    tech: ["C++", "BFS / DFS / IDDFS", "Korf's IDA*"],
    highlights: [
      "Solves 3×3 cubes in under 10 seconds (13 moves)",
      "Advanced state-space optimization across four search strategies",
    ],
    live: "",
    repo: "https://github.com/Guri001/Rubik-Cube-Solver",
  },
];

export const skills = [
  {
    category: "Languages",
    icon: "code" as const,
    items: ["Java", "Python", "JavaScript (ES6+)", "C++", "PHP", "SQL"],
  },
  {
    category: "Full-Stack",
    icon: "layers" as const,
    items: [
      "React.js",
      "Next.js",
      "Spring Boot",
      "Node.js (Express)",
      "NestJS",
      "Laravel",
      "REST APIs",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Databases",
    icon: "database" as const,
    items: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
      "Redis",
      "Query optimization & indexing",
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "wrench" as const,
    items: [
      "Git",
      "Ubuntu",
      "AWS S3",
      "Nginx",
      "RabbitMQ",
      "Cursor",
      "Claude Code",
      "GitHub Copilot",
    ],
  },
  {
    category: "CS Fundamentals",
    icon: "brain" as const,
    items: ["DSA", "System Design", "OOP", "DBMS", "OS", "Networks"],
  },
];

export const education = {
  degree: "B.Tech in Computer Science & Engineering",
  school: "GTBIT (IP University)",
  duration: "Aug 2019 – Aug 2023",
  location: "New Delhi, India",
  grade: "GPA 9.12/10", // leave "" to hide the grade pill
};

export const achievements = [
  "LeetCode Knight - top 3.65% globally, with 1,589 problems solved, a 112-day max streak and 355 active days in the past year",
  "Global Rank 98 in LeetCode Weekly Contest 401",
  "Rank 6 in CodeStudio Beginner Contest 32",
  "Lifted Core Web Vitals from 30–40 to 80+ through React optimization, pre-rendering and full-stack performance engineering",
  "Built a UTM content engine generating 600+ dynamic pages per product from a single template",
  "Cut lead response time by 40% with a custom CRM built on optimized APIs and database design",
];

/** Icon names the Beyond the Code section knows how to render. */
export type HobbyIcon =
  | "sketch"
  | "travel"
  | "music"
  | "guitar"
  | "audio"
  | "feather"
  | "book"
  | "utensils"
  | "camera"
  | "coffee"
  | "fitness"
  | "gaming";

export type HobbyExtra = {
  title: string;
  description: string;
  icon: HobbyIcon;
};

export const hobbies = {
  primary: {
    icon: "sketch" as HobbyIcon,
    title: "Sketching",
    description:
      "Give me a pencil and twenty quiet minutes and I'll disappear into a page. Sketching is the one place I'm allowed to get it wrong on the first pass, which is probably why it keeps me sane between sprints.",
    tags: ["Pencil", "Ink", "Doodles", "Perspective", "Analog Undo: none"],
    link: "", // leave "" to hide the button
    linkLabel: "",
  },
  secondary: {
    icon: "travel" as HobbyIcon,
    title: "Travelling",
    description:
      "New city, no itinerary, terrible sense of direction - that's the ideal weekend. I collect routes the way other people collect souvenirs, and I've yet to meet a train window I didn't like.",
    tags: ["Road trips", "Mountains", "Street food", "Window seats"],
    // Small animated panel under the description. Set to null to hide it.
    panel: { label: "Always planning the next one" },
    link: "",
    linkLabel: "",
  },
  // Optional small cards under the two main ones. Leave [] to hide the row.
  // `icon` accepts any name in the HobbyIcon union above.
  extras: [] as HobbyExtra[],
};

// `subtitle` shows on the navigation card (desktop sidebar); `intro` shows
// under the heading once the section is open.
export const sectionCopy = {
  about: {
    subtitle: "Summary, impact metrics & quick links",
  },
  experience: {
    subtitle: "Vegavid, Unbundl & Vplak",
    heading: "Experience",
    intro: "Where I've worked and what I shipped.",
  },
  projects: {
    subtitle: "Things I built on my own time",
    heading: "Projects",
    intro: "Side projects where I got to pick the hard part.",
  },
  skills: {
    subtitle: "Languages, frameworks & fundamentals",
    heading: "Skills Matrix",
    intro: "The toolkit I reach for.",
  },
  education: {
    subtitle: "Degree, achievements & milestones",
    heading: "Education & Achievements",
    intro: "Academic foundation and standout milestones.",
  },
  hobbies: {
    subtitle: "Life outside of work",
    heading: "Beyond the Code",
    intro: "The things that keep me balanced, inspired, and curious.",
  },
  contact: {
    subtitle: "Email, phone & social links",
    heading: "Get in Touch",
    intro: "Open to opportunities, collaborations, and good conversations.",
  },
};
