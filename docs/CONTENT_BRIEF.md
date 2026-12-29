# CONTENT_BRIEF.md

> **Phase:** Fase 0 (Verified Content & Copy Source of Truth)
> **Owner:** Muhammad Zaki Al Khairi (Zaki)
> **Editorial Policy:** Strictly follows `antislop-copywriting` (zero em dashes, zero AI buzzwords, zero fabricated metrics, zero copied third-party data, active human voice, natural sentence case in lists). Every missing URL, asset, or unconfirmed detail carries an explicit `[TODO-XX]` tag tracked in `docs/TODO_LINKS.md`.

---

## 1. Identity & Privacy Guardrails

| Field | Verified Content | Public Display Policy |
|---|---|---|
| Full Name | Muhammad Zaki Al Khairi | Hero `<h1>`, page `<title>`, `/llms.txt` |
| Short Name / Handle | Zaki (`@zakialkhairi`) | Sticky nav (`SYS_NAV // REV_01`), footer coordinate |
| Academic Status | Undergraduate Computer Engineering (S1 Teknik Komputer), Dept. of Electrical Engineering, FTUI Universitas Indonesia (Semester 6) | Hero subtitle & Tabular Overview |
| Availability Status | `Open for KP / Internship · July 2027` | Single functional status badge in Hero *(Middot replaces em dash per `antislop` R-02; explicit confirmation requested in `[TODO-04]`)* |
| Academic Timeline | KP / Internship target: July 2027; Expected graduation: ~August 2027 | Tabular Overview & `/llms.txt` |
| Current Campus Role | Teaching Assistant (Asisten Dosen), Advanced Mathematics (Matematika Lanjut), Universitas Indonesia | Overview & Experience bar (`[TODO-09]` for exact term & duties) |
| Location & Timezone | Jakarta Selatan / Depok, Indonesia (WIB, UTC+7) | Tabular Overview + live WIB clock (`tabular-nums`) |
| Career Focus | Network Engineering, IoT, Linux Server Administration, Cloud/Infra, Cyber Security, Full-Stack Web Development | Hero role line, Profile & `/llms.txt` |
| GitHub | `https://github.com/zakialkhairi` | Verified public channel |
| LinkedIn | `https://www.linkedin.com/in/zakialkhairi/` | Verified public channel |
| Email | `zakialkhairi16@gmail.com` | Verified address; confirm `mailto:` + copy vs. copy-only in `[TODO-03]` |
| Portfolio URL | `https://zakialkhairi.vercel.app` | Canonical metadata URL only (do not self-link in Connect strip) |
| Personal Phone | **REDACTED (NEVER PUBLISH)** | Permanently excluded from source code, public UI, and `/llms.txt`. Share only in direct private applications. |

---

## 2. Section-by-Section Content & Copy

### 2.1 Sticky Navigation (`SYS_NAV // REV_01`)

Every nav link points to an existing section anchor or real route (zero dead links per R-24):
- **Left brand anchor:** `ZAKI` (`#top`) with subtle mono tag `REV_01`
- **Section anchors (desktop `>= 768px` / mobile `Menu` drawer):** `Projects` (`#projects`), `Labs` (`#labs`), `Stack` (`#stack`), `Track Record` (`#track-record`), `Connect` (`#connect`)
- **Right controls:** Command Palette trigger (`Search` / `Cmd+K`), Theme Toggle (`Dark` / `Light`), and on `< 768px` a labelled `Menu` button (`>= 44x44px`)

### 2.2 Blueprint Hero & Tabular Overview (`SEC_01 // IDENTITY`)

- **Avatar:** Monochrome circular portrait (`[TODO-01]`: existing `public/images/profile/profile.jpeg` is `853x1280` color portrait; confirm monochrome crop or replacement).
- **Status Badge:** `Open for KP / Internship · July 2027` (solid `6px` emerald status dot, zero glow, zero looping pulse).
- **Headline (`<h1>`):** `Muhammad Zaki Al Khairi`
- **Role Line:** `Computer Engineering student at Universitas Indonesia. I build network tooling, embedded firmware, Linux infrastructure, and full-stack web software.`
- **Primary CTAs (action-specific per R-15):**
  - Primary solid button: `Download CV (PDF)` -> `/Muhammad_Zaki_Al_Khairi_CV_EN.pdf` (`[TODO-13]` update for Semester 6 & verify phone redaction)
  - Secondary hairline button: `View GitHub` -> `https://github.com/zakialkhairi`
  - Utility action button: `Copy Email` (copies `zakialkhairi16@gmail.com`, announces `"Email copied to clipboard"` via `aria-live="polite"`, pending `[TODO-03]`)
