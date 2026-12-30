# DESIGN_SPEC.md

> **Superseded for visuals since Phase R1 (2026-12-30).** Colors, type, lines, layout, and motion now follow [`FIGMA_TOKENS_EXTRACTED.md`](FIGMA_TOKENS_EXTRACTED.md). This file stays as the record of the first design.

> **Phase:** Fase 0 (Design & Technical Architecture Specification)
> **Owner:** Muhammad Zaki Al Khairi (Zaki)
> **Target Stack:** Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · `shadcn/ui` · `motion`
> **Target Domain:** `https://zakialkhairi.vercel.app`
> **Surface Mode (`impeccable`):** `Experience` + `Read` hybrid (engineering artifacts lead, architectural CAD chrome frames without competing)
> **Status:** Locked Blueprint for Phase 1 to Phase 4 Implementation (zero `src/` or `app/` code authored in Fase 0)

---

## 1. Design Read, Reference Synthesis & Liveliness Dials

**Design Read (`antislop` Part 3):**
> Reading this as: Personal engineering portfolio (`Experience` + `Read` hybrid) for technical recruiters, engineering leads, and Kerja Praktik (KP) reviewers, in a monochrome CAD-schematic editorial language, dial `ENERGY 2 / RHYTHM 2 / MOTION 2`.

### 1.1 Input Reconciliation (Figma & Reference Captures)

- **`docs/figma-tokens.txt` and `docs/refs/`:** Not present in the repository during Fase 0 (tracked in `docs/TODO_LINKS.md` under `TODO-16`).
- **Root `DESIGN.md` (existing Figma CSS export in repo):** Inspected strictly for structural geometry and spacing tokens (zero third-party copy, names, or assets retained). Key verified measurements carried forward: `768px` centered reading rail, continuous `1px` structural hairline framing, left-avatar / right-identity hero split (`~176px` header block), full-bleed `32px` to `40px` horizontal divider bands, and a disciplined `6px` / `8px` radius cap. Raw export hexes (`#0F0F0F` / `#1C1C1E`) are calibrated to Tailwind zinc-950 (`#09090B`) and zinc-800 (`#27272A`) for sharper 1px hairline separation and higher text contrast on standard desktop panels.

### 1.2 Reference Integration Matrix (Inspiration Without Cloning, per `antislop` R-30)

| Reference | Role | Adopted Structural / Motion DNA | Deliberately Excluded |
|---|---|---|---|
| `chanhdai.com` | Primary visual grammar | 1px hairline framing on a `768px` central rail, 45-degree diagonal hatch dividers, monochrome dark-first palette, tabular overview block, `Cmd+K` command palette, `/llms.txt` route, numbered stack rows, `Geist` + `Geist Mono` typeface pair. | Personal content, blog/component store scope. |
| `parminder.pro` | Primary dynamic motion | `FIG_001 DRAFTING // SKIP [ESC]` one-time intro, `SYS_NAV // REV_01` header label, desktop `SCALE 1:1` micro-ruler margin, CAD pencil-hatching GitHub matrix, blueprint title block, opt-in particle FX toolbar (`OFF` default). | Auto-running ambient effects on initial paint, any personal work/metrics. |
| `iamengineer.vercel.app` | Secondary measured touch | Lightweight SVG stroke reveals (`pathLength: 0 -> 1`) and strict separation of **Flagship Projects** vs. **Labs & Coursework**. | Heavy multi-route narrative pages. |
| `rhythmdoshi.xyz` | Secondary measured touch | Functional availability status badge plus compact **Highlights / Education / Notes** cadence (Notes omitted until real posts exist per R-38). | Verified blue checkmark icon, personal bio, unverified stats. |
| `gurbinder.dev` | Secondary measured touch | Compact single-rail experience bar and quiet interactive metric readout (wired solely to real GitHub contribution data in the CAD matrix). | Invented counters or static chart placeholders. |

### 1.3 Liveliness Dials (`ENERGY 2 / RHYTHM 2 / MOTION 2`)

| Dial | Value | Concrete Implementation Contract |
|---|---|---|
| **ENERGY** | `2` (Balanced) | High-contrast monochrome drafting sheet (`#09090B` / `#FAFAFA`), crisp 1px architectural rails, tight-tracked `Geist` display headings paired with `Geist Mono` CAD telemetry, and one functional emerald status accent (`#34D399` dark / `#047857` light) reserved exclusively for availability and live state. Zero neon glows, zero purple-blue gradients. |
| **RHYTHM** | `2` (Structured with deliberate breaks) | Continuous `768px` central column interrupted by full-bleed 45-degree diagonal hatch bands (`SEC_XX`), alternating between a 2-column hairline Tabular Overview, a compact Engineering Highlights strip, an asymmetric Flagship layout (1 full-width lead card + 2-column grid), a dense tabular Labs archive, numbered Tech Stack rows, and a blueprint footer title block. |
| **MOTION** | `2` (Purposeful choreography) | One skippable CAD boot frame (`FIG_001 DRAFTING // SKIP [ESC]`, once per browser session), desktop scroll-linked `SCALE 1:1` micro-ruler (`translateY`), one-shot SVG `pathLength` draws (`650ms`), and short UI transitions (`150ms` to `320ms`). Ambient FX (`SNOW / RAIN / SAND` + click SFX) default strictly to `OFF` and suspend automatically under `prefers-reduced-motion: reduce`. |

### 1.4 Decision Ledger (`antislop` R-31)

