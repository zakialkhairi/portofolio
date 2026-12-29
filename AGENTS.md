# AGENTS.md

> Portfolio site for **Muhammad Zaki Al Khairi** — Computer Engineering student, Universitas Indonesia. This file is the single source of truth for design and content decisions in this repo. Read it in full before generating, editing, or restyling any component. `components/sections/*.md` hold the per-section content brief; this file holds the cross-cutting rules those briefs all inherit.

---

## 1. Project Snapshot

- **Who:** Muhammad Zaki Al Khairi — Undergraduate Computer Engineering, Universitas Indonesia.
- **What:** A single-page portfolio proving range across full-stack web, embedded/hardware, and networking — not a blog, not a multi-page site.
- **Sections, in order:** Hero+About → Connect → Education → Stack → Project → Certificate.
- **Content source of truth:** the uploaded CV (`Muhammad_Zaki_Al_Khairi_CV_EN.pdf`) — mapped section by section in §6.
- **Target:** `zakialkhairi.vercel.app`.

---

## 2. Tech Stack

| Layer | Choice | Note |
|---|---|---|
| Framework | Next.js 15, App Router | already scaffolded |
| Language | TypeScript, strict mode | |
| Styling | Tailwind CSS v4 | no `tailwind.config.*` in the repo root confirms v4 — theme lives in `globals.css` via `@theme`, see §4 |
| Animation | Framer Motion (`motion/react`) | |
| Icons | Lucide React | |
| Fonts | Eixample Villa (display) + Geist Sans (body) + Geist Mono (utility) | see §4.2 — Geist is likely already in `app/layout.tsx`, it's the Next.js 15 scaffold default |
| Deployment | Vercel | |

---

## 3. Design Direction

### 3.1 Principles
- **Typography-led, not image-led.** No hero photo or illustration — the name, role line, and one well-set paragraph carry the opening, the way harshitparmar.in and kaizakin.site do it.
- **The grid is content-adaptive, not decorative.** Grid divisions describe what's actually beneath them: a 3-item skill row shows 3 divisions, a 2-row education list shows 2. This is the literal meaning of "grid that adjusts to the content," not a fixed cosmetic 12-col overlay sitting behind everything.
- **One accent color**, used sparingly — links, active nav state, tags, small status marks. Everything else is ink / paper / gray.
- **Motion confirms, it doesn't perform.** Short, purposeful, and it turns off cleanly for `prefers-reduced-motion`.

### 3.2 Explicitly avoid
These are the tells of a generic, AI-generated portfolio — none of them belong here:
- Cream background + terracotta accent (the `#F4F1EA` / `#D97757`-family look).
- Near-black background + a single neon-green or vermilion accent as a stand-in for a real identity.
- Skill "progress bars" with invented percentages — the CV gives no proficiency metric, so tag/pill lists are more honest than a fabricated "React — 87%."
- Numbered dividers (01/02/03) used as pure decoration. *Exception:* your section order is a real, fixed sequence, so a numbered eyebrow label on section anchors (e.g. `01 · ABOUT`) is structure encoding real information, not decoration — that one's fine.

### 3.3 Signature element — the "schematic grid"
Your own subject matter is circuit boards, FPGAs, and network diagrams, so the adaptive grid pattern you referenced from chanhdai.com and rhythmdoshi.site becomes, here, a literal nod to a blueprint: hairline 1px lines, small `+` crosshairs only at true intersections (container corners, section boundaries — not every cell), and mono-font coordinate/eyebrow labels sitting on the grid the way a technical drawing labels its axes. Keep it quiet: grid lines at roughly 6–8% opacity over the paper color, crosshairs a touch stronger. Never a full checkerboard — this is one restrained signature, not a texture.

---

## 4. Design Tokens