- **Tabular Overview (2-column hairline table on `>= 768px`, 1-column stack on `< 768px`):**
  - `ROLE`: Teaching Assistant (Matematika Lanjut, UI) · Semester 6 Computer Engineering
  - `FOCUS`: Networking · IoT · Linux Infra · Cyber Security · Full-Stack Web
  - `LOCATION`: Jakarta Selatan / Depok, ID · `HH:MM:SS WIB (UTC+7)`
  - `TARGET`: KP / Internship July 2027 · Est. graduation ~Aug 2027
  - `GITHUB`: `github.com/zakialkhairi`
  - `LINKEDIN`: `linkedin.com/in/zakialkhairi`

### 2.3 Profile & Verified Highlights (`SEC_02 // PROFILE`)

#### About Prose (Plain, Active Voice, Zero Buzzwords)

> I am a sixth-semester Computer Engineering student at the Department of Electrical Engineering, Faculty of Engineering, Universitas Indonesia (FTUI). My work spans full-stack web applications, Linux server administration, computer networking, embedded C++ and AVR firmware, and practical network security labs.
>
> Outside classes, I teach as an Assistant Lecturer (Asisten Dosen) for Advanced Mathematics (Matematika Lanjut) at UI and previously ran policy research and discussion forums at IME FTUI. I am preparing for a Kerja Praktik (internship) starting July 2027 in network engineering, Linux/cloud infrastructure, IoT, cyber security, or full-stack development.

#### Engineering Highlights Strip (Verified Facts Only, Zero Fabricated Metrics)

Compact 1px hairline row (`rhythmdoshi.xyz` modular influence, strictly grounded in verifiable records):
- **Core builds:** 5 flagship projects spanning Jabodetabek transit data, network security labs, ESP32 FreeRTOS telemetry, AI route agents, and VPS-deployed web software.
- **Systems foundation:** Bare-metal AVR Assembly, VHDL FPGA sorting, and POSIX C Linux systems programming.
- **Verified credentials (2026):** Cisco CCNA (Introduction to Networks; Switching, Routing, and Wireless Essentials) and Red Hat Linux Fundamentals (RH104).
- **Availability:** Seeking KP / Internship for July 2027 (expected graduation ~August 2027).

---

### 2.4 Flagship Projects (`SEC_03 // FLAGSHIP_PROJECTS`)

Five flagship builds with intentional visual hierarchy: **Lintara** spans full width (`col-span-full`) as the lead architecture card, followed by a 2-column hairline grid for builds 02 to 05. External Live and Repo buttons render only when a verified URL exists (zero placeholder `href="#"` controls).

#### 01. Lintara (Full-Width Lead Feature)
- **Slug:** `lintara`
- **Domain Tag:** `FULL-STACK / TRANSIT DATA`
- **Live URL:** `https://lintara-sage.vercel.app/` (verified)
- **Repo URL:** None shown. `zakialkhairi/Lintara` is private as of 2026-12-29, so a public link returns 404 (`[TODO-17]`).
- **Preview Asset:** `[TODO-12]` (`16:10` dark-mode screenshot of Jabodetabek transit heatmap & schedule view)
- **Summary:** Crowd-density map and schedule explorer for Greater Jakarta (Jabodetabek) rail, covering KRL Commuter Line, MRT Jakarta, and LRT Jabodebek.
- **Coverage (read from the live site on 2026-12-29):** 84 KRL, 13 MRT Jakarta, and 18 LRT Jabodebek stations. TransJakarta is marked "Segera Hadir" (coming soon) and LRT Jakarta is not listed, so neither is claimed as covered.
- **Technical scope:**
  - Renders interactive vector maps with MapLibre GL JS and Protomaps PMTiles for quick pan and zoom across Jabodetabek transit lines.
  - Stores and queries schedule records in Neon PostgreSQL through Drizzle ORM, paired with Upstash Redis caching.
  - Presents multi-operator schedules and station crowd levels in one view so commuters can check conditions before boarding.
- **Stack:** `Next.js`, `TypeScript`, `MapLibre GL JS`, `Protomaps PMTiles`, `Neon PostgreSQL`, `Drizzle ORM`, `Upstash Redis`

