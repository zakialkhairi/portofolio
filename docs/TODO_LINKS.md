# TODO_LINKS.md

> **Status:** Updated at Phase 5 (`v1.0.0`)
> **Rule:** Zero links, statistics, photos, or dates are invented. Every missing item below must be provided or confirmed by Zaki. While an optional link or metric remains unverified, the UI omits it cleanly rather than shipping a dead link or fabricated figure (per `antislop` R-17, R-24, R-26, R-36, R-38).

---

## 1. P0 Blockers & Owner Decisions

| Done | ID | Category | Target Section / Path | Current Observed State | Action Needed from Zaki |
|---|---|---|---|---|---|
| `[ ]` | `TODO-01` | Visual Asset | Hero Avatar (`src/data/site-config.ts`, `public/images/profile/`) | `public/images/profile/profile.jpeg` exists on disk (`853x1280` color portrait). UI currently renders a monochrome drafting placeholder (`avatar: null`). | Confirm setting `siteConfig.avatar = "/images/profile/profile.jpeg"` (renders with `object-cover object-top grayscale`), or supply a dedicated pre-cropped square portrait (`>= 512x512px`). |
| `[x]` | `TODO-02` | Typography | `src/app/layout.tsx`, `src/app/globals.css`, `public/fonts/` | Resolved in Phase 5 per owner decision (`samakan fontnya dengan referensi`): switched to `Geist` + `Geist Mono` via `next/font/google` (matching `chanhdai.com` and `parminder.pro`), deleted the 6 unused paid Eixample Villa `.otf` files (closes Audit `H-3`), and removed `Chillax` + `scripts/fetch-fonts.mjs` (closes Audit `M-6`). | None. |
| `[x]` | `TODO-03` | Privacy / Contact | Connect, Hero, `/llms.txt`, `/index.md`, JSON-LD | Resolved: hero shows email with copy button, Contact uses `mailto:`, `/llms.txt`, `/index.md`, and JSON-LD list email only. Personal phone remains permanently excluded. | None. |
| `[ ]` | `TODO-04` | Policy & Cleanup | `AGENTS.md`, Semester 5 vs. 6, Graduation Date | (a) Legacy `AGENTS.md` still describes the superseded light-paper + Eixample Villa brief and contradicts `docs/DESIGN_SPEC.md` (Audit `M-7`). (b) `docs/CONTENT_BRIEF.md` and `src/data/projects.ts` list Semester 6 and graduation around August 2027, while entry year 2024 puts Dec 2026 in Semester 5 (Audit `M-2`). | (a) Confirm rewriting or archiving legacy `AGENTS.md`. (b) Confirm current semester number and target graduation date. |

---

## 2. P1 Missing Links & Verified Content Details

| Done | ID | Category | Target Section | Current Observed State | Action Needed from Zaki |
|---|---|---|---|---|---|
| `[x]` | `TODO-05` | Project Repo | Flagship 02: **Finpro Kemjar** | Resolved: `https://github.com/zakialkhairi/finpro-kemjar` (public, 2026). | None. |
| `[ ]` | `TODO-06` | Project Repo | Flagship 03: **ESP32 Smart Solar Tracker & BMS** | Hardware/FreeRTOS architecture documented; `year`, `role`, `status`, and `repoUrl` remain `null` and hidden in UI. | Provide public GitHub repo URL for `main.cpp` and confirm year, role, and status. |
| `[ ]` | `TODO-07` | Project Links | Flagship 04: **Accessibility-Based Multimodal Route Processing (Group 11)** | Scope documented; `year`, `liveUrl`, and `repoUrl` remain `null`. | Confirm whether `pachamat06/NTD---Navigasi-Transportasi-Umum-untuk-Penyandang-Disabilitas` (`https://ntd-web.vercel.app`) is this project (no commits appear under `zakialkhairi`), or provide the verified repo/demo URLs and year. |
| `[ ]` | `TODO-08` | Project Links | Flagship 05: **Applytics** | Year (`2026`) and frontend role verified from CV; `status`, `liveUrl`, and `repoUrl` remain `null`. | Confirm whether the VPS + Cloudflare Tunnel deployment is still online, and provide public repo/live URLs if available. |
| `[ ]` | `TODO-09` | Experience | Track Record: **Asisten Dosen Matematika Lanjut (UI)** | Period shows `"Current"` with one general line. | Provide exact term dates (e.g., `Feb 2026 to Present`) and 1 to 2 concrete duties (tutorial sessions, grading, office hours). |
| `[ ]` | `TODO-10` | Education | Track Record: **Universitas Indonesia** | Public UI omits GPA; CV PDF still lists `GPA 3.22`. | Confirm keeping GPA omitted on the site, displaying `3.22`, or updating to latest GPA. |
| `[ ]` | `TODO-11` | Labs / Archive | Section 07: **Labs & Systems** | `LAB-03` links to `Hadar15/Kelompok10_FINPRO_PSD`. Other 3 lab repos remain `null`. | Provide public repo URLs for `LAB-01`, `LAB-02`, and `LAB-04` (or keep them omitted). Decide whether legacy CV builds `Is There Anyone?` (2025) and `FAST` (2024) stay retired. |
| `[ ]` | `TODO-12` | Project Media | `public/images/projects/` | Case studies currently render structured architecture flow diagrams and layer tables without screenshots. | Optionally supply `16:10` dark-mode screenshots (`1200x750px` WebP/PNG) for Flagship projects plus a hardware photo/schematic for ESP32 Solar Tracker. |
| `[ ]` | `TODO-13` | Downloadable CV | `public/Muhammad_Zaki_Al_Khairi_CV_EN.pdf` | Phone number was removed from the PDF, but content still reflects the earlier CV (missing Asdos UI, Lintara, Finpro Kemjar). | Replace with updated CV PDF (keep personal phone number excluded). |
| `[ ]` | `TODO-17` | Project Repo | Flagship 01: **Lintara** | `zakialkhairi/Lintara` is private, so only the live Vercel link is rendered. | Make the repo public if you want a Source link, or keep it private. |

