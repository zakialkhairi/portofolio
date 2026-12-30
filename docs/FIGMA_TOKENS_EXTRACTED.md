# Figma Tokens Extracted (Phase R1)

Source of truth for the visual system from Phase R1 on. Phases R2 to R4 can read this file and do not need the Figma MCP. Where it differs from `docs/DESIGN_SPEC.md` or the design sections of `AGENTS.md`, this file wins.

- **File:** `MwNejGvH5RitfD4BoqN6Yi` (`portofolio-zaki`)
- **Primary reference:** `1:1125`, chanhdai.com, 1516 x 8623 px. Lines, layout, stack, structure.
- **Secondary reference:** `15:1030`, rhythmdoshi.xyz, 1511 x 3381 px. Softness, type, spacing.
- **Extracted:** 2026-12-30, read only. Font names, side rails, and the explorer were added in the second R1 pass, the same day.
- No text, image, icon, logo, or font file from either reference is used on the site.

---

## 1. How the values were read

| Method | Nodes | Gives |
|---|---|---|
| `get_metadata` | `1:1125`, `15:1030` | positions and sizes |
| `get_design_context` | `1:4429` (stack), `1:1311` (name rows), `1:1347` (separator), `15:1044` (profile row) | colors, type, borders |
| Pixel sampling of `get_screenshot` | both frames | values marked *sampled* |
| `get_design_context` | `15:1078` (separator), `15:1196` (body text) | band width and opacity, body type |
| `get_design_context` | `1:5035` (one Education entry), third pass | icon box, tree connector, facts line, chips |
| Public CSS and font name tables of the secondary site | not in Figma | real font names, hatch formula |

Three limits of the import:

1. **`get_variable_defs` is noise.** Both frames are website imports. The importer matched raw numbers to unrelated library names (`--sds-*`, `Static/Body Large`). The names mean nothing here. Only the raw values below count.
2. **The hatch is missing in Figma.** `1:1347` is an empty 768 x 32 box with side borders, and `15:1079` is an empty box of 1511 x 39 px at 30% opacity. The importer dropped the CSS gradients. The formula in section 3 comes from the public CSS of the site.
3. **The font names are hidden.** Figma shows `Font1` and `Font2`, because the site itself uses those names. The name tables inside the two font files give the real ones.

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

### Education entry (`1:5035`)

| Part | Value |
|---|---|
| Entry | 766 px wide, 16 px padding, full-width rule between entries |
| Icon box | 24 px, 0.8 px border `#9f9fa9`, 16 px icon, text starts 12 px after it |
| Title | Geist Medium 16/24, `#fafafa`, fold icon 16 px at the right edge |
| Facts line | Geist Regular 14/20, `#9f9fa9`, 8 px on both sides of 1 x 16 px dividers `#27272a` |
| Tree connector | 1 px line `#27272a` from the center of the icon box, then a 16 px square with left and bottom border |
| Where it ends | the middle of the **last** chip row |
| Chips | 21.6 px high, 6 px side padding, 6 px gap, Geist Mono 12/16 on `#18181b`, border `#27272a`, square corners |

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
| Heading font (`Font2`) | **STK Miso Variable**, Smuss Type Kiosk, commercial |
| Text font (`Font1`) | **GT Standard Mono**, Grilli Type, commercial |
| Name and section headings | STK Miso Regular 400, 30/36, tracking 0 |
| Project titles | STK Miso Regular 400, 20/28, tracking 0 |
| Tagline | GT Standard Mono 14/20, tracking -0.7 px (-0.05em) |
| Body | GT Standard Mono 15/22.5, tracking -0.75 px (-0.05em) |
| Hatch | `repeating-linear-gradient(45deg, #1c1c1e 0 2px, transparent 1px 10px)` at 30% opacity |
| Where the hatch runs | the separator band only, from viewport edge to viewport edge, so also left and right of the column |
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
| `--window` | `#0c0c0e` | `#ffffff` | brief, file explorer and command palette |
| `--fg` | `#fafafa` | `#09090b` | chanhdai.com |
| `--fg-secondary` | `#e4e4e7` | `#27272a` | summaries, details, chips |
| `--fg-muted` | `#a1a1aa` | `#52525b` | brief, next to Figma `#9f9fa9` |
| `--fg-subtle` | `#9f9fa9` | `#6a6a73` | chanhdai.com, metadata and the frames of icon boxes |
| `--edge` | `#1c1c1f` | `#ebebeb` | Figma, equal to 8% white or black |
| `--edge-strong` | `#3f3f46` | `#d4d4d8` | zinc-700 / zinc-300, every box: chips, tags, buttons, fields. Page rules stay on `--edge` |
| `--pattern-fg` | `rgba(255, 255, 255, 0.045)` | `rgba(0, 0, 0, 0.045)` | brief |
| `--status` | `#34d399` | `#047857` | existing token |
| `--level-0` to `--level-4` | `#161618` `#2c2c31` `#4a4a52` `#73737d` `#a9a9b3` | `#f1f1f3` `#d9d9de` `#b0b0b9` `#7f7f89` `#4a4a52` | Figma ramp, steps evened out |

