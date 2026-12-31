export type ProjectStatus = "ACTIVE" | "DEPLOYED" | "COMPLETED";

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  ACTIVE: "Live",
  DEPLOYED: "Deployed",
  COMPLETED: "Completed",
};

export const categories = ["Full-Stack", "Systems & IoT", "Security & AI"] as const;
export type Category = (typeof categories)[number];

export type ProjectOrigin = "Solo Project" | "Lecture Project";

/** null marks a fact that is still open in docs/TODO_LINKS.md. The UI leaves it out. */
export type Project = {
  slug: string;
  title: string;
  role: string;
  year: number;
  type: string;
  origin: ProjectOrigin;
  preparation: string;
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
  /** Key of its picture in media.ts. */
  id: string;
  title: string;
  period: string;
  focus: string;
  category: Category;
  icon?: "globe" | "chip" | "code";
  origin: ProjectOrigin;
  preparation: string;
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
    origin: "Solo Project",
    preparation: "Solo",
    status: "ACTIVE",
    category: "Full-Stack",
    summary:
      "Public-transit crowd-density heatmap and schedule web app for Greater Jakarta's rail lines.",
    problem: [
      "Commuters across Greater Jakarta switch between separate apps and static tables to check KRL Commuter Line, MRT Jakarta, and LRT Jabodebek schedules, with no quick view of how crowded a station is likely to be.",
      "An interactive regional map usually means a metered commercial map API or a self-hosted PostGIS tile server. A solo, zero-budget commuter tool can carry neither, and the rail geography of Jabodetabek changes slowly. Crowd data has the opposite problem: it is only useful for minutes, and it must not reveal where one person is.",
    ],
    architecture: {
      overview:
        "Lintara keeps map geometry, timetables, and crowd signals in separate stores because each one changes at its own pace. MapLibre GL JS draws the basemap straight from a single Protomaps (PMTiles) archive over HTTP Range requests. The Next.js App Router serves a mode hub, one map route per rail network, and the API. Neon PostgreSQL with Drizzle ORM holds stations and schedules, and Upstash Redis holds crowd counts that expire on their own.",
      flow: [
        "Browser: MapLibre GL JS draws the basemap from byte ranges of one PMTiles archive",
        "Rider (optional): shares a location or taps a crowd report on the KRL map",
        "Next.js API: matches the nearest station, discards the coordinates, and counts each device once",
        "Upstash Redis: short-lived contributor counts per station",
        "Score from 0 to 100: the schedule pattern, adjusted once a station has three contributors",
        "Map and station panel: crowd level next to departures from Neon PostgreSQL",
      ],
      layers: [
        {
          layer: "Vector basemap",
          component: "MapLibre GL JS, Protomaps (PMTiles)",
          purpose:
            "Reads only the tiles in view from one 25 MB static file. There is no tile server and no map API key.",
        },
        {
          layer: "Application & API",
          component: "Next.js App Router, TypeScript",
          purpose:
            "Serves the mode hub, the KRL, MRT, and LRT maps, and the endpoints for schedules, crowd levels, and rider reports.",
        },
        {
          layer: "Relational store",
          component: "Neon PostgreSQL, Drizzle ORM",
          purpose:
            "Holds stations, departure schedules, and baseline crowd patterns for KRL Commuter Line (84 stations), MRT Jakarta (13), and LRT Jabodebek (18).",
        },
        {
          layer: "Ephemeral state",
          component: "Upstash Redis",
          purpose:
            "Holds contributor counts in five-minute windows with automatic expiry, which keeps volatile rider data out of the relational database in production.",
        },
      ],
    },
    decisions: [
      {
        choice: "One PMTiles archive over a hosted map API or a live tile server",
        tradeoff:
          "Opening the KRL map reads about 390 KB of the 25 MB archive in five range requests on a desktop screen (measured on the live site in December 2026). Nothing has to render tiles, and no map vendor meters the views. In exchange, a change in geography means rebuilding and uploading the archive by hand.",
      },
      {
        choice: "Schedule pattern first, rider signals only from three contributors",
        tradeoff:
          "One or two riders never move a score, so the map is useful before anyone shares and a lone rider does not show up in it. The cost is that live adjustments stay rare while few people take part.",
      },
      {
        choice: "No automatic failover for live crowd data",
        tradeoff:
          "When the live store is down, the API refuses new reports with a 503 and the map falls back to schedule patterns. Switching to a second store mid-flight would split the counts and could count one rider twice. The price is a single point of failure for the live feature.",
      },
      {
        choice: "A static mode hub with one map route per network",
        tradeoff:
          "Someone checking MRT Jakarta does not download the KRL map, its track geometry, or its live controls. It adds one tap before the first map, and shared behavior has to be checked on three routes.",
      },
    ],
    outcome:
      "Live on Vercel and actively maintained as a solo project, with the reasoning behind each larger choice kept in 15 architecture decision records. Coverage is 115 rail stations: 84 on KRL Commuter Line across five routes, 13 on MRT Jakarta, and 18 on LRT Jabodebek. Rider input works on KRL only, and TransJakarta is listed as coming soon. Crowd levels are estimates from schedule patterns and voluntary reports, not passenger counts.",
    nextSteps: [
      "Compare the crowd estimates with counts taken at real stations.",
      "Add TransJakarta corridor and shelter data, currently marked as coming soon on the live site.",
      "Measure first-paint time on slow mobile networks.",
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
    slug: "esp32-smart-solar-tracker",
    title: "ESP32 Smart Solar Tracker & BMS",
    role: "Firmware & IoT Systems Engineer (Team Project)",
    year: 2026,
    type: "Team Project · Real-Time Systems & IoT",
    origin: "Lecture Project",
    preparation: "Team of 4",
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
    slug: "ntd",
    title: "NTD (Navigation of Transportation for Disabled)",
    role: "AI/Data Engineer & QA Lead (Group 11)",
    year: 2026,
    type: "Software Engineering Project · Team of Three",
    origin: "Lecture Project",
    preparation: "Team of 3",
    status: "COMPLETED",
    category: "Security & AI",
    summary:
      "Accessible route planner for Greater Jakarta transit that scores station facilities and rejects generated text its data cannot support.",
    problem: [
      "Travelers who use a wheelchair, push a stroller, or cannot manage stairs often learn only on arrival that a transfer station lacks the lift or ramp they need. The information is spread across separate operator apps, and none of the apps we compared weighed facilities when suggesting a route.",
      "The data has gaps of its own. The transit API behind the project has no record type for ramps, for example. A language model tends to fill such gaps with confident guesses, and a wrong claim about step-free access can end a trip halfway. Every station, number, and facility claim therefore had to trace back to stored data.",
    ],
    architecture: {
      overview:
        "An Express.js and TypeScript API plans the route, scores each station, and writes the trip summary, and a Next.js frontend shows the result. The default pipeline is rule-based and runs without a language model. An optional LLM mode lets an agent choose among routes the planner has already computed, through tool calls, and then write the summary. If the model fails or its text does not pass validation, the default result is used.",
      flow: [
        "Trip request: origin, destination, departure time, modes to avoid, and required facilities",
        "Route planner: builds candidates across KRL, MRT, LRT, and TransJakarta from cached transit data",
        "Facility scoring: rates each station and looks for up to three alternatives in the same hub when a transfer falls short",
        "Grounding guard: checks the summary against the tool results, or replaces it with a fixed template",
        "Next.js frontend: routes, facility status, and a data-source disclaimer",
      ],
      layers: [
        {
          layer: "Route planner",
          component: "Express.js, TypeScript, zod",
          purpose:
            "Validates the request, builds route candidates, and exposes stations, routes, facilities, and alternatives as tools with fixed input schemas.",
        },
        {
          layer: "Facility scoring",
          component: "Weighted rules, 0 to 100",
          purpose:
            "Weighs lifts (40), accessible toilets (25), escalators (20), and ramps (15), and treats 70 as adequate. A lift can stand in for an escalator, but not the other way around.",
        },
        {
          layer: "Grounding guard",
          component: "Output validation",
          purpose:
            "Rejects text that names a station outside the result, cites a number missing from the tool data, contradicts a facility status, or contains a link.",
        },
        {
          layer: "Data access",
          component: "PostgreSQL cache, Commute Data API",
          purpose:
            "Answers from the cache first, merges duplicate requests, and serves a stale copy for up to seven days while it refreshes.",
        },
        {
          layer: "Automated tests",
          component: "Jest, Supertest",
          purpose:
            "Cover the API, domain rules, stores, and adapters against fixture data, so the suite runs offline.",
        },
      ],
    },
    decisions: [
      {
        choice: "Rules plan the route, and the language model is optional",
        tradeoff:
          "The same request gives the same answer, which makes results testable and removes a model bill per search. The price is that each new travel preference needs its own rule, and the default summaries all follow one template.",
      },
      {
        choice: "Validate the generated text as well as the prompt",
        tradeoff:
          "Prompt instructions alone cannot stop a model from inventing a platform or a travel time, so the guard compares each claim with the tool data. Strict matching also rejects some harmless sentences, and those trips show the template instead.",
      },
      {
        choice: "Label missing facility data as unknown",
        tradeoff:
          "Unknown and unavailable are different answers for someone planning a step-free trip, so the planner reports them separately. Some routes end without a clear yes, and closing those gaps takes manual entry in the admin panel.",
      },
      {
        choice: "Cached transit data over live calls on every search",
        tradeoff:
          "Searches keep working when the source API is slow or rate-limited. Facility data can lag behind reality, so every answer says that it is not real time.",
      },
      {
        choice: "Human approval for service advisories",
        tradeoff:
          "A second agent drafts advisories from operator posts, and none of them affects routing until an admin approves it. A misread post cannot close a station, but a real disruption reaches travelers later.",
      },
    ],
    outcome:
      "Working prototype completed in November 2026 by a team of three. My part was the agent design, tool calling, grounding rules, and test strategy. The backend suite passes with 322 Jest tests in 27 files and 92.5% line coverage. The source data has no live lift status, so the planner cannot know about a lift that failed this morning unless an admin records it.",
    nextSteps: [
      "Run usability tests with wheelchair users, older travelers, and parents with strollers.",
      "Fill in missing ramp and entrance data through the admin panel, starting with the main interchange stations.",
      "Add browser end-to-end tests for route search and the admin publishing flow.",
    ],
    stack: ["TypeScript", "Node.js", "Express.js", "Next.js", "PostgreSQL", "Agentic Tool Calling", "Jest"],
    liveUrl: null,
    repoUrl: null,
  },
];

