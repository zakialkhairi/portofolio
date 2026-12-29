# TODO_LINKS.md

> **Phase:** Fase 0 (Manual Assets, Unverified URLs & Pre-Build Confirmations)
> **Rule:** Zero links, statistics, photos, or dates are invented. Every missing item below must be provided or confirmed before Phase 4 launch. If an optional link remains empty at build time, the UI omits that button cleanly rather than shipping a dead link (per `antislop` R-24, R-26, R-38).

---

## 1. P0 Blockers (Resolve Before Phase 1 & Phase 2 UI Build)

| Done | ID | Category | Target Section / Path | Current Observed State | Action Needed from Zaki |
|---|---|---|---|---|---|
| `[ ]` | `TODO-01` | Visual Asset | Hero Avatar (`public/images/profile/`) | `public/images/profile/profile.jpeg` exists on disk as a `853x1280` (2:3) color portrait. | Confirm whether to render `profile.jpeg` with `object-cover object-top grayscale`, or provide a dedicated pre-cropped monochrome square headshot (`>= 512x512px`). |
| `[x]` | `TODO-02` | Typography | `public/fonts/chillax/` | Resolved in Phase 1. `scripts/fetch-fonts.mjs` downloads both WOFF2 files on `pnpm install`. The folder is gitignored because the ITF Free Font License forbids redistribution through a repository and this repo is public. | None. |
| `[x]` | `TODO-03` | Privacy / Contact | Connect, Hero, `/llms.txt` | Resolved in Phase 2: the hero shows the address with a copy button, the Contact section uses `mailto:`, and `/llms.txt` lists it. The phone number stays **permanently excluded**. | None. |
| `[ ]` | `TODO-04` | Policy & Cleanup | Status badge, `AGENTS.md`, root `DESIGN.md` | (a) Prompt badge string `Open for KP / Internship ... July 2027` contained an em dash (`U+2014`), which conflicts with `antislop` R-02; normalized to `Open for KP / Internship · July 2027` in `docs/CONTENT_BRIEF.md`. (b) Legacy `AGENTS.md` (old light-paper `#FAFAF8` + Eixample Villa brief), root `DESIGN.md` (Figma CSS export of another portfolio), and `stitch_portfolio_website_recreation/` remain in repo. | (a) Per `antislop` R-37: confirm keeping the middot (`·`) or parentheses instead of `U+2014`, OR explicitly approve an R-02 override for that badge. (b) Confirm updating/archiving legacy `AGENTS.md`, root `DESIGN.md`, and `stitch_portfolio_website_recreation/` at Phase 1 start. |

---

## 2. P1 Missing Links & Verified Content Details (Resolve Before Launch)