---

## 3. P2 Integrations, Notes & Asset Hygiene

| Done | ID | Category | Target Section / Path | Current Observed State | Action Needed from Zaki |
|---|---|---|---|---|---|
| `[ ]` | `TODO-14` | API Integration | `GitHubCadHeatmap` (`src/lib/github.ts`) | Live site shows `SAMPLE_PREVIEW` because `GITHUB_TOKEN` is not set in Vercel yet. | Create a read-only GitHub PAT (`read:user` scope), add `GITHUB_TOKEN` in Vercel Project Environment Variables, and redeploy. |
| `[x]` | `TODO-15` | Engineering Notes | `src/data/notes.ts`, `src/app/notes/[slug]/page.tsx` | Resolved in Phase 5: both notes (`pmtiles-maplibre-lintara` and `sqli-idor-finpro-kemjar`) are live, linked from Home, `⌘K`, `/llms.txt`, `/index.md`, and `/sitemap.xml`. | Review technical wording alongside project trade-offs and request edits if any nuance differs from actual implementation. |
| `[ ]` | `TODO-16` | Asset Hygiene | `public/images/`, `.commandcode/`, `src/app/icon.png` | Unused starter/old assets sit in `public/images/stacks/`, `public/images/connect/`, `public/images/certificate/` (note `&` in Cisco filename), and `.commandcode/`. Favicon/icon still reads `AZ` while site monogram is `ZK` (Audit `L-8`, `L-13`). | Confirm removing unused image files, updating `src/app/icon.png` and `src/app/favicon.ico` to `ZK`, and deleting `.commandcode/` screenshots. |

---

## 4. `[TODO_METRIC]` Unverified Engineering Metrics (Optional Enrichment)

Zero metrics are invented in `src/data/projects.ts` or `src/data/notes.ts`. If you pull real measurements from your repositories or hardware bench later, replace the relevant summary or outcome line with verified data:

| Done | Tag | Project | Metric to Measure & Verify |
|---|---|---|---|
| `[ ]` | `[TODO_METRIC-01]` | **Lintara** | Actual `.pmtiles` archive file size (MB), median viewport tile range request size (KB), and Redis cache hit rate or station query timing from production logs. |
| `[ ]` | `[TODO_METRIC-02]` | **ESP32 Smart Solar Tracker & BMS** | Measured FreeRTOS task loop cadence (ms), MQTT publish interval (s), and side-by-side INA219 energy log (Wh) comparing fixed-angle vs. tracked solar panel output. |
| `[ ]` | `[TODO_METRIC-03]` | **Accessibility-Based Multimodal Route Processing (Group 11)** | Verified number of Playwright E2E test specs and supported transit modes or accessibility constraint rules in the final sprint release. |
| `[ ]` | `[TODO_METRIC-04]` | **Applytics** | Verified PostgreSQL vs. Redis response timing on the analytics dashboard endpoint and VPS uptime/resource footprint if still deployed. |
