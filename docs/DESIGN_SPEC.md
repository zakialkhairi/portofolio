# DESIGN_SPEC.md

> **Phase:** Fase 0 (Design & Technical Architecture Specification)
> **Owner:** Muhammad Zaki Al Khairi (Zaki)
> **Target Stack:** Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · `shadcn/ui` · `motion`
> **Target Domain:** `https://zakialkhairi.vercel.app`
> **Status:** Locked Blueprint for Phase 1 to Phase 4 Implementation (No `src/` or `app/` code in Fase 0)

---

## 1. Design Read & Liveliness Dials

**Design Read:**
> Reading this as: Personal engineering portfolio (Experience + Read hybrid) for technical recruiters, engineering leads, and KP/internship reviewers, in a monochrome CAD-schematic editorial language, dial `ENERGY 2 / RHYTHM 2 / MOTION 2`.

### 1.1 Dial Commitments

| Dial | Setting | Concrete Behavior on This Site |
|---|---|---|
| **ENERGY** | `2` (Balanced) | Crisp monochrome contrast (`#09090B` / `#FAFAFA`), architectural 1px structural framing, geometric `Chillax` display title, and one surgical emerald status accent (`#34D399` dark / `#047857` light) reserved exclusively for real availability and live deployment state. No loud neon glows, no sterile flat white box. |
| **RHYTHM** | `2` (Consistent with intentional breaks) | A disciplined single central rail (`768px` reading column framed by continuous vertical 1px hairlines) punctuated by 45-degree diagonal hatch bands (`SEC_XX`), alternating between dense tabular metadata, an asymmetric Flagship project layout (1 full-width lead card + 2-column grid), a compact tabular Labs archive, and a horizontal numbered Tech Stack matrix. |
| **MOTION** | `2` (Purposeful choreography) | One skippable CAD drafting boot sequence (`FIG_001 DRAFTING // SKIP [ESC]`, once per session), scroll-linked desktop micro-ruler transform (`SCALE 1:1`), subtle SVG stroke reveals (`pathLength`), and short state transitions (`150ms` to `350ms`). All ambient FX (`SNOW / RAIN / SAND` canvas + click SFX) default to `OFF` and suspend automatically under `prefers-reduced-motion: reduce`. |

### 1.2 Architectural Rationale (Antislop R-31 Decision Ledger)

Every major visual decision has an explicit, falsifiable engineering reason:

- **Monochrome dark-mode default with full light-mode parity (R-21, R-34):** Zaki's engineering domains are Linux server administration, network topologies, bare-metal embedded firmware, and full-stack web tooling. A dark zinc drafting sheet (`#09090B`) mirrors terminal/CAD workbenches while reducing glare during dense technical scanning; a full-parity light blueprint sheet (`#FFFFFF`) is shipped via an accessible theme toggle for bright-room reading and recruiters who prefer light mode.
- **Single functional accent color (R-01, R-29):** Limiting active hue to monochrome neutrals plus one emerald status token (`#34D399` dark / `#047857` light) ensures status signals (`Open for KP / Internship`, live deployment indicator) register immediately without competing with project screenshots or code labels.
- **1px hairline rail + 45-degree hatch dividers (R-07):** Full-bleed horizontal hairlines, vertical column rails, and 45-degree hatched section bands reference engineering blueprints and PCB/CAD section cuts. They define module boundaries structurally without nested card-in-card boxes or drop shadows.
- **Typography lock: `Chillax` + `Geist` + `Geist Mono` (R-06, R-30):** Using `Chillax` exclusively for Hero H1 and Section H2 gives the portfolio an architectural geometric signature distinct from stock Next.js templates, while `Geist` preserves high legibility for technical prose and `Geist Mono` enforces tabular alignment (`tabular-nums`) across coordinates, dates, stack tags, and `SCALE 1:1` ruler ticks.
- **Asymmetric project hierarchy + Flagship vs. Labs split (R-14, C-3):** Promoting `Lintara` as the full-width lead project reflects its architectural scope (realtime transit heatmap, vector tiles, Postgres + Redis) while separating 5 Flagship projects from 4 compact Coursework/Labs entries prevents visual fatigue and copy-paste card uniformity.
- **Ambient FX default `OFF` (R-19, R-39):** Optional particle physics (`SNOW / RAIN / SAND`) and subtle click audio add memorable craft for visitors who opt in via the blueprint toolbar, while keeping initial paint fast, calm, and compliant with WCAG vestibular safety.

---

## 2. Color System & Tailwind CSS v4 Tokens

All tokens live in `src/app/globals.css` using Tailwind v4 `@theme` and semantic CSS custom properties. Dark mode is the default root theme; light mode activates cleanly via `html[data-theme="light"]` (managed with zero FOUC via an inline boot script in `layout.tsx`).

### 2.1 Semantic Token Specification (Ready for `src/app/globals.css`)

