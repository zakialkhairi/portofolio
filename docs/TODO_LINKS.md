# Portfolio TODO Links, Assets & Verification Checklist

Track every missing URL, asset, environment variable, or fact check here before promoting `v1.0-rc` to production (`v1.0.0`). Leave items unchecked until verified in the live browser or repository.

> **Last checked:** 2026-12-30. `v1.0.0` is live, so open items are follow-ups. Notes marked **Checked** come from a repository or the live site. Old IDs (`TODO-xx`) stay because the other docs still use them.

---

## 1. High Priority — Required Before Launch

- [ ] **Public email confirmation:** Confirm `zakialkhairi16@gmail.com` is the exact email you want exposed publicly (and scraped by bots), or switch to a dedicated alias. `TODO-03` **Checked:** the address is shown on the site today.
- [x] **Production site URL (`NEXT_PUBLIC_SITE_URL`):** Decide between default Vercel domain (`https://<slug>.vercel.app`) or custom domain so `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `/llms.txt`, and JSON-LD resolve properly. **Checked:** the default domain `https://zakialkhairi.vercel.app` is in use. Canonical, sitemap, robots, OG image, and JSON-LD all point to it. Set the variable only for a custom domain.
- [ ] **GitHub Heatmap Token (`GITHUB_TOKEN`):** Generate a fine-grained read-only GitHub token (no write scopes) and store it strictly in **Vercel Environment Variables** (server-side only, never `NEXT_PUBLIC_`). `TODO-14` **Checked:** optional since Phase R1. Without a token the graph uses the public mirror `github-contributions-api.jogruber.de`, so real data shows either way.
- [x] **Finpro Kemjar vs. Smart PLTS repo verification:** Confirm whether `https://github.com/zakialkhairi/finpro-kemjar` exclusively hosts the Next.js 16 SQLi/IDOR security web app, or if the Smart PLTS ESP32 (`FINPRO KEMJAR GROUP 25`) documentation lives in a separate repo/branch. Fix the link mapping in `src/data/projects.ts` accordingly. **Checked:** both branches contain only the Next.js app. The link mapping is correct.
- [x] **Privacy check:** Verify no phone number, birth date, student ID (NPM), or private API credentials appear anywhere in `src/`, `docs/`, `public/`, `/llms.txt`, or JSON-LD. **Checked:** no match in tracked text files, the CV PDF, `/llms.txt`, or JSON-LD. `src/data/content.test.mjs` rejects phone numbers in `src/`.

---

## 2. Missing Repository & Live Demo URLs

### Flagship Projects
- [ ] `PRJ-01` Lintara — Live: `https://lintara-sage.vercel.app/` · Repo: `https://github.com/zakialkhairi/Lintara` `TODO-17` **Checked:** the live site works, but the repo returns 404 for visitors. Make it public, then set `repoUrl` in `src/data/projects.ts`. The link stays hidden until then.
- [x] `PRJ-02` Finpro Kemjar — Live: `https://finpro-kemjar.vercel.app/` · Repo: `https://github.com/zakialkhairi/finpro-kemjar` *(scope verified above)*
- [ ] `PRJ-03` ESP32 Smart Solar Tracker & BMS — Add GitHub repo URL (or mark `private / academic`) + optional demo video/photo link. `TODO-06` **Checked:** no matching repo found.
- [ ] `PRJ-04` Multimodal Accessibility Route (Group 11) — Add GitHub repo URL (confirm org/repo visibility) + optional live demo URL. `TODO-07` **Checked:** probably `pachamat06/NTD---Navigasi-Transportasi-Umum-untuk-Penyandang-Disabilitas` (public, live at `https://ntd-web.vercel.app`). Zaki needs to confirm before it is linked.
- [ ] `PRJ-05` Applytics — Add GitHub repo URL + live demo URL (if deployed). `TODO-08` **Checked:** a public course repo exists. Zaki needs to approve the link. No live URL found.

### Labs & Coursework Archive
- [ ] `LAB-01` Linux Systems C Suite — Add repo URL (or monorepo folder path). `TODO-11`
- [ ] `LAB-02` AVR Assembly Hardware Modules — Add repo URL. `TODO-11` **Checked:** a public repo for the Smart Door Lock exists. Zaki needs to approve the link.
- [x] `LAB-03` 16-Channel Bitonic Sorting Network (VHDL) — Add repo URL. **Checked:** linked to `https://github.com/Hadar15/Kelompok10_FINPRO_PSD`.
- [ ] `LAB-04` Jetpack Joyride REST Backend (Spring Boot) — Add repo URL. `TODO-11` **Checked:** no public repo found.

---

## 3. Visual Assets (`public/images/`)

- [ ] **Primary avatar (monochrome):** Square headshot (`>= 512x512`, dark-neutral background) saved to `public/images/avatar-mono.webp` (for hero panel). `TODO-01`
- [ ] **Outline / alternate avatar (optional):** Stylistic outline or high-contrast variant if keeping the dual-style avatar hover from `chanhdai.com`.
- [ ] **Project previews:** The file explorer shows placeholder drawings. Replace them with 16:10 WebP screenshots, under 200 KB, as described in `src/images/README.md`: `TODO-12`
  - [ ] Lintara (station map + crowd-density layer)
  - [ ] Finpro Kemjar (portal UI / patched diff snippet)
  - [ ] ESP32 Smart Solar Tracker (hardware wiring photo or CAD block diagram)
  - [ ] Multimodal Accessibility Route (architecture flow / test report)
  - [ ] Applytics (dashboard view)