### 4.1 Color — proposal, not extracted from the references
*(I could read structure and copy from the reference sites, not their live CSS, so treat these hex values as a grounded starting proposal, not a transcription of someone else's palette.)* A deep circuit-board green replaces the usual terracotta/neon defaults, because it's grounded in the FPGA/embedded work already in your Projects list, not an arbitrary pick.

| Token | Hex | Use |
|---|---|---|
| `--color-paper` | `#FAFAF8` | page background |
| `--color-ink` | `#16181C` | primary text, headings |
| `--color-muted` | `#5B5F66` | secondary text, dates, captions |
| `--color-line` | `#E3E2DD` | hairline grid, dividers, borders |
| `--color-signal` | `#1F6F54` | accent — links, active nav, tags, caret blink |
| `--color-signal-dim` | `#17523F` | signal hover/pressed state |

```css
/* app/globals.css */
@theme {
  --color-paper: #FAFAF8;
  --color-ink: #16181C;
  --color-muted: #5B5F66;
  --color-line: #E3E2DD;
  --color-signal: #1F6F54;
  --color-signal-dim: #17523F;

  --font-display: "Eixample Villa", "Helvetica Neue", sans-serif;
  --font-sans: var(--font-geist-sans), system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, monospace;
}
```

Rough estimate puts `--color-muted` and `--color-signal` on `--color-paper` in the ~5:1 contrast range — good enough to plan around, but verify precisely with a contrast checker (e.g. WebAIM) before shipping; see §8.

### 4.2 Typography

| Role | Family | Used for |
|---|---|---|
| Display | Eixample Villa | hero name only — one or two words, large. Used with restraint, everywhere else stays Geist. |
| Heading / body | Geist Sans | section titles, paragraphs, nav, buttons |
| Utility / mono | Geist Mono | eyebrow labels, dates, tags, stack pills, grid coordinates |

- **Eixample Villa** is a paid family from Type-Ø-Tones (Barcelona) — sturdy, ornament-free, industrial letterforms drawn from modernist Barcelona signage. Self-host the purchased `.woff2` via `next/font/local`; it isn't on Google Fonts.
- **Geist Sans / Geist Mono** are free (SIL OFL) and, on a fresh Next.js 15 scaffold, already the default — check `app/layout.tsx` before installing anything. If it's already there, just add Eixample Villa alongside it rather than replacing the setup.

```ts
// app/fonts.ts
import localFont from "next/font/local";

export const eixampleVilla = localFont({
  src: "../public/fonts/EixampleVilla-Bold.woff2",
  variable: "--font-display",
  weight: "700",
  display: "swap",
});
// Merge eixampleVilla.variable onto <html> alongside the existing
// GeistSans.variable / GeistMono.variable from the scaffold.
```

Type scale (approximate, `clamp()` for fluid sizing):

| Element | Size | Family / weight |
|---|---|---|
| Hero name | `clamp(2.75rem, 6vw, 5.5rem)` | Eixample Villa |
| Section heading | `clamp(1.75rem, 3vw, 2.25rem)` | Geist Sans, semibold |
| Eyebrow / label | `0.75rem`, uppercase, `+0.06em` tracking | Geist Mono |
| Body | `1rem–1.125rem`, line-height `1.65` | Geist Sans, regular |
| Caption / date | `0.875rem` | Geist Mono, `--color-muted` |

### 4.3 Spacing & grid
- Base unit: 4px (Tailwind default scale).
- Section vertical rhythm: `py-24` mobile → `py-32`/`py-40` desktop.
- Grid columns: 4 (mobile) / 8 (`md`) / 12 (`lg+`).
- Max content width: `1280px`, gutter `24–32px`.
- Grid overlay: absolutely-positioned lines on `--color-line` at column boundaries — divisions per section should match that section's real content columns (§3.3), not a static count.

### 4.4 Motion
| Token | Value | Use |
|---|---|---|
| `duration-fast` | 150ms | hover / focus states |
| `duration-base` | 350ms | scroll reveals — opacity `0→1`, `translateY 8px→0` |
| `duration-hero` | 700ms | one orchestrated hero entrance, children staggered ~60ms apart |
| easing (reveal) | `cubic-bezier(0.16, 1, 0.3, 1)` | |
| easing (hover) | `ease-out` | |

Always branch on Framer Motion's `useReducedMotion()` — swap translate/opacity reveals for an instant fade or a no-op when it's set.

---

## 5. Layout & Section Order

1. **Hero + About** — `hero.md` (name, role line, CTA row) flows directly into `about.md` (bio paragraph) as one visual block. `hero` isn't in your stated section order because it's the top slice of About, not a separate stop.
2. **Connect**
3. **Education**
4. **Stack**
5. **Project**
6. **Certificate** — no `certificate.md` exists in the current scaffold yet; create one to match (see §10).

---

## 6. Content Map

Condensed and lightly rewritten for web reading — the CV paragraphs are denser than a portfolio needs.

### 6.1 Hero + About
- **Name:** Muhammad Zaki Al Khairi
- **Role line:** Computer Engineering Student — Full-Stack Web & Embedded Systems
- **Bio:** "Computer Engineering student at Universitas Indonesia, focused on full-stack web development, data management, and AI integration. Builds with Next.js, TypeScript, PostgreSQL, and Redis, with a working knowledge of computer networking and network management. Interested in intelligent, data-driven applications that bridge software engineering and AI."
- **CTA row:** Download CV (PDF) · View GitHub
- **Optional one-liner** (see §6.7): "Also leads event ops and policy research for IME FTUI."

### 6.2 Connect

| Channel | Value | Show publicly? |
|---|---|---|
| Email | zakialkhairi16@gmail.com | Yes |
| GitHub | github.com/zakialkhairi | Yes |
| LinkedIn | linkedin.com/in/zakialkhairi | Yes |
| Location | Jakarta Selatan, Indonesia | Yes (city-level) |
| Phone | (not stored in this repo) | **No** — share it only in direct applications; a live phone number on an indexed public page mostly attracts scrapers, not recruiters |

The CV's own "Portfolio" field (`zakialkhairi.vercel.app`) points at the site you're building — drop that field rather than have the site link to itself.

### 6.3 Education

| Institution | Location | Period | Result |
|---|---|---|---|
| Computer Engineering, Universitas Indonesia | Depok, Jawa Barat | 2024–Present | GPA 3.22 |
| SMA Negeri 8 Jakarta | Jakarta Selatan | 2021–2024 | GPA 86.21 |

Listed most-recent-first (reverse of the CV's order) — a portfolio audience cares about current status before earlier history.

### 6.4 Stack
Render as tag/pill groups, not progress bars (§3.2):

- **Languages:** Python, C, C++, Java, TypeScript, JavaScript, SQL, AVR Assembly, VHDL
- **Frameworks & Libraries:** Next.js, Express.js, React
- **Databases & Infrastructure:** PostgreSQL, Redis, Supabase, Neon
- **Tools & Platforms:** Git, GitHub, Nginx, Cloudflare, Postman, Proteus, Arduino IDE, VS Code, IntelliJ IDEA, Cisco Packet Tracer, Linux Ubuntu

### 6.5 Project
All five included, each tagged by type so the mix of web/embedded/game reads as range rather than clutter:

| Project | Year | Type | Stack | Summary |
|---|---|---|---|---|
| Applytics | 2026 | Web | Next.js, Express.js, PostgreSQL, Redis | Full-stack job application tracker — multi-stage status tracking, analytics dashboard, JWT auth, deployed on a VPS behind Nginx + Cloudflare Tunnel. |
| Smart Door Lock — Multi-Mode Access | 2026 | Embedded | AVR Assembly | Arduino-based smart lock with password access and timer-based lockout, built on direct register manipulation — no abstraction libraries. |
| Is There Anyone? | 2025 | Game | Java, OOP | 2D top-down horror escape game with mission progression and a multi-state game loop. |
| 16-Channel Parallel Sorting Network | 2025 | Hardware | VHDL | FPGA hardware sorter using a Bitonic Sort architecture — 16 inputs sorted in parallel with deterministic, fixed-latency throughput. |
| FAST — Flood Alert System | 2024 | Hardware | 555 Timer, HC-SR04, Proteus | Real-time flood early-warning circuit — ultrasonic level sensing, threshold comparison, LED/buzzer alerts, 7-segment event counter. |

### 6.6 Certificate

| Certification | Year |
|---|---|
| CCNA — Introduction to Networks | 2026 |
| CCNA — Switching, Routing, and Wireless Essentials | 2026 |
| Red Hat — Getting Started with Linux Fundamentals (RH104 - RHA, v9.1) | 2026 |

### 6.7 Open item — Experience
The CV's "Staff of Strategy Research and Action" role (IME FTUI) doesn't map to any of your six sections. Default recommendation: fold one line into Hero/About (§6.1) rather than give it a full section, since it wasn't in your original content scope — confirm before implementing, or say the word and it becomes its own section instead.

---

## 7. Content Data Architecture

Keep content editable without touching JSX. `components/sections/*.md` stay as the human-authored brief per section; add a typed data layer those components import from:

```
lib/content/
  profile.ts
  education.ts
  skills.ts
  projects.ts
  certifications.ts
```

```ts
// lib/content/projects.ts
export interface Project {
  slug: string;
  title: string;
  year: number;
  type: "Web" | "Embedded" | "Hardware" | "Game";
  stack: string[];
  summary: string;
  github?: string;
  live?: string;
}
```

This also means swapping in an MDX source or CMS later doesn't touch any component markup — only the `lib/content` layer changes.

---

## 8. Accessibility & Performance Checklist

- Visible keyboard focus on every interactive element (nav links, buttons, project cards) — restyle the outline with `--color-signal`, don't remove it.
- `prefers-reduced-motion` respected everywhere Framer Motion is used (§4.4).
- `next/image` for everything under `public/images/*`, with explicit width/height to avoid layout shift.
- One `<h1>` (the hero name), one `<h2>` per section — semantic order, not just visual size.
- Alt text on every image: profile photo, project screenshots, certificate images.
- Verify `--color-muted` and `--color-signal` against `--color-paper` hit WCAG AA (4.5:1 for text) with an actual contrast checker before shipping — §4.1's numbers are hand-estimated, not measured.
- Lighthouse Performance / Accessibility / Best Practices ≥ 95 on the deployed Vercel build.

---

## 9. Reference Sites

### Primary — verified directly, design DNA to borrow from

- **chanhdai.com** — Chánh Đại, Design Engineer. Command-palette navigation (⌘K), an interactive avatar, a GitHub contribution graph, and a dense but orderly section list (Stack → Experience → Education → Projects → Awards → Certifications), each with its own anchor. Borrow the anchor-per-section discipline and the restrained, text-first hero — skip the command palette, it's more surface area than this brief needs.
- **kaizakin.site** — Karthik Balasubramanian. The lean end of the spectrum: a short hero line, one tagline, then flat lists of blogs/OSS/projects, multi-page rather than one long scroll. Borrow the confidence to leave whitespace and not over-decorate a list.
- **harshitparmar.in** — Confirmed pattern: a repeated "Featured" eyebrow label above every section (Tech Stack, Projects, Achievements, Experience, Blogs, GitHub Activity), project cards with image + live/GitHub links + a tech-tag row + a status pill ("Working"), and a closing line that reads like a direct address. Borrow the tech-tag row on project cards and the eyebrow-label consistency — it's the cheapest way to make six different sections read as one system.
- **portfolio.fuyuki-connect.net** — Numbered, icon-led skill categories (`01` Frontend, `02` Backend, `03` Mobile/Game…), each with a one-line personal note. Borrow the numbered-category idea for Stack — skip the 1–5 level bars it uses per tool, your CV gives no proficiency metric, so pills without invented numbers read more honest.
- **syedsubhan.in** — Client-rendered, so only metadata was reachable directly; it positions itself as "immersive," animation-forward, "engineering meets art." Treat it as your motion ceiling, not your baseline — it reads more maximalist-creative-developer than the other four above.
- **rhythmdoshi.site** — Blocks automated access (robots.txt), so this is going on your own description rather than a direct look: the content-adaptive grid you specifically want to emulate. Worth reviewing yourself since I couldn't fetch it — pay attention to how the grid behaves at section boundaries.

### Secondary — listed for range, not analyzed in depth here
auhameed.netlify.app · munahcodes-portfolio-7o13.vercel.app · imlunahey.com · gauravvala.vercel.app · shubhamgl.com

---

## 10. Repo Notes & Open Items

- `hero.md` exists but wasn't in your stated section order — resolved in §5, it's the top slice of About.
- `certificate.md` doesn't exist yet in `components/sections/` — create it to match the Certificate section.
- `public/{file,globe,next,vercel,window}.svg` are the default `create-next-app` placeholder icons — none are used by this design system, safe to delete.
- No `tailwind.config.*` in the repo root confirms Tailwind v4 — theme tokens belong in `globals.css` via `@theme` (§4.1), not a JS/TS config file.
- Two things to explicitly confirm before build: **(a)** Experience/IME FTUI folded into About vs. given its own section (§6.7 recommends folding it in), **(b)** phone number hidden from the public Connect section (§6.2 recommends hiding it).


<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
