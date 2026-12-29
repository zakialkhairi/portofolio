# Portfolio Content Brief — Muhammad Zaki Al Khairi

> Source of truth for all copy, metadata, projects, labs, stack, and education on the portfolio website.
> **Strict rule:** Do not invent download counts, user numbers, GitHub stars, testimonials, or unverified metrics. Anything marked `[TODO]` or `[VERIFY]` belongs in `docs/TODO_LINKS.md` and must render gracefully or remain hidden until confirmed.
>
> **Read §11 first.** It lists where the repositories and live sites disagree with §1 to §10. The website follows §11.

---

## 1. Identity & Global Metadata

| Field | Value |
| :--- | :--- |
| Full Name | Muhammad Zaki Al Khairi |
| Short Name / Handle | Zaki · `@zakialkhairi` |
| Monogram | `ZK` |
| Role Line | Computer Engineering Student · Systems, Networking & Web |
| Institution | Universitas Indonesia — Dept. of Electrical Engineering, Faculty of Engineering |
| Location | Jakarta Selatan / Depok, Indonesia |
| Timezone | `Asia/Jakarta` (WIB, UTC+7) |
| Status Badge | `Open for KP / Internship — July 2027` |
| Expected Graduation | August 2027 (target) |
| Public Email | `zakialkhairi16@gmail.com` `[VERIFY_PUBLIC_EMAIL]` |
| GitHub | `https://github.com/zakialkhairi` |
| LinkedIn | `https://www.linkedin.com/in/zakialkhairi/` |
| Site URL | `[TODO: NEXT_PUBLIC_SITE_URL]` |
| Phone Number | **DO NOT PUBLISH** (keep out of public repository and JSON-LD) |

---

## 2. Voice & Anti-Cliché Copy Rules

- **Register:** Plain, direct engineering English. Prefer nouns, verbs, and concrete constraints over adjectives.
- **Banned words:** *passionate, innovative, cutting-edge, dedicated, seamless, synergy, leverage, elevate, robust, enthusiast, lifelong learner, crafting digital experiences, turning ideas into reality, pixel-perfect guru*.
- **Copy ratio:** Every section should explain *what the system does*, *what constraint drove the design*, and *which tools were used*—not self-praise.

---

## 3. Hero & About Copy

### Hero Tagline
`Computer Engineering student building networked systems, embedded firmware, and web tools.`

### Hero Subline (Optional micro-label)
`Teknik Komputer · Universitas Indonesia · Available July 2027`

### About Section (Short)
> I'm Zaki, a Computer Engineering undergraduate at Universitas Indonesia working across Linux systems, computer networks, cybersecurity, embedded hardware, and full-stack web development.
>
> Most of my projects start from a practical constraint: serving Greater Jakarta transit data without heavy tile infrastructure, isolating SQL injection and IDOR flaws inside a controlled academic portal, or pinning real-time sensor and network tasks onto separate ESP32 cores. I rely on public transit daily and care about software that stays fast, legible, and straightforward to debug.
>
> Currently looking for a *Kerja Praktik* (engineering internship) in networking, Linux infrastructure, security, or full-stack engineering starting **July 2027**.

### Quick Highlights (3 concise bullets)
- **Coursework focus:** Operating Systems, Computer Networks, Network Security, Real-Time Systems & IoT, Embedded Systems, Database Systems, and Modern Computer Architecture.
- **Credential:** CCNA: Switching, Routing, and Wireless Essentials — Cisco Networking Academy (May 2026).
- **Teaching:** Teaching Assistant — Advanced Mathematics (*Matematika Lanjut*), Universitas Indonesia `[VERIFY_DATES]`.

---

## 4. Navigation Labels (`SYS_NAV // REV_01`)

- `01 //HOME` → `/`
- `02 //PROJECTS` → `/projects`
- `03 //STACK` → `/#stack`
- `04 //NOTES` → `/#notes`
- Action button: `⌘K` (Command Palette trigger)

---

## 5. Flagship Projects (`PRJ-01` – `PRJ-05`)

> Order matches engineering breadth across full-stack transit data, web security, real-time IoT, agentic AI workflows, and backend systems.