#### 02. Finpro Kemjar
- **Slug:** `finpro-kemjar`
- **Domain Tag:** `CYBER SECURITY / LAB`
- **Live URL:** `https://finpro-kemjar.vercel.app/` (verified)
- **Repo URL:** `https://github.com/zakialkhairi/finpro-kemjar` (public, verified 2026-12-29; 2026, team of two)
- **Preview Asset:** `[TODO-12]` (`16:10` screenshot framed with clear educational lab context)
- **Summary:** Intentionally vulnerable academic portal built for Network Security (Keamanan Jaringan) coursework to demonstrate SQL Injection and Insecure Direct Object Reference (IDOR) vulnerabilities alongside remediation patterns.
- **Technical scope:**
  - Seeds 21 test accounts across student and admin roles on SQLite so every exploit walkthrough stays reproducible.
  - Isolates vulnerable query paths and broken authorization endpoints on Next.js 16 for controlled security testing.
- **Stack:** `Next.js 16`, `TypeScript`, `SQLite`, `SQLi / IDOR Security Lab`

#### 03. ESP32 Smart Solar Tracker & BMS
- **Slug:** `esp32-solar-tracker-bms`
- **Domain Tag:** `EMBEDDED / IOT`
- **Live URL:** None (hardware/firmware project)
- **Repo URL:** `[TODO-06]`
- **Preview Asset:** `[TODO-12]` (hardware build photograph or clean SVG block schematic)
- **Summary:** Dual-core FreeRTOS C++ firmware (`main.cpp`) combining automated solar panel tracking with real-time battery monitoring, local LCD output, and remote telemetry alerts.
- **Technical scope:**
  - Splits sensor sampling, SG90 servo actuation guided by an LDR array, and network publishing across ESP32 dual-core FreeRTOS tasks.
  - Reads voltage and current from an INA219 sensor, updates a 16x2 I2C LCD locally, publishes telemetry over MQTT, and sends alerts via Discord and Telegram HTTP webhooks.
- **Stack:** `C++`, `ESP32`, `FreeRTOS`, `INA219`, `LDR`, `SG90 Servo`, `I2C LCD 16x2`, `MQTT`, `Discord/Telegram HTTP`

#### 04. Accessibility-Based Multimodal Route Processing (Group 11)
- **Slug:** `multimodal-route-processing`
- **Domain Tag:** `AI AGENTS / QA`
- **Live URL:** `[TODO-07]` (omit button if none)
- **Repo URL:** `[TODO-07]`
- **Preview Asset:** `[TODO-12]`
- **Summary:** Team engineering project building an AI-agent multimodal route processor focused on accessibility constraints, delivered across Scrum sprints with automated end-to-end tests.
- **Technical scope:**
  - Pairs structured agent tool-calling with explicit grounding rules so route recommendations stay tied to verified transit and accessibility constraints.
  - Verifies core routing flows automatically with Playwright E2E test suites across sprint releases.
- **Stack:** `TypeScript`, `AI Tool-Calling`, `Grounding Rules`, `Scrum`, `Playwright E2E`

#### 05. Applytics
- **Slug:** `applytics`
- **Domain Tag:** `FULL-STACK / INFRA`
- **Live URL:** `[TODO-08]` (omit button if offline)
- **Repo URL:** `[TODO-08]`
- **Preview Asset:** `[TODO-12]`
- **Summary:** Full-stack job application tracker with multi-stage status history, interview reminders, application notes, and a response analytics dashboard.
- **Technical scope:**
  - Connects a Next.js and TypeScript frontend to an Express.js REST API backed by PostgreSQL primary storage and Redis analytics caching.
  - Implements JWT authentication with email verification and deploys on a Linux VPS behind Nginx reverse proxy and Cloudflare Tunnel.
- **Stack:** `Next.js`, `Express.js`, `TypeScript`, `PostgreSQL`, `Redis`, `Nginx`, `Cloudflare Tunnel`

---

### 2.5 Labs & Coursework Archive (`SEC_04 // LABS_COURSEWORK`)

Separated structurally from Flagship Projects into a compact hairline table/accordion (`iamengineer.vercel.app` pattern), with an optional dedicated `/labs` archive page if the list grows.

| Code | Title | Domain | Stack | Concise Scope | Repo |
|---|---|---|---|---|---|
| `LAB_01` | OS Linux C Suite | Systems / OS | `C`, `Linux`, `POSIX` | Custom command shell, inter-process communication via named pipes (FIFO), and a CLI text editor with POSIX signal handling. | `[TODO-11]` |
| `LAB_02` | AVR Assembly ATmega328P | Embedded / Bare-Metal | `AVR Assembly`, `ATmega328P` | Direct register-level firmware without abstraction libraries: Multi-Mode Smart Door Lock (interrupts, timer lockout, serial monitor) plus I2C/TWI, ADC, and UART drivers. | `[TODO-11]` |
| `LAB_03` | 16-Channel Parallel Sorting Network | Digital Hardware / FPGA | `VHDL`, `FPGA` | Bitonic Sort hardware pipeline sorting 16 integer inputs in parallel with deterministic fixed latency, verified through simulation-first testing. | `[TODO-11]` |
| `LAB_04` | Jetpack Joyride Backend | Backend / OOP | `Java`, `Spring Boot` | Java Spring Boot game backend handling session state and persistence endpoints (`[TODO-11]` confirm exact endpoint scope). | `[TODO-11]` |