```css
@import "tailwindcss";

:root,
[data-theme="dark"] {
  /* Surfaces */
  --bg: #09090b;                 /* Zinc 950: primary drafting canvas */
  --surface: #111113;            /* Elevated module fill */
  --surface-elevated: #18181b;   /* Zinc 900: interactive cards, command dialog, chips */
  --surface-hover: #202024;      /* Hover surface state */

  /* Typography */
  --fg: #fafafa;                 /* Zinc 50: primary headings and body emphasis */
  --fg-secondary: #d4d4d8;       /* Zinc 300: body copy */
  --fg-muted: #a1a1aa;           /* Zinc 400: secondary descriptions and metadata */
  --fg-subtle: #8a8a94;          /* Calibrated CAD labels, dates, coordinates (>= 5.18:1 AA) */

  /* Structural Hairlines & Controls */
  --border-edge: #27272a;        /* Zinc 800: 1px structural framing & grid dividers */
  --border-subtle: #1f1f23;      /* Inner tabular row separators */
  --border-interactive: #6b6b76; /* Interactive control outlines (>= 3.37:1 WCAG 1.4.11) */
  --focus-ring: #e4e4e7;         /* High-contrast keyboard focus outline (15.68:1) */

  /* Diagonal Hatch Pattern */
  --hatch-line: rgba(255, 255, 255, 0.065);
  --hatch-bg: #09090b;

  /* Single Functional Accent (Status Only) */
  --accent-status: #34d399;      /* Verified availability & live indicator (10.35:1 on --bg) */
  --accent-status-bg: rgba(52, 211, 153, 0.10);
  --accent-warn: #f59e0b;        /* Security lab / warning tag only (9.26:1 on --bg) */
  --accent-danger: #f87171;      /* Error state text only (7.19:1 on --bg) */

  /* Solid Inverted Action */
  --btn-primary-bg: #fafafa;
  --btn-primary-fg: #09090b;
  --btn-primary-hover: #e4e4e7;
}

[data-theme="light"] {
  /* Surfaces */
  --bg: #ffffff;
  --surface: #fafafa;
  --surface-elevated: #f4f4f5;
  --surface-hover: #e4e4e7;

  /* Typography */
  --fg: #09090b;
  --fg-secondary: #3f3f46;
  --fg-muted: #52525b;
  --fg-subtle: #63636e;          /* Calibrated CAD labels (>= 5.40:1 AA) */

  /* Structural Hairlines & Controls */
  --border-edge: #e4e4e7;
  --border-subtle: #f4f4f5;
  --border-interactive: #71717a; /* Interactive control outlines (>= 4.40:1 WCAG 1.4.11) */
  --focus-ring: #18181b;

  /* Diagonal Hatch Pattern */
  --hatch-line: rgba(9, 9, 11, 0.07);
  --hatch-bg: #ffffff;

  /* Single Functional Accent (Status Only) */
  --accent-status: #047857;      /* Verified availability & live indicator (5.48:1 on --bg) */
  --accent-status-bg: rgba(4, 120, 87, 0.09);
  --accent-warn: #b45309;        /* Security lab / warning tag only (5.02:1 on --bg) */
  --accent-danger: #b91c1c;      /* Error state text only (6.47:1 on --bg) */

  /* Solid Inverted Action */
  --btn-primary-bg: #09090b;
  --btn-primary-fg: #fafafa;
  --btn-primary-hover: #27272a;
}

@theme inline {
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-surface-elevated: var(--surface-elevated);
  --color-surface-hover: var(--surface-hover);

  --color-fg: var(--fg);
  --color-fg-secondary: var(--fg-secondary);
  --color-fg-muted: var(--fg-muted);
  --color-fg-subtle: var(--fg-subtle);

  --color-edge: var(--border-edge);
  --color-edge-subtle: var(--border-subtle);
  --color-edge-interactive: var(--border-interactive);
  --color-focus-ring: var(--focus-ring);

  --color-status: var(--accent-status);
  --color-status-bg: var(--accent-status-bg);
  --color-warn: var(--accent-warn);
  --color-danger: var(--accent-danger);

  --color-btn-primary-bg: var(--btn-primary-bg);
  --color-btn-primary-fg: var(--btn-primary-fg);
  --color-btn-primary-hover: var(--btn-primary-hover);

  --font-display: var(--font-chillax), var(--font-geist-sans), system-ui, sans-serif;
  --font-sans: var(--font-geist-sans), system-ui, -apple-system, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace;

  --radius-none: 0px;
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-full: 9999px;
}
```

### 2.2 Mathematically Verified WCAG 2.1 AA Contrast Matrix

Computed via the WCAG 2.x relative luminance formula (never eyeballed). Note that standard Tailwind `zinc-500` (`#71717A`) scores `4.12:1` on `#09090B` and **fails** normal text AA, so it is explicitly banned for dark-mode text; `--fg-subtle` (`#8A8A94`) replaces it everywhere.