### `PRJ-01` · Lintara
- **Slug:** `lintara`
- **Year:** `2026`
- **Type:** Solo Project · Full-Stack Web
- **Status:** `LIVE` / `ACTIVE`
- **Live URL:** `https://lintara-sage.vercel.app/`
- **Repository:** `https://github.com/zakialkhairi/Lintara`
- **Stack Tags:** `Next.js`, `TypeScript`, `MapLibre GL JS`, `Protomaps (PMTiles)`, `Neon PostgreSQL`, `Drizzle ORM`, `Upstash Redis`
- **One-line Summary:** Public-transit crowd-density heatmap and schedule web app for Greater Jakarta's rail and BRT lines.
- **Problem:** Commuters navigating Jabodetabek rail and bus networks lack a fast, uncluttered interface that combines station schedules with crowd-density context without bloating bandwidth or relying on expensive commercial map APIs.
- **Architecture:** Built as a Next.js and TypeScript app backed by Neon PostgreSQL with Drizzle ORM for structured line/station data and Upstash Redis for low-latency caching. Maps render through MapLibre GL JS consuming Protomaps (`PMTiles`) vector archives, covering 5 KRL Commuter Line routes, MRT Jakarta, LRT Jabodebek, LRT Jakarta, and TransJakarta.
- **Key Decisions & Trade-offs:**
  - Switched from hosted third-party map tiles to Protomaps (`PMTiles`) to keep map rendering low-latency, self-contained, and free of per-request API quotas.
  - Documented UI/map iterations via Architecture Decision Records (theme switcher, map sidebar layout, and mode hub routing across v2.1–v2.2 updates).
  - Kept the map interface dark and minimal to preserve legibility over transit lines and crowd layers.
- **Outcome / Current Status:** Live on Vercel and actively refined as a solo project. `[TODO_METRIC: verified station/route count & baseline latency]`

---

### `PRJ-02` · Finpro Kemjar
- **Slug:** `finpro-kemjar`
- **Year:** `2026`
- **Type:** Network Security Final Project · Security Lab
- **Status:** `DEPLOYED`
- **Live URL:** `https://finpro-kemjar.vercel.app/`
- **Repository:** `https://github.com/zakialkhairi/finpro-kemjar` `[VERIFY_REPO_SCOPE]`
- **Stack Tags:** `Next.js 16`, `TypeScript`, `SQLite`, `Vercel`
- **One-line Summary:** Controlled academic portal seeded with 21 test accounts to demonstrate SQL Injection and IDOR exploitation alongside patched fixes.
- **Problem:** Abstract security slides rarely show how authorization gaps and raw query construction fail under real HTTP requests. The course capstone required a reproducible target environment that could be both exploited safely and remediated cleanly.
- **Architecture:** Full-stack Next.js 16 application backed by an embedded SQLite database pre-populated with 21 synthetic student/staff accounts. Separate Git branches isolate vulnerable implementations from their remediated counterparts.
- **Key Decisions & Trade-offs:**
  - Selected SQLite over a managed database server so the vulnerable dataset stays deterministic, lightweight, and easy to reset between demonstrations.
  - Restricted the scope to synthetic test records with zero real user credentials.
- **Outcome / Current Status:** Deployed for academic demonstration with documented vulnerable and remediated code paths. `[TODO_METRIC: list of specific SQLi/IDOR endpoints remediated]`

---

### `PRJ-03` · ESP32 Smart Solar Tracker & BMS
- **Slug:** `esp32-smart-solar-tracker`
- **Year:** `2026`
- **Type:** Team Project · Real-Time Systems & IoT
- **Status:** `COMPLETED`
- **Live URL:** `null`
- **Repository:** `[TODO: GitHub repo URL]`
- **Stack Tags:** `ESP32`, `C++`, `FreeRTOS SMP`, `MQTT`, `INA219`, `I2C LCD`
- **One-line Summary:** Dual-core FreeRTOS solar tracking and battery management prototype separating real-time sensor control from Wi-Fi, MQTT, and HTTP alerting.
- **Problem:** Combining servo actuation, current/voltage sensing, LCD updates, and blocking network calls on a single microcontroller loop causes jitter, missed readings, and sluggish safety responses.
- **Architecture:** Built on an ESP32 DevKit V1 using FreeRTOS Symmetric Multiprocessing (SMP). **Core 1** isolates deterministic hardware tasks (`TaskBMS`, `TaskSolarTracker`, `TaskDisplay`) reading INA219 power sensors and LDRs to drive an SG90 servo and 16x2 I2C LCD. **Core 0** handles Wi-Fi connectivity, MQTT telemetry publishing, and outbound HTTPS alerts to Discord and Telegram. Shared state is synchronized via FreeRTOS queues (`g_qTelemetry`, `g_qCommand`, `g_qAlert`), mutexes (`g_mtxI2C`, `g_mtxState`), and a binary semaphore (`g_semEmergency`).
- **Key Decisions & Trade-offs:**
  - Dedicated `g_mtxI2C` mutex prevents bus contention between the INA219 sensors and the 16x2 LCD sharing the I2C bus.
  - Decoupled network stalls on Core 0 from Core 1 actuation loops using bounded queues rather than shared globals.
- **Outcome / Current Status:** Completed hardware and firmware prototype for Real-Time Systems & IoT coursework. `[TODO_METRIC: sampling interval / alert threshold values]`

