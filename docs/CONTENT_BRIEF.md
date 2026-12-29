# CONTENT_BRIEF.md

> **Phase:** Fase 0 (Verified Content & Copy Source of Truth)
> **Owner:** Muhammad Zaki Al Khairi (Zaki)
> **Editorial Rules:** Strictly complies with `antislop-copywriting` (zero em dashes, zero AI marketing buzzwords, zero fabricated statistics, zero copied third-party data). Any missing link, asset, or unconfirmed detail is tagged `[TODO-XX]` and tracked in `docs/TODO_LINKS.md`.

---

## 1. Identity & Privacy Guardrails

| Field | Verified Content | Public Display Rule |
|---|---|---|
| Full Name | Muhammad Zaki Al Khairi | Hero `<h1>`, page `<title>`, `/llms.txt` |
| Short Name / Handle | Zaki (`@zakialkhairi`) | Nav coordinate (`ZAKI // REV_01`), footer |
| Academic Status | Undergraduate Computer Engineering (S1 Teknik Komputer), Dept. of Electrical Engineering, FTUI Universitas Indonesia (Semester 6) | Hero subtitle & Tabular Overview |
| Availability Badge | `Open for KP / Internship · July 2027` | Single functional status pill in Hero *(Note: middot replaces em dash per `antislop` R-02; confirm in `[TODO-04]`)* |
| Academic Target | KP / Internship target: July 2027; Expected graduation: ~August 2027 | Tabular Overview & `/llms.txt` |
| Current Campus Role | Teaching Assistant (Asisten Dosen), Advanced Mathematics (Matematika Lanjut), Universitas Indonesia | Hero / Experience bar (`[TODO-09]` for dates & bullets) |
| Location & Timezone | Jakarta Selatan / Depok, Indonesia (WIB, UTC+7) | Tabular Overview + live WIB clock (`tabular-nums`) |
| Focus Domains | Network Engineering, IoT, Linux Server Administration, Cloud/Infra, Cyber Security, Full-Stack Web Development | Hero summary & `/llms.txt` |
| GitHub | `https://github.com/zakialkhairi` | Verified public link |
| LinkedIn | `https://www.linkedin.com/in/zakialkhairi/` | Verified public link |
| Email | `zakialkhairi16@gmail.com` | Verified address; confirm public `mailto:` vs copy-only UX in `[TODO-03]` |
| Portfolio URL | `https://zakialkhairi.vercel.app` | Canonical metadata URL only (do not self-link in Connect grid) |
| Personal Phone | **REDACTED (NEVER PUBLISH)** | Excluded permanently from codebase, public UI, and `/llms.txt`. Keep exclusively in private direct applications. |

---

## 2. Section-by-Section Copy & Structure

### 2.1 Navigation (`SYS_NAV // REV_01`)

Only real destinations that exist on the page or live routes:
- Brand anchor: `ZAKI` (`#top`)
- Section links: `Projects` (`#projects`), `Labs` (`#labs`), `Stack` (`#stack`), `Experience` (`#experience`), `Connect` (`#connect`)
- Utility actions: Command Palette trigger (`⌘K` / `Search`), Theme Toggle (`Dark` / `Light`), Mobile `Menu` button (labelled on `< 768px`)

### 2.2 Hero & Tabular Overview (`SEC_01 // IDENTITY`)

- **Avatar:** Monochrome circular portrait (`[TODO-01]` confirm monochrome treatment of `public/images/profile/profile.jpeg` or replacement).
- **Status Badge:** `Open for KP / Internship · July 2027` (solid emerald status dot, no glow, no looping pulse).
- **Headline (`<h1>`):** `Muhammad Zaki Al Khairi`
- **Role Line:** `Computer Engineering Student at Universitas Indonesia. Building networks, embedded systems, Linux infrastructure, and full-stack web software.`
- **Primary CTAs (specific verbs per R-15):**
  - Primary solid button: `Download CV (PDF)` -> `/Muhammad_Zaki_Al_Khairi_CV_EN.pdf` (`[TODO-13]` verify Semester 6 update)
  - Secondary hairline button: `Inspect GitHub` -> `https://github.com/zakialkhairi`
  - Utility action: `Copy Email` (copies `zakialkhairi16@gmail.com` with accessible live-region confirmation, pending `[TODO-03]`)