| Done | ID | Category | Target Section | Current Observed State | Action Needed from Zaki |
|---|---|---|---|---|---|
| `[x]` | `TODO-05` | Project Repo | Flagship 02: **Finpro Kemjar** | Resolved in Phase 2: `https://github.com/zakialkhairi/finpro-kemjar` is public, year 2026. | None. |
| `[ ]` | `TODO-06` | Project Repo | Flagship 03: **ESP32 Smart Solar Tracker & BMS** | Hardware/FreeRTOS details verified; repo URL and year missing. | Provide public GitHub repo URL for `main.cpp` / project documentation and confirm project year, role, and status. All three are hidden in the UI until then. |
| `[ ]` | `TODO-07` | Project Links | Flagship 04: **Accessibility-Based Multimodal Route Processing (Group 11)** | Scope verified; repo URL, optional live URL, and year missing. | Confirm whether `pachamat06/NTD---Navigasi-Transportasi-Umum-untuk-Penyandang-Disabilitas` (`https://ntd-web.vercel.app`) is this project. It matches the description, but no commit there is under the `zakialkhairi` account, so it is not linked. Otherwise provide GitHub repo URL, optional demo URL (if deployed), and confirm project year. |
| `[ ]` | `TODO-08` | Project Links | Flagship 05: **Applytics** | Stack & VPS architecture verified from CV (year `2026`); repo URL and live URL missing. | Confirm whether the deployment is still online (the status badge is hidden until then). Provide public GitHub repo URL and live URL (only if VPS/Cloudflare Tunnel deployment is currently online; otherwise omit Live button). |
| `[ ]` | `TODO-09` | Experience | Track Record: **Asisten Dosen Matematika Lanjut (UI)** | Role verified; start/end dates and concrete duties missing. | Provide exact term/dates (e.g., `Feb 2026 to Present`) and 1 to 2 verified duties (tutorial sessions, grading, office hours). Also confirm keeping IME FTUI (`Feb 2025 to Dec 2025`) in the Experience bar. |
| `[ ]` | `TODO-10` | Education | Track Record: **Universitas Indonesia** | Repo CV lists `GPA 3.22` (`2024 to Present`). | Confirm whether to keep `GPA 3.22`, update to latest Semester 6 GPA, or omit GPA from public view. |
| `[ ]` | `TODO-11` | Labs / Archive | Section 04: **Labs & Coursework** | 4 items scoped (`OS Linux C Suite`, `AVR Assembly ATmega328P`, `16-Channel Parallel Sorting Network`, `Jetpack Joyride Backend`); `LAB-03` links to `Hadar15/Kelompok10_FINPRO_PSD` (public, contributor verified). The other repo URLs and the Spring Boot endpoint summary are missing. | Provide GitHub repo URLs for each lab (or mark "Coursework archive, code available on request"). Also decide whether to keep in `/labs` or retire legacy CV entries `Is There Anyone?` (2025, Java) and `FAST` (2024, Proteus). |
| `[ ]` | `TODO-12` | Project Media | `public/images/projects/` | Folder exists on disk and is currently empty. | Provide dark-mode `16:10` screenshots (`1200x750px` WebP/PNG) for Lintara, Finpro Kemjar, Group 11, and Applytics, plus a hardware photo or clean schematic for ESP32 Solar Tracker. |
| `[ ]` | `TODO-13` | Downloadable CV | `public/Muhammad_Zaki_Al_Khairi_CV_EN.pdf` | File exists (`5,012` bytes, PDF 1.4) and reflects the earlier CV version (phone number removed from the PDF and the markdown export on 2026-12-29). | Replace with updated Semester 6 CV PDF (including Lintara, Finpro Kemjar, ESP32 Solar Tracker, Asdos UI). Keep the phone number out of the new PDF. |
| `[ ]` | `TODO-17` | Project Repo | Flagship 01: **Lintara** | `zakialkhairi/Lintara` is private, so the site shows only the live link. | Make the repo public, or keep it private and leave the Source link off. |

---

## 3. P2 Optional Integrations, Assets & Reference Inputs

| Done | ID | Category | Target Section / Path | Current Observed State | Action Needed from Zaki |
|---|---|---|---|---|---|
| `[ ]` | `TODO-14` | API Integration | `GitHubCadMatrix` (`/api/github`) | Server-side GraphQL contribution fetch needs a read-only token to avoid anonymous API rate limits. | Create a minimal read-only GitHub token (`read:user` scope) and set `GITHUB_TOKEN` in `.env.local` and Vercel Project Environment Variables. Without it, the component displays the honest fallback link to `github.com/zakialkhairi`. |
| `[ ]` | `TODO-15` | Content Module | Engineering Notes / Writeups | Phase 2 lists two planned titles marked "Not written yet": the Lintara PMTiles basemap, and SQL injection and IDOR in Finpro Kemjar. | Confirm both topics. Articles are written in Phase 5. |
| `[ ]` | `TODO-16` | Asset & Input Hygiene | `public/images/certificate/`, `public/images/connect/`, `docs/` | (a) Certificate filename `switching-routing-&-wireless-essential-cisco.png` contains `&`. (b) Unused `instagram.svg` and `discord.png` sit in `public/images/connect/`. (c) `docs/figma-tokens.txt` and `docs/refs/` were not present in Fase 0. | (a) Approve renaming certificate file to `switching-routing-wireless-essentials-cisco.png` during Phase 1. (b) Confirm keeping Connect professional (`GitHub`, `LinkedIn`, `Email`, `CV PDF`) and removing unused social icons. (c) Optionally drop `docs/figma-tokens.txt` or `docs/refs/` captures before Phase 1 if further visual reconciliation is needed. |
