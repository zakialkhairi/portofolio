# TODO_LINKS.md

> **Phase:** Fase 0 (Manual Assets, Unverified URLs, and Pre-Build Confirmations)
> **Rule:** Zero links, metrics, photos, or dates are invented. Every missing item below must be supplied or explicitly confirmed before Phase 4 launch. If an optional link remains blank at build time, the UI omits that link cleanly rather than rendering a dead button (per `antislop` R-24, R-26, R-38).

---

## 1. P0 Blockers (Required Before Phase 1 & Phase 2 UI Build)

| ID | Category | Target Section / Path | Current State | Action Needed from Zaki |
|---|---|---|---|---|
| `TODO-01` | Visual Asset | Hero Avatar (`public/images/profile/`) | `public/images/profile/profile.jpeg` exists in repo (color/unconfirmed crop). | Confirm whether to convert `profile.jpeg` to a high-contrast monochrome portrait for the dark/light blueprint theme, or provide a new square headshot (`>= 512x512px`). |
| `TODO-02` | Typography | `public/fonts/chillax/` | Not downloaded yet. | Download **Chillax** (Fontshare, ITF Free Font License) and place `Chillax-Medium.woff2` (`500`) and `Chillax-Semibold.woff2` (`600`) in `public/fonts/chillax/`. |
| `TODO-03` | Privacy / Contact | Connect, Hero, `/llms.txt` | Email `zakialkhairi16@gmail.com` is verified; personal phone number is **permanently excluded** from the public repo. | Confirm whether `zakialkhairi16@gmail.com` should be displayed openly with `mailto:` + copy button, or copy-only behind a button click to reduce scraper spam. |
| `TODO-04` | Policy & Cleanup | `AGENTS.md`, root `DESIGN.md`, Status Badge | (a) Prompt status badge used an em dash (`U+2014`), which collides with `antislop` R-02; normalized to `Open for KP / Internship · July 2027` in `CONTENT_BRIEF.md`. (b) Legacy `AGENTS.md` (old light-paper `#FAFAF8` + Eixample Villa brief) and root `DESIGN.md` (old Figma CSS export) remain in repo root. | (a) Confirm keeping middot (`·`) or parentheses instead of em dash, OR explicitly override R-02 for that badge. (b) Confirm archiving or replacing legacy `AGENTS.md` and root `DESIGN.md` with `docs/DESIGN_SPEC.md` at Phase 1 start. |

---

## 2. P1 Missing Links & Verified Content Details (Required Before Launch)

| ID | Category | Target Section | Current State | Action Needed from Zaki |
|---|---|---|---|---|
| `TODO-05` | Project Repo | Flagship 02: **Finpro Kemjar** | Live URL `https://finpro-kemjar.vercel.app/` verified. GitHub repo URL missing. | Provide public GitHub repo URL (or mark private so only Live Demo renders). Confirm exact year (`2026`?). |
| `TODO-06` | Project Repo | Flagship 03: **ESP32 Smart Solar Tracker & BMS** | Firmware details verified; repo URL and year missing. | Provide public GitHub repo URL for `main.cpp` / project repo and confirm project year. |
| `TODO-07` | Project Links | Flagship 04: **Accessibility-Based Multimodal Route Processing (Group 11)** | Scope verified; repo URL, live URL (if any), and year missing. | Provide GitHub repo URL, optional demo URL, and confirm project year. |
| `TODO-08` | Project Links | Flagship 05: **Applytics** | Stack and architecture verified from CV (year `2026`); GitHub repo URL and live VPS URL missing. | Provide public GitHub repo URL and live URL (if VPS/Cloudflare Tunnel deployment is currently online; otherwise omit Live button). |
| `TODO-09` | Experience | Experience Bar: **Asisten Dosen Matematika Lanjut (UI)** | Role verified; start/end dates and concrete bullet duties missing. | Provide exact term/dates (e.g., `Feb 2026 to Present`) and 1 to 2 specific duties (e.g., tutorial sessions, grading, office hours). Also confirm keeping IME FTUI (`Feb 2025 to Dec 2025`) in the Experience bar. |
| `TODO-10` | Education | Education Row: **Universitas Indonesia** | Repo CV lists `GPA 3.22` (2024 to Present). | Confirm whether to keep `GPA 3.22`, update with Semester 6 GPA, or omit GPA from the public page. |
| `TODO-11` | Labs / Archive | Section 04: **Labs & Coursework** | 4 items scoped (`OS Linux C Suite`, `AVR Assembly ATmega328P`, `16-Channel Bitonic Sort FPGA`, `Jetpack Joyride Backend`); repo URLs missing. | Provide GitHub repo URLs for each lab (or mark "Coursework Archive, code available on request"). Also decide whether to keep or retire legacy CV entries `Is There Anyone?` (2025, Java) and `FAST` (2024, Proteus). |
| `TODO-12` | Project Media | `public/images/projects/` | Folder currently empty. | Provide dark-mode `16:10` screenshots (`1200x750px` WebP/PNG) for Lintara, Finpro Kemjar, Group 11, Applytics, and either a clean hardware photo or schematic for ESP32 Solar Tracker. |
| `TODO-13` | Downloadable CV | `public/Muhammad_Zaki_Al_Khairi_CV_EN.pdf` | Existing PDF in `public/` reflects earlier project set and may include a personal phone number. | Replace with updated Semester 6 CV PDF (including Lintara, Finpro Kemjar, ESP32 Solar Tracker, Asdos UI) and confirm whether personal phone number should be redacted from the public web-hosted PDF. |

---

## 3. P2 Optional Integrations & Secondary Channels

| ID | Category | Target Section | Current State | Action Needed from Zaki |
|---|---|---|---|---|
| `TODO-14` | API Integration | `GitHubCadMatrix` (`/api/github`) | GraphQL contribution endpoint requires a read-only personal access token to avoid anonymous rate limits. | Create a minimal read-only GitHub token (`read:user` scope) and set `GITHUB_TOKEN` in `.env.local` and Vercel Project Environment Variables. Without it, the UI will show the honest fallback link instead of fake heatmap data. |
| `TODO-15` | Content Module | Engineering Notes / Writeups | Section spec supports a compact Notes list, but zero published articles exist yet. | Decide: (a) omit Notes section until first technical writeup is ready (recommended per `antislop` C-3 & R-38), or (b) supply 1 to 2 real Markdown notes (e.g., Lintara PMTiles setup or Finpro Kemjar SQLi/IDOR lessons). |
| `TODO-16` | Optional Socials & Inputs | Connect Section & `docs/` | `public/images/connect/` contains unused `instagram.svg` and `discord.png`. `docs/figma-tokens.txt` and `docs/refs/` were not present in Fase 0. | Confirm keeping Connect focused on professional channels (`GitHub`, `LinkedIn`, `Email`, `CV PDF`) only, and drop optional Figma tokens/reference captures into `docs/` before Phase 1 if you want them reconciled with `docs/DESIGN_SPEC.md`. |