**Measured contrast of text on `--bg`:** dark `--fg-muted` 7.76, `--fg-subtle` 5.23. Light `--fg-muted` 7.73, `--fg-subtle` 5.35. Status 10.35 dark, 5.48 light. `--fg-subtle` also passes 4.5:1 on both surface tokens.

### Fonts

Both reference fonts are commercial and not on Google Fonts, so the site loads the closest open ones with `next/font/google`. "Closest" was measured: 62 glyphs (a to z, A to Z, 0 to 9) drawn at the same cap height, then the overlap of the shapes and the difference in letter width. 45 sans and 25 mono families were compared.

| Role | Reference | On the site | Shape overlap | Width difference | Next best |
|---|---|---|---|---|---|
| Headings (`font-display`) | STK Miso | **Funnel Display** | 0.782 | 5.3% | Host Grotesk 0.789 and 8.1%, too light at weight 400 |
| Text (`font-sans`) | see below | **Funnel Sans** | 0.789 | 4.9% | same family as the headings, drawn for small sizes |
| Mono (`font-mono`) | GT Standard Mono | **Geist Mono** | 0.811 | 0.7% | Fragment Mono 0.801 |

One deliberate difference: the reference sets its paragraphs in mono. Here mono carries the tagline, the overview facts, dates, and file metadata. Paragraphs use Funnel Sans, because the case studies are long and the brief asks for no hard monospace.

To use the real fonts later, buy a web license, put the `.woff2` files in the repo, and swap the three calls in `src/app/layout.tsx` for `next/font/local`.

### Type scale

| Class | Size | Font, weight, and tracking |
|---|---|---|
| `.title-page` | 24 px, 30/36 px from `sm` | Funnel Display 400, 0 |
| `.title-section` | 24/32 px, 30/36 px from `sm` | Funnel Display 400, 0 |
| `.title-item` | 16 px | Funnel Display 500, 0 |
| `.body` | 17 px, line height 28 px, max 68ch, `--fg`. Funnel Sans has a lower x-height (0.50) than Geist (0.53), so 17 px reads like the 16 px of chanhdai.com | Funnel Sans 400 |
| `.body-sm` | 16 px, line height 24 px, max 68ch, `--fg-secondary` | Funnel Sans 400 |
| `.meta` | 13 px, 14 px from `sm` | Funnel Sans 400 |
| `.meta-mono` | 12 px | Geist Mono 400, -0.04em. Dates, counts, and codes |
| overview facts, periods | 14 px | Geist Mono 400, -0.05em and -0.04em |

### Shape and space

