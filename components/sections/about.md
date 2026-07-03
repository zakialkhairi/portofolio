# About (Hero + About)

> Inherits every design token, motion rule, and anti-pattern from `AGENTS.md`. This file covers Hero+About content and layout only — the two render as one visual block per `AGENTS.md` §5, so `hero.md` can be retired or kept as a pointer to this file. Source data: `components/reference/Muhammad_Zaki_Al_Khairi_CV_EN.md`.

## Purpose
The first thing anyone sees. No photo, no illustration — name, role, and one paragraph have to carry the entire first impression and establish range (web + embedded + networking) in a single read.

## Content

**Hero block**
- Name: `Muhammad Zaki Al Khairi` — set in Eixample Villa, the only place that font appears on the page.
- Role line: `Computer Engineering Student`
- Location tag (small, mono, muted): `Jakarta Selatan, Indonesia`
- CTA row: `Download CV` (links to the CV PDF) · `View GitHub` (→ github.com/zakialkhairi)

**About block**
- Bio paragraph: "Computer Engineering student at Universitas Indonesia, focused on full-stack web development, data management, and AI integration. Builds with Next.js, TypeScript, PostgreSQL, and Redis, with a working knowledge of computer networking and network management. Interested in intelligent, data-driven applications that bridge software engineering and AI."
- Optional closing line (condensed from the CV's Experience entry): "Also leads event operations and policy research for IME FTUI, coordinating a 50+ person discussion forum end-to-end." Drop this line if you'd rather keep About to a single paragraph.

## Layout
- Hero gets generous top padding — not a forced `100vh`, but enough that the name is the first and largest thing in view.
- Name is the largest type on the entire page (see `AGENTS.md` §4.2 hero-name scale). Role line sits directly beneath it in Geist Sans, noticeably smaller.
- A hairline rule separates the CTA row from the About paragraph below it.
- About paragraph runs narrower than the page's full width — cap it around 60–70 characters per line even on wide viewports, for readability.

## Interaction
This is the one section that earns the full orchestrated entrance (`duration-hero`, `AGENTS.md` §4.4): name → role line → CTA row, each staggered ~60ms behind the last. Every other section uses the plainer scroll-triggered reveal — don't repeat this sequence anywhere else, it should read as a one-time opening move.

## Reference
harshitparmar.in and kaizakin.site both open with text only — no photo, no gradient, no illustration — before anything else loads. Hold onto that restraint here; it's the single biggest thing separating this genre from a generic template hero.