- **Dark-mode default with full light-mode parity (R-21, R-34):** Zaki works in Linux administration, networking, embedded firmware, and full-stack web engineering; a dark zinc drafting canvas (`#09090B`) reflects terminal/CAD workbenches while reducing glare during technical scanning, and an accessible light blueprint theme (`#FFFFFF`) serves daylight reading without losing any border or contrast guarantee.
- **Single functional accent hue (R-01, R-29):** Monochrome neutrals plus one emerald status hue (`#34D399` dark / `#047857` light) make availability and live-deployment cues unmistakable without diluting project visuals.
- **1px hairline rail + 45-degree hatch bands (R-07):** Full-width horizontal hairlines and diagonal section-cut bands define section boundaries structurally like an engineering drawing, eliminating nested card-in-card borders and floating shadows.
- **Locked typography: `Geist` + `Geist Mono` (owner-confirmed in Phase 5 to match `chanhdai.com` and `parminder.pro`, R-06, R-31):** Tight-tracked `Geist` (`600`/`500`) on `h1`/`h2` and `400`/`500` on body/UI keeps technical reading crisp across headings and prose without external CDN build dependencies, while `Geist Mono` aligns coordinates, timestamps, stack chips, and ruler ticks via `tabular-nums`.
- **Asymmetric Flagship layout + separate Labs archive (R-14, C-3):** Giving `Lintara` full width reflects its broader multi-service transit architecture while separating 5 Flagship builds from 4 compact Coursework/Labs entries prevents copy-paste card fatigue.
- **Iconography split (R-04):** Custom inline 1px CAD SVGs carry signature blueprint geometry (crosshairs, corner brackets, hatch patterns), while `lucide-react` is restricted to minimal functional controls (`Search`, `Sun/Moon`, `Copy/Check`, `ArrowUpRight`, `Menu/X`) at uniform `15px` to `16px`, `strokeWidth={1.65}` (zero AI sparkles, rockets, stars, or emojis).
- **Ambient FX & SFX strictly `OFF` by default (R-19, R-39):** Keeps initial load calm, fast, and vestibular-safe while rewarding visitors who explicitly toggle `SNOW`, `RAIN`, or `SAND` from the blueprint toolbar.

---

## 2. Color System & Tailwind CSS v4 Tokens

All design tokens live directly in `src/app/globals.css` using Tailwind CSS v4 `@theme inline` and semantic CSS custom properties. Dark mode is the default root theme; light mode switches via `html[data-theme="light"]` initialized before first paint via a tiny synchronous `<script>` in `src/app/layout.tsx` (zero FOUC, zero external script patching per R-33).

### 2.1 Drop-In `src/app/globals.css` Token & Base Accessibility Foundation

```css
@import "tailwindcss";

:root,
[data-theme="dark"] {
  /* Surfaces */
  --bg: #09090b;                 /* Zinc 950: primary drafting canvas */
  --surface: #111113;            /* Subtle secondary module fill */
  --surface-elevated: #18181b;   /* Zinc 900: interactive cards, dialogs, chips */
  --surface-hover: #202024;      /* Hover / pressed surface step */

  /* Typography */
  --fg: #fafafa;                 /* Zinc 50: headings & primary emphasis */
  --fg-secondary: #d4d4d8;       /* Zinc 300: body paragraphs */
  --fg-muted: #a1a1aa;           /* Zinc 400: summaries & secondary labels */
  --fg-subtle: #8a8a94;          /* Calibrated CAD metadata, dates, coordinates (>= 5.18:1 AA) */

  /* Hairlines & Interactive Boundaries */
  --border-edge: #27272a;        /* Zinc 800: 1px structural framing & dividers (non-interactive) */
  --border-subtle: #1f1f23;      /* Inner tabular row separators */
  --border-interactive: #6b6b76; /* Control outlines, inputs, buttons (>= 3.37:1 WCAG 1.4.11) */
  --focus-ring: #e4e4e7;         /* High-contrast keyboard focus outline (15.68:1) */

  /* 45-Degree Diagonal Hatch */
  --hatch-line: rgba(255, 255, 255, 0.065);
  --hatch-bg: #09090b;

  /* Single Functional Accent (Status Only) */
  --accent-status: #34d399;      /* Availability & live state (10.35:1 on --bg; 9.05:1 on badge bg) */
  --accent-status-bg: rgba(52, 211, 153, 0.10);
  --accent-warn: #f59e0b;        /* Security lab tag only (9.26:1 on --bg) */
  --accent-danger: #f87171;      /* Error state text only (7.19:1 on --bg) */

  /* Solid Inverted Primary CTA */
  --btn-primary-bg: #fafafa;
  --btn-primary-fg: #09090b;
  --btn-primary-hover: #e4e4e7;

  /* Sticky Nav Frosted Surface (Single Allowed Glass Element, R-10) */
  --nav-backdrop: rgba(9, 9, 11, 0.86);

  /* Z-Index Scale */
  --z-fx: 0;
  --z-content: 10;
  --z-ruler: 20;
  --z-nav: 30;
  --z-overlay: 40;
  --z-command: 50;
  --z-intro: 60;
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
  --fg-subtle: #63636e;          /* Calibrated CAD metadata (>= 5.40:1 AA) */

  /* Hairlines & Interactive Boundaries */
  --border-edge: #e4e4e7;
  --border-subtle: #f4f4f5;
  --border-interactive: #71717a; /* Control outlines (>= 4.40:1 WCAG 1.4.11) */
  --focus-ring: #18181b;

  /* 45-Degree Diagonal Hatch */
  --hatch-line: rgba(9, 9, 11, 0.07);
  --hatch-bg: #ffffff;

  /* Single Functional Accent (Status Only) */
  --accent-status: #047857;      /* Availability & live state (5.48:1 on --bg; 4.83:1 on badge bg) */
  --accent-status-bg: rgba(4, 120, 87, 0.09);
  --accent-warn: #b45309;        /* Security lab tag only (5.02:1 on --bg) */
  --accent-danger: #b91c1c;      /* Error state text only (6.47:1 on --bg) */

  /* Solid Inverted Primary CTA */
  --btn-primary-bg: #09090b;
  --btn-primary-fg: #fafafa;
  --btn-primary-hover: #27272a;

  /* Sticky Nav Frosted Surface */
  --nav-backdrop: rgba(255, 255, 255, 0.86);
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

  --font-display: var(--font-geist-sans), system-ui, -apple-system, sans-serif;
  --font-sans: var(--font-geist-sans), system-ui, -apple-system, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace;

  --radius-none: 0px;
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-full: 9999px;
}

@layer base {
  html {
    background-color: var(--bg);
    color: var(--fg);
    scroll-behavior: smooth;
  }

  /* Antislop R-39: explicit pointer affordance on all enabled controls */
  a[href],
  button:not(:disabled),
  summary,
  select:not(:disabled),
  label[for],
  input[type="checkbox"]:not(:disabled),
  input[type="radio"]:not(:disabled),
  [role="button"]:not([aria-disabled="true"]),
  [role="tab"]:not([aria-disabled="true"]),
  [role="switch"]:not([aria-disabled="true"]) {
    cursor: pointer;
  }

  button:disabled,
  select:disabled,
  input:disabled,
  [aria-disabled="true"] {
    cursor: not-allowed;
  }

  /* Antislop R-32: high-contrast visible focus indicator across both themes */
  :focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
}
```