export const labs: LabItem[] = [
  {
    id: "smart-door-lock",
    title: "AVR Assembly Hardware Modules",
    period: "Apr to May 2026",
    focus: "Embedded Systems",
    category: "Systems & IoT",
    origin: "Lecture Project",
    preparation: "Team of 4",
    summary:
      "Bare-metal ATmega328P programs covering an Arduino-based Smart Door Lock with multi-mode password access, hardware interrupts, timer-based lockout, direct register control, I2C/TWI sensor communication, ADC, and UART serial monitoring.",
    stack: ["AVR Assembly", "ATmega328P", "I2C/TWI", "UART"],
    repoUrl: null,
  },
  {
    id: "16-bitonic-sorting",
    title: "16-Channel Bitonic Sorting Network",
    period: "Dec 2025",
    focus: "Digital Systems",
    category: "Systems & IoT",
    origin: "Lecture Project",
    preparation: "Team of 4",
    summary:
      "Team-built parallel hardware sorting network using Bitonic Sort in VHDL, simulated in ModelSim and synthesized in Quartus for Intel FPGA.",
    stack: ["VHDL", "Intel FPGA", "ModelSim / Quartus"],
    repoUrl: "https://github.com/Hadar15/Kelompok10_FINPRO_PSD",
  },
  {
    id: "is-there-anyone",
    title: "Is There Anyone?",
    period: "2025",
    focus: "Object-Oriented Programming",
    category: "Full-Stack",
    icon: "code",
    origin: "Lecture Project",
    preparation: "Team of 4",
    summary:
      "2D top-down indie horror escape game built in Java using object-oriented inheritance, encapsulation, mission progression, ghost avoidance, and a multi-state game loop.",
    stack: ["Java", "OOP"],
    repoUrl: null,
  },
  {
    id: "fast",
    title: "FAST (Flood Alert System)",
    period: "2024",
    focus: "Digital Electronics",
    category: "Systems & IoT",
    origin: "Lecture Project",
    preparation: "Team of 4",
    summary:
      "Hardware flood early warning system using an HC-SR04 ultrasonic sensor, IC 555 timer, NOR gate latch, binary counter, LED and buzzer alerts, and a 7-segment event counter validated in Proteus.",
    stack: ["HC-SR04", "IC 555 Timer", "NOR Gate Latch", "7-Segment Display", "Proteus"],
    repoUrl: null,
  },
];

