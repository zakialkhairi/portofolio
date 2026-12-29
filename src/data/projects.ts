export type ProjectStatus = "ACTIVE" | "DEPLOYED" | "ACADEMIC";

export const categories = ["Full-Stack", "Systems & IoT", "Security & AI"] as const;
export type Category = (typeof categories)[number];

/** null marks a fact that is still open in docs/TODO_LINKS.md. The UI leaves it out. */
export type Project = {
  slug: string;
  title: string;
  year: number | null;
  role: string | null;
  status: ProjectStatus | null;
  category: Category;
  summary: string;
  problem: string;
  architecture: {
    flow: string[];
    layers: { layer: string; component: string; purpose: string }[];
  };
  decisions: { choice: string; tradeoff: string }[];
  outcome: string;
  stack: string[];
  liveUrl: string | null;
  repoUrl: string | null;
};

export type LabItem = {
  title: string;
  category: Category;
  summary: string;
  stack: string[];
  repoUrl: string | null;
};

export type StackCategory = { name: string; items: string[] };

export type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  highlights: string[];
};

export type EducationItem = {
  program: string;
  institution: string;
  period: string;
  highlights: string[];
};

export type Certification = { name: string; issuer: string; year: number };

export const projects: Project[] = [
  {
    slug: "lintara",
    title: "Lintara",
    year: 2026,
    role: "Sole developer",
    status: "ACTIVE",
    category: "Full-Stack",
    summary:
      "Crowd-density map and schedule explorer for Greater Jakarta rail: KRL Commuter Line, MRT Jakarta, and LRT Jabodebek.",
    problem:
      "Jabodetabek rail is split across separate operators. Lintara puts three of the networks in one app, so commuters can check schedules and station conditions before they board. TransJakarta is marked as coming soon.",
    architecture: {
      flow: [
        "Browser with MapLibre GL JS",
        "Next.js app, one page per rail network",
        "Upstash Redis for live crowd data, Neon PostgreSQL for station and schedule records",
      ],
      layers: [
        {
          layer: "Map",
          component: "MapLibre GL JS, Protomaps PMTiles",
          purpose: "Draws the rail lines, stations, and vector basemap in the browser.",
        },
        {
          layer: "App",
          component: "Next.js, TypeScript",
          purpose: "Serves the network pages and the API behind them.",
        },
        {
          layer: "Live data",
          component: "Upstash Redis",
          purpose: "Holds short-lived crowd data.",
        },
        {
          layer: "Records",
          component: "Neon PostgreSQL, Drizzle ORM",
          purpose: "Stores station and schedule records with typed queries.",
        },
      ],
    },
    decisions: [
      {
        choice: "PMTiles for the basemap",
        tradeoff:
          "The map ships as one static file, with no tile server to run. Changing the basemap means building and publishing a new file.",
      },
      {
        choice: "Scores built from schedule patterns and anonymous contributions",
        tradeoff:
          "Every station has a score even when nobody is sharing. The score is an estimate, not a passenger count, and the app says so.",
      },
      {
        choice: "A separate page for each rail network",
        tradeoff:
          "Each page shows only what its data supports: KRL has live data and schedules, while MRT and LRT have patterns and headways.",
      },
    ],
    outcome:
      "Live on Vercel, covering 84 KRL, 13 MRT Jakarta, and 18 LRT Jabodebek stations.",
    stack: [
      "Next.js",
      "TypeScript",
      "MapLibre GL JS",
      "Neon PostgreSQL",
      "Upstash Redis",
      "Drizzle ORM",
      "Protomaps PMTiles",
    ],
    liveUrl: "https://lintara-sage.vercel.app/",
    repoUrl: null,
  },
  {
    slug: "finpro-kemjar",
    title: "Finpro Kemjar",
    year: 2026,
    role: "Developer, team of two",
    status: "DEPLOYED",
    category: "Security & AI",
    summary:
      "Intentionally vulnerable academic portal for demonstrating SQL injection and IDOR in a Network Security course.",
    problem:
      "Practising SQL injection and IDOR takes a target that is legal to attack and behaves the same on every run. This portal is that target, built for the Network Security (Keamanan Jaringan) final project.",
    architecture: {
      flow: [
        "Browser: login, registration, dashboard",
        "Next.js route handlers",
        "better-sqlite3",
        "SQLite file with 21 seeded test accounts",
      ],
      layers: [
        {
          layer: "Vulnerable API",
          component: "/api/login, /api/search, /api/profile",
          purpose: "Injectable queries and missing ownership checks, left open on purpose.",
        },
        {
          layer: "Safe API",
          component: "/api/register",
          purpose: "Uses a parameterized query, as the comparison case.",
        },
        {
          layer: "Data",
          component: "SQLite",
          purpose: "Seeds one admin and 20 student accounts, all fictional, on first access.",
        },
      ],
    },
    decisions: [
      {
        choice: "SQLite with an automatic seed",
        tradeoff:
          "There is no database server to set up, and every walkthrough starts from the same accounts. On serverless hosting the file is temporary, so new registrations do not last.",
      },
      {
        choice: "The login page shows the executed query and the raw database error",
        tradeoff:
          "Each injection is visible as it happens, which suits a demonstration. A real application must never expose either one.",
      },
      {
        choice: "One safe endpoint next to the vulnerable ones",
        tradeoff:
          "The fix can be read side by side with the flaw. The portal as a whole stays insecure by design.",
      },
    ],
    outcome:
      "Deployed with public source. The walkthroughs cover error-based, UNION-based, and login-bypass SQL injection, plus horizontal and vertical IDOR.",
    stack: ["Next.js 16", "TypeScript", "SQLite", "SQL injection", "IDOR"],
    liveUrl: "https://finpro-kemjar.vercel.app/",
    repoUrl: "https://github.com/zakialkhairi/finpro-kemjar",
  },
  {
    slug: "esp32-smart-solar-tracker",
    title: "ESP32 Smart Solar Tracker & BMS",
    year: null,
    role: null,
    status: null,
    category: "Systems & IoT",
    summary:
      "Dual-core FreeRTOS firmware that turns a solar panel toward light, monitors the battery, and reports over MQTT.",
    problem:
      "A fixed panel loses light as the sun moves, and the battery behind it needs watching. One ESP32 handles both jobs: it aims the panel and reports voltage and current.",
    architecture: {
      flow: [
        "LDR array and INA219 sensor",
        "ESP32 running FreeRTOS tasks on two cores",
        "On the device: servo and LCD. Over the network: MQTT, Discord, and Telegram",
      ],
      layers: [
        {
          layer: "Sensing",
          component: "LDR array, INA219",
          purpose: "Reads light direction, voltage, and current.",
        },
        {
          layer: "Control",
          component: "ESP32, FreeRTOS, C++",
          purpose: "Splits sampling, servo control, and networking into tasks on two cores.",
        },
        {
          layer: "Local output",
          component: "SG90 servo, 16x2 I2C LCD",
          purpose: "Turns the panel and shows readings at the device.",
        },
        {
          layer: "Telemetry",
          component: "MQTT, HTTP webhooks",
          purpose: "Publishes readings and sends Discord and Telegram alerts.",
        },
      ],
    },
    decisions: [
      {
        choice: "FreeRTOS tasks on both cores",
        tradeoff:
          "Slow network calls run apart from sensing and servo control. Readings shared between tasks need careful handoff.",
      },
      {
        choice: "LDR array to find the light",
        tradeoff:
          "The panel follows the light it measures, with no clock or location data. Shade and clouds can mislead it.",
      },
      {
        choice: "A local LCD next to remote telemetry",
        tradeoff:
          "Readings stay visible at the device without a network. The firmware has two outputs to keep in step.",
      },
    ],
    outcome:
      "One firmware build covers panel tracking, battery monitoring, the local display, MQTT telemetry, and chat alerts. No efficiency figures are listed here because none have been verified.",
    stack: [
      "C++",
      "ESP32",
      "FreeRTOS",
      "MQTT",
      "INA219",
      "LDR",
      "SG90 servo",
      "I2C LCD 16x2",
      "Discord and Telegram HTTP",
    ],
    liveUrl: null,
    repoUrl: null,
  },
  {
    slug: "multimodal-accessibility-route",
    title: "Accessibility-Based Multimodal Route Processing",
    year: null,
    role: "Team member, Group 11",
    status: "ACADEMIC",
    category: "Security & AI",
    summary: "AI-agent route processor that plans multimodal trips around accessibility constraints.",
    problem:
      "The shortest route is not always one that a traveler with accessibility needs can use. This team project builds routes across transport modes with those constraints included from the start.",
    architecture: {
      flow: [
        "Trip request with accessibility needs",
        "AI agent",
        "Tool calls for transit and accessibility data",
        "Grounding rules",
        "Route recommendation",
      ],
      layers: [
        {
          layer: "Agent",
          component: "Structured tool-calling",
          purpose: "Fetches route data through defined tools instead of recalling it.",
        },
        {
          layer: "Guardrail",
          component: "Grounding rules",
          purpose: "Tie each recommendation to verified transit and accessibility constraints.",
        },
        {
          layer: "Verification",
          component: "Playwright",
          purpose: "Runs end-to-end tests on the core routing flows.",
        },
      ],
    },
    decisions: [
      {
        choice: "Tool-calling instead of free-form answers",
        tradeoff:
          "The agent works from returned data. Every new capability needs its own tool definition.",
      },
      {
        choice: "Explicit grounding rules",
        tradeoff:
          "Recommendations stay tied to verified constraints. Answers can only cover what the data covers.",
      },
      {
        choice: "End-to-end tests across sprint releases",
        tradeoff:
          "Core flows are checked the way a user would run them. Browser tests take longer than unit tests.",
      },
    ],
    outcome:
      "Delivered by Group 11 across Scrum sprints, with automated Playwright tests on the core routing flows.",
    stack: ["TypeScript", "AI tool-calling", "Grounding rules", "Playwright", "Scrum"],
    liveUrl: null,
    repoUrl: null,
  },
  {
    slug: "applytics",
    title: "Applytics",
    year: 2026,
    role: "Frontend development",
    status: null,
    category: "Full-Stack",
    summary:
      "Job application tracker with multi-stage status history, interview reminders, notes, and a response analytics dashboard.",
    problem:
      "Applying to many companies at once scatters statuses, interview dates, and notes. Applytics keeps the full history of each application in one record and shows the response rate across all of them.",
    architecture: {
      flow: [
        "Browser",
        "Cloudflare Tunnel and Nginx",
        "Next.js frontend",
        "Express.js REST API",
        "PostgreSQL, with Redis for analytics",
      ],
      layers: [
        {
          layer: "Edge",
          component: "Cloudflare Tunnel, Nginx",
          purpose: "Routes the domain to a Linux VPS and proxies requests.",
        },
        {
          layer: "Frontend",
          component: "Next.js, TypeScript",
          purpose: "Status timeline, reminders, notes, and dashboard.",
        },
        {
          layer: "API",
          component: "Express.js",
          purpose: "REST endpoints with JWT sign-in and email verification.",
        },
        {
          layer: "Data",
          component: "PostgreSQL, Redis",
          purpose: "Primary storage, plus a cache for analytics.",
        },
      ],
    },
    decisions: [
      {
        choice: "Express.js API separate from the Next.js frontend",
        tradeoff:
          "Each side can change and deploy on its own. The contract between them has to be maintained.",
      },
      {
        choice: "Redis cache for analytics",
        tradeoff:
          "The dashboard does not recompute totals from PostgreSQL on every view. Cached numbers can lag behind the latest change.",
      },
      {
        choice: "A VPS behind Cloudflare Tunnel",
        tradeoff:
          "The server needs no open inbound port for web traffic. Updates and uptime are the team's own responsibility.",
      },
    ],
    outcome:
      "Deployed on a Linux VPS behind Nginx and Cloudflare Tunnel. My part covered UI architecture, routing, and REST API integration.",
    stack: [
      "Next.js",
      "Express.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Nginx",
      "Cloudflare Tunnel",
    ],
    liveUrl: null,
    repoUrl: null,
  },
];