| Mode | Token Pairing (Foreground on Background) | Computed Ratio | AA Normal (4.5:1) | AA Large / UI (3.0:1) |
|---|---|---:|---|---|
| Dark | `--fg` (`#FAFAFA`) on `--bg` (`#09090B`) | `19.06:1` | PASS | PASS |
| Dark | `--fg` (`#FAFAFA`) on `--surface` (`#111113`) | `18.07:1` | PASS | PASS |
| Dark | `--fg` (`#FAFAFA`) on `--surface-elevated` (`#18181B`) | `16.97:1` | PASS | PASS |
| Dark | `--fg-secondary` (`#D4D4D8`) on `--bg` (`#09090B`) | `13.46:1` | PASS | PASS |
| Dark | `--fg-muted` (`#A1A1AA`) on `--bg` (`#09090B`) | `7.76:1` | PASS | PASS |
| Dark | `--fg-muted` (`#A1A1AA`) on `--surface-elevated` (`#18181B`) | `6.91:1` | PASS | PASS |
| Dark | `--fg-subtle` (`#8A8A94`) on `--bg` (`#09090B`) | `5.82:1` | PASS | PASS |
| Dark | `--fg-subtle` (`#8A8A94`) on `--surface-elevated` (`#18181B`) | `5.18:1` | PASS | PASS |
| Dark | `--accent-status` (`#34D399`) on `--bg` (`#09090B`) | `10.35:1` | PASS | PASS |
| Dark | `--accent-status` (`#34D399`) on `--surface-elevated` (`#18181B`) | `9.22:1` | PASS | PASS |
| Dark | `--accent-warn` (`#F59E0B`) on `--bg` (`#09090B`) | `9.26:1` | PASS | PASS |
| Dark | `--accent-danger` (`#F87171`) on `--bg` (`#09090B`) | `7.19:1` | PASS | PASS |
| Dark | `--focus-ring` (`#E4E4E7`) on `--bg` (`#09090B`) | `15.68:1` | PASS | PASS |
| Dark | `--border-interactive` (`#6B6B76`) on `--surface-elevated` (`#18181B`) | `3.37:1` | N/A (UI) | PASS |
| Dark | `--btn-primary-fg` (`#09090B`) on `--btn-primary-bg` (`#FAFAFA`) | `19.06:1` | PASS | PASS |
| Light | `--fg` (`#09090B`) on `--bg` (`#FFFFFF`) | `19.90:1` | PASS | PASS |
| Light | `--fg-secondary` (`#3F3F46`) on `--bg` (`#FFFFFF`) | `10.44:1` | PASS | PASS |
| Light | `--fg-muted` (`#52525B`) on `--bg` (`#FFFFFF`) | `7.73:1` | PASS | PASS |
| Light | `--fg-muted` (`#52525B`) on `--surface-elevated` (`#F4F4F5`) | `7.03:1` | PASS | PASS |
| Light | `--fg-subtle` (`#63636E`) on `--bg` (`#FFFFFF`) | `5.93:1` | PASS | PASS |
| Light | `--fg-subtle` (`#63636E`) on `--surface-elevated` (`#F4F4F5`) | `5.40:1` | PASS | PASS |
| Light | `--accent-status` (`#047857`) on `--bg` (`#FFFFFF`) | `5.48:1` | PASS | PASS |
| Light | `--accent-status` (`#047857`) on `--surface-elevated` (`#F4F4F5`) | `4.99:1` | PASS | PASS |
| Light | `--accent-warn` (`#B45309`) on `--bg` (`#FFFFFF`) | `5.02:1` | PASS | PASS |
| Light | `--accent-danger` (`#B91C1C`) on `--bg` (`#FFFFFF`) | `6.47:1` | PASS | PASS |
| Light | `--border-interactive` (`#71717A`) on `--surface-elevated` (`#F4F4F5`) | `4.40:1` | N/A (UI) | PASS |
| Light | `--focus-ring` (`#18181B`) on `--bg` (`#FFFFFF`) | `17.72:1` | PASS | PASS |

### 2.3 Dose Caps (Radius, Glass, Shadow, Glow)

- **Border Radius (R-11):** Structural grid rails, section bands, and tabular cells stay sharp (`0px`). Interactive controls (buttons, filter tabs, command palette) use `4px` (`--radius-sm`). Project media frames and dialogs use `6px` (`--radius-md`). Pills (`9999px`) are restricted exclusively to the circular monochrome avatar and the single availability status badge.
- **Glassmorphism (R-10):** Strictly capped at **1 element** maximum: the sticky `SYS_NAV // REV_01` top bar (`backdrop-filter: blur(10px)` over `rgba(9, 9, 11, 0.86)` dark / `rgba(255, 255, 255, 0.86)` light). Zero blur on cards, badges, drawers, or sidebars.
- **Shadows (R-12):** Flat by default. Elevation relies on 1px `--border-edge` and surface stepping (`--bg` to `--surface-elevated`). Only floating overlays (`⌘K` Command Palette and FX Popover) carry a tight elevation shadow (`0 16px 40px rgba(0, 0, 0, 0.45)` dark / `0 12px 32px rgba(9, 9, 11, 0.12)` light).
- **Glow (R-13):** Zero ambient glows anywhere on cards, borders, or hero backgrounds. The status dot inside the availability badge is a crisp solid `6px` circle (no looping neon pulse).

