# Navbar & Footer

> Inherits every design token, motion rule, and anti-pattern from `AGENTS.md`. This file covers persistent layout chrome only — the parts of the page that exist outside the six scrolling sections. Source data: `components/reference/Muhammad_Zaki_Al_Khairi_CV_EN.md`.

## Purpose
The only two elements visible regardless of scroll position. Nav gets someone to any section in one click; footer closes the page without introducing new content.

## Content

**Navbar**
- Mark: `MZA` (mono, small) — links back to the top of Hero.
- Anchor links, in this order: About · Connect · Education · Stack · Project · Certificate.
- CTA, right-aligned: `Download CV`.
- Position indicator (mono, e.g. `03 / 06`): shows which section is currently in view — a small, functional nod to the schematic-grid identity from `AGENTS.md` §3.3, not decoration.

**Footer**
- Closing line: `© 2026 Muhammad Zaki Al Khairi`
- Same three channels as Connect (email, GitHub, LinkedIn) repeated as a lighter icon row — footer isn't the place to reintroduce location or the CTA.
- `Back to top` link.
- Optional mono caption: `Built with Next.js, deployed on Vercel` — small, muted, bottom corner.

## Layout
- Navbar is fixed/sticky at the top. Transparent over the Hero, then gains a solid `--color-paper` background plus a hairline bottom border (`--color-line`) once scrolled past it — standard pattern in this genre, avoids a nav fighting the hero for attention on load.
- Only 6 links — don't build a hamburger/drawer for that; let them sit in a single row and wrap or scroll horizontally on narrow mobile widths. A drawer is more component for less content than this needs.
- Footer: simple flex row — mark/copyright on the leading edge, icon row + Back to top on the trailing edge, stacking centered on mobile. Sits below Certificate with the same vertical rhythm as every other section boundary.

## Interaction
- Active section link gets a `--color-signal` underline that slides between links as the page scrolls — a "current position" indicator, not a hover gimmick (`duration-fast`).
- Navbar's transparent-to-solid background transition tracks scroll position smoothly, not a hard jump at a fixed scroll-Y value.
- Footer uses the standard scroll-reveal only — it's the outro, same treatment as Certificate.

## Reference
harshitparmar.in's nav: flat, three or four links, no clutter. Borrow that flatness — skip chanhdai.com's command-palette (⌘K) navigation, it's more surface area than a six-section single-page site needs.