export const labs: LabItem[] = [
  {
    title: "OS Linux C Suite",
    category: "Systems & IoT",
    summary:
      "Custom command shell, inter-process communication over named pipes, and a CLI text editor with POSIX signal handling.",
    stack: ["C", "Linux", "POSIX"],
    repoUrl: null,
  },
  {
    title: "AVR Assembly ATmega328P",
    category: "Systems & IoT",
    summary:
      "Register-level firmware without abstraction libraries: a multi-mode smart door lock with timer lockout, plus I2C/TWI, ADC, and UART drivers.",
    stack: ["AVR Assembly", "ATmega328P"],
    repoUrl: null,
  },
  {
    title: "16-Channel Bitonic Sort FPGA",
    category: "Systems & IoT",
    summary:
      "Team-built hardware sorter that orders 16 integers in parallel with fixed latency, verified in simulation first.",
    stack: ["VHDL", "FPGA"],
    repoUrl: "https://github.com/Hadar15/Kelompok10_FINPRO_PSD",
  },
  {
    title: "Jetpack Joyride Backend",
    category: "Full-Stack",
    summary: "Java Spring Boot backend for a game, handling session state and persistence.",
    stack: ["Java", "Spring Boot"],
    repoUrl: null,
  },
];

export const stack: StackCategory[] = [
  {
    name: "Languages",
    items: ["C", "C++", "Python", "TypeScript", "JavaScript", "Java", "SQL", "AVR Assembly", "VHDL"],
  },
  {
    name: "Frontend & UI",
    items: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "MapLibre GL JS", "Motion"],
  },
  {
    name: "Backend & Data",
    items: [
      "Node.js",
      "Express.js",
      "Spring Boot",
      "PostgreSQL",
      "Neon",
      "Supabase",
      "SQLite",
      "Drizzle ORM",
      "Redis",
      "Upstash",
    ],
  },
  {
    name: "Systems, Network & IoT",
    items: [
      "Linux (Ubuntu / RHEL)",
      "Nginx",
      "Cloudflare Tunnel",
      "Cisco IOS / Packet Tracer",
      "MQTT",
      "ESP32",
      "FreeRTOS",
      "ATmega328P / Arduino",
      "Proteus",
      "FPGA (VHDL)",
    ],
  },
  {
    name: "Tooling & Security",
    items: [
      "Git",
      "GitHub",
      "Playwright",
      "Postman",
      "Protomaps PMTiles",
      "SQLi / IDOR testing",
      "VS Code",
      "IntelliJ IDEA",
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Teaching Assistant (Asisten Dosen), Matematika Lanjut",
    organization: "Universitas Indonesia",
    period: "Current",
    highlights: ["Assists the Advanced Mathematics course at FTUI."],
  },
  {
    role: "Staff of Strategy Research and Action",
    organization: "Ikatan Mahasiswa Elektro FTUI (IME FTUI)",
    period: "Feb 2025 to Dec 2025",
    highlights: [
      "Researched socio-political topics for engineering student discussions.",
      "Event Lead for Diskusi Elektro (Distro), with 50+ participants per session.",
      "Designed campaign infographics in Figma.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    program: "S1 Computer Engineering",
    institution: "Universitas Indonesia, Faculty of Engineering (FTUI)",
    period: "2024 to Present",
    highlights: [
      "Semester 6, Department of Electrical Engineering.",
      "Internship (Kerja Praktik) target: July 2027. Expected graduation: around August 2027.",
    ],
  },
  {
    program: "Senior high school",
    institution: "SMA Negeri 8 Jakarta",
    period: "2021 to 2024",
    highlights: [],
  },
];

export const certifications: Certification[] = [
  { name: "CCNA: Introduction to Networks", issuer: "Cisco", year: 2026 },
  { name: "CCNA: Switching, Routing, and Wireless Essentials", issuer: "Cisco", year: 2026 },
  {
    name: "Getting Started with Linux Fundamentals (RH104 - RHA, v9.1)",
    issuer: "Red Hat",
    year: 2026,
  },
];