---

## 3. 45-Degree Diagonal Hatch Divider Specification

Module boundaries use full-width horizontal bands bounded by 1px `--border-edge` lines above and below, filled with a crisp 45-degree repeating hatch pattern (`repeating-linear-gradient`).

```css
.cad-hatch-band {
  height: 2rem; /* 32px desktop; 1.5rem (24px) below 768px */
  border-top: 1px solid var(--border-edge);
  border-bottom: 1px solid var(--border-edge);
  background-color: var(--hatch-bg);
  background-image: repeating-linear-gradient(
    -45deg,
    var(--hatch-line) 0px,
    var(--hatch-line) 1px,
    transparent 1px,
    transparent 8px
  );
}
```

### Usage Rules

1. **Purpose (R-07):** Marks true structural breaks between top-level portfolio modules (`Hero/Overview` / `About & Experience` / `Flagship Projects` / `Labs & Coursework` / `Tech Stack` / `GitHub & Certifications` / `Connect & Footer`), replacing vague whitespace gaps with a CAD section-cut pattern.
2. **Coordinate Tag Option:** The central rail inside a `.cad-hatch-band` may carry a left-aligned monospace section marker sitting on a solid `--bg` pill-free cutout (`padding-inline: 0.5rem`), e.g., `SEC_02 // FLAGSHIP_PROJECTS`, and an optional right-aligned item count derived strictly from real array length (e.g., `COUNT: 05`).
3. **Never used as text background:** No body copy or interactive button sits directly over diagonal hatching.

---

## 4. Typography Specification (Locked)

### 4.1 Locked Typeface System

- **Display (`--font-display`):** **Chillax** (Fontshare / Indian Type Foundry Free Font License), weights `500` (Medium) and `600` (Semibold), self-hosted as WOFF2 in `public/fonts/chillax/` via `next/font/local` (`display: "swap"`). Used strictly for the hero name (`<h1>`) and primary section titles (`<h2>`).
- **Body & UI (`--font-sans`):** **Geist** via `next/font/google`, weights `400` (Regular) and `500` (Medium). Used for paragraphs, project summaries, card titles (`<h3>`), nav items, and buttons.
- **Code & CAD Labels (`--font-mono`):** **Geist Mono** via `next/font/google`, weights `400` (Regular) and `500` (Medium) with `font-variant-numeric: tabular-nums`. Used for `SYS_NAV // REV_01`, `FIG_001`, `SCALE 1:1` micro-ruler ticks, `SEC_XX` markers, dates, stack chips, WIB live clock, and GitHub matrix legends.

### 4.2 Fluid Type Scale & Modular Ratios

Desktop base is `16px` (`1rem`), following an architectural `~1.25` (Major Third) scale; mobile compresses smoothly via `clamp()` so headlines never clip at `390px` and text zooms cleanly to `200%` (WCAG 1.4.4). Form controls and search inputs (`⌘K`) stay `>= 16px` on mobile to prevent iOS Safari auto-zoom.

| Role | Element | Font Family / Weight | Size (`clamp()`) | Mobile (390px) | Desktop (1440px) | Ratio vs Base | Line Height | Tracking | Color Token |
|---|---|---|---:|---:|---:|---:|---:|---:|---|
| Hero Display | `h1` | Chillax `600` | `clamp(2rem, 4.5vw, 3rem)` | `32px` | `48px` | `3.00x` | `1.08` | `-0.03em` | `--fg` |
| Section Heading | `h2` | Chillax `500` | `clamp(1.375rem, 2.2vw, 1.75rem)` | `22px` | `28px` | `1.75x` | `1.18` | `-0.02em` | `--fg` |
| Card / Role Title | `h3` | Geist `500` | `clamp(1.0625rem, 1.3vw, 1.1875rem)` | `17px` | `19px` | `1.19x` | `1.30` | `-0.015em` | `--fg` |
| Body Copy | `p`, `li` | Geist `400` | `0.9375rem` to `1rem` | `15px` | `16px` | `1.00x` | `1.65` | `0` | `--fg-secondary` |
| Secondary / Summary | `p.muted` | Geist `400` | `0.875rem` to `0.9375rem` | `14px` | `15px` | `0.94x` | `1.60` | `0` | `--fg-muted` |
| UI Control / Nav | `button`, `a` | Geist `500` | `0.875rem` | `14px` | `14px` | `0.88x` | `1.00` | `-0.005em` | `--fg` / `--fg-muted` |
| CAD / Mono Metadata | `span.cad` | Geist Mono `400` | `0.75rem` | `12px` | `12px` | `0.75x` | `1.40` | `+0.04em` | `--fg-subtle` (`>= 5.18:1`) |
| Stack Chip / Tag | `li.chip` | Geist Mono `400` | `0.75rem` | `12px` | `12px` | `0.75x` | `1.20` | `+0.01em` | `--fg-secondary` |
| Command Input | `input` | Geist `400` | `1rem` (mobile) / `0.9375rem` (desktop) | `16px` | `15px` | `1.00x` | `1.40` | `0` | `--fg` |