---

### `PRJ-04` · Accessibility-Based Multimodal Route Processing
- **Slug:** `multimodal-accessibility-route`
- **Year:** `2026`
- **Type:** Group 11 Capstone · AI Engineering & QA
- **Status:** `COMPLETED`
- **Live URL:** `[TODO: live URL if deployed]`
- **Repository:** `[TODO: GitHub repo URL]`
- **Stack Tags:** `TypeScript`, `Agentic AI Tool-Calling`, `Grounding Rules`, `Playwright`, `Scrum`
- **One-line Summary:** Multimodal route-processing system using grounded tool-calling agents and end-to-end Playwright testing.
- **Problem:** Free-form LLM route suggestions frequently hallucinate stops, transfer rules, or accessibility details when not constrained to structured tools and verification rules.
- **Architecture:** Collaborative Group 11 software engineering project pairing agentic AI tool-calling flows with explicit grounding rules to constrain route outputs. Managed iteratively under Scrum sprints and verified with automated Playwright browser end-to-end test suites.
- **Key Decisions & Trade-offs:**
  - Enforced tool-calling and grounding constraints rather than relying on raw prompt instructions for factual route details.
  - Integrated Playwright E2E checks into sprint reviews to catch UI and routing regressions early.
- **Outcome / Current Status:** Delivered as a collaborative engineering project in late 2026. `[TODO_METRIC: exact backend framework & Zaki's specific module ownership]`

---

### `PRJ-05` · Applytics
- **Slug:** `applytics`
- **Year:** `[TODO: verify year]`
- **Type:** Personal Project · Full-Stack Web
- **Status:** `[VERIFY_STATUS]`
- **Live URL:** `[TODO: live URL if deployed]`
- **Repository:** `[TODO: GitHub repo URL]`
- **Stack Tags:** `TypeScript`, `Next.js`, `Express.js`, `PostgreSQL`, `Redis`
- **One-line Summary:** Full-stack job application tracker separating a Next.js client from an Express.js API backed by PostgreSQL and Redis.
- **Problem:** Tracking application stages, roles, and follow-up dates across spreadsheets breaks down quickly as volume grows and status updates overlap.
- **Architecture:** Decoupled TypeScript architecture combining a Next.js frontend with an Express.js REST API, relational persistence in PostgreSQL, and Redis for fast state/caching layers.
- **Key Decisions & Trade-offs:**
  - Separated API logic into Express.js instead of putting all backend logic inside Next.js route handlers to keep service boundaries explicit.
- **Outcome / Current Status:** `[TODO: confirm deployment status & key features shipped]`

---

## 6. Labs & Coursework Archive (`LAB-01` – `LAB-04`)

| Code | Title | Period | Focus | Summary | Stack | Repo |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `LAB-01` | Linux Systems C Suite | Feb–Mar 2026 | Operating Systems | Custom Linux shell, named-pipe IPC client-server, CLI text editor with auto-save and signal handling, and `fork()`/`exec()` multi-process orchestrators. | `C`, `POSIX`, `Linux` | `[TODO]` |
| `LAB-02` | AVR Assembly Hardware Modules | Apr–May 2026 | Embedded Systems | Bare-metal ATmega328P programs covering an Arduino-based Smart Door Lock, I2C/TWI master-slave sensor communication, ADC photoresistor control, buzzer output, and UART serial telemetry. | `AVR Assembly`, `ATmega328P`, `I2C/TWI`, `UART` | `[TODO]` |
| `LAB-03` | 16-Channel Bitonic Sorting Network | `[TODO: year]` | Digital Systems | Parallel hardware sorting network implemented on an Intel FPGA using Bitonic Sort in VHDL. | `VHDL`, `Intel FPGA`, `ModelSim / Quartus` | `[TODO]` |
| `LAB-04` | Jetpack Joyride REST Backend | Oct 2025 | Backend / OOP | Spring Boot REST API with controller–service–repository layering for player and score management (Maven, Tomcat). | `Java`, `Spring Boot`, `REST API`, `Maven` | `[TODO]` |

---

## 7. Tech Stack Matrix (`01` – `05`)

- **`01 // Languages`:** TypeScript, JavaScript, Python, C, C++, Java, SQL, AVR Assembly, VHDL
- **`02 // Frontend & UI`:** Next.js, React, Tailwind CSS, shadcn/ui, MapLibre GL JS, Motion, Figma
- **`03 // Backend & Data`:** Node.js, Express.js, Spring Boot, PostgreSQL (Neon), MySQL, SQLite, Redis (Upstash), Drizzle ORM
- **`04 // Systems, Network & IoT`:** Linux (Ubuntu, Kali, Arch), Docker, ESP32, FreeRTOS, MQTT, Arduino (ATmega328P), Cisco Packet Tracer, Vercel
- **`05 // Tooling & Security`:** Git, GitHub, Nmap, Wireshark, Playwright, Protomaps (PMTiles), Cloudinary