*(Earlier CV builds `Is There Anyone?` (2025, Java OOP) and `FAST: Flood Alert System` (2024, 555 Timer/HC-SR04/Proteus) are queued in `[TODO-11]` for Zaki to keep in `/labs` or retire.)*

---

### 2.6 Tech Stack (`SEC_05 // TECH_STACK`)

Five numbered rows inspired by `chanhdai.com` (`number // group` on left, wrapped `Geist Mono` chips on right). Zero progress bars, zero proficiency percentages, zero star ratings.

- **`01 // Languages`:** C, C++, Python, TypeScript, JavaScript, Java, SQL, AVR Assembly, VHDL
- **`02 // Frontend & UI`:** Next.js, React, Tailwind CSS, shadcn/ui, MapLibre GL JS, Motion
- **`03 // Backend & Data`:** Node.js, Express.js, Spring Boot, PostgreSQL, Neon, Supabase, SQLite, Drizzle ORM, Redis, Upstash
- **`04 // Systems, Network & IoT`:** Linux (Ubuntu / RHEL), Nginx, Cloudflare Tunnel, Cisco IOS / Packet Tracer, MQTT, ESP32, FreeRTOS, ATmega328P / Arduino, Proteus, FPGA (VHDL)
- **`05 // Tooling & Security`:** Git, GitHub, Playwright, Postman, Protomaps PMTiles, SQLi / IDOR Testing, VS Code, IntelliJ IDEA

---

### 2.7 Track Record: Experience, Education, Certifications & GitHub (`SEC_06 // TRACK_RECORD`)

#### Compact Experience Bar (Most-Recent-First)

1. **Teaching Assistant (Asisten Dosen), Matematika Lanjut**
   - **Organization:** Universitas Indonesia (FTUI)
   - **Period:** `[TODO-09]` (confirm active semester dates)
   - **Scope:** `[TODO-09]` (confirm 1 to 2 concrete duties, e.g., leading tutorial sessions, grading problem sets, holding student Q&A)
2. **Staff of Strategy Research and Action**
   - **Organization:** Ikatan Mahasiswa Elektro FTUI (IME FTUI)
   - **Period:** Feb 2025 to Dec 2025
   - **Scope:** Researched socio-political topics for engineering student discussions, coordinated Diskusi Elektro (Distro) as Event Lead (PIC) with 50+ participants per session, and designed campaign infographics in Figma.

#### Education (Most-Recent-First)

| Institution | Location | Period | Record |
|---|---|---|---|
| S1 Computer Engineering, Universitas Indonesia | Depok, Jawa Barat | 2024 to Present | Semester 6 · GPA 3.22 (`[TODO-10]` confirm latest or omit) |
| SMA Negeri 8 Jakarta | Jakarta Selatan, DKI Jakarta | 2021 to 2024 | GPA 86.21 |

#### Certifications (Verified Assets in `public/images/certificate/`)

| Certification | Issuer | Year | Asset Path & Measured Size |
|---|---|---|---|
| CCNA: Introduction to Networks | Cisco | 2026 | `public/images/certificate/introduction-to-network-cisco.png` (`600x600`) |
| CCNA: Switching, Routing, and Wireless Essentials | Cisco | 2026 | `public/images/certificate/switching-routing-&-wireless-essential-cisco.png` (`600x600`, rename to remove `&` per `TODO-16`) |
| Getting Started with Linux Fundamentals (RH104 - RHA, v9.1) | Red Hat | 2026 | `public/images/certificate/linux-fundamentals-redhat.png` (`800x800`) |

#### GitHub CAD Activity Matrix & Engineering Notes

- **GitHub CAD Matrix:** Fetches real 52-week public contribution data for `zakialkhairi` via `GET /api/github` (`[TODO-14]`). Displays interactive daily readout + real total count only when live data loads; never renders fabricated fallback counts.
- **Notes / Writeups (Optional):** Omitted from navigation and page render until at least one real engineering note exists (`[TODO-15]`, per `antislop` C-3 and R-38).

---

### 2.8 Connect & Blueprint Footer (`SEC_07 // CONNECT`)