- **Tabular Overview Grid (2-column hairline table on tablet/desktop, 1-column on mobile):**
  - `ROLE`: Teaching Assistant (Matematika Lanjut, UI) · Semester 6 Computer Engineering
  - `FOCUS`: Networking · IoT · Linux Infra · Cyber Security · Full-Stack Web
  - `LOCATION`: Jakarta Selatan / Depok, ID · Local time `HH:MM:SS WIB (UTC+7)`
  - `TARGET`: KP / Internship July 2027 · Est. Graduation ~Aug 2027
  - `GITHUB`: `github.com/zakialkhairi`
  - `LINKEDIN`: `linkedin.com/in/zakialkhairi`

### 2.3 About (`SEC_02 // PROFILE`)

Concise two-paragraph engineering summary (plain, concrete, zero buzzwords):

> I am a sixth-semester Computer Engineering student at the Department of Electrical Engineering, Faculty of Engineering, Universitas Indonesia (FTUI). My coursework and projects span full-stack web applications, Linux server administration, computer networking, embedded firmware on ESP32 and AVR microcontrollers, and practical network security labs.
>
> Outside classes, I serve as a Teaching Assistant for Advanced Mathematics (Matematika Lanjut) at UI and previously coordinated policy research and discussion forums at IME FTUI. I am preparing for a Kerja Praktik (internship) starting July 2027 in network engineering, infrastructure/cloud, IoT, security, or full-stack engineering.

---

### 2.4 Flagship Projects (`SEC_03 // FLAGSHIP_PROJECTS`)

Five flagship projects arranged with intentional visual hierarchy: **Lintara** sits as a full-width lead case card (`col-span-full`), followed by a 2-column hairline grid for the remaining four projects. Buttons for Live Demo and Source Code render strictly when verified URLs exist (never dead placeholders).

#### 01. Lintara (Lead Full-Width Feature)
- **Slug:** `lintara`
- **Domain Tag:** `FULL-STACK / TRANSIT DATA`
- **Live URL:** `https://lintara-sage.vercel.app/` (verified)
- **Repo URL:** `https://github.com/zakialkhairi/Lintara` (verified)
- **Preview Asset:** `[TODO-12]` (dark-mode screenshot `16:10` of Jabodetabek map & schedule view)
- **Summary:** Public transit crowd-density heatmap and schedule explorer for Greater Jakarta (Jabodetabek), covering KRL Commuter Line, MRT Jakarta, LRT Jabodebek, LRT Jakarta, and TransJakarta corridors.
- **Technical Highlights:**
  - Interactive vector map rendering built with MapLibre GL JS and self-hosted Protomaps PMTiles for fast pan/zoom across Jabodetabek lines.
  - Typed data persistence and schedule queries powered by Neon PostgreSQL with Drizzle ORM, backed by Upstash Redis caching.
  - Multi-operator route and crowd-level presentation designed for commuters checking station density before boarding.
- **Stack:** `Next.js`, `TypeScript`, `MapLibre GL JS`, `Protomaps PMTiles`, `Neon PostgreSQL`, `Drizzle ORM`, `Upstash Redis`

#### 02. Finpro Kemjar
- **Slug:** `finpro-kemjar`
- **Domain Tag:** `CYBER SECURITY / LAB`
- **Live URL:** `https://finpro-kemjar.vercel.app/` (verified)
- **Repo URL:** `[TODO-05]`
- **Preview Asset:** `[TODO-12]` (screenshot `16:10` with clear educational lab context)
- **Summary:** Intentionally vulnerable academic portal built for Network Security (Keamanan Jaringan) coursework to demonstrate SQL Injection and Insecure Direct Object Reference (IDOR) exploitation paths alongside remediation patterns.
- **Technical Highlights:**
  - Seeded with 21 synthetic test accounts across student and administrative roles on SQLite so attack scenarios remain reproducible.
  - Built on Next.js 16 to isolate vulnerable query paths and unauthorized object access endpoints for controlled classroom security testing.
- **Stack:** `Next.js 16`, `TypeScript`, `SQLite`, `SQLi / IDOR Security Lab`