---

## 5. Layout System, Breakpoints & Z-Index Map

### 5.1 Architectural Rail Geometry (Aligned with `chanhdai.com` + CAD Margin Rails)

- **Central Content Rail:** `max-w-[768px]` (`48rem`), centered horizontally with continuous 1px vertical `--border-edge` borders on both left and right flanks.
- **Full-Bleed Horizontal Lines:** Every major section and `.cad-hatch-band` stretches `100%` of the viewport width with `border-b border-edge`, creating true geometric intersections (`+` crosshair markers, `7px x 7px` SVG hairlines at `border-edge` + `15%` higher opacity) strictly at the four corners of major section frames inside the `768px` rail.
- **Outer Margin Rails (`>= 1280px`):** The unused viewport gutter on the left and right of the `768px` column hosts the subtle vertical `SCALE 1:1` CAD micro-ruler (`40px` wide, left margin, `aria-hidden="true"`) and compact blueprint revision coordinate (`REV_01 // UTC+7`, right margin). This preserves a calm `768px` reading column while delivering authentic technical drafting presence on wide monitors.

### 5.2 Responsive Breakpoints (3 Real Layout States, Never Squeezed Desktop)

| Breakpoint | Width Target | Container & Padding | Grid & Component Reflow |
|---|---:|---|---|
| **Mobile** | `390px` (`< 768px`) | `100%` width, `px-4` (`16px`), side vertical rails sit flush at `12px` inset or hidden at `< 420px` so text never crowds. | Single-column stack across all sections. Sticky top bar collapses nav links into a labelled `Menu` drawer button + `⌘K` search button (all tap targets `>= 44x44px` with `>= 8px` gap). Tabular Overview stacks 1-col (`label` + `value` with `min-w-0 break-words`). Flagship projects stack 1-col. Micro-ruler hidden. FX toolbar sits in footer/header popover, never overlapping content. |
| **Tablet / Compact** | `768px` (`768px` to `1279px`) | Centered `max-w-[768px]` rail with `px-6` (`24px`) internal padding and continuous left/right 1px vertical borders. | Inline desktop nav links visible (`Projects`, `Labs`, `Stack`, `About`, `Connect`). Tabular Overview switches to 2-column hairline grid. Flagship projects render 1 full-width lead card (`Lintara`) + 2-column grid for remaining 4 items. Tech Stack rows switch to 2-col (`180px` numbered label + wrapped chip field). Micro-ruler stays hidden to prevent gutter collision. |
| **Desktop Wide** | `1440px` (`>= 1280px`) | Centered `max-w-[768px]` rail (`px-8` / `32px`) flanked by open margin gutters (`>= 256px` per side at `1440px`). | Left margin renders scroll-linked `SCALE 1:1` CAD micro-ruler (`40px` wide). Right margin renders quiet vertical section telemetry (`SEC_01`..`SEC_06` active anchor indicator). Sticky top bar aligns precisely to the `768px` rail edges with flanking hairline extensions. |

### 5.3 Strict Z-Index Map

| Layer | `z-index` | Component | Pointer & Accessibility Notes |
|---|---:|---|---|
| Ambient FX Canvas | `z-0` | `ParticleCanvas` (`SNOW / RAIN / SAND`) | `position: fixed; inset: 0; pointer-events: none; aria-hidden="true"`. Unmounted completely when FX mode is `OFF` (default). |
| Base Page Content | `z-10` | `<main>` central rail, hatch dividers, footer | Normal document flow; `overflow-x: clip` on page wrapper (never clipping focused rings or sticky elements). |
| Margin Telemetry | `z-20` | `MicroRulerRail` (`SCALE 1:1`) & section rail marker | `position: fixed`, desktop `>= 1280px` only, `pointer-events: none`, `aria-hidden="true"`. |
| Sticky Navigation | `z-30` | `SysNav` (`SYS_NAV // REV_01`) | `position: sticky; top: 0; height: 56px`. Single allowed `backdrop-filter: blur(10px)` surface. |
| Floating Toolbars | `z-40` | `AmbientFxToolbar` popover & mobile nav drawer | Focus-trapped when open; closes on `Escape` and outside click; restores focus to trigger. |
| Command Palette | `z-50` | `CommandPalette` (`⌘K` / `Ctrl+K`) | Native `<dialog>` or Radix Dialog via `shadcn/ui` Command; focus trap, `Escape` closes, restores trigger focus. |
| Drafting Intro Overlay | `z-60` | `DraftingIntro` (`FIG_001 DRAFTING // SKIP [ESC]`) | Runs max once per browser session (`sessionStorage`); bypassed immediately on `Escape`, click, or `prefers-reduced-motion: reduce`. |

