# Figma Tokens Extracted (Phase R1)

Source of truth for the visual system from Phase R1 on. Phases R2 to R4 can read this file and do not need the Figma MCP. Where it differs from `docs/DESIGN_SPEC.md` or the design sections of `AGENTS.md`, this file wins.

- **File:** `MwNejGvH5RitfD4BoqN6Yi` (`portofolio-zaki`)
- **Primary reference:** `1:1125`, chanhdai.com, 1516 x 8623 px. Lines, layout, stack, structure.
- **Secondary reference:** `15:1030`, rhythmdoshi.xyz, 1511 x 3381 px. Softness, type, spacing.
- **Extracted:** 2026-12-30, read only. No text, image, icon, or logo from either frame is used on the site.

---

## 1. How the values were read

| Method | Nodes | Gives |
|---|---|---|
| `get_metadata` | `1:1125`, `15:1030` | positions and sizes |
| `get_design_context` | `1:4429` (stack), `1:1311` (name rows), `1:1347` (separator), `15:1044` (profile row) | colors, type, borders |
| Pixel sampling of `get_screenshot` | both frames | values marked *sampled* |

Two limits of the import:

1. **`get_variable_defs` is noise.** Both frames are website imports. The importer matched raw numbers to unrelated library names (`--sds-*`, `Static/Body Large`). The names mean nothing here. Only the raw values below count.
2. **The hatch is missing in Figma.** `1:1347` is an empty 768 x 32 box with side borders, and `15:1078` is an empty 39 px band. The importer dropped the CSS gradients. The hatch values in section 4 come from the Phase R1 brief, not from Figma.

---

## 2. Values in `1:1125` (chanhdai.com)

### Color (dark)

| Role | Value |
|---|---|
| Page background | `#09090b` |
| Edge, all rules and borders | `#1c1c1f`, 0.8 px |
| Text | `#fafafa` |
| Muted text | `#9f9fa9`, and `#9f9fa9cc` for the stack numbers |
| Chip fill | `#18181b` at 80% |
| Graph cells, most common, *sampled* | `#111112`, `#18181b`, `#27272b`, `#45454b`, `#636369` |

### Layout

| Part | Value |
|---|---|
| Column | 768 px, with 0.8 px side borders. 766 px inside. |
| Horizontal rules | 1 px nodes, 3053 px wide, so they always cross the viewport |
| Header | 56 px, sticky |
| Separator between panels | 32 px |
| Section heading bar | 36 px, 16 px side padding, rule under it |
| Avatar cell | 160 px, right border |
| Overview rows | 24 px high, 10 px apart, 24 px icon box, text 16 px after the box |
| Stack rows | columns 192 / 574 px, 16 px vertical padding, 6 px chip gap |
| Chip | 24 px high, 5 px side padding, 14 px icon |
| Graph cell pitch, *sampled* | 14 px (11 px cell, 3 px gap) |

### Type

| Role | Value |
|---|---|
| Name | Geist Medium 30/30, tracking -0.75 px (-0.025em) |
| Section heading | Geist Medium 30/36, tracking -0.75 px |
| Tagline | Geist Mono Regular 14/20 |
| Stack label | Geist Regular 14/24 |
| Chip | Geist Mono Regular 12/16 |

---

## 3. Values in `15:1030` (rhythmdoshi.xyz)

| Part | Value |
|---|---|
| Page background | `#0f0f0f` |
| Edge | `#1c1c1e`, 0.8 px |
| Cover | 224 px, flat `#1c1c1e` |
| Text | `#ffffff`, secondary `#f5f5f5`, muted `#9ca3af` |
| Column | 768 px |
| Separator | 39 px |
| Name | Regular 30/36, tracking 0 |
| Tagline | Medium 14/20, tracking -0.7 px |
| Avatar | 172 px circle, 3 px padding, 0.8 px ring |
| Overview grid | 2 columns of 367 px, rows 36 px apart |
| Social links | 4 cells of 192 x 64 px in one hairline row, arrow at the right |
| Navigation | 48 px |

---

## 4. Tokens on the site (`src/app/globals.css`)

| Token | Dark | Light | Source |
|---|---|---|---|
| `--bg` | `#09090b` | `#ffffff` | Figma `1:1125`, brief |
| `--surface` | `#111113` | `#fafafa` | brief |
| `--surface-elevated` | `#18181b` | `#f4f4f5` | Figma chip fill |
| `--fg` | `#f4f4f5` | `#18181b` | brief, softer than the reference |
| `--fg-secondary` | `#d4d4d8` | `#3f3f46` | brief (chips) |
| `--fg-muted` | `#a1a1aa` | `#52525b` | brief, next to Figma `#9f9fa9` |
| `--fg-subtle` | `#82828c` | `#6a6a73` | adjusted, see below |
| `--edge` | `#1c1c1f` | `#ebebeb` | Figma, equal to 8% white or black |
| `--edge-strong` | `#3f3f46` | `#d4d4d8` | zinc-700 / zinc-300, hover and button borders |
| `--pattern-fg` | `rgba(255, 255, 255, 0.055)` | `rgba(0, 0, 0, 0.055)` | brief |
| `--status` | `#34d399` | `#047857` | existing token |
| `--level-0` to `--level-4` | `#161618` `#2c2c31` `#4a4a52` `#73737d` `#a9a9b3` | `#f1f1f3` `#d9d9de` `#b0b0b9` `#7f7f89` `#4a4a52` | Figma ramp, steps evened out |

