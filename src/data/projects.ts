export type ProjectStatus = "ACTIVE" | "DEPLOYED" | "COMPLETED";

export const categories = ["Full-Stack", "Systems & IoT", "Security & AI"] as const;
export type Category = (typeof categories)[number];

/** null marks a fact that is still open in docs/TODO_LINKS.md. The UI leaves it out. */
export type Project = {
  slug: string;
  title: string;
  year: number;
  type: string;
  status: ProjectStatus | null;
  category: Category;
  summary: string;
  problem: string;
  architecture: {
    overview: string;
    flow: string[];
    layers: { layer: string; component: string; purpose: string }[];
  };
  decisions: { choice: string; tradeoff: string }[];
  outcome: string;
  nextSteps: string[];
  stack: string[];
  liveUrl: string | null;
  repoUrl: string | null;
};

export type LabItem = {
  title: string;
  period: string;
  focus: string;
  category: Category;
  summary: string;
  stack: string[];
  repoUrl: string | null;
};

export type StackCategory = { name: string; items: string[] };

export type ExperienceItem = {
  role: string;
  organization: string;
  period: string | null;
  highlights: string[];
};

export type EducationItem = {
  program: string;
  institution: string;
  period: string;
  highlights: string[];
};

export type Certification = { name: string; issuer: string; date: string };