---

## 6. Component Map & `src/` Folder Architecture

Current repo uses root `app/` from Next.js scaffold; Phase 1 will standardize onto `src/` (`src/app`, `src/components`, `src/content`, `src/lib`) with `@/*` path alias mapped to `./src/*` in `tsconfig.json`.

### 6.1 Directory Tree

```text
src/
├── app/
│   ├── layout.tsx                  # Chillax (local) + Geist + Geist Mono, theme boot script, metadata
│   ├── globals.css                 # Tailwind v4 @theme, dark/light tokens, .cad-hatch-band, pointer cursor base
│   ├── page.tsx                    # Main single-page portfolio assembly (Server Component)
│   ├── labs/
│   │   └── page.tsx                # Optional dedicated archive view if Labs expands beyond compact section
│   ├── llms.txt/
│   │   └── route.ts                # Plain-text /llms.txt endpoint for AI crawlers & agents (verified facts only)
│   └── api/
│       └── github/
│           └── route.ts            # Cached server proxy for real GitHub contribution calendar (ISR 6h)
├── components/
│   ├── ui/                         # shadcn/ui primitives (button, dialog, command, badge, tooltip, separator)
│   ├── cad/
│   │   ├── DraftingIntro.tsx       # FIG_001 DRAFTING // SKIP [ESC] one-time CAD boot curtain
│   │   ├── MicroRulerRail.tsx      # Desktop >= 1280px scroll-linked SCALE 1:1 margin ruler
│   │   ├── HatchDivider.tsx        # 45-deg repeating-linear-gradient section separator + SEC_XX label
│   │   ├── CrosshairCorner.tsx     # 7px hairline + mark strictly at module frame corners
│   │   └── AmbientFxToolbar.tsx    # Compact FX switcher (OFF default | SNOW | RAIN | SAND) + SFX toggle (OFF)
│   ├── fx/
│   │   ├── ParticleCanvas.tsx      # Lazy-loaded HTML5 Canvas particle engine (only mounted when mode !== 'off')
│   │   └── useClickSound.ts        # Optional Web Audio API subtle mechanical tick (strictly OFF by default)
│   ├── layout/
│   │   ├── SysNav.tsx              # SYS_NAV // REV_01 sticky header, section anchors, ⌘K trigger, theme toggle
│   │   ├── CommandPalette.tsx      # ⌘K / Ctrl+K keyboard command dialog (sections, links, theme, FX, copy email)
│   │   ├── ThemeToggle.tsx         # Accessible dark/light switch (aria-pressed, persists localStorage)
│   │   └── Footer.tsx              # Blueprint title-block close: coordinates, /llms.txt, verified links
│   └── sections/
│       ├── BlueprintHero.tsx       # Identity title block, monochrome avatar, status badge, WIB clock, primary CTAs
│       ├── TabularOverview.tsx     # 2-col hairline fact grid (Affiliation, Location/WIB, Role, Focus, Links)
│       ├── AboutExperience.tsx     # Concise bio + compact experience bar (Asdos UI, IME FTUI) + Education
│       ├── FlagshipProjects.tsx    # Lead full-width Lintara card + 2-col grid for 4 Flagship projects
│       ├── LabsCoursework.tsx      # Compact hairline table/accordion separating Coursework & Labs from Flagship
│       ├── TechStackMatrix.tsx     # 5 numbered groups (01 // Languages .. 05 // Tooling & Security)
│       ├── GitHubCadMatrix.tsx     # CAD pencil-hatching SVG heatmap wired to /api/github (loading/empty/error states)
│       └── CertificationsConnect.tsx # 3 verified certs + direct verified channels (GitHub, LinkedIn, Email, CV)
├── content/
│   ├── profile.ts                  # Typed identity, status, WIB config, verified links, bio
│   ├── experience.ts               # Experience, Education, Certifications typed arrays
│   ├── projects.ts                 # FlagshipProject[] & LabEntry[] typed arrays
│   ├── stack.ts                    # 5 numbered TechStackGroup[] typed arrays
│   └── llms.ts                     # Pure generator for /llms.txt from typed content modules (single source of truth)
└── lib/
    ├── motion.ts                   # Shared easing curves, durations, reduced-motion helpers
    └── utils.ts                    # cn() helper (clsx + tailwind-merge)
```

### 6.2 Planned Phase 1 Package Additions