#### 03. ESP32 Smart Solar Tracker & BMS
- **Slug:** `esp32-solar-tracker-bms`
- **Domain Tag:** `EMBEDDED / IOT`
- **Live URL:** None (hardware/firmware project)
- **Repo URL:** `[TODO-06]`
- **Preview Asset:** `[TODO-12]` (hardware build photo or SVG schematic block diagram)
- **Summary:** Dual-core FreeRTOS firmware in C++ (`main.cpp`) combining automated dual-axis solar panel tracking with real-time battery monitoring, local LCD readout, and remote telemetry alerts.
- **Technical Highlights:**
  - Separates sensor acquisition, servo actuation (SG90 guided by LDR array), and network telemetry across ESP32 dual-core FreeRTOS tasks.
  - Reads bus voltage and current via INA219, displays live metrics on a 16x2 I2C LCD, publishes telemetry over MQTT, and sends threshold alerts through Discord and Telegram HTTP webhooks.
- **Stack:** `C++`, `ESP32`, `FreeRTOS`, `INA219`, `LDR`, `SG90 Servo`, `I2C LCD 16x2`, `MQTT`, `Discord/Telegram HTTP`

#### 04. Accessibility-Based Multimodal Route Processing (Group 11)
- **Slug:** `multimodal-route-processing`
- **Domain Tag:** `AI AGENTS / QA`
- **Live URL:** `[TODO-07]` (omit button if none)
- **Repo URL:** `[TODO-07]`
- **Preview Asset:** `[TODO-12]`
- **Summary:** Group engineering project building an agent-assisted multimodal route processor focused on accessibility constraints, delivered through iterative Scrum sprints and verified with end-to-end tests.
- **Technical Highlights:**
  - Implements structured AI agent tool-calling paired with strict grounding rules so route outputs stay tied to verified transit and accessibility data.
  - Automated user-flow verification written with Playwright E2E tests across sprint increments.
- **Stack:** `TypeScript`, `AI Tool-Calling`, `Grounding Rules`, `Scrum`, `Playwright E2E`

#### 05. Applytics
- **Slug:** `applytics`
- **Domain Tag:** `FULL-STACK / INFRA`
- **Live URL:** `[TODO-08]` (omit button if offline)
- **Repo URL:** `[TODO-08]`
- **Preview Asset:** `[TODO-12]`
- **Summary:** Full-stack job application tracker featuring multi-stage status timelines, interview reminders, application notes, and response analytics.
- **Technical Highlights:**
  - Frontend built in Next.js and TypeScript communicating with an Express.js REST API, PostgreSQL primary storage, and Redis analytics caching.
  - Implements JWT authentication with email verification and VPS deployment behind Nginx reverse proxy and Cloudflare Tunnel.
- **Stack:** `Next.js`, `Express.js`, `TypeScript`, `PostgreSQL`, `Redis`, `Nginx`, `Cloudflare Tunnel`

---

### 2.5 Labs & Coursework Archive (`SEC_04 // LABS_COURSEWORK`)

Separated structurally from Flagship Projects into a compact, scannable hairline list (expandable accordion rows or concise tabular rows, optionally mirrored at `/labs`).

| Code | Title | Domain | Stack | Concise Scope | Repo |
|---|---|---|---|---|---|
| `LAB_01` | OS Linux C Suite | Systems / OS | `C`, `Linux`, `POSIX` | Custom command shell, inter-process communication using named pipes (FIFO), and a CLI editor with POSIX signal handling. | `[TODO-11]` |
| `LAB_02` | AVR Assembly ATmega328P | Embedded / Bare-Metal | `AVR Assembly`, `ATmega328P` | Direct register-level firmware without abstraction libraries: Multi-Mode Smart Door Lock (hardware interrupts, timer lockout, serial monitoring) plus I2C/TWI, ADC, and UART drivers. | `[TODO-11]` |
| `LAB_03` | 16-Channel Parallel Sorting Network | Digital Hardware / FPGA | `VHDL`, `FPGA` | Bitonic Sort hardware network sorting 16 integer inputs in parallel with deterministic fixed-latency throughput, validated via simulation-first methodology. | `[TODO-11]` |
| `LAB_04` | Jetpack Joyride Backend | Backend / OOP | `Java`, `Spring Boot` | Backend game service built with Java Spring Boot handling game session state and persistence logic (`[TODO-11]` confirm specific endpoints). | `[TODO-11]` |