export const projects: Project[] = [
  {
    slug: "lintara",
    title: "Lintara",
    year: 2026,
    type: "Solo Project · Full-Stack Web",
    status: "ACTIVE",
    category: "Full-Stack",
    summary:
      "Public-transit crowd-density heatmap and schedule web app for Greater Jakarta's rail lines.",
    problem:
      "Commuters navigating Jabodetabek rail and bus networks lack a fast, uncluttered interface that combines station schedules with crowd-density context without bloating bandwidth or relying on expensive commercial map APIs.",
    architecture: {
      overview:
        "Built as a Next.js and TypeScript app backed by Neon PostgreSQL with Drizzle ORM for structured line and station data, and Upstash Redis for short-lived crowd state. Maps render through MapLibre GL JS from one Protomaps (PMTiles) vector archive, covering five KRL Commuter Line routes, MRT Jakarta, and LRT Jabodebek.",
      flow: [
        "Browser: MapLibre GL JS + Protomaps (PMTiles)",
        "Next.js App Router, one page per rail network",
        "Upstash Redis for crowd state, Neon PostgreSQL (Drizzle ORM) for stations and schedules",
      ],
      layers: [
        {
          layer: "Base map",
          component: "MapLibre GL JS, Protomaps (PMTiles)",
          purpose:
            "Draws rail corridors, stations, and streets in the browser from one static archive.",
        },
        {
          layer: "Application and API",
          component: "Next.js, TypeScript",
          purpose:
            "Serves one page per rail network and the endpoints for stations, schedules, and crowd reports.",
        },
        {
          layer: "Crowd state",
          component: "Upstash Redis",
          purpose: "Keeps short-lived crowd signals that expire on their own.",
        },
        {
          layer: "Line and station records",
          component: "Neon PostgreSQL, Drizzle ORM",
          purpose: "Stores stations, the lines that serve them, and timetables.",
        },
      ],
    },
    decisions: [
      {
        choice: "Protomaps (PMTiles) over hosted third-party map tiles",
        tradeoff:
          "Map rendering stays self-contained and free of per-request API quotas. In exchange, I rebuild and republish the archive by hand when the base map changes.",
      },
      {
        choice: "Architecture Decision Records for UI and map changes",
        tradeoff:
          "Written records cover the mode hub routes, the theme switcher, and the collapsible map sidebar across releases v2.1 to v2.3.",
      },
      {
        choice: "Dark, minimal map by default",
        tradeoff:
          "Transit lines and crowd layers stay legible on a quiet background. A light theme is available as an option since v2.3.",
      },
    ],
    outcome:
      "Live on Vercel and actively refined as a solo project. The map covers 115 stations: 84 on KRL Commuter Line, 13 on MRT Jakarta, and 18 on LRT Jabodebek. TransJakarta is marked as coming soon. Crowd scores are estimates from schedule patterns and reports that riders choose to share. They are not passenger counts.",
    nextSteps: [
      "Add TransJakarta, which the live site already lists as coming soon.",
      "Measure first paint and tile transfer size on mobile connections.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "MapLibre GL JS",
      "Protomaps (PMTiles)",
      "Neon PostgreSQL",
      "Drizzle ORM",
      "Upstash Redis",
    ],
    liveUrl: "https://lintara-sage.vercel.app/",
    repoUrl: null,
  },
  {
    slug: "finpro-kemjar",
    title: "Finpro Kemjar",
    year: 2026,
    type: "Network Security Final Project · Team of Two",
    status: "DEPLOYED",
    category: "Security & AI",
    summary:
      "Controlled academic portal seeded with 21 test accounts to demonstrate SQL injection and IDOR exploitation alongside patched fixes.",
    problem:
      "Abstract security slides rarely show how authorization gaps and raw query construction fail under real HTTP requests. The course capstone required a reproducible target environment that could be both exploited safely and remediated cleanly.",
    architecture: {
      overview:
        "Full-stack Next.js 16 application backed by an embedded SQLite database pre-populated with 21 test accounts (1 admin and 20 students). Separate Git branches isolate vulnerable implementations from their remediated counterparts.",
      flow: [
        "Browser: login, registration, profile, and student search",
        "Next.js 16 route handlers",
        "better-sqlite3 driver",
        "SQLite file seeded with 21 test accounts",
      ],
      layers: [
        {
          layer: "Vulnerable branch",
          component: "/api/login, /api/search, /api/profile",
          purpose:
            "Builds SQL from raw input on login and search, and returns any profile by ID without an ownership check.",
        },
        {
          layer: "Patched branch",
          component: "Bound parameters, signed sessions",
          purpose:
            "Binds user input as values, signs the session cookie with HMAC, and rejects requests for another account's profile.",
        },
        {
          layer: "Lab database",
          component: "SQLite, better-sqlite3",
          purpose:
            "Seeds the same 21 accounts on first run, so every demonstration starts from identical data.",
        },
      ],
    },
    decisions: [
      {
        choice: "SQLite over a managed database server",
        tradeoff:
          "The vulnerable dataset stays deterministic, lightweight, and easy to reset between demonstrations. On serverless hosting the file also resets on a cold start, so newly registered accounts disappear.",
      },
      {
        choice: "Vulnerable and patched code on separate branches",
        tradeoff:
          "Each flaw can be demonstrated first and then compared with its fix. A change that both versions need has to be made twice.",
      },
      {
        choice: "Scope limited to seeded test accounts",
        tradeoff:
          "The portal has no connection to a real academic system. The walkthroughs run only against accounts created for the lab.",
      },
    ],
    outcome:
      "Deployed for academic demonstration with documented vulnerable and remediated code paths: SQL injection on /api/login and /api/search, and IDOR on /api/profile.",
    nextSteps: [
      "Publish a side-by-side diff of each vulnerable handler and its patched version.",
      "Add automated tests that replay every payload against both branches.",
    ],
    stack: ["Next.js 16", "TypeScript", "SQLite", "Vercel"],
    liveUrl: "https://finpro-kemjar.vercel.app/",
    repoUrl: "https://github.com/zakialkhairi/finpro-kemjar",
  },
  {
    slug: "esp32-smart-solar-tracker",
    title: "ESP32 Smart Solar Tracker & BMS",
    year: 2026,
    type: "Team Project · Real-Time Systems & IoT",
    status: "COMPLETED",
    category: "Systems & IoT",
    summary:
      "Dual-core FreeRTOS solar tracking and battery management prototype separating real-time sensor control from Wi-Fi, MQTT, and HTTP alerting.",
    problem:
      "Combining servo actuation, current/voltage sensing, LCD updates, and blocking network calls on a single microcontroller loop causes jitter, missed readings, and sluggish safety responses.",
    architecture: {
      overview:
        "Built on an ESP32 DevKit V1 using FreeRTOS Symmetric Multiprocessing (SMP). Core 1 isolates deterministic hardware tasks (TaskBMS, TaskSolarTracker, TaskDisplay) reading INA219 power sensors and LDRs to drive an SG90 servo and 16x2 I2C LCD. Core 0 handles Wi-Fi connectivity, MQTT telemetry publishing, and outbound HTTPS alerts to Discord and Telegram. Shared state is synchronized via FreeRTOS queues, mutexes, and a binary semaphore.",
      flow: [
        "LDRs and INA219 power sensors",
        "Core 1: battery, tracker, and display tasks",
        "FreeRTOS queues, mutexes, and a semaphore",
        "Core 0: Wi-Fi, MQTT telemetry, HTTPS alerts",
      ],
      layers: [
        {
          layer: "Core 1",
          component: "TaskBMS, TaskSolarTracker, TaskDisplay",
          purpose: "Reads the sensors, turns the SG90 servo, and refreshes the 16x2 LCD.",
        },
        {
          layer: "Core 0",
          component: "Wi-Fi, MQTT, HTTPS",
          purpose: "Publishes telemetry and sends alerts to Discord and Telegram.",
        },
        {
          layer: "Queues",
          component: "g_qTelemetry, g_qCommand, g_qAlert",
          purpose: "Carry readings, commands, and alerts between the two cores.",
        },
        {
          layer: "Mutexes and semaphore",
          component: "g_mtxI2C, g_mtxState, g_semEmergency",
          purpose: "Guard the I2C bus and shared state, and signal an emergency.",
        },
      ],
    },
    decisions: [
      {
        choice: "One mutex for the I2C bus",
        tradeoff:
          "g_mtxI2C prevents bus contention between the INA219 sensors and the 16x2 LCD, which share the same bus. A task that needs the bus waits until the other one releases it.",
      },
      {
        choice: "Bounded queues instead of shared globals",
        tradeoff:
          "Network stalls on Core 0 stay decoupled from the actuation loops on Core 1. Each queue needs a fixed size, so its depth has to be chosen up front.",
      },
    ],
    outcome:
      "Completed hardware and firmware prototype for Real-Time Systems & IoT coursework.",
    nextSteps: [
      "Publish the firmware source with wiring notes.",
      "Document the sampling intervals and alert thresholds.",
      "Compare tracked and fixed-angle panel output using INA219 logs.",
    ],
    stack: ["ESP32", "C++", "FreeRTOS SMP", "MQTT", "INA219", "I2C LCD"],
    liveUrl: null,
    repoUrl: null,
  },
  {
    slug: "multimodal-accessibility-route",
    title: "Accessibility-Based Multimodal Route Processing",
    year: 2026,
    type: "Group 11 Capstone · AI Engineering & QA",
    status: "COMPLETED",
    category: "Security & AI",
    summary:
      "Multimodal route-processing system using grounded tool-calling agents and end-to-end Playwright testing.",
    problem:
      "Free-form LLM route suggestions frequently hallucinate stops, transfer rules, or accessibility details when not constrained to structured tools and verification rules.",
    architecture: {
      overview:
        "Collaborative Group 11 software engineering project pairing agentic AI tool-calling flows with explicit grounding rules to constrain route outputs. Managed iteratively under Scrum sprints and verified with automated Playwright browser end-to-end test suites.",
      flow: [
        "Trip request with accessibility needs",
        "Agent calls structured route and station tools",
        "Grounding rules check the answer against tool results",
        "Route recommendation",
      ],
      layers: [
        {
          layer: "Agent",
          component: "TypeScript, tool-calling",
          purpose: "Fetches stops, transfers, and accessibility details through structured tools.",
        },
        {
          layer: "Grounding rules",
          component: "Checks on route output",
          purpose: "Constrain the answer to facts that the tools returned.",
        },
        {
          layer: "Quality checks",
          component: "Playwright, Scrum sprints",
          purpose: "Run UI and routing flows in a real browser as part of each sprint review.",
        },
      ],
    },
    decisions: [
      {
        choice: "Tool-calling and grounding rules over prompt instructions alone",
        tradeoff:
          "Factual route details come from tool results instead of model recall. Every new kind of question needs its own tool before the agent can answer it.",
      },
      {
        choice: "Playwright end-to-end checks in sprint reviews",
        tradeoff:
          "UI and routing regressions surface early. Browser tests run slower than unit tests and need upkeep when the interface changes.",
      },
    ],
    outcome: "Delivered as a collaborative engineering project in late 2026.",
    nextSteps: [
      "Extend the Playwright suite to fallback routes for trips where an accessible segment is unavailable.",
    ],
    stack: [
      "TypeScript",
      "Agentic AI Tool-Calling",
      "Grounding Rules",
      "Playwright",
      "Scrum",
    ],
    liveUrl: null,
    repoUrl: null,
  },
  {
    slug: "applytics",
    title: "Applytics",
    year: 2026,
    type: "Team Project · Full-Stack Web",
    status: null,
    category: "Full-Stack",
    summary:
      "Full-stack job application tracker separating a Next.js client from an Express.js API backed by PostgreSQL and Redis.",
    problem:
      "Tracking application stages, roles, and follow-up dates across spreadsheets breaks down quickly as volume grows and status updates overlap.",
    architecture: {
      overview:
        "Decoupled architecture combining a TypeScript Next.js frontend with an Express.js REST API, relational persistence in PostgreSQL, and Redis as a cache for dashboard analytics.",
      flow: [
        "Browser",
        "Next.js + TypeScript frontend",
        "Express.js REST API",
        "PostgreSQL for records, Redis for the analytics cache",
      ],
      layers: [
        {
          layer: "Frontend",
          component: "Next.js, TypeScript",
          purpose: "Shows the application table, filters, and analytics dashboard.",
        },
        {
          layer: "REST API",
          component: "Express.js",
          purpose:
            "Handles accounts, companies, applications, status history, reminders, and notes.",
        },
        {
          layer: "Persistence and cache",
          component: "PostgreSQL, Redis",
          purpose: "PostgreSQL stores every record. Redis caches the dashboard statistics.",
        },
      ],
    },
    decisions: [
      {
        choice: "Express.js API instead of Next.js route handlers",
        tradeoff:
          "Service boundaries stay explicit between the client and the API. The two sides have to agree on every request and response format.",
      },
      {
        choice: "Redis in front of the dashboard statistics",
        tradeoff:
          "Repeated dashboard queries skip PostgreSQL. Cached figures expire after five minutes, and every change to an application has to clear them.",
      },
    ],
    outcome:
      "Built by a team of four for a database systems course. I worked on the frontend. The app covers status history, reminders, notes, filtering, and an analytics dashboard.",
    nextSteps: ["Add CSV export and calendar files for interview reminders."],
    stack: ["TypeScript", "Next.js", "Express.js", "PostgreSQL", "Redis"],
    liveUrl: null,
    repoUrl: null,
  },
];