Current `package.json` already ships `next@16.2.6`, `react@19.2.4`, `tailwindcss@^4`, `typescript@^5`. Phase 1 adds only lean, purposeful dependencies:
- `motion` (React 19 compatible Framer Motion package, imported from `motion/react`)
- `cmdk` + `@radix-ui/react-dialog` (via `shadcn/ui` Command & Dialog)
- `clsx` + `tailwind-merge` (for `cn()`)
- `lucide-react` (strictly for functional UI glyphs at `15px` to `16px`, `strokeWidth={1.65}` for crisp CAD hairline consistency; never decorative AI sparkles/rockets/stars per R-04)

---

## 7. Motion & Physics Specification

All animations run on GPU-composited properties (`transform`, `opacity`, SVG `stroke-dashoffset`) only. Never animate `width`, `height`, `top`, `left`, or `filter`.

### 7.1 Timing & Easing Tokens (`src/lib/motion.ts`)

| Token | Value | Use Case |
|---|---|---|
| `DURATION_FAST` | `0.15s` (`150ms`) | Hover borders, link underline reveal, button press, theme swap |
| `DURATION_BASE` | `0.32s` (`320ms`) | Section scroll reveal, accordion expand/collapse, modal enter |
| `DURATION_DRAW` | `0.65s` (`650ms`) | Lightweight SVG hairline/schematic stroke draw (`pathLength: 0 -> 1`) |
| `DURATION_INTRO` | `1.15s` (`1150ms`) | Total `FIG_001` drafting boot overlay before auto-dismiss |
| `EASE_CAD` | `[0.16, 1, 0.3, 1]` | Primary exponential ease-out (mechanical drafting precision, zero cartoon bounce) |
| `EASE_LINEAR` | `linear` | Scroll-linked micro-ruler transform and SVG crosshair draw |
| `VIEWPORT_TRIGGER` | `{ once: true, amount: 0.2 }` | Reveal once on scroll entry; never hides content again on scroll-up |

### 7.2 Component-Level Motion Contracts

1. **`FIG_001 DRAFTING // SKIP [ESC]` Boot Sequence (`DraftingIntro.tsx`):**
   - Renders once per browser session (`sessionStorage.getItem("zaki_intro_seen")`).
   - Choreography: `0ms` hairline frame draws (`pathLength` `0 -> 1`, `450ms`) + mono label `FIG_001 // DRAFTING_PORTFOLIO_REV_01` types/fades in -> `750ms` coordinate lock (`6.36° S · 106.82° E`) -> `1150ms` curtain slides/fades cleanly out (`opacity 1 -> 0`, `250ms`) and unmounts from DOM.
   - **Mandatory Instant Skip:** Clicking anywhere on the overlay, pressing `Escape`, or clicking the visible `SKIP [ESC]` button (`>= 44x44px` hit target) immediately cancels the sequence, sets `sessionStorage`, and restores focus to `<main>` or skip link.
   - **SSR / SEO Safety:** Real page content is rendered in HTML immediately underneath (never gated behind client JS state) so crawlers, `/llms.txt`, and first-paint metrics never wait on the intro.
2. **Micro-Ruler Margin (`MicroRulerRail.tsx`):**
   - Mounted only at viewport `>= 1280px`.
   - Uses `useScroll()` + `useTransform(scrollYProgress, [0, 1], [0, -180])` applied via `translateY` on an SVG tick track alongside a static `SCALE 1:1` label and active scroll percentage (`00%` to `100%`, `tabular-nums`).
   - Zero layout thrashing (`will-change: transform` scoped strictly to the tick track).
3. **SVG Stroke Reveals (`CrosshairCorner` & Schematic Dividers):**
   - Subtle hairline SVG strokes inside the Hero title block and Flagship architecture thumbnails animate `pathLength: 0 -> 1` once on view (`0.65s`, `EASE_CAD`). No looping stroke dashes.
4. **CAD Pencil-Hatching GitHub Matrix (`GitHubCadMatrix.tsx`):**
   - Uses 5 SVG `<pattern>` fills (level `0` empty outline, levels `1` to `4` progressively denser 45-degree pencil hatch strokes in monochrome `--fg`) so intensity reads clearly without rainbow greens and remains readable for color-blind users (C-4).
   - Hovering or keyboard-focusing a cell updates a live readout bar (`YYYY-MM-DD · N contributions`) with instant `150ms` border highlight.
   - Ships full Loading (skeleton grid matching exact dimensions to prevent CLS), Empty (honest note if 0 public contributions returned), and Error (clear fallback message + direct link to `github.com/zakialkhairi`) states per R-27.
5. **Ambient FX Canvas & Click Audio (`AmbientFxToolbar.tsx`, `ParticleCanvas.tsx`):**
   - **Hard Default:** `fxMode = "off"`, `sfxEnabled = false`. Neither canvas loop nor `AudioContext` initializes on page load.
   - When the user explicitly selects `SNOW`, `RAIN`, or `SAND`: dynamically imports `ParticleCanvas`, caps particle count (`<= 60` desktop, `<= 30` mobile), caps DPR at `1.5`, pauses automatically on `document.visibilitychange` (`hidden`), and provides a persistent 1-click `FX: OFF` pause/stop button (satisfying WCAG 2.2.2 / R-39 5-second motion pause rule).
   - Under `prefers-reduced-motion: reduce`: FX selector disables particle modes with an inline note (`Paused: Reduced Motion active`), `DraftingIntro` is skipped completely, `MicroRulerRail` stays static, and scroll reveals swap translate motion for instant opacity (`0ms`).

