# Stack

> Inherits every design token, motion rule, and anti-pattern from `AGENTS.md`. This file covers Stack-specific content and layout only. Source data: `components/reference/Muhammad_Zaki_Al_Khairi_CV_EN.md`.

## Purpose
Show breadth across languages, frameworks, infra, and tools — without resorting to invented proficiency percentages the CV doesn't support.

## Content

**01 · Languages** — Python, C, C++, Java, TypeScript, JavaScript, SQL, AVR Assembly, VHDL
**02 · Frameworks & Libraries** — Next.js, Express.js, React
**03 · Databases & Infrastructure** — PostgreSQL, Redis, Supabase, Neon
**04 · Tools & Platforms** — Git, GitHub, Nginx, Cloudflare, Postman, Proteus, Arduino IDE, VS Code, IntelliJ IDEA, Cisco Packet Tracer, Linux Ubuntu

## Layout
Each group gets a numbered mono-font eyebrow label (`01 · LANGUAGES`, etc. — a legitimate use of the numbered-eyebrow device per `AGENTS.md` §3.2, since these are your own fixed, ordered categories) followed by a wrapped row of pill/tag components. No progress bars, no percentage fills, no star ratings — a tag is either listed or it isn't.

## Interaction
Tags get a subtle hover on desktop only — border shifts to `--color-signal` (`duration-fast`), no hover state needed for touch. Reveal each *group* as it enters the viewport (stagger ~80ms group-to-group); don't stagger individual tags within a group — animating ~30 tags one-by-one is noise, not polish.

## Reference
portfolio.fuyuki-connect.net's numbered skill categories — borrow the numbering and grouping instinct. Skip its 1–5 level bar per tool; the CV gives no proficiency metric, so tags without invented numbers read more honest (`AGENTS.md` §3.2).