export const labs: LabItem[] = [
  {
    title: "Linux Systems C Suite",
    period: "Feb to Mar 2026",
    focus: "Operating Systems",
    category: "Systems & IoT",
    summary:
      "Custom Linux shell, named-pipe IPC client-server, CLI text editor with auto-save and signal handling, and fork()/exec() multi-process orchestrators.",
    stack: ["C", "POSIX", "Linux"],
    repoUrl: null,
  },
  {
    title: "AVR Assembly Hardware Modules",
    period: "Apr to May 2026",
    focus: "Embedded Systems",
    category: "Systems & IoT",
    summary:
      "Bare-metal ATmega328P programs covering an Arduino-based Smart Door Lock (group project), I2C/TWI master-slave sensor communication, ADC photoresistor control, buzzer output, and UART serial telemetry.",
    stack: ["AVR Assembly", "ATmega328P", "I2C/TWI", "UART"],
    repoUrl: null,
  },
  {
    title: "16-Channel Bitonic Sorting Network",
    period: "Dec 2025",
    focus: "Digital Systems",
    category: "Systems & IoT",
    summary:
      "Team-built parallel hardware sorting network using Bitonic Sort in VHDL, simulated in ModelSim and synthesized in Quartus for Intel FPGA.",
    stack: ["VHDL", "Intel FPGA", "ModelSim / Quartus"],
    repoUrl: "https://github.com/Hadar15/Kelompok10_FINPRO_PSD",
  },
  {
    title: "Jetpack Joyride REST Backend",
    period: "Oct 2025",
    focus: "Backend / OOP",
    category: "Full-Stack",
    summary:
      "Spring Boot REST API with controller, service, and repository layers for player and score management (Maven, Tomcat).",
    stack: ["Java", "Spring Boot", "REST API", "Maven"],
    repoUrl: null,
  },
];