### 2.2 Tailwind Utility Class Mapping (Zero Ambiguity)

- Surfaces: `bg-bg`, `bg-surface`, `bg-surface-elevated`, `hover:bg-surface-hover`
- Typography: `text-fg`, `text-fg-secondary`, `text-fg-muted`, `text-fg-subtle`
- Structural hairlines vs. control borders: `border-edge` / `border-edge-subtle` for layout lines; `border-edge-interactive` for buttons, inputs, and toggle controls
- Functional signals: `text-status`, `bg-status-bg`, `text-warn`, `text-danger`
- Primary solid action: `bg-btn-primary-bg text-btn-primary-fg hover:bg-btn-primary-hover`
- Fonts: `font-display` (`Geist`), `font-sans` (`Geist`), `font-mono` (`Geist Mono`)

### 2.3 Script-Verified WCAG 2.1 AA Contrast Matrix

Every pairing below was computed programmatically with `antislop-human/contrast-check.py` (WCAG 2.x relative luminance formula). Standard Tailwind `zinc-500` (`#71717A`) computes to **`4.12:1`** on `#09090B` (FAIL for normal text) and is explicitly forbidden for dark-mode copy; `--fg-subtle` (`#8A8A94`) replaces it everywhere.

| Mode | Token Pairing (Foreground on Background) | Verified Ratio | AA Normal (4.5:1) | AA Large / UI (3.0:1) |
|---|---|---:|---|---|
| Dark | `--fg` (`#FAFAFA`) on `--bg` (`#09090B`) | `19.06:1` | PASS | PASS |
| Dark | `--fg` (`#FAFAFA`) on `--surface` (`#111113`) | `18.07:1` | PASS | PASS |
| Dark | `--fg` (`#FAFAFA`) on `--surface-elevated` (`#18181B`) | `16.97:1` | PASS | PASS |
| Dark | `--fg-secondary` (`#D4D4D8`) on `--bg` (`#09090B`) | `13.46:1` | PASS | PASS |
| Dark | `--fg-secondary` (`#D4D4D8`) on `--surface-elevated` (`#18181B`) | `11.99:1` | PASS | PASS |
| Dark | `--fg-muted` (`#A1A1AA`) on `--bg` (`#09090B`) | `7.76:1` | PASS | PASS |
| Dark | `--fg-muted` (`#A1A1AA`) on `--surface-elevated` (`#18181B`) | `6.91:1` | PASS | PASS |
| Dark | `--fg-subtle` (`#8A8A94`) on `--bg` (`#09090B`) | `5.82:1` | PASS | PASS |
| Dark | `--fg-subtle` (`#8A8A94`) on `--surface-elevated` (`#18181B`) | `5.18:1` | PASS | PASS |
| Dark | `--accent-status` (`#34D399`) on `--bg` (`#09090B`) | `10.35:1` | PASS | PASS |
| Dark | `--accent-status` (`#34D399`) on composited `--accent-status-bg` (`#0D1D19`) | `9.05:1` | PASS | PASS |
| Dark | `--accent-status` (`#34D399`) on `--surface-elevated` (`#18181B`) | `9.22:1` | PASS | PASS |
| Dark | `--accent-warn` (`#F59E0B`) on `--bg` (`#09090B`) | `9.26:1` | PASS | PASS |
| Dark | `--accent-danger` (`#F87171`) on `--bg` (`#09090B`) | `7.19:1` | PASS | PASS |
| Dark | `--btn-primary-fg` (`#09090B`) on `--btn-primary-bg` (`#FAFAFA`) | `19.06:1` | PASS | PASS |
| Dark | `--btn-primary-fg` (`#09090B`) on `--btn-primary-hover` (`#E4E4E7`) | `15.68:1` | PASS | PASS |
| Dark | `--border-interactive` (`#6B6B76`) on `--surface-elevated` (`#18181B`) | `3.37:1` | N/A (UI) | PASS |
| Dark | `--border-interactive` (`#6B6B76`) on `--bg` (`#09090B`) | `3.78:1` | N/A (UI) | PASS |
| Dark | `--focus-ring` (`#E4E4E7`) on `--bg` (`#09090B`) | `15.68:1` | N/A (UI) | PASS |
| Light | `--fg` (`#09090B`) on `--bg` (`#FFFFFF`) | `19.90:1` | PASS | PASS |
| Light | `--fg` (`#09090B`) on `--surface` (`#FAFAFA`) | `19.06:1` | PASS | PASS |
| Light | `--fg` (`#09090B`) on `--surface-elevated` (`#F4F4F5`) | `18.10:1` | PASS | PASS |
| Light | `--fg-secondary` (`#3F3F46`) on `--bg` (`#FFFFFF`) | `10.44:1` | PASS | PASS |
| Light | `--fg-secondary` (`#3F3F46`) on `--surface-elevated` (`#F4F4F5`) | `9.50:1` | PASS | PASS |
| Light | `--fg-muted` (`#52525B`) on `--bg` (`#FFFFFF`) | `7.73:1` | PASS | PASS |
| Light | `--fg-muted` (`#52525B`) on `--surface-elevated` (`#F4F4F5`) | `7.03:1` | PASS | PASS |
| Light | `--fg-subtle` (`#63636E`) on `--bg` (`#FFFFFF`) | `5.93:1` | PASS | PASS |
| Light | `--fg-subtle` (`#63636E`) on `--surface-elevated` (`#F4F4F5`) | `5.40:1` | PASS | PASS |
| Light | `--accent-status` (`#047857`) on `--bg` (`#FFFFFF`) | `5.48:1` | PASS | PASS |
| Light | `--accent-status` (`#047857`) on composited `--accent-status-bg` (`#E8F3F0`) | `4.83:1` | PASS | PASS |
| Light | `--accent-status` (`#047857`) on `--surface-elevated` (`#F4F4F5`) | `4.99:1` | PASS | PASS |
| Light | `--accent-warn` (`#B45309`) on `--bg` (`#FFFFFF`) | `5.02:1` | PASS | PASS |
| Light | `--accent-warn` (`#B45309`) on `--surface-elevated` (`#F4F4F5`) | `4.57:1` | PASS | PASS |
| Light | `--accent-danger` (`#B91C1C`) on `--bg` (`#FFFFFF`) | `6.47:1` | PASS | PASS |
| Light | `--btn-primary-fg` (`#FAFAFA`) on `--btn-primary-bg` (`#09090B`) | `19.90:1` | PASS | PASS |
| Light | `--btn-primary-fg` (`#FAFAFA`) on `--btn-primary-hover` (`#27272A`) | `14.27:1` | PASS | PASS |
| Light | `--border-interactive` (`#71717A`) on `--surface-elevated` (`#F4F4F5`) | `4.40:1` | N/A (UI) | PASS |
| Light | `--focus-ring` (`#18181B`) on `--bg` (`#FFFFFF`) | `17.72:1` | N/A (UI) | PASS |