*(Legacy CV projects `Is There Anyone?` (2025, Java OOP) and `FAST - Flood Alert System` (2024, 555 Timer/HC-SR04/Proteus) are noted in `[TODO-11]` for user decision: keep in `/labs` archive or retire.)*

---

### 2.6 Tech Stack (`SEC_05 // TECH_STACK`)

Five numbered categories rendered as clean horizontal rows (`number + category label` on left, wrapped monochrome `Geist Mono` tag chips on right). Zero progress bars, zero star ratings, zero fabricated proficiency percentages.

- **`01 // Languages`:** C, C++, Python, TypeScript, JavaScript, Java, SQL, AVR Assembly, VHDL
- **`02 // Frontend & UI`:** Next.js, React, Tailwind CSS, shadcn/ui, MapLibre GL JS, Motion
- **`03 // Backend & Data`:** Node.js, Express.js, Spring Boot, PostgreSQL, Neon, Supabase, SQLite, Drizzle ORM, Redis, Upstash
- **`04 // Systems, Network & IoT`:** Linux (Ubuntu / RHEL), Nginx, Cloudflare Tunnel, Cisco IOS / Packet Tracer, MQTT, ESP32, FreeRTOS, ATmega328P / Arduino, Proteus, FPGA (VHDL)
- **`05 // Tooling & Security`:** Git, GitHub, Playwright, Postman, Protomaps PMTiles, SQLi / IDOR Testing, VS Code, IntelliJ IDEA

---

### 2.7 Experience, Education & Certifications (`SEC_06 // TRACK_RECORD`)

#### Compact Experience Bar (Most-Recent-First)

1. **Teaching Assistant (Asisten Dosen), Matematika Lanjut**
   - **Organization:** Universitas Indonesia (FTUI)
   - **Period:** `[TODO-09]` (confirm active semester/months)
   - **Summary:** `[TODO-09]` (confirm 2 concrete duties, e.g., leading tutorial sessions, grading problem sets, supporting students in Advanced Mathematics)
2. **Staff of Strategy Research and Action**
   - **Organization:** Ikatan Mahasiswa Elektro FTUI (IME FTUI)
   - **Period:** Feb 2025 to Dec 2025
   - **Summary:** Conducted policy research for engineering student discussions, led Diskusi Elektro (Distro) as Event Lead (PIC) with 50+ participants per session, and produced campaign infographics in Figma.

#### Education (Most-Recent-First, Compact Hairline Rows)

| Institution | Location | Period | Record |
|---|---|---|---|
| S1 Computer Engineering, Universitas Indonesia | Depok, Jawa Barat | 2024 to Present | Semester 6 · GPA 3.22 (`[TODO-10]` confirm latest) |
| SMA Negeri 8 Jakarta | Jakarta Selatan, DKI Jakarta | 2021 to 2024 | GPA 86.21 |

#### Certifications (Compact Hairline List, Verified from Repo CV & Assets)

| Certification | Issuer | Year | Asset Status |
|---|---|---|---|
| CCNA: Introduction to Networks | Cisco | 2026 | Verified (`public/images/certificate/introduction-to-network-cisco.png`) |
| CCNA: Switching, Routing, and Wireless Essentials | Cisco | 2026 | Verified (`public/images/certificate/switching-routing-&-wireless-essential-cisco.png`) |
| Getting Started with Linux Fundamentals (RH104 - RHA, v9.1) | Red Hat | 2026 | Verified (`public/images/certificate/linux-fundamentals-redhat.png`) |

#### GitHub Activity Matrix & Engineering Notes

- **GitHub CAD Matrix:** Fetches real public contribution calendar for `zakialkhairi` via `/api/github` (`[TODO-14]` configure `GITHUB_TOKEN` in Vercel). Renders zero fake numbers if API is unconfigured; displays an honest fallback linking to `https://github.com/zakialkhairi`.
- **Notes / Writeups (Optional Module):** Omitted from production render until at least 1 real engineering note is published (`[TODO-15]`). Never ship placeholder blog posts with fake dates.

---

### 2.8 Connect & Footer (`SEC_07 // CONNECT`)