export const stack: StackCategory[] = [
  {
    name: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C", "C++", "Java", "SQL", "AVR Assembly", "VHDL"],
  },
  {
    name: "Frontend & UI",
    items: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "MapLibre GL JS", "Motion", "Figma"],
  },
  {
    name: "Backend & Data",
    items: [
      "Node.js",
      "Express.js",
      "Spring Boot",
      "PostgreSQL (Neon)",
      "MySQL",
      "SQLite",
      "Redis (Upstash)",
      "Drizzle ORM",
    ],
  },
  {
    name: "Systems, Network & IoT",
    items: [
      "Linux (Ubuntu, Kali, Arch)",
      "Docker",
      "ESP32",
      "FreeRTOS",
      "MQTT",
      "Arduino (ATmega328P)",
      "Cisco Packet Tracer",
      "Vercel",
    ],
  },
  {
    name: "Tooling & Security",
    items: [
      "Git",
      "GitHub",
      "Nmap",
      "Wireshark",
      "Playwright",
      "Protomaps (PMTiles)",
      "Cloudinary",
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Teaching Assistant, Advanced Mathematics (Matematika Lanjut)",
    organization: "Universitas Indonesia",
    period: null,
    highlights: ["Completed the course with an A- grade."],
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
    program: "Bachelor of Engineering, Computer Engineering (Teknik Komputer)",
    institution: "Universitas Indonesia, Faculty of Engineering (FTUI)",
    period: "Expected Aug 2027",
    highlights: ["Undergraduate. Mandatory Kerja Praktik (KP) scheduled for July 2027."],
  },
  {
    program: "Senior high school",
    institution: "SMA Negeri 8 Jakarta",
    period: "2021 to 2024",
    highlights: [],
  },
];

export const certifications: Certification[] = [
  {
    name: "CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco Networking Academy",
    date: "May 28, 2026",
  },
  {
    name: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    date: "2026",
  },
  {
    name: "Getting Started with Linux Fundamentals (RH104 - RHA, v9.1)",
    issuer: "Red Hat",
    date: "2026",
  },
];