*(Note: `--border-edge` (`1.34:1` dark / `1.27:1` light) is strictly for decorative structural rails and hairline dividers, never for interactive control boundaries or text.)*

### 2.4 Dose Caps (Radius, Glass, Shadow, Glow)

- **Border Radius (R-11):** Structural rails, section dividers, and tabular rows stay sharp (`0px`). Interactive controls (`button`, search trigger, filter tabs) use `4px` (`--radius-sm`). Media frames and dialogs use `6px` (`--radius-md`). Pills (`9999px`) apply solely to the circular monochrome avatar and the single availability status badge.
- **Glassmorphism (R-10):** Capped at **1 element**: the sticky `SYS_NAV // REV_01` top bar (`backdrop-filter: blur(10px)` over `var(--nav-backdrop)`). Zero blur on cards, drawers, badges, or footer.
- **Shadow (R-12):** Flat hairline elevation across the main page. Only floating overlays (`Cmd+K` Command Palette and `AmbientFxToolbar` popover) carry a tight shadow (`0 16px 40px rgba(0, 0, 0, 0.45)` dark / `0 12px 32px rgba(9, 9, 11, 0.12)` light).
- **Glow (R-13):** Zero ambient glows anywhere on cards, borders, or backgrounds. The availability dot inside the status badge is a crisp solid `6px` circle (no glow, no looping pulse).

---

## 3. 45-Degree Diagonal Hatch Divider Specification

Module boundaries use full-bleed horizontal bands framed by 1px `--border-edge` rules above and below, filled with a crisp 45-degree repeating hatch pattern (`repeating-linear-gradient`).

```css
.cad-hatch-band {
  height: 2rem; /* 32px on >= 768px; 1.5rem (24px) on < 768px */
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

### Usage Contract

1. **Structural purpose (R-07):** Marks true breaks between top-level modules (`Identity` / `Profile & Highlights` / `Flagship Projects` / `Labs & Coursework` / `Tech Stack` / `Track Record` / `Connect & Footer`), replacing vague whitespace padding with a CAD section-cut pattern.
2. **Inline coordinate readout:** Inside the `768px` central rail, each `.cad-hatch-band` may carry a left-aligned monospace section marker resting on a solid `--bg` cutout (`padding-inline: 0.5rem`), e.g., `SEC_03 // FLAGSHIP_PROJECTS`, paired on the right with a real array count (e.g., `COUNT: 05`, never hardcoded fake figures).
3. **Readability guardrail:** No body paragraph, link, or button sits directly over diagonal hatching.

---

## 4. Typography Specification (Locked)

### 4.1 Locked Font Pair & Loading Strategy

Updated in Phase 5 per owner confirmation (`samakan fontnya dengan referensi`) to match the `chanhdai.com` and `parminder.pro` references directly via `next/font/google` (self-hosted by Next.js at build time, removing external Fontshare downloads and paid Eixample Villa assets):

- **Display (`--font-display`):** **Geist** via `next/font/google`, weights `600` (Semibold) on Hero `<h1>` and `500` (Medium) on Section `<h2>` with tight negative tracking (`-0.03em` / `-0.02em`).
- **Body & UI (`--font-sans`):** **Geist** via `next/font/google`, weights `400` (Regular) and `500` (Medium). Used for body copy, card titles (`<h3>`), nav links, and buttons.
- **Code & CAD Labels (`--font-mono`):** **Geist Mono** via `next/font/google`, weights `400` (Regular) and `500` (Medium) with `font-variant-numeric: tabular-nums`. Used for `SYS_NAV // REV_01`, `FIG_001`, `SCALE 1:1`, `SEC_XX`, WIB live clock, dates, and stack chips.

### 4.2 Fluid Type Scale & Modular Ratios