**Measured contrast of text on `--bg`:** dark `--fg-muted` 7.76, `--fg-subtle` 5.23. Light `--fg-muted` 7.73, `--fg-subtle` 5.35. Status 10.35 dark, 5.48 light. `--fg-subtle` also passes 4.5:1 on both surface tokens.

### Type scale

| Class | Size | Weight and tracking |
|---|---|---|
| `.title-page` | 24 px, 28 px from `sm` | 500, -0.02em |
| `.title-section` | 18 px, 20 px from `sm` | 500, -0.015em |
| `.title-item` | 15 px | 500 |
| `.body` | 15 px, line height 1.625, max 68ch | 400 |
| `.meta` | 12 px, 13 px from `sm` | 400 |
| `.meta-mono` | 12 px Geist Mono | dates, years, and codes such as `PRJ-01` only |

### Shape and space

- Radius: 2 px graph cell, 4 px key cap, 6 px chip, tag, and button, 8 px dialog, full for the avatar.
- Column: `max-w-3xl` (768 px) with `border-x border-edge`. Side padding is 16 px everywhere, so all text shares one left edge.
- Header 56 px. Separator 32 px. Cover 144 px, 176 px from `sm`.

---

## 5. Line system

1. `src/app/layout.tsx` wraps the page in `overflow-x-clip`. `100vw` includes the scrollbar, so without the clip Windows would scroll sideways.
2. Header, content, and footer sit in the 768 px column with `border-x border-edge`.
3. `screen-line-before` and `screen-line-after` draw a solid 1 px rule across the viewport from inside the column.
4. `<PanelSeparator />` is a 32 px `hatch` box with both rules. `hatch` fills only its own box, so the pattern cannot leave the column.
5. Full-width rules mark panels. Rules inside the column (`divide-edge`, `SubSection`) mark parts of one panel.

---

## 6. Deliberate differences

| Difference | Reason |
|---|---|
| Metadata is `#82828c`, not zinc-500 `#71717a` | zinc-500 is 4.12:1 on `--bg`, below WCAG AA |
| `--edge` is solid, not `rgba()` | translucent lines add up to brighter dots where they cross |
| Headings are 20 px, not 30 px | brief: the softer scale of the secondary reference |
| No numbers in the stack, chips in Geist Sans | brief: mono only for time, dates, shortcuts, and codes |
| The cover is a hatch with the ZK mark | the isometric drawing in `1:1258` is that owner's identity |
| Project rows use `px-4 py-4 sm:py-5`, not `sm:p-5` | 20 px would break the shared left edge at 16 px |

---

## 7. One-line reasons (antislop R-31)

Design read: personal portfolio for internship recruiters and engineers, in a quiet hairline-architecture language. Dial: **ENERGY 1 / RHYTHM 2 / MOTION 1**. Phase R2 raised MOTION to 3 (section 8).

- **Hatch and hairlines (R-07):** they mark where a panel ends. Nothing is drawn behind text.
- **Geist and Geist Mono (R-06):** owner decision, the same family as the primary reference.
- **Zinc with one emerald accent (R-01, R-29):** green appears only on real states: open for internship, project is live.
- **Dark default with a working light theme (R-21):** technical audience and owner preference.
- **Lucide icons (R-04):** only where the icon names the fact (place, time, mail, study) or an action.
- **Arrows (R-08):** `↗` leaves the page, `→` opens a detail page. Buttons that do neither have none.
- **Blur (R-10):** the sticky header, and 2px behind the command palette so the page recedes.
- **Rows, not cards (R-14):** five projects are read in order, so a list fits better than equal tiles.

---

## 8. Motion (Phase R2)

Dial: **MOTION 3**. Only `motion/react` and CSS. Components are in `src/components/motion/`.

| Motion | Purpose |
|---|---|
| Header progress line, `Section · %` label, sliding underline | where the reader is |
| Cover mark draw, parallax, mouse crosshair | the one authored moment, on the cover |
| Section rise, rule draw-in, separator crosshairs | marks the start of a panel |
| Row and chip stagger, hover nudges | a list reads as a list, a row reads as clickable |
| Timeline line growth | progress through the history |
| Heatmap wave | weeks read left to right, as time does |

Reduced motion: `MotionConfig reducedMotion="user"` stops transform and layout animations. It does not cover motion values bound to `style`, so those components check `usePrefersReducedMotion`. CSS motion is stopped by the global rule in `globals.css`.