/** The icon of each item is in media.ts and its website in stackLinks, under the same name. */
export const stack: StackCategory[] = [
  {
    name: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C", "C++", "Java", "SQL"],
  },
  {
    name: "Frontend & UI",
    items: ["Next.js", "React", "Tailwind CSS", "MapLibre GL JS", "Motion", "Figma"],
  },
  {
    name: "Backend & Data",
    items: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Redis (Upstash)",
      "Drizzle ORM",
      "Postman",
    ],
  },
  {
    name: "Systems, Network, & IoT",
    items: ["Ubuntu", "Kali Linux", "Docker", "ESP32", "Arduino", "Vercel", "Netlify"],
  },
  {
    name: "Worktools",
    items: ["Git", "GitHub", "Playwright", "ChatGPT", "Claude", "Gemini", "T3 Code"],
  },
];

/** JavaScript and SQL have no website of their own: MDN and the ISO standard stand in. */
export const stackLinks: Record<string, string> = {
  TypeScript: "https://www.typescriptlang.org/",
  JavaScript: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  Python: "https://www.python.org/",
  C: "https://www.c-language.org/",
  "C++": "https://isocpp.org/",
  Java: "https://dev.java/",
  SQL: "https://www.iso.org/standard/76583.html",
  "Next.js": "https://nextjs.org/",
  React: "https://react.dev/",
  "Tailwind CSS": "https://tailwindcss.com/",
  "MapLibre GL JS": "https://maplibre.org/projects/gl-js/",
  Motion: "https://motion.dev/",
  Figma: "https://www.figma.com/",
  "Node.js": "https://nodejs.org/",
  "Express.js": "https://expressjs.com/",
  PostgreSQL: "https://www.postgresql.org/",
  MySQL: "https://www.mysql.com/",
  SQLite: "https://sqlite.org/",
  "Redis (Upstash)": "https://upstash.com/",
  "Drizzle ORM": "https://orm.drizzle.team/",
  Postman: "https://www.postman.com/",
  Ubuntu: "https://ubuntu.com/",
  "Kali Linux": "https://www.kali.org/",
  Docker: "https://www.docker.com/",
  ESP32: "https://www.espressif.com/en/products/socs/esp32",
  Arduino: "https://www.arduino.cc/",
  Vercel: "https://vercel.com/",
  Netlify: "https://www.netlify.com/",
  Git: "https://git-scm.com/",
  GitHub: "https://github.com/",
  Playwright: "https://playwright.dev/",
  ChatGPT: "https://chatgpt.com/",
  Claude: "https://claude.com/",
  Gemini: "https://gemini.google.com/",
  "T3 Code": "https://t3.codes/",
};

export const experience: ExperienceItem[] = [
  {
    role: "Teaching Assistant, Advanced Mathematics (Matematika Lanjut)",
    organization: "Universitas Indonesia",
    period: "Aug 2026 to Dec 2026",
    highlights: [],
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
    period: "Expected Aug 2028",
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