Base body size is `16px` (`1rem`) on desktop, compressing smoothly via `clamp()` for `390px` viewports and reflowing cleanly at `200%` browser zoom (WCAG 1.4.4). Search inputs (`Cmd+K`) maintain `>= 16px` on mobile to prevent iOS Safari forced auto-zoom.

| Role | Element | Family / Weight | Size (`clamp()`) | Mobile (390px) | Desktop (1440px) | Ratio vs Base | Line Height | Tracking | Color Token |
|---|---|---|---:|---:|---:|---:|---:|---:|---|
| Hero Display | `h1` | Geist `600` | `clamp(2rem, 4.5vw, 3rem)` | `32px` | `48px` | `3.00x` | `1.08` | `-0.03em` | `--fg` |
| Section Heading | `h2` | Geist `500` | `clamp(1.375rem, 2.2vw, 1.75rem)` | `22px` | `28px` | `1.75x` | `1.18` | `-0.02em` | `--fg` |
| Card / Role Title | `h3` | Geist `500` | `clamp(1.0625rem, 1.3vw, 1.1875rem)` | `17px` | `19px` | `1.19x` | `1.30` | `-0.015em` | `--fg` |
| Body Copy | `p`, `li` | Geist `400` | `0.9375rem` to `1rem` | `15px` | `16px` | `1.00x` | `1.65` | `0` | `--fg-secondary` |
| Secondary Summary | `p.muted` | Geist `400` | `0.875rem` to `0.9375rem` | `14px` | `15px` | `0.94x` | `1.60` | `0` | `--fg-muted` |
| UI Control / Nav | `button`, `a` | Geist `500` | `0.875rem` | `14px` | `14px` | `0.88x` | `1.00` | `-0.005em` | `--fg` / `--fg-muted` |
| CAD / Mono Metadata | `span.cad` | Geist Mono `400` | `0.75rem` | `12px` | `12px` | `0.75x` | `1.40` | `+0.04em` | `--fg-subtle` (`>= 5.18:1`) |
| Stack Chip / Tag | `li.chip` | Geist Mono `400` | `0.75rem` | `12px` | `12px` | `0.75x` | `1.20` | `+0.01em` | `--fg-secondary` |
| Command Input | `input` | Geist `400` | `1rem` mobile / `0.9375rem` desktop | `16px` | `15px` | `1.00x` | `1.40` | `0` | `--fg` |

---

## 5. Layout System, Breakpoints & Z-Index Map

### 5.1 Architectural Rail Geometry

- **Central Content Rail:** `max-w-[768px]` (`48rem`), horizontally centered with continuous 1px vertical `--border-edge` borders on both left and right edges.
- **Full-Bleed Horizontal Hairlines:** Every section boundary and `.cad-hatch-band` extends `100%` across the viewport (`border-b border-edge`), placing subtle `7px x 7px` SVG `+` crosshair marks (`CrosshairCorner`) strictly at the true structural corners of the `768px` rail (never inside individual list cells).
- **Outer Margin Rails (`>= 1280px`):** Open viewport gutters flanking the `768px` rail (`>= 256px` each side at `1440px`) host the left scroll-linked `SCALE 1:1` CAD micro-ruler (`40px` wide, `aria-hidden="true"`) and right quiet section telemetry (`SEC_01` to `SEC_07` active anchor readout).
- **Skip Link & Landmarks (R-32, R-39):** First focusable element in `<body>` is `<a href="#main-content" class="sr-only focus:not-sr-only ...">Skip to main content</a>`, paired with `<header>`, `<nav aria-label="Primary">`, `<main id="main-content">`, and `<footer>`. Single `<h1>`, strict `h1 -> h2 -> h3` heading order.

### 5.2 Responsive Breakpoints (3 Deliberate Layout States + Mid-Band Integrity)

| State | Target Width | Rail & Padding | Structural Reflow & Touch Contract |
|---|---:|---|---|
| **Mobile** | `390px` (`< 768px`) | `100%` width, `px-4` (`16px`). Outer margin rails unmounted; horizontal lines remain crisp edge-to-edge. | Single-column stack throughout. Sticky top bar (`56px`) collapses anchor links into a labelled `Menu` drawer trigger + `Search` (`Cmd+K`) trigger (every tap target `>= 44x44px` with `>= 8px` gap). Hero avatar (`88x88px`) stacks above or beside compact identity block with `min-w-0` + `overflow-wrap: anywhere` so emails/URLs never squeeze sibling buttons (`flex-shrink: 0`). Tabular Overview stacks 1-col. Flagship Projects stack 1-col. `GitHubCadMatrix` sits inside an isolated `overflow-x: auto` wrapper with a visible right-edge fade cue and touch-tap cell inspection (zero page-level horizontal scroll). |
| **Tablet / Compact** | `768px` (`768px` to `1279px`) | Centered `max-w-[768px]` rail with continuous left/right 1px vertical borders and `px-6` (`24px`) inner padding. | Inline desktop nav links visible (`Projects`, `Labs`, `Stack`, `Track Record`, `Connect`). Hero switches to side-by-side avatar cell (`144x144px` bounded by right hairline divider) + identity title block. Tabular Overview switches to 2-column hairline grid. Flagship Projects render full-width lead card (`Lintara`) + 2-column grid for remaining 4 builds. Tech Stack switches to 2-column rows (`184px` numbered category + wrapped chips). Micro-ruler remains unmounted to avoid gutter collision on `1024px` laptops. |
| **Desktop Wide** | `1440px` (`>= 1280px`) | Centered `max-w-[768px]` rail (`px-8` / `32px`) flanked by open architectural gutters. | Left margin mounts scroll-linked `SCALE 1:1` CAD micro-ruler (`40px` wide). Right margin mounts subtle vertical active-section indicator. Sticky header (`56px`) aligns precisely with the `768px` vertical rails while its bottom hairline extends full bleed. |