Flat, scannable hairline channel strip (no fake contact form without backend mail delivery):
- **GitHub:** `https://github.com/zakialkhairi`
- **LinkedIn:** `https://www.linkedin.com/in/zakialkhairi/`
- **Email:** `zakialkhairi16@gmail.com` (`[TODO-03]` confirm public link + copy action)
- **Resume / CV:** `/Muhammad_Zaki_Al_Khairi_CV_EN.pdf` (`[TODO-13]` confirm updated PDF)
- **Machine-Readable Brief:** `/llms.txt`

**Footer Title Block:**
- Left: `MUHAMMAD ZAKI AL KHAIRI · JAKARTA SELATAN / DEPOK (UTC+7)`
- Right: `REV_01 · /llms.txt · FX: OFF` (compact inline FX toolbar trigger so desktop/mobile visitors can inspect or toggle ambient FX without cluttering the hero)

---

## 3. `/llms.txt` Route Content Blueprint

Served at `GET /llms.txt` (`Content-Type: text/plain; charset=utf-8`), generated directly from `src/content/*.ts` so human UI and LLM summary never drift.

```text
# Muhammad Zaki Al Khairi (Zaki)

> Undergraduate Computer Engineering student (Semester 6) at the Department of Electrical Engineering, Faculty of Engineering, Universitas Indonesia (FTUI). Seeking Kerja Praktik / Internship starting July 2027 (expected graduation ~August 2027).

## Profile
- Location: Jakarta Selatan / Depok, Indonesia (WIB, UTC+7)
- Focus: Network Engineering, IoT, Linux Server Administration, Cloud/Infra, Cyber Security, Full-Stack Web Development
- Current Role: Teaching Assistant (Asisten Dosen) for Advanced Mathematics (Matematika Lanjut), Universitas Indonesia
- Previous Campus Role: Staff of Strategy Research and Action, IME FTUI (Feb 2025 to Dec 2025)

## Verified Links
- Portfolio: https://zakialkhairi.vercel.app
- GitHub: https://github.com/zakialkhairi
- LinkedIn: https://www.linkedin.com/in/zakialkhairi/
- Email: zakialkhairi16@gmail.com [confirm public inclusion via TODO-03]

## Flagship Projects
1. Lintara (https://lintara-sage.vercel.app/ | https://github.com/zakialkhairi/Lintara): Jabodetabek public transit crowd-density heatmap and schedule explorer (KRL, MRT Jakarta, LRT Jabodebek, LRT Jakarta, TransJakarta) built with Next.js, TypeScript, MapLibre GL JS, Protomaps PMTiles, Neon PostgreSQL, Drizzle ORM, and Upstash Redis.
2. Finpro Kemjar (https://finpro-kemjar.vercel.app/): Intentionally vulnerable academic portal (Next.js 16, SQLite, 21 test accounts) for Network Security SQL Injection and IDOR coursework demonstrations.
3. ESP32 Smart Solar Tracker & BMS: Dual-core FreeRTOS C++ firmware integrating INA219, LDR sensors, SG90 servo, 16x2 I2C LCD, MQTT telemetry, and Discord/Telegram HTTP notifications.
4. Accessibility-Based Multimodal Route Processing (Group 11): AI-agent multimodal route processor with tool-calling, grounding rules, Scrum workflow, and Playwright E2E testing.
5. Applytics: Full-stack job application tracker built with Next.js, Express.js, TypeScript, PostgreSQL, Redis, Nginx, and Cloudflare Tunnel.

## Labs & Coursework
- OS Linux C Suite: Custom shell, IPC named pipe, CLI editor with signal handling.
- AVR Assembly ATmega328P: Bare-metal Smart Door Lock, I2C/TWI, ADC, and UART drivers.
- 16-Channel Parallel Sorting Network: VHDL FPGA Bitonic Sort hardware pipeline.
- Jetpack Joyride Backend: Java Spring Boot game backend service.

## Certifications
- CCNA: Introduction to Networks (Cisco, 2026)
- CCNA: Switching, Routing, and Wireless Essentials (Cisco, 2026)
- Red Hat: Getting Started with Linux Fundamentals (RH104 - RHA, v9.1) (Red Hat, 2026)
```