- Radius: 2 px graph cell, 4 px key cap, 6 px chip, tag, and button, 8 px dialog, full for the avatar.
- Column: `max-w-3xl` (768 px) with `border-x border-edge`. Side padding is 16 px everywhere, so all text shares one left edge.
- Header 56 px. Separator 32 px. Cover 160 px, 192 px from `sm`.

---

## 5. Line system

1. `src/app/layout.tsx` wraps the page in `hatch overflow-x-clip`. This is the only hatch on the site. `100vw` includes the scrollbar, so without the clip Windows would scroll sideways.
2. Header, content, and footer sit in the 768 px column with `border-x border-edge`. The column has no background of its own: every panel in it sets `bg-bg`. A new panel without `bg-bg` would put its text on the hatch.
3. `screen-line-before` and `screen-line-after` draw a solid 1 px rule across the viewport from inside the column.
4. `<PanelSeparator />` is a 32 px gap with both rules and no background, so the page hatch shows through. One layer means the strokes always line up between the side rails and the separators.
5. The tile is 14 x 14 px at 315 degrees with a 1 px stroke. That puts the strokes 9.9 px apart, as in `15:1030`. The 10 px tile of the brief would give 7.1 px. Under 768 px there are no side rails, as in the reference.
6. Full-width rules mark panels. Rules inside the column (`divide-edge`, `SubSection`) mark parts of one panel. Entries of Experience and Education are the exception: their rules cross the viewport, as in `1:5030`.

---

### Experience and Education entries

`src/components/shell/entry.tsx` draws both sections. `experience-section.tsx` and `education-section.tsx` only pass data.

- Icon box 28 px, radius 6 px. Text starts 40 px from the padding edge.
- The whole header is one button with `aria-expanded`. An entry without details has no button and no fold icon.
- Chips are always visible. Only the details fold away. Experience starts open, because its results are what a recruiter scans for.
- The connector is two CSS parts: a line beside the header and details, and an elbow beside the chips. It follows the details as they open and measures nothing.
- Without JavaScript, on paper, or when the scripts never arrive, all details are visible.

---

## 6. Deliberate differences

| Difference | Reason |
|---|---|
| Metadata is `#9f9fa9`, not zinc-500 `#71717a` | zinc-500 is 4.12:1 on `--bg`, below WCAG AA. `#9f9fa9` is the muted text of chanhdai.com |
| `--edge` is solid, not `rgba()` | translucent lines add up to brighter dots where they cross |
| No numbers in the stack, stack chips in the text font | mono stays with the clock, key caps, dates, coursework chips, and small metadata |
| The hero tagline is in the text font | same rule. Both references set it in mono |
| The tree connector ends at the **first** chip row, with a 6 px corner | brief. The reference runs to the last row with a square corner |
| Education chips have a 5 px radius and 8 px side padding | brief. The reference has square chips with 6 px |
| The hatch also fills the full height of both side rails | brief. The reference only has it in the separator bands |
| Strokes run at 315 degrees, 1 px | brief. The reference uses 45 degrees, 2 px, at 30% opacity |
| The cover is a panel of polka dots (1 px, 10 px apart, as on rhythmdoshi.xyz) with the availability line | the isometric drawing in `1:1258` is that owner's identity |
| Project rows use `px-4 py-4 sm:py-5`, not `sm:p-5` | 20 px would break the shared left edge at 16 px |

---

## 7. One-line reasons (antislop R-31)

Design read: personal portfolio for internship recruiters and engineers, in a quiet hairline-architecture language. Dial: **ENERGY 2 / RHYTHM 2 / MOTION 3**. The folders are the one loud moment.