### 5.3 Strict Z-Index Map

| Layer | Token | Value | Tailwind Class | Component & Stacking Rules |
|---|---|---:|---|---|
| Ambient FX Canvas | `--z-fx` | `0` | `z-0` | `ParticleCanvas` (`fixed inset-0 pointer-events-none aria-hidden="true"`). Completely unmounted when `fxMode === "off"` (default). |
| Page Content | `--z-content` | `10` | `z-10` | `<main>` central rail, hatch dividers, footer. Page wrapper uses `overflow-x: clip` (never `overflow: hidden`, preserving `position: sticky` and `:focus-visible` outlines). |
| Margin Telemetry | `--z-ruler` | `20` | `z-20` | `MicroRulerRail` (`SCALE 1:1`) and right section rail (`>= 1280px` only, `pointer-events: none`, `aria-hidden="true"`). |
| Sticky Navigation | `--z-nav` | `30` | `z-30` | `SysNav` (`SYS_NAV // REV_01`, `sticky top-0 h-14`). Single allowed `backdrop-filter: blur(10px)` surface. |
| Floating Overlays | `--z-overlay` | `40` | `z-40` | `AmbientFxToolbar` popover & mobile `Menu` drawer. Traps focus when open; closes on `Escape` and outside click; restores focus to trigger. |
| Command Palette | `--z-command` | `50` | `z-50` | `CommandPalette` (`Cmd+K` / `Ctrl+K` via `shadcn/ui` Command + Radix Dialog). Traps focus, closes on `Escape`, restores trigger focus. |
| Drafting Intro | `--z-intro` | `60` | `z-[60]` | `DraftingIntro` (`FIG_001 DRAFTING // SKIP [ESC]`). Max once per session (`sessionStorage`); instant dismiss on `Escape`, click, or reduced motion. |

---

## 6. Component Map & `src/` Folder Architecture

The current repository uses a legacy root `app/` and `components/` scaffold with `"@/*": ["./*"]` in `tsconfig.json`. At the start of **Phase 1**, migrate cleanly to `src/` (`src/app`, `src/components`, `src/content`, `src/lib`), remap `"@/*": ["./src/*"]` in `tsconfig.json`, and remove unused default Next.js starter SVGs (`public/{file,globe,next,vercel,window}.svg`).

### 6.1 Target `src/` Tree

```text
src/
├── app/
│   ├── layout.tsx                    # Chillax (local) + Geist + Geist Mono, theme boot script, metadata
│   ├── globals.css                   # Tailwind v4 @theme inline, dark/light tokens, hatch pattern, a11y base
│   ├── page.tsx                      # Single-page portfolio Server Component
│   ├── labs/
│   │   └── page.tsx                  # Dedicated Coursework & Labs archive route (mirrors/expands Labs section)
│   ├── llms.txt/
│   │   └── route.ts                  # Plain-text /llms.txt endpoint generated from src/content/*.ts
│   └── api/
│       └── github/
│           └── route.ts              # Server-side GitHub GraphQL contribution proxy (ISR revalidate 21600s)
├── components/
│   ├── ui/                           # shadcn/ui primitives (button, dialog, command, badge, separator)
│   ├── cad/
│   │   ├── DraftingIntro.tsx         # FIG_001 DRAFTING // SKIP [ESC] one-time CAD boot frame
│   │   ├── MicroRulerRail.tsx        # Desktop >= 1280px scroll-linked SCALE 1:1 margin ruler
│   │   ├── HatchDivider.tsx          # 45-degree repeating-linear-gradient band + SEC_XX coordinate
│   │   ├── CrosshairCorner.tsx       # 7px hairline + mark strictly at module frame corners
│   │   └── AmbientFxToolbar.tsx      # Compact FX switcher (OFF default | SNOW | RAIN | SAND) + SFX toggle (OFF)
│   ├── fx/
│   │   ├── ParticleCanvas.tsx        # Lazy-loaded HTML5 Canvas particle renderer (mounted only when active)
│   │   └── useClickSound.ts          # Opt-in Web Audio mechanical tick (strictly OFF by default)
│   ├── layout/
│   │   ├── SysNav.tsx                # SYS_NAV // REV_01 sticky bar, anchors, Cmd+K trigger, theme toggle, mobile drawer
│   │   ├── CommandPalette.tsx        # Cmd+K / Ctrl+K dialog (jump to section, external links, theme, FX, copy email)
│   │   ├── ThemeToggle.tsx           # Accessible dark/light button (aria-pressed, localStorage persistence)
│   │   └── Footer.tsx                # Blueprint title-block close (location, /llms.txt, FX trigger, verified links)
│   └── sections/
│       ├── BlueprintHero.tsx         # Identity title block, monochrome avatar, status badge, WIB clock, primary CTAs
│       ├── TabularOverview.tsx       # 2-col hairline fact grid (Affiliation, Location/WIB, Role, Focus, Links)
│       ├── ProfileHighlights.tsx     # Concise About prose + verified Engineering Highlights hairline strip
│       ├── FlagshipProjects.tsx      # Asymmetric full-width Lintara lead card + 2-col grid for 4 Flagship builds
│       ├── LabsCoursework.tsx        # Compact hairline table/accordion separating Coursework & Labs from Flagship
│       ├── TechStackMatrix.tsx       # 5 numbered groups (01 // Languages .. 05 // Tooling & Security)
│       ├── TrackRecord.tsx           # Compact Experience bar (Asdos UI, IME FTUI) + Education + 3 Certifications
│       ├── GitHubCadMatrix.tsx       # CAD pencil-hatching SVG heatmap wired to /api/github (loading/empty/error)
│       └── ConnectStrip.tsx          # Verified public channels (GitHub, LinkedIn, Email, CV PDF, /llms.txt)
├── content/
│   ├── profile.ts                    # Typed identity, status, WIB config, verified links, bio, highlights
│   ├── experience.ts                 # Typed Experience[], Education[], Certification[]
│   ├── projects.ts                   # Typed FlagshipProject[] and LabEntry[]
│   ├── stack.ts                      # 5 numbered TechStackGroup[] arrays
│   └── llms.ts                       # Deterministic plain-text /llms.txt builder (zero drift from UI)
└── lib/
    ├── motion.ts                     # Shared easing, durations, viewport trigger, reduced-motion helpers
    └── utils.ts                      # cn() helper (clsx + tailwind-merge)
```