Direct hairline channel strip (no fake contact form without a real mail handler):
- **GitHub:** `https://github.com/zakialkhairi`
- **LinkedIn:** `https://www.linkedin.com/in/zakialkhairi/`
- **Email:** `zakialkhairi16@gmail.com` (`[TODO-03]` confirm `mailto:` + copy vs. copy-only)
- **CV / Resume:** `/Muhammad_Zaki_Al_Khairi_CV_EN.pdf` (`[TODO-13]`)
- **Machine-Readable Brief:** `/llms.txt`

**Footer Title Block:**
- Left cell: `MUHAMMAD ZAKI AL KHAIRI · JAKARTA SELATAN / DEPOK (UTC+7)`
- Right cell: `REV_01 · /llms.txt · FX: OFF` (compact button opening the opt-in `AmbientFxToolbar` popover)

---

## 3. UI State Copy Specification (`antislop` R-27)

Every dynamic or interactive UI surface uses explicit, helpful copy instead of bare spinners or generic `"No data"` messages:

| Surface | State | Exact Copy |
|---|---|---|
| `GitHubCadMatrix` | Loading | `Loading GitHub contribution calendar for @zakialkhairi...` (paired with exact-dimension skeleton grid) |
| `GitHubCadMatrix` | Empty (0 contributions) | `No public GitHub contributions recorded in the selected 52-week window. Inspect repositories directly on github.com/zakialkhairi.` |
| `GitHubCadMatrix` | Error / Unconfigured token | `Live GitHub activity is currently unavailable. Open github.com/zakialkhairi to view recent commits directly.` (with real link button) |
| `CommandPalette` (`Cmd+K`) | Input placeholder | `Jump to a section, project, link, or setting...` |
| `CommandPalette` (`Cmd+K`) | Empty search match | `No commands match "{query}". Try "Projects", "Lintara", "Theme", or "Copy Email".` |
| `Copy Email` button | Copied feedback (`aria-live="polite"`) | `Copied zakialkhairi16@gmail.com` (reverts after `2500ms`) |
| `AmbientFxToolbar` | Default (`OFF`) | `Ambient FX: OFF (optional)` |
| `AmbientFxToolbar` | Reduced motion active | `Paused: system Reduced Motion preference is active.` |

---

## 4. `/llms.txt` Blueprint

Served at `GET /llms.txt` (`Content-Type: text/plain; charset=utf-8`), generated directly from `src/content/*.ts` so human copy and LLM summary stay synchronized.

```text
# Muhammad Zaki Al Khairi (Zaki)

> Undergraduate Computer Engineering student (Semester 6) at the Department of Electrical Engineering, Faculty of Engineering, Universitas Indonesia (FTUI). Open for Kerja Praktik / Internship starting July 2027 (expected graduation ~August 2027).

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
1. Lintara (https://lintara-sage.vercel.app/): Jabodetabek rail crowd-density map and schedule explorer (KRL Commuter Line, MRT Jakarta, LRT Jabodebek) built with Next.js, TypeScript, MapLibre GL JS, Protomaps PMTiles, Neon PostgreSQL, Drizzle ORM, and Upstash Redis.
2. Finpro Kemjar (https://finpro-kemjar.vercel.app/): Intentionally vulnerable academic portal (Next.js 16, SQLite, 21 test accounts) for Network Security SQL Injection and IDOR coursework demonstrations.
3. ESP32 Smart Solar Tracker & BMS: Dual-core FreeRTOS C++ firmware integrating INA219, LDR sensors, SG90 servo, 16x2 I2C LCD, MQTT telemetry, and Discord/Telegram HTTP alerts.
4. Accessibility-Based Multimodal Route Processing (Group 11): AI-agent multimodal route processor using tool-calling, grounding rules, Scrum sprints, and Playwright E2E testing.
5. Applytics: Full-stack job application tracker built with Next.js, Express.js, TypeScript, PostgreSQL, Redis, Nginx, and Cloudflare Tunnel.

## Labs & Coursework
- OS Linux C Suite: Custom shell, IPC named pipe, CLI editor with POSIX signal handling.
- AVR Assembly ATmega328P: Bare-metal Smart Door Lock, I2C/TWI, ADC, and UART drivers.
- 16-Channel Parallel Sorting Network: VHDL FPGA Bitonic Sort hardware pipeline.
- Jetpack Joyride Backend: Java Spring Boot game backend service.

## Certifications
- CCNA: Introduction to Networks (Cisco, 2026)
- CCNA: Switching, Routing, and Wireless Essentials (Cisco, 2026)
- Red Hat: Getting Started with Linux Fundamentals (RH104 - RHA, v9.1) (Red Hat, 2026)
```
