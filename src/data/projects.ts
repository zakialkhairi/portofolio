export type ProjectStatus = "ACTIVE" | "DEPLOYED" | "COMPLETED";

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  ACTIVE: "Live",
  DEPLOYED: "Deployed",
  COMPLETED: "Completed",
};

export const categories = ["Full-Stack", "Systems & IoT", "Security & AI"] as const;
export type Category = (typeof categories)[number];

/** null marks a fact that is still open in docs/TODO_LINKS.md. The UI leaves it out. */
export type Project = {
  slug: string;
  title: string;
  role: string;
  year: number;
  type: string;
  status: ProjectStatus | null;
  category: Category;
  summary: string;
  problem: string[];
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
  institution: string;
  period: string;
  degree: string;
  field: string | null;
  highlights: string[];
  coursework: string[];
};

export type Certification = {
  /** Key of its picture in media.ts. */
  id: string;
  name: string;
  issuer: string;
  date: string;
  /** Public proof, such as a Credly page. null until there is one. */
  credentialUrl: string | null;
};

export const projects: Project[] = [
  {
    slug: "lintara",
    title: "Lintara",
    role: "Solo Developer",
    year: 2026,
    type: "Solo Project · Full-Stack Web",
    status: "ACTIVE",
    category: "Full-Stack",
    summary:
      "Public-transit crowd-density heatmap and schedule web app for Greater Jakarta's rail lines.",
    problem: [
      "Commuters across Greater Jakarta switch between separate apps and static tables to check KRL Commuter Line, MRT Jakarta, and LRT Jabodebek schedules, with no quick view of station crowding along a route.",
      "Building an interactive regional transit map typically pulls in either metered commercial map APIs or a self-hosted PostGIS tile server. Both options add recurring cost or server maintenance that a solo commuter tool does not need when the underlying Jabodetabek rail geography changes slowly.",
    ],
    architecture: {
      overview:
        "Lintara splits static map geometry from dynamic application data. The browser renders vector corridors and stations via MapLibre GL JS directly from a single Protomaps (PMTiles) static archive over HTTP Range requests. Next.js App Router (TypeScript) serves per-network rail views and API endpoints backed by Neon PostgreSQL with Drizzle ORM for structured line and station records, and Upstash Redis for short-lived crowd state.",
      flow: [
        "Browser: MapLibre GL JS requests vector byte ranges from one Protomaps (PMTiles) static archive",
        "Next.js App Router (TypeScript): per-network rail views and API route handlers",
        "Neon PostgreSQL + Drizzle ORM: 115 stations, five KRL routes, MRT Jakarta, LRT Jabodebek, and schedules",
        "Upstash Redis: TTL-expiring crowd-density state merged onto station overlays",
      ],
      layers: [
        {
          layer: "Vector basemap",
          component: "MapLibre GL JS, Protomaps (PMTiles)",
          purpose:
            "Streams Hilbert-ordered vector tiles via HTTP Range requests from one static archive with no live tile server.",
        },
        {
          layer: "Application & API",
          component: "Next.js App Router, TypeScript",
          purpose:
            "Serves mode-specific rail views, collapsible station sidebars, and endpoints for schedules and crowd reports.",
        },
        {
          layer: "Relational store",
          component: "Neon PostgreSQL, Drizzle ORM",
          purpose:
            "Stores typed schemas for five KRL Commuter Line routes (84 stations), MRT Jakarta (13), LRT Jabodebek (18), and timetables.",
        },
        {
          layer: "Ephemeral state",
          component: "Upstash Redis",
          purpose:
            "Stores short-lived crowd signals with automatic expiration so volatile rider reports stay off the relational database.",
        },
      ],
    },
    decisions: [
      {
        choice: "Protomaps (PMTiles) + MapLibre GL JS over hosted map APIs or a live tile server",
        tradeoff:
          "Eliminates per-load API billing and avoids maintaining a PostGIS tile renderer for a fixed Greater Jakarta bounding box. In exchange, geometry updates require rebuilding and republishing the static archive rather than editing a live tile database.",
      },
      {
        choice: "Separating static geometry, relational timetables, and TTL crowd cache",
        tradeoff:
          "Each layer matches its own update cadence: static files for roads and tracks, Neon PostgreSQL for structured station relations, and Upstash Redis for expiring crowd signals. The trade-off is coordinating three distinct storage layers across schema updates and deployments.",
      },
      {
        choice: "Architecture Decision Records across v2.1 to v2.3 UI revisions",
        tradeoff:
          "Documented mode hub routing, the collapsible map sidebar, and light/dark theme switching so layout choices stay traceable in a solo codebase. The cost is writing and maintaining short decision notes alongside code changes.",
      },
      {
        choice: "Dark-first minimal basemap with an optional light theme (since v2.3)",
        tradeoff:
          "Muted street layers keep colored rail corridors and station crowd indicators readable at a glance. Supporting both themes requires maintaining paired map styles and contrast checks.",
      },
    ],
    outcome:
      "Live on Vercel and actively maintained as a solo project. Coverage currently spans 115 rail stations: 84 on KRL Commuter Line across five routes, 13 on MRT Jakarta, and 18 on LRT Jabodebek. TransJakarta BRT is listed as coming soon. Crowd levels are estimates derived from schedule patterns and voluntary rider reports rather than live turnstile counts.",
    nextSteps: [
      "Add TransJakarta corridor and shelter data, currently marked as coming soon on the live site.",
      "Measure production PMTiles transfer size and first-paint latency on throttled mobile networks.",
      "Open the GitHub repository once remaining cleanup is complete.",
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
    role: "Security & Full-Stack Developer (Team of 2)",
    year: 2026,
    type: "Network Security Final Project · Team of Two",
    status: "DEPLOYED",
    category: "Security & AI",
    summary:
      "Controlled academic portal seeded with 21 test accounts to demonstrate SQL injection and IDOR exploitation alongside patched fixes.",
    problem: [
      "Security lecture slides rarely show how string-concatenated SQL queries and missing ownership checks behave under real HTTP requests, cookies, and database drivers.",
      "For our Network Security (Keamanan Jaringan) capstone, we needed a self-contained target portal that evaluators could exploit safely for SQL injection and IDOR, then compare directly against patched handlers without touching real student records or external databases.",
    ],
    architecture: {
      overview:
        "A Next.js 16 and TypeScript portal backed by an embedded SQLite database through better-sqlite3, seeded on first access with 21 synthetic test accounts (1 admin and 20 students). Separate Git branches isolate intentionally vulnerable route handlers from their remediated counterparts, while /api/register stays parameterized in the vulnerable branch as an inline reference.",
      flow: [
        "Browser client: login, registration, student search, and profile lookup flows",
        "Next.js 16 route handlers (/api/login, /api/search, /api/profile, /api/register)",
        "better-sqlite3 driver executing raw interpolated SQL (vulnerable branch) or bound prepared statements (patched branch)",
        "Embedded SQLite file auto-seeded with 21 synthetic accounts (1 admin, 20 students)",
      ],
      layers: [
        {
          layer: "Vulnerable handlers",
          component: "POST /api/login, GET /api/search, GET /api/profile",
          purpose:
            "Interpolates raw user input into SQL on login (auth bypass, error leaks) and search (UNION extraction), and returns profiles by client-supplied ID without ownership checks (horizontal and vertical IDOR).",
        },
        {
          layer: "Reference handler",
          component: "POST /api/register",
          purpose:
            "Remains parameterized inside the vulnerable codebase so reviewers can compare prepared statements directly beside string-interpolated queries.",
        },
        {
          layer: "Patched branch",
          component: "Prepared statements, HMAC session cookies, 403 ownership guard",
          purpose:
            "Binds all SQL parameters strictly as values, signs session cookies with HMAC, and returns HTTP 403 on /api/profile when the requested record belongs to another account.",
        },
        {
          layer: "Deterministic lab store",
          component: "SQLite, better-sqlite3",
          purpose:
            "Seeds the exact same 21 synthetic accounts on first boot so demonstrations never drift or expose real credentials.",
        },
      ],
    },
    decisions: [
      {
        choice: "Embedded SQLite (better-sqlite3) over a managed remote SQL database",
        tradeoff:
          "Keeps the lab self-contained and deterministic; serverless cold starts reset the file cleanly between demonstrations without manual teardown. The trade-off is that newly registered test accounts do not persist across instance restarts.",
      },
      {
        choice: "Separate vulnerable and patched Git branches instead of a runtime toggle",
        tradeoff:
          "Eliminates the risk of a broken feature flag masking a vulnerability and lets reviewers inspect clean diffs per handler. The cost is porting shared UI or layout fixes across both branches manually.",
      },
      {
        choice: "Synthetic 21-account seed with diagnostic query output confined to the lab",
        tradeoff:
          "Printing executed queries and raw SQLite errors makes SQL injection payloads observable during grading while zero real user data is at risk. Those diagnostic outputs must never be copied into a production app.",
      },
    ],
    outcome:
      "Deployed on Vercel for academic demonstration with documented vulnerable and patched code paths covering SQL injection on POST /api/login and GET /api/search, plus horizontal and vertical IDOR on GET /api/profile.",
    nextSteps: [
      "Publish a side-by-side code diff comparing each vulnerable route handler against its patched branch counterpart.",
      "Add an automated verification script that replays every SQLi and IDOR test payload against both branches.",
    ],
    stack: ["Next.js 16", "TypeScript", "SQLite", "Vercel"],
    liveUrl: "https://finpro-kemjar.vercel.app/",
    repoUrl: "https://github.com/zakialkhairi/finpro-kemjar",
  },
  {
    slug: "esp32-smart-solar-tracker",
    title: "ESP32 Smart Solar Tracker & BMS",
    role: "Firmware & IoT Systems Engineer (Team Project)",
    year: 2026,
    type: "Team Project · Real-Time Systems & IoT",
    status: "COMPLETED",
    category: "Systems & IoT",
    summary:
      "Dual-core FreeRTOS solar tracking and battery management prototype separating real-time sensor control from Wi-Fi, MQTT, and HTTP alerting.",
    problem: [
      "On a single microcontroller loop, servo actuation, INA219 voltage/current monitoring, I2C LCD updates, and blocking network calls compete for the same execution thread.",
      "When Wi-Fi drops, an MQTT broker stalls, or an outbound HTTPS alert blocks during a TLS handshake, a single-loop design introduces servo jitter, misses power readings, and delays battery fault responses.",
    ],
    architecture: {
      overview:
        "Built on an ESP32 DevKit V1 in C++ using FreeRTOS Symmetric Multiprocessing (SMP). Core 1 is pinned exclusively to deterministic hardware tasks (TaskBMS, TaskSolarTracker, TaskDisplay) reading INA219 power sensors and LDR light differentials to drive an SG90 servo and a 16x2 I2C LCD. Core 0 owns Wi-Fi connectivity, MQTT telemetry publishing, and outbound HTTPS alerts to Discord and Telegram. Both cores exchange data strictly through FreeRTOS queues (g_qTelemetry, g_qCommand, g_qAlert), mutexes (g_mtxI2C, g_mtxState), and a binary semaphore (g_semEmergency).",
      flow: [
        "Hardware inputs: INA219 voltage/current sensors and LDR photoresistors on ESP32 DevKit V1",
        "Core 1 (real-time control): TaskBMS, TaskSolarTracker (SG90 servo), and TaskDisplay (16x2 I2C LCD)",
        "FreeRTOS IPC layer: g_qTelemetry, g_qCommand, g_qAlert + g_mtxI2C, g_mtxState + g_semEmergency",
        "Core 0 (network & alerts): Wi-Fi manager, MQTT telemetry publisher, and HTTPS webhooks (Discord, Telegram)",
      ],
      layers: [
        {
          layer: "Core 1 · Hardware tasks",
          component: "TaskBMS, TaskSolarTracker, TaskDisplay",
          purpose:
            "Polls INA219 sensors for battery safety, reads LDR differentials to position the SG90 servo, and refreshes the 16x2 I2C LCD without waiting on the network stack.",
        },
        {
          layer: "Core 0 · Network tasks",
          component: "Wi-Fi, MQTT client, HTTPS alerts",
          purpose:
            "Handles reconnects, publishes periodic telemetry snapshots over MQTT, and dispatches outbound Discord and Telegram alerts.",
        },
        {
          layer: "Inter-core queues",
          component: "g_qTelemetry, g_qCommand, g_qAlert",
          purpose:
            "Pass sensor readings from Core 1 to Core 0, forward remote commands back to Core 1, and queue fault alert payloads across cores.",
        },
        {
          layer: "Bus & fault sync",
          component: "g_mtxI2C, g_mtxState, g_semEmergency",
          purpose:
            "g_mtxI2C serializes INA219 and LCD access on the shared I2C bus, g_mtxState protects shared state structs, and g_semEmergency triggers immediate emergency handling.",
        },
      ],
    },
    decisions: [
      {
        choice: "Dual-core FreeRTOS SMP pinning (Core 1 hardware vs Core 0 networking) over a single super-loop",
        tradeoff:
          "Wi-Fi reconnects and TLS handshakes can stall Core 0 without disrupting servo actuation or INA219 battery protection on Core 1. The trade-off is higher firmware complexity: each task requires explicit stack sizing, priority assignment, and thread-safe IPC.",
      },
      {
        choice: "Single g_mtxI2C mutex over a second software I2C bus",
        tradeoff:
          "Prevents I2C bus contention between the INA219 sensors and the 16x2 LCD while keeping wiring and GPIO usage minimal. The cost is bounded wait latency whenever a display write overlaps a sensor poll.",
      },
      {
        choice: "Bounded queues (g_qTelemetry, g_qCommand, g_qAlert) and g_semEmergency over shared globals",
        tradeoff:
          "Removes race conditions on multi-field telemetry structs and isolates fault signaling from slow telemetry drains. Because queue depths are fixed at compile time, the producer must explicitly drop or overwrite stale readings if Core 0 stays offline.",
      },
    ],
    outcome:
      "Completed hardware and firmware prototype for Real-Time Systems & IoT coursework, demonstrating deterministic Core 1 sensor/actuation loops alongside Core 0 MQTT telemetry and Discord/Telegram HTTPS alerting.",
    nextSteps: [
      "Clean and publish the firmware repository with pinout and schematic notes.",
      "Document verified sampling intervals, queue depths, and battery protection thresholds directly from main.cpp.",
      "Log side-by-side INA219 output comparing tracked versus fixed-angle solar panel runs.",
    ],
    stack: ["ESP32", "C++", "FreeRTOS SMP", "MQTT", "INA219", "I2C LCD"],
    liveUrl: null,
    repoUrl: null,
  },
  {
    slug: "multimodal-accessibility-route",
    title: "Accessibility-Based Multimodal Route Processing",
    role: "Software & QA Engineer (Group 11)",
    year: 2026,
    type: "Group 11 Capstone · AI Engineering & QA",
    status: "COMPLETED",
    category: "Security & AI",
    summary:
      "Multimodal route-processing system using grounded tool-calling agents and end-to-end Playwright testing.",
    problem: [
      "Unconstrained LLM prompts frequently invent station names, transfer paths, or step-free access details when answering multimodal transit queries. For travelers relying on accessibility constraints, a plausible-sounding hallucination breaks the entire trip.",
      "The Group 11 capstone required a route-processing architecture where every stop, transfer, and accessibility claim comes from verifiable tool outputs, backed by automated browser verification across iterative Scrum sprints.",
    ],
    architecture: {
      overview:
        "Built in TypeScript as a collaborative Group 11 software engineering capstone. The system pairs an agentic AI tool-calling layer with explicit grounding rules that constrain generated route recommendations strictly to tool outputs. Delivery followed Scrum sprints with automated Playwright end-to-end browser suites validating UI and routing flows before sprint sign-off.",
      flow: [
        "User trip query specifying origin, destination, and accessibility requirements",
        "TypeScript agentic layer invokes structured route, station, and accessibility tools",
        "Grounding validation layer checks every stop and transfer against returned tool data",
        "Verified multimodal route recommendation rendered in the UI and tested via Playwright E2E",
      ],
      layers: [
        {
          layer: "Agentic tool layer",
          component: "TypeScript, structured tool-calling",
          purpose:
            "Translates natural-language trip requests into deterministic calls for stops, transfers, and accessibility metadata.",
        },
        {
          layer: "Grounding rules",
          component: "Output verification constraints",
          purpose:
            "Restricts route responses to entities returned by tools so fabricated stops or unsupported accessibility claims are rejected.",
        },
        {
          layer: "Automated QA",
          component: "Playwright E2E, Scrum sprint reviews",
          purpose:
            "Exercises real browser routing and UI flows automatically to catch regressions before each sprint delivery.",
        },
      ],
    },
    decisions: [
      {
        choice: "Structured tool-calling and explicit grounding rules over prompt-only instructions",
        tradeoff:
          "Forces stops, transfers, and accessibility attributes to come from structured tool responses rather than model memory. The trade-off is upfront tool schema maintenance: every new query type needs a corresponding tool contract before the agent can answer it.",
      },
      {
        choice: "Playwright browser E2E suites inside Scrum reviews over manual QA scripts",
        tradeoff:
          "Catches broken UI controls, form validation issues, and routing regressions in a real browser environment before merging. Browser tests run slower than unit tests and require updating selectors when interface markup changes.",
      },
      {
        choice: "Iterative Scrum sprints with clear module boundaries across Group 11",
        tradeoff:
          "Allowed tool integration, grounding checks, and Playwright test coverage to advance in parallel. The cost was tighter coordination around API payloads whenever sprint requirements shifted.",
      },
    ],
    outcome:
      "Delivered on schedule as the Group 11 software engineering capstone in late 2026 with grounded multimodal routing flows and automated Playwright E2E verification.",
    nextSteps: [
      "Confirm public repository and live deployment visibility with Group 11 before publishing external links.",
      "Expand Playwright coverage to fallback routing flows when an accessible station segment is temporarily unavailable.",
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
    role: "Frontend Engineer (Team of 4)",
    year: 2026,
    type: "Team Project · Full-Stack Web",
    status: null,
    category: "Full-Stack",
    summary:
      "Full-stack job application tracker separating a Next.js client from an Express.js API backed by PostgreSQL and Redis.",
    problem: [
      "Managing job and internship applications across spreadsheets breaks down as listings multiply: stage changes overwrite earlier dates, interview reminders get buried, and building conversion summaries requires brittle manual formulas.",
      "For our database systems course project, a four-person team built a structured tracker that records full status history and reminders while keeping the frontend cleanly separated from the relational backend.",
    ],
    architecture: {
      overview:
        "A decoupled web application pairing a Next.js and TypeScript frontend (my area of ownership) with an Express.js REST API, PostgreSQL for normalized relational storage, and Redis caching dashboard analytics aggregations.",
      flow: [
        "Browser UI: application table, stage filters, reminders, notes, and analytics view",
        "Next.js + TypeScript frontend client communicating over REST",
        "Express.js REST API handling accounts, companies, applications, status history, reminders, and notes",
        "PostgreSQL relational store + Redis analytics cache (5-minute TTL, cleared on write)",
      ],
      layers: [
        {
          layer: "Frontend client",
          component: "Next.js, TypeScript",
          purpose:
            "Renders filterable application lists, stage transition forms, follow-up reminders, notes, and the analytics dashboard.",
        },
        {
          layer: "REST API service",
          component: "Express.js",
          purpose:
            "Exposes endpoints for user accounts, companies, applications, chronological status history, reminders, and notes.",
        },
        {
          layer: "Primary persistence",
          component: "PostgreSQL",
          purpose:
            "Enforces relational integrity across accounts, companies, applications, and multi-stage status logs.",
        },
        {
          layer: "Analytics cache",
          component: "Redis",
          purpose:
            "Caches aggregated dashboard metrics for five minutes and invalidates entries on application mutations.",
        },
      ],
    },
    decisions: [
      {
        choice: "Standalone Express.js REST API over Next.js Route Handlers",
        tradeoff:
          "Kept frontend and database/API work cleanly decoupled across a four-person team with explicit HTTP boundaries. The trade-off is maintaining two runtime processes and agreeing on request/response contracts across repositories or folders.",
      },
      {
        choice: "Normalized PostgreSQL tables for status history instead of a single mutable status column",
        tradeoff:
          "Preserves an audit trail of every stage transition and timestamp for funnel analytics. The cost is extra join queries and schema migrations compared with a flat document model.",
      },
      {
        choice: "Redis cache with 5-minute TTL and write invalidation in front of dashboard statistics",
        tradeoff:
          "Avoids recalculating aggregate stage counts in PostgreSQL on repeated dashboard loads. In exchange, every mutation endpoint that changes an application's state must invalidate the cached keys to prevent stale numbers.",
      },
    ],
    outcome:
      "Built by a team of four for a database systems course (May 2026), with my work focused on the Next.js TypeScript frontend. Shipped application tracking, chronological status history, reminders, notes, multi-criteria filtering, and an analytics dashboard.",
    nextSteps: [
      "Confirm public repository link and deployment status before attaching external URLs.",
      "Add CSV export for application records and calendar (.ics) export for interview reminders.",
    ],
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
    institution: "Universitas Indonesia, Faculty of Engineering (FTUI)",
    period: "Expected Aug 2027",
    degree: "Bachelor of Engineering",
    field: "Computer Engineering (Teknik Komputer)",
    highlights: [
      "Undergraduate student in the Department of Electrical Engineering.",
      "Focus on computer networks, systems, and security.",
      "Mandatory Kerja Praktik (KP) scheduled for July 2027.",
    ],
    coursework: [
      "Operating Systems",
      "Computer Networks",
      "Network Security",
      "Embedded Systems",
      "Real-Time Systems & IoT",
      "Database Systems",
      "Computer Architecture",
      "Software Engineering",
      "Algorithms",
      "Digital Logic",
    ],
  },
  {
    institution: "SMA Negeri 8 Jakarta",
    period: "2021 to 2024",
    degree: "Senior High School",
    field: null,
    highlights: [],
    coursework: ["Mathematics & Natural Sciences"],
  },
];

export const certifications: Certification[] = [
  {
    id: "ccna-srwe",
    name: "CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco Networking Academy",
    date: "May 28, 2026",
    credentialUrl: null,
  },
  {
    id: "ccna-itn",
    name: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    date: "2026",
    credentialUrl: null,
  },
  {
    id: "redhat-rh104",
    name: "Getting Started with Linux Fundamentals (RH104 - RHA, v9.1)",
    issuer: "Red Hat",
    date: "2026",
    credentialUrl: null,
  },
];