### 6.2 Planned Phase 1 Dependencies & Asset Hygiene

Current `package.json` already ships `next@16.2.6`, `react@19.2.4`, `react-dom@19.2.4`, `tailwindcss@^4`, `typescript@^5`. Phase 1 adds only minimal packages:
- `motion` (`motion/react` for React 19 compatibility)
- `cmdk` + `@radix-ui/react-dialog` (via `shadcn/ui` Command & Dialog)
- `clsx` + `tailwind-merge`
- `lucide-react` (functional UI controls only; `15px` to `16px`, `strokeWidth={1.65}`)

**Media Sizing Contract (R-40):**
- Hero avatar (`public/images/profile/profile.jpeg`, measured `853x1280` portrait): render with explicit `width={144} height={144}`, `className="object-cover object-top grayscale"`, `priority`, and `fetchPriority="high"` (or replace with pre-cropped square monochrome portrait per `TODO-01`).
- Certificate images (`600x600` Cisco PNGs, `800x800` Red Hat PNG): render with explicit `width` and `height` (`aspect-square object-contain`) and descriptive `alt` text. Sanitize `switching-routing-&-wireless-essential-cisco.png` to remove `&` in filename during Phase 1 (`TODO-16`).
- Project preview thumbnails (`16:10` aspect ratio): render with explicit `aspect-[16/10]` container so zero CLS occurs before images load.

---

## 7. Motion & Physics Specification

All animations target GPU-composited properties (`transform`, `opacity`, SVG `stroke-dashoffset`) exclusively. Never animate layout properties (`width`, `height`, `top`, `left`, `margin`) or continuous `filter` blurs.

### 7.1 Timing & Easing Tokens (`src/lib/motion.ts`)

| Token | Value | Use Case |
|---|---|---|
| `DURATION_FAST` | `0.15s` (`150ms`) | Link hover underlines, border shifts, button active feedback, theme switch |
| `DURATION_BASE` | `0.32s` (`320ms`) | One-shot section reveal (`opacity: 0 -> 1`, `y: 8 -> 0`), accordion expand, modal enter |
| `DURATION_DRAW` | `0.65s` (`650ms`) | Lightweight SVG hairline & schematic stroke draw (`pathLength: 0 -> 1`) |
| `DURATION_INTRO` | `1.15s` (`1150ms`) | Total `FIG_001` drafting curtain sequence before clean auto-dismiss |
| `EASE_CAD` | `[0.16, 1, 0.3, 1]` | Sharp mechanical ease-out (precision drafting feel, zero spring bounce) |
| `EASE_LINEAR` | `linear` | Scroll-linked micro-ruler translation and linear hairline draws |
| `VIEWPORT_TRIGGER` | `{ once: true, amount: 0.2 }` | Triggers once on scroll entry; never hides content again on scroll back up |

### 7.2 Component Motion Contracts

1. **`FIG_001 DRAFTING // SKIP [ESC]` Boot Sequence (`DraftingIntro.tsx`):**
   - Runs at most once per browser session (`sessionStorage.getItem("zaki_intro_seen") === "1"` skips immediately).
   - Sequence: `0ms` 1px drafting frame draws (`pathLength: 0 -> 1`, `450ms`) + mono label `FIG_001 // DRAFTING_PORTFOLIO_REV_01` fades in -> `750ms` coordinate lock (`6.36° S · 106.82° E · UTC+7`) -> `1150ms` overlay fades out (`opacity: 1 -> 0`, `240ms`) and unmounts from DOM.
   - **Mandatory Instant Skip:** Pressing `Escape`, clicking anywhere on the curtain, or clicking the visible `SKIP [ESC]` button (`>= 44x44px` tap target) immediately aborts the intro, writes `sessionStorage`, and moves focus cleanly to the document start.
   - **SSR & First-Paint Safety:** The full semantic page HTML renders immediately underneath (never blocked behind client state) so search engines, `/llms.txt`, and screen readers never depend on the intro.
2. **Micro-Ruler Margin (`MicroRulerRail.tsx`):**
   - Rendered strictly on desktop `>= 1280px`.
   - Uses `useScroll()` + `useTransform(scrollYProgress, [0, 1], [0, -180])` applied via `translateY` on an SVG tick track alongside a static `SCALE 1:1` header and live `tabular-nums` scroll percentage (`00%` to `100%`).
   - Scoped `will-change: transform` solely on the moving SVG tick track.
3. **SVG Stroke Reveals (`CrosshairCorner` & Project Schematic Frames):**
   - Hairline SVG marks animate `pathLength: 0 -> 1` once when entering the viewport (`0.65s`, `EASE_CAD`). Zero infinite loops.
4. **CAD Pencil-Hatching GitHub Matrix (`GitHubCadMatrix.tsx`):**
   - Uses 5 monochrome SVG `<pattern>` fills (level `0` empty hairline box; levels `1` to `4` progressively denser 45-degree pencil-hatch strokes in `var(--fg)`) so contribution intensity reads clearly without color-only dependence (WCAG 1.4.1 / C-4).
   - Hovering, keyboard-focusing (`Tab` / arrow keys), or tapping (touch devices) a day cell updates a live status readout (`YYYY-MM-DD · N contributions`) with an instant `150ms` high-contrast cell border.
   - Implements full **Loading** (dimension-matched skeleton grid, zero CLS), **Empty** (plain message if 0 public contributions), and **Error** (clear notice + direct button to `https://github.com/zakialkhairi`) states per R-27.