---

## 8. Experience, Education & Certifications

### Experience
- **Teaching Assistant — Advanced Mathematics (*Matematika Lanjut*)** · Universitas Indonesia `[VERIFY_DATES: e.g., Semester / Year]`
  - Coursework grade achieved: `A-`.
  - Graded assignments, quizzes, and exams, and assisted with evaluation problem variations `[VERIFY_EXACT_RESPONSIBILITIES]`.
  - *(Note: Do NOT list pending internship applications as completed experience.)*

### Education
- **Bachelor of Engineering — Computer Engineering (*Teknik Komputer*)** · Universitas Indonesia (FTUI)
  - Period: `[TODO: start year]` – Aug 2027 (expected)
  - Status: Undergraduate (Semester 6) · Mandatory *Kerja Praktik* (KP) scheduled July 2027.

### Certifications & Coursework Credentials
- **CCNA: Switching, Routing, and Wireless Essentials** — Cisco Networking Academy · Completed May 28, 2026 `[TODO: Credly/badge URL if available]`

---

## 9. Planned Technical Notes (`Notes` Section — Phase 5)

1. **Serving Low-Latency Vector Transit Maps with Protomaps (PMTiles) and MapLibre GL JS** — Trade-offs learned while building Lintara without third-party per-tile billing.
2. **Isolating Sensor Loops from Wi-Fi Stalls on a Dual-Core ESP32 with FreeRTOS** — Queue, mutex, and semaphore design from the Smart Solar Tracker & BMS prototype. *(Alternative topic: Demonstrating and Patching SQLi & IDOR in a Seeded Next.js 16 Lab.)*

---

## 10. Footer Title Block Metadata (`parminder.pro` CAD Style)

- `PROJECT`: `PORTFOLIO ARCHITECTURE`
- `DRAWN BY`: `M. ZAKI AL KHAIRI`
- `LOC`: `JAKARTA, ID // UTC+7`
- `REV`: `01`
- `STATUS`: `DEV` *(flip to `PRODUCTION` on v1.0.0)*
- `SHEET`: `1 OF 1`
- `CREDITS`: Layout rhythm inspired by `chanhdai.com` and CAD motion language inspired by `parminder.pro`.

---

## 11. Corrections Against Evidence (2026-12-30)

§1 to §10 are the owner's text, unchanged. Each row below was checked against a repository, a course report, or a live site. Open questions are in `docs/TODO_LINKS.md`.

| Where | The brief says | What the evidence shows | On the site |
| :--- | :--- | :--- | :--- |
| All UI copy | Em dashes | The project's copy rule (`antislop` R-02) bans them | Commas and `·` |
| §1, §8 | Semester 6, graduating August 2027 | The CV gives 2024 as entry year, which makes December 2026 semester 5 | No semester, graduation shown as a target |
| §5 `PRJ-01` | Covers BRT, LRT Jakarta, and TransJakarta | The live site has KRL (84 stations), MRT Jakarta (13), and LRT Jabodebek (18). TransJakarta is `Segera Hadir` | Rail only, 115 stations, TransJakarta coming soon |
| §5 `PRJ-01` | Public repository link | The URL returns 404 for visitors | Link hidden |
| §5 `PRJ-01` | Switched from hosted tiles, dark map, releases v2.1 to v2.2 | PMTiles was the first choice. The theme switcher, light theme, and sidebar arrived in v2.3 | Wording corrected |
| §5 `PRJ-02` | No team size | The repository lists two members | Team of two, 1 admin and 20 student accounts, endpoints named |
| §5 `PRJ-05` | Personal project, TypeScript throughout | Course repository by a team of four, with Zaki on the frontend. The API is JavaScript | Team project, frontend role |
| §6 `LAB-02` | Smart Door Lock | Group project | Marked as a group project |
| §6 `LAB-03` | Implemented on an Intel FPGA, year open | The course report shows ModelSim simulation and Quartus synthesis. Commits date from December 2025 | Simulated and synthesized, Dec 2025 |
| §9 | Two planned notes | The PMTiles and SQLi/IDOR notes are live | FreeRTOS note not written |
| §10 | `STATUS`: `DEV` | `v1.0.0` is tagged | `PRODUCTION`, plus a `BUILD` cell |

**Kept from the CV, not mentioned in this brief:** IME FTUI staff role (Feb to Dec 2025), SMA Negeri 8 Jakarta (2021 to 2024), CCNA: Introduction to Networks (2026), and Red Hat RH104 (2026). They stay on the site until the owner asks to remove them.