- **Hatch and hairlines (R-07):** the hatch is everything that is not content. No text ever sits on it.
- **Funnel Display, Funnel Sans, Geist Mono (R-06):** owner decision to follow `15:1030`, chosen by measurement (section 4).
- **Zinc with one emerald accent (R-01, R-29):** green appears only on real states: open for internship, project is live.
- **Dark default with a working light theme (R-21):** technical audience and owner preference.
- **Lucide icons (R-04):** only where the icon names the fact (place, time, mail, study) or an action.
- **Arrows (R-08):** `↗` leaves the page, `→` opens a detail page. Buttons that do neither have none.
- **Blur (R-10):** the sticky header, and 2px behind the command palette so the page recedes.
- **Two folders (R-14):** nine projects and three certificates took most of the page. Closed, they take one screen row, and both kinds stay one click away.
- **A window for the files:** the list needs the full width for its columns, and closing it returns to the same place on the page.

---

## 8. Motion (Phase R2)

Dial: **MOTION 3**. Only `motion/react` and CSS. Components are in `src/components/motion/`.

| Motion | Purpose |
|---|---|
| Header progress line, `Section · %` pill, sliding underline | where the reader is. From 1100px the pill hangs in the left rail, because the column has no room for it. Below that it shows the percent only |
| Cover text leans toward the mouse (16 px, 10 px), light 6% behind it, a new line every 4 s, drift 20 px and dim to 0.4 on scroll | the one authored moment, on the cover |
| Section rise, rule draw-in, separator crosshairs | marks the start of a panel |
| Row and chip stagger, hover nudges | a list reads as a list, a row reads as clickable |
| Entry details fold open, 240 ms, the fold icon swaps | the connector grows with them, so the chips keep their place in the tree |
| Tree line draws in 450 ms, then the chips, 25 ms apart | shows which courses hang from the degree |
| Heatmap wave, under 550 ms | weeks read left to right, as time does. A day shows its count at once on hover or tap |

Reduced motion: `MotionConfig reducedMotion="user"` stops transform and layout animations. It does not cover motion values bound to `style`, so those components check `usePrefersReducedMotion`. Nor does it cover an animated `transform` string, used where the compositor should do the work: the reduced motion block in `globals.css` stops those on `[data-reveal]`. CSS motion is stopped by the global rule in `globals.css`.

---

## 9. Folders and file explorer

| Part | File |
|---|---|
| Two closed folders | `src/components/explorer/interactive-folder-card.tsx` |
| Window: path, search, sort, filter, view switch, status bar | `src/components/explorer/portfolio-explorer.tsx` |
| `Details` table and `Icons` grid | `src/components/explorer/explorer-views.tsx` |
| Preview panel | `src/components/explorer/explorer-preview.tsx` |
| Open state and links to a folder | `src/components/explorer/folder-link.tsx` |
| Sorting, search, date parsing, with tests | `src/lib/explorer.ts` |
| Rows, built from `projects.ts` | `src/data/archive.ts` |
| Pictures | `src/data/media.ts`, `src/images/README.md` |

- **Open state is the URL hash:** `/#folder-projects` and `/#folder-certificates`. Back closes the window, and Back from a case study reopens it. To open a folder from code, call `openFolder`.
- **Native `<dialog>`:** the browser gives the focus trap, `Esc`, and focus return. `⌘K` closes the window first, because a modal dialog makes the rest of the page inert.
- **Window:** `max-w-4xl` (896 px). `Icons` shows 2 columns, 3 from 512 px of list width.
- **Columns follow the width of the list**, not the viewport, so they also drop out next to an open preview. Status and Date need 512 px, Type and Stack need 840 px.
- **Folder motion:** hover or keyboard focus tips the front lip (`rotateX -16deg`) and fans the three pictures out on one spring (340 / 24 / 0.8). Poses are in `CARDS`. Touch screens show a still peek. Reduced motion keeps the folder shut.
- **Window motion:** `AnimatePresence` scales the window in and out in 0.22s. The `<dialog>` is a clear full-screen stage and closes only after the exit. A view, folder, or file change fades in 0.18s, and `explorer-view-indicator` slides between the view buttons.
- **Without scripts** the project list shows on the page.