5. **Ambient FX Canvas & Click Audio (`AmbientFxToolbar.tsx`, `ParticleCanvas.tsx`, `useClickSound.ts`):**
   - **Strict Default:** `fxMode = "off"`, `sfxEnabled = false`. Zero canvas animation frame loops and zero `AudioContext` initialization on cold load.
   - Opt-in `SNOW`, `RAIN`, or `SAND` dynamically imports `ParticleCanvas`, caps particle count (`<= 60` desktop, `<= 30` mobile), caps DPR at `1.5`, pauses automatically on `document.visibilitychange` (`hidden`), and exposes a persistent 1-click `FX: OFF` stop control (WCAG 2.2.2 / R-39 5-second motion pause compliance).
   - Under `prefers-reduced-motion: reduce`: particle modes lock to `OFF` with a plain inline status (`Paused: Reduced Motion active`), `DraftingIntro` bypasses completely, `MicroRulerRail` stays static, and scroll reveals resolve instantaneously (`duration: 0`).

---

## 8. Phase 4 Audit Checklist (`impeccable` & `anti-slop`)

Formal ship gate executed in **Phase 4** before production deployment. Every item must record **PASS** backed by measured or observed evidence.

### 8.1 Antislop Block 1: Hard Gate (Zero Tolerance)

- [ ] **R-02 Copy Hygiene:** Zero em dashes (`U+2014`) in rendered UI and docs (unless Zaki explicitly overrides R-02 for the status badge in `TODO-04`).
- [ ] **R-03 Mobile Reflow & Tap Targets:** Verified at `390px`, `768px`, and `1440px` plus intermediate `600px` to `1024px` widths: `scrollWidth <= innerWidth`, zero clipped text, long URLs/emails protected with `min-w-0 break-words`, all tap targets `>= 44x44px` with `>= 8px` spacing, `Cmd+K` input `>= 16px` on mobile.
- [ ] **R-17 / R-18 / R-36 / R-38 Honesty:** Zero fabricated statistics, testimonials, star counts, uptime figures, or unmeasured Lighthouse claims; zero third-party data from reference sites.
- [ ] **R-23 Asset Provenance:** Every photo, screenshot, and Chillax font file is verified user-supplied or clearly marked placeholder per `docs/TODO_LINKS.md`.
- [ ] **R-24 & R-26 Live Controls:** Every nav anchor, `Cmd+K` command, project button, theme toggle, FX toggle, and copy action performs its real operation (zero dead links, zero placebo toasts).
- [ ] **R-25 Contrast Audit:** Re-verify any adjusted hex with `antislop-human/contrast-check.py` in both dark and light modes (`>= 4.5:1` text, `>= 3.0:1` large text and interactive boundaries).
- [ ] **R-27 UI States:** `GitHubCadMatrix` (loading/empty/error) and `CommandPalette` (empty search query result) visibly render cause + next action.
- [ ] **R-32 & R-39 Keyboard & Semantics:** Full `Tab` walkthrough, visible `--focus-ring`, `Escape` closes `Cmd+K` / drawer / intro with focus restoration, `cursor: pointer` on enabled controls, `<html lang="en">`, skip link, single `<h1>`, landmarks intact.
- [ ] **R-33 Clean Source:** Zero external string-replace CSS/source patch scripts in repo.
- [ ] **R-34 Dual-Theme Parity:** Both dark (default) and light modes visually inspected with zero broken borders, inverted assets, or contrast drops.
- [ ] **R-35 Build & Click-Through Log:** `npm run build` passes with zero TS/ESLint errors and zero console errors; recorded element-by-element click-through list attached to Phase 4 report.
- [ ] **R-40 Performance Mechanisms:** Explicit `width`/`height` or `aspect-ratio` on all images, `priority` + `fetchPriority="high"` on hero avatar, zero render-blocking third-party scripts, `ParticleCanvas` lazy-loaded only when toggled ON.

### 8.2 Antislop Block 2 & 3: Purpose-Gate & Liveliness

- [ ] **R-01 / R-29 Palette:** Monochrome zinc/neutral base + single emerald status accent; zero purple/blue/neon gradients.
- [ ] **R-04 Icons:** Zero decorative sparkles/stars/robots/emojis; inline CAD hairlines + functional `lucide-react` glyphs only.
- [ ] **R-05 / R-14 Layout Variety:** Asymmetric Flagship grid (`Lintara` lead + 2-col grid) contrasts visibly with tabular Labs archive, numbered Stack rows, and blueprint title-block footer (no bento slop, no fake terminal, no 4-column template footer).
- [ ] **R-09 / R-10 / R-11 / R-12 / R-13 Dose Caps:** Functional status badge only (no glowing/pulsing dot), backdrop blur on `SysNav` only, flat hairline cards (shadows on floating overlays only), sharp rails vs. `4px`/`6px` controls.
- [ ] **R-19 Motion & Dials:** Cold load verifies `FX: OFF` and `SFX: OFF`; `prefers-reduced-motion: reduce` verified to bypass intro, parallax, and particles; visual delivery matches `ENERGY 2 / RHYTHM 2 / MOTION 2`.

### 8.3 Impeccable Craft Verification

- [ ] **Mechanical Detector:** Run `impeccable detect --json --changed` at Phase 4 and resolve every real finding.
- [ ] **Multi-Viewport Capture:** Inspect rendered screenshots at `1440px`, `768px`, and `390px` in both Dark and Light themes.
- [ ] **First-Viewport Thesis:** At `1440x900` and `390x844`, name, engineering focus, `Open for KP / Internship · July 2027` status, and primary CTAs appear cleanly above the fold.
- [ ] **`/llms.txt` Verification:** Fetch `/llms.txt` on production build and confirm clean plain text with verified facts only and zero personal phone numbers.