- [ ] **Resume PDF (`public/resume-zaki.pdf`):** Upload current ATS-friendly CV (strip personal phone number if undesired on a public site, or link to LinkedIn/email request). `TODO-13` **Checked:** the site links to `/Muhammad_Zaki_Al_Khairi_CV_EN.pdf`. That file does not mention the TA role, Lintara, or Finpro Kemjar yet.

---

## 4. Facts, Dates & `[TODO_METRIC]` Verification

- [ ] **Education start year:** Confirm entry year at Universitas Indonesia (`2023` vs `2024`) to populate `YYYY – Aug 2027 (expected)`. `TODO-04` **Checked:** the CV says 2024. That makes December 2026 semester 5 and August 2027 a three-year degree, so entry year, semester, and graduation date need one consistent answer. The site shows only `Expected Aug 2027`.
- [ ] **Teaching Assistant status & period:** Confirm exact semester(s) and whether *Matematika Lanjut* TA duties are active, completed, or pending—adjust bullet wording in `src/data/projects.ts` / `experience-section.tsx` so nothing overstates status. `TODO-09` **Checked:** the site shows the role without dates or duties.
- [ ] **Applytics year & status:** Confirm completion year and whether it is `LIVE`, `IN_DEVELOPMENT`, or `ARCHIVED`. **Checked:** the year is 2026 (commits in May 2026). The status is still open, so the site shows none.
- [x] **Bitonic Sorting Network year:** Confirm semester/year completed. **Checked:** December 2025, from the commit dates.
- [ ] **Cisco CCNA SRWE badge URL:** Add Credly/NetAcad verification link for *CCNA: Switching, Routing, and Wireless Essentials* (completed May 28, 2026) if public. Set `credentialUrl` in `src/data/projects.ts`. The explorer already labels all three certificates `Verified`, so each one should get a link.
- [ ] **`[TODO_METRIC]` values (only add real, verifiable figures):**
  - [ ] Lintara: exact station/stop count covered + PMTiles bundle size / first-paint timing. **Checked:** 115 stations (84 KRL, 13 MRT Jakarta, 18 LRT Jabodebek). Bundle size and first paint are still open. `TODO_METRIC-01`
  - [x] Finpro Kemjar: exact number/list of SQLi & IDOR endpoints demonstrated and patched. **Checked:** SQL injection on `POST /api/login` and `GET /api/search`, IDOR on `GET /api/profile`. All three are fixed on the patched branch.
  - [ ] ESP32 Solar Tracker: sensor sampling rate, queue sizes, or alert thresholds from `main.cpp`. `TODO_METRIC-02`
  - [ ] Group 11 Multimodal Route: backend framework name, Zaki's owned module(s), and Playwright test count. `TODO_METRIC-03`
- [ ] **Optional extra projects to decide on:** Keep out of the 4-item Labs strip, or swap in *Is There Anyone?* (2D Java indie horror game) / *SusunJadwal* only if repos are public and polished.

---

## 5. Social & Secondary Profile Links (Optional)

- [ ] **X / Twitter:** Add handle URL only if active for tech/dev posts (otherwise omit icon from hero social strip).
- [ ] **LeetCode / Medium / Discord:** Add only if you actively maintain public profiles worth showing recruiters.
- [ ] **Internship applications:** Only add to `Experience` after an offer is accepted and active (never list pending applications).

---

## 6. Post-Launch Polish (v1.1+)

- [ ] Add interactive live demo embed or lightweight architecture diagram SVG on `/projects/lintara` and `/projects/esp32-smart-solar-tracker`.
- [ ] Configure Vercel Web Analytics or privacy-friendly analytics (e.g., OpenPanel / Umami) if you want minimal traffic metrics.
- [x] Verify `/llms.txt`, `/index.md`, `/sitemap.xml`, `/robots.txt`, and `/opengraph-image` return HTTP 200 on the deployed production domain. **Checked:** all return 200.

---

## 7. Carried Over From the Previous List

- [ ] **Trade-off wording:** Read the decisions on the five project pages and both notes. Parts of the reasoning were derived from the code and this brief, so confirm that they match what you decided at the time.
- [ ] **Entries the brief leaves out:** IME FTUI, SMA Negeri 8 Jakarta, CCNA: Introduction to Networks, and Red Hat RH104 are still on the site. Keep or remove?
- [ ] **`AGENTS.md`:** It still describes the old light design and contradicts `docs/DESIGN_SPEC.md`. Rewrite or archive? `TODO-04`
- [ ] **Icons and unused images:** `src/app/icon.png` and `src/app/favicon.ico` read `AZ` instead of `ZK`. Most of `public/images/` is not used by the site. `TODO-16`
