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
      "Jabodetabek rail services operate under separate agencies with separate schedule apps and no shared view of station crowding. Commuters switching between KRL Commuter Line, MRT Jakarta, and LRT Jabodebek have to check multiple sources before boarding. Lintara brings those three networks into one map and schedule explorer, while marking TransJakarta clearly as coming soon.",
    architecture: {
      overview:
        "Static map geometry is decoupled from structured schedules and short-lived crowd state. MapLibre GL JS loads viewport vector tiles via HTTP Range requests from one Protomaps PMTiles archive, while Next.js routes query Neon PostgreSQL for station schedules and Upstash Redis for expiring crowd signals.",
      flow: [
        "Browser with MapLibre GL JS + Protomaps PMTiles",
        "Next.js App Router, one dedicated view per rail network",
        "Upstash Redis for expiring crowd state, Neon PostgreSQL (Drizzle ORM) for stations and schedules",
      ],
      layers: [
        {
          layer: "Vector basemap",
          component: "MapLibre GL JS, Protomaps PMTiles",
          purpose:
            "Renders Greater Jakarta rail corridors, stations, and basemap tiles directly in the browser from a static archive.",
        },
        {
          layer: "Application & API",
          component: "Next.js, TypeScript",
          purpose:
            "Serves network-specific views and typed API handlers for station lookups, timetables, and crowd reports.",
        },
        {
          layer: "Live crowd store",
          component: "Upstash Redis",
          purpose: "Stores short-lived station crowd signals with fast reads and automatic expiry.",
        },
        {
          layer: "Relational records",
          component: "Neon PostgreSQL, Drizzle ORM",
          purpose:
            "Persists structured station metadata, line mappings, and schedule records through typed queries.",
        },
      ],
    },
    decisions: [
      {
        choice: "Single static PMTiles archive instead of a live tile server",
        tradeoff:
          "Eliminates tile-server hosting and per-tile API quotas by serving byte ranges from static storage. Updating basemap geometry requires regenerating and republishing the archive rather than editing a database row.",
      },
      {
        choice: "Crowd estimates combining schedule baselines with anonymous rider reports",
        tradeoff:
          "Every station shows a usable estimate even when recent rider submissions are sparse. The output is an estimate rather than a turnstile count, so the interface labels it plainly as an estimate.",
      },
      {
        choice: "Separate route and layout per rail network",
        tradeoff:
          "Each network exposes only what its underlying data supports: KRL pairs schedules with live crowd inputs, while MRT Jakarta and LRT Jabodebek present headway and pattern views instead of empty placeholders.",
      },
    ],
    outcome:
      "Live on Vercel, covering 84 KRL Commuter Line stations, 13 MRT Jakarta stations, and 18 LRT Jabodebek stations. TransJakarta is marked as coming soon on the live site, and the repository remains private.",
    nextSteps: [
      "Add TransJakarta corridor routes and stop schedules once structured feed data is verified.",
      "Automate PMTiles basemap rebuilds when OpenStreetMap rail geometries or new stations open.",
      "Profile basemap tile transfer sizes and API query timings on throttled mobile connections.",
    ],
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
      "Demonstrating SQL injection and broken object-level authorization in a Network Security (Keamanan Jaringan) course requires a target that is legal to test, isolated from real user data, and repeatable across every walkthrough. Finpro Kemjar provides that lab environment alongside a parameterized endpoint for side-by-side remediation review.",
    architecture: {
      overview:
        "Next.js 16 route handlers talk directly to an embedded SQLite database through better-sqlite3. First request access automatically seeds 21 fictional accounts (one admin and 20 students) so exploit walkthroughs stay reproducible with zero external database setup.",
      flow: [
        "Browser UI: login, registration, student search, and profile view",
        "Next.js 16 route handlers (three vulnerable endpoints, one parameterized reference)",
        "better-sqlite3 synchronous driver",
        "Seeded SQLite database (1 admin + 20 fictional student accounts)",
      ],
      layers: [
        {
          layer: "Vulnerable routes",
          component: "/api/login, /api/search, /api/profile",
          purpose:
            "Expose string-interpolated SQL queries and missing session ownership checks for controlled exploit walkthroughs.",
        },
        {
          layer: "Reference safe route",
          component: "/api/register",
          purpose:
            "Uses parameterized SQL queries so reviewers can compare the fix directly beside the vulnerable code.",
        },
        {
          layer: "Lab database",
          component: "SQLite, better-sqlite3",
          purpose:
            "Seeds 21 fictional accounts automatically on startup so every demo run starts from identical records.",
        },
      ],
    },
    decisions: [
      {
        choice: "Embedded SQLite with automatic seeding instead of a remote database",
        tradeoff:
          "Removes database provisioning overhead and guarantees identical starting accounts on every run. On serverless hosting the filesystem resets across cold starts, so newly registered test accounts are ephemeral.",
      },
      {
        choice: "Displaying the executed query and raw database error on the login lab",
        tradeoff:
          "Makes SQL syntax manipulation and error-based leaks immediately visible during classroom walkthroughs. Production applications must strip both query echo and raw engine errors.",
      },
      {
        choice: "One parameterized handler placed next to three vulnerable endpoints",
        tradeoff:
          "Allows direct code comparison between vulnerable concatenation and prepared statements in one repository. The portal as a whole remains intentionally insecure and restricted to lab demonstrations.",
      },
    ],
    outcome:
      "Live on Vercel with public source code. Reproducibly demonstrates login-bypass, error-based, and UNION-based SQL injection alongside horizontal and vertical IDOR across 21 seeded fictional accounts.",
    nextSteps: [
      "Add a toggleable patched mode so reviewers can test each exploit payload against its fixed handler in the browser.",
      "Add automated security regression tests verifying both exploit behavior on vulnerable routes and rejection on patched equivalents.",
    ],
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
      "A fixed solar panel loses incident light as the sun moves across the sky, while the battery behind it needs continuous voltage and current monitoring to detect low-charge or load issues early. One ESP32 handles both roles in a single firmware build (main.cpp): steering the panel, displaying readings locally, and pushing telemetry remotely.",
    architecture: {
      overview:
        "Hardware sensing and actuation are isolated from Wi-Fi networking across the ESP32's two cores under FreeRTOS. Local control loops read the LDR array and INA219 sensor, drive the SG90 servo, and refresh the 16x2 I2C LCD, while a dedicated network task handles MQTT publishing and chat webhooks.",
      flow: [
        "LDR light array and INA219 voltage/current sensor",
        "ESP32 dual-core FreeRTOS tasks (control task separated from Wi-Fi/network task)",
        "Local actuators & readout: SG90 servo and 16x2 I2C LCD",
        "Remote telemetry: MQTT broker plus Discord and Telegram HTTP webhooks",
      ],
      layers: [
        {
          layer: "Sensing",
          component: "LDR array, INA219",
          purpose:
            "Measures differential light direction for tracking alongside battery bus voltage and load current.",
        },
        {
          layer: "Real-time control",
          component: "ESP32, FreeRTOS, C++ (main.cpp)",
          purpose:
            "Separates sensor polling and servo adjustments from blocking Wi-Fi and HTTP calls across two CPU cores.",
        },
        {
          layer: "On-device interface",
          component: "SG90 servo, 16x2 I2C LCD",
          purpose:
            "Rotates the panel toward the brighter light reading and shows live battery telemetry without network dependency.",
        },
        {
          layer: "Remote telemetry",
          component: "MQTT, Discord & Telegram HTTP webhooks",
          purpose: "Streams periodic readings over MQTT and pushes threshold alerts to chat channels.",
        },
      ],
    },
    decisions: [
      {
        choice: "Pinning sensing/control and networking to separate FreeRTOS tasks",
        tradeoff:
          "Keeps Wi-Fi reconnects and HTTP webhook timeouts from stalling servo motion or LCD updates. Sharing sensor snapshots between tasks requires careful synchronization to avoid torn reads.",
      },
      {
        choice: "Closed-loop LDR sensing instead of clock-and-GPS solar tracking",
        tradeoff:
          "Eliminates external RTC modules and geographic configuration while responding to real ambient light. Moving shadows or dense clouds can still mislead differential sensor readings.",
      },
      {
        choice: "Pairing a local 16x2 I2C LCD with remote MQTT and webhook alerts",
        tradeoff:
          "Battery status stays readable directly at the hardware rig if Wi-Fi drops. Maintaining both local display formatting and remote alert payloads adds firmware surface area.",
      },
    ],
    outcome:
      "Single dual-core FreeRTOS firmware integrating automated light tracking, INA219 battery sensing, local LCD display, MQTT publishing, and Discord/Telegram alert hooks. Power-gain benchmarks are omitted until side-by-side bench measurements are recorded.",
    nextSteps: [
      "Publish the main.cpp firmware source with wiring schematics and FreeRTOS task allocation notes.",
      "Log fixed-angle versus tracked energy output with INA219 readings to verify real power gain.",
      "Add local non-volatile buffering so telemetry readings survive temporary Wi-Fi dropouts.",
    ],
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
    summary:
      "AI-agent route processor that plans multimodal trips around accessibility constraints.",
    problem:
      "Standard transit routers optimize for shortest travel time or distance, which often produces itineraries with stairs, steep transfers, or unequipped stops. Group 11 built an AI-agent multimodal route processor that treats accessibility constraints as first-class routing inputs rather than optional afterthoughts.",
    architecture: {
      overview:
        "Trip requests and traveler accessibility requirements enter an agent constrained to structured tool calls. The agent retrieves transit segments and stop accessibility metadata through explicit tools, filters outputs through grounding rules, and undergoes end-to-end verification in Playwright across Scrum sprints.",
      flow: [
        "Trip request with traveler accessibility constraints",
        "AI routing agent (structured tool-calling)",
        "Transit and station accessibility tool queries",
        "Explicit grounding rules validating route constraints",
        "Verified multimodal route recommendation (Playwright E2E tested)",
      ],
      layers: [
        {
          layer: "Agent orchestration",
          component: "TypeScript, structured tool-calling",
          purpose:
            "Queries transit and accessibility data through typed tools instead of generating routes from model memory.",
        },
        {
          layer: "Constraint guardrail",
          component: "Grounding rules",
          purpose:
            "Rejects or constrains route suggestions that lack backing transit or accessibility records.",
        },
        {
          layer: "Release verification",
          component: "Playwright E2E, Scrum sprints",
          purpose:
            "Exercises core routing flows in a real browser across sprint increments before release.",
        },
      ],
    },
    decisions: [
      {
        choice: "Structured tool-calling over free-form LLM route generation",
        tradeoff:
          "Binds stop names, transfers, and accessibility attributes to real tool outputs instead of model recall. Adding new transit capabilities requires designing and maintaining explicit tool schemas.",
      },
      {
        choice: "Explicit grounding rules before returning a route",
        tradeoff:
          "Prevents unsupported accessibility promises from reaching travelers. Coverage is strictly limited to routes present in the verified dataset.",
      },
      {
        choice: "Browser-level Playwright tests across Scrum sprints",
        tradeoff:
          "Catches broken routing and UI integration issues under realistic user flows. End-to-end browser suites run slower and require tighter fixture upkeep than unit tests.",
      },
    ],
    outcome:
      "Delivered by Group 11 across Scrum sprints, pairing structured AI tool-calling and grounding rules with automated Playwright end-to-end tests on core routing flows.",
    nextSteps: [
      "Incorporate live facility status such as elevator outages or temporary platform barriers into the tool layer.",
      "Expand Playwright fixtures to cover fallback multimodal transfers when an accessible segment is unavailable.",
    ],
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
      "Tracking dozens of internship or job applications across spreadsheets and email threads makes it easy to miss interview follow-ups or lose context on past rounds. Applytics keeps every stage change, reminder, and company note in one record and summarizes response rates in a dashboard.",
    architecture: {
      overview:
        "Incoming web traffic routes through Cloudflare Tunnel to an Nginx reverse proxy on a Linux VPS, separating frontend traffic for Next.js from API calls to Express.js. PostgreSQL holds primary application records and auth state, while Redis caches aggregated response analytics.",
      flow: [
        "Browser client",
        "Cloudflare Tunnel -> Nginx reverse proxy on Linux VPS",
        "Next.js + TypeScript frontend",
        "Express.js REST API (JWT auth + email verification)",
        "PostgreSQL primary storage + Redis analytics cache",
      ],
      layers: [
        {
          layer: "Edge & proxy",
          component: "Cloudflare Tunnel, Nginx, Linux VPS",
          purpose:
            "Exposes the web app and API over an outbound tunnel without opening inbound HTTP/HTTPS ports on the VPS.",
        },
        {
          layer: "Frontend",
          component: "Next.js, TypeScript",
          purpose:
            "Implements the multi-stage status timeline, interview reminders, notes editor, and analytics views.",
        },
        {
          layer: "REST API",
          component: "Express.js, JWT",
          purpose:
            "Handles authenticated CRUD endpoints, JWT session tokens, and email verification flows.",
        },
        {
          layer: "Persistence & cache",
          component: "PostgreSQL, Redis",
          purpose:
            "Stores application histories reliably in PostgreSQL and caches response-rate aggregates in Redis.",
        },
      ],
    },
    decisions: [
      {
        choice: "Dedicated Express.js REST API separate from the Next.js frontend",
        tradeoff:
          "Lets UI architecture and backend auth or persistence evolve and deploy independently. Keeping request and response contracts aligned requires explicit coordination across both services.",
      },
      {
        choice: "Redis cache in front of PostgreSQL for dashboard analytics",
        tradeoff:
          "Avoids recomputing stage conversion counts on every dashboard load. Cached metrics can lag briefly until cache invalidation runs after status writes.",
      },
      {
        choice: "Self-managed Linux VPS behind Nginx and Cloudflare Tunnel",
        tradeoff:
          "Avoids exposing inbound ports directly on the server while keeping full control over Nginx routing and runtime processes. OS updates, process supervision, and uptime stay the team's responsibility.",
      },
    ],
    outcome:
      "Deployed on a Linux VPS behind Nginx and Cloudflare Tunnel. My part covered frontend UI architecture, client routing, and REST API integration for timelines, notes, and analytics views.",
    nextSteps: [
      "Verify long-term VPS hosting status and publish sanitized repository documentation.",
      "Add CSV application exports and standard .ics calendar feeds for upcoming interview reminders.",
    ],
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