---

## 8. Phase 4 Audit Checklist (`impeccable` & `anti-slop`)

This checklist is the formal shipping gate to be audited in **Phase 4** before production deployment. Every item must record **PASS** with concrete evidence (no unverified claims).

### 8.1 Block 1: Antislop Hard Gate (Zero Tolerance)

- [ ] **R-02 Copy Hygiene:** Zero em dashes (`U+2014`) in all rendered UI copy and docs; natural, direct technical prose.
- [ ] **R-03 Mobile Reflow:** Verified at `390px`, `768px`, and `1440px` with zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`), zero text clipping, and all tap targets `>= 44x44px` with spacing.
- [ ] **R-17 & R-36 Honesty:** Zero fabricated statistics, star counts, uptime percentages, testimonials, or unmeasured Lighthouse scores.
- [ ] **R-18 Zero Fake Proof:** No testimonials section and zero copied data from Chánh Đại, Parminder, Sumukh, Rhythm, or Gurbinder.
- [ ] **R-23 Asset Provenance:** Avatar, project screenshots, and Chillax font files are real user-provided assets or clearly labeled placeholders tracked in `docs/TODO_LINKS.md`.
- [ ] **R-24 & R-26 Live Controls Only:** Every nav anchor, command palette item, project button, theme toggle, and FX toggle executes its real action (zero dead links, zero placebo toasts).
- [ ] **R-25 Contrast Audit:** Every text and non-text pairing verified against the WCAG AA table in Section 2.2 in both dark and light modes.
- [ ] **R-27 Data UI States:** `GitHubCadMatrix` and `CommandPalette` (empty search query result) implement explicit Loading, Empty, and Error states.
- [ ] **R-32 & R-39 Keyboard & Semantics:** Logical `Tab` order, visible `:focus-visible` ring (`--focus-ring`), `Escape` closes Command Palette / Drawer / Intro, `cursor: pointer` on all enabled controls, `<html lang="en">`, single `<h1>`, no skipped heading levels, `<main>`/`<header>`/`<nav>`/`<footer>` landmarks.
- [ ] **R-34 Dual-Theme Parity:** Both dark (default) and light modes inspected end-to-end with zero broken borders, inverted logos, or unreadable labels.
- [ ] **R-35 Build & Click-Through Evidence:** `npm run build` succeeds with zero TypeScript/ESLint errors; every interactive control clicked and recorded in the Phase 4 audit log.
- [ ] **R-40 Performance Mechanisms:** Every `<img>` has explicit `width`/`height` or `aspect-ratio`, above-the-fold avatar uses `priority` / `fetchpriority="high"`, zero render-blocking third-party scripts, `ParticleCanvas` lazy-loaded only when enabled.

### 8.2 Block 2: Antislop Purpose-Gate & Liveliness

- [ ] **R-01 / R-29 Palette Restraint:** Monochrome zinc/neutral base + single emerald status accent only; zero purple/blue/neon gradients.
- [ ] **R-04 Icon Discipline:** Zero decorative sparkles/stars/robots/emojis; functional hairline glyphs only.
- [ ] **R-10 / R-12 / R-13 Dose Caps:** Backdrop blur on max 1 element (`SysNav`), flat hairline elevation (shadows on overlays only), zero glowing edges.
- [ ] **R-14 / R-05 Structural Variety:** Asymmetric Flagship project layout (`Lintara` lead + 2-col grid) clearly differentiated from tabular Labs archive, numbered Tech Stack rows, and blueprint footer (no 4-column template footer, no fake terminal hero, no bento slop).
- [ ] **R-19 Motion Discipline:** `FX` and `SFX` verified `OFF` on cold load; `prefers-reduced-motion: reduce` verified to disable `DraftingIntro`, scroll parallax, and particles.

### 8.3 Block 3: Impeccable Craft Verification

- [ ] **Detector Pass:** Run `impeccable detect --json --changed` after Phase 4 edits and resolve all mechanical flags.
- [ ] **Visual Capture Pass:** Capture and inspect `desktop.png` (`1440px`), `tablet.png` (`768px`), and `mobile.png` (`390px`) in both Dark and Light modes.
- [ ] **First-Viewport Thesis Test:** At `1440x900` and `390x844`, visitor immediately sees Zaki's name, engineering domain, `Open for KP / Internship (July 2027)` availability, and primary action without scrolling past empty chrome.
- [ ] **`/llms.txt` Integrity:** Fetch `/llms.txt` in production build and confirm clean plain-text output containing only verified facts and zero personal phone numbers.
