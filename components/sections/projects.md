# Project

> Inherits every design token, motion rule, and anti-pattern from `AGENTS.md`. This file covers Project-specific content and layout only. Source data: `components/reference/Muhammad_Zaki_Al_Khairi_CV_EN.md`.

## Purpose
The most content-dense, highest-effort section on the page — this is what a recruiter actually came to see, and the one place a card layout is justified over a plain list.

## Content
All five, most recent first, each tagged by type so web/embedded/hardware/game reads as range rather than clutter:

| Project | Year | Type | Stack | Summary |
|---|---|---|---|---|
| Applytics | 2026 | Web | Next.js, Express.js, PostgreSQL, Redis | Full-stack job application tracker — multi-stage status tracking, analytics dashboard, JWT auth, deployed on a VPS behind Nginx + Cloudflare Tunnel. |
| Smart Door Lock — Multi-Mode Access | 2026 | Embedded | AVR Assembly | Arduino-based smart lock with password access and timer-based lockout, built on direct register manipulation — no abstraction libraries. |
| Is There Anyone? | 2025 | Game | Java, OOP | 2D top-down horror escape game with mission progression and a multi-state game loop. |
| 16-Channel Parallel Sorting Network | 2025 | Hardware | VHDL | FPGA hardware sorter using a Bitonic Sort architecture — 16 inputs sorted in parallel with deterministic, fixed-latency throughput. |
| FAST — Flood Alert System | 2024 | Hardware | 555 Timer, HC-SR04, Proteus | Real-time flood early-warning circuit — ultrasonic level sensing, threshold comparison, LED/buzzer alerts, 7-segment event counter. |

Data shape (see `AGENTS.md` §7 for the full `Project` interface): each card needs `title`, `year`, `type`, `stack[]`, `summary`, and optional `github` / `live` links — none of the five have a live demo link yet, so render that button conditionally rather than as a dead link.

## Layout
Card grid: 1 column on mobile, 2 on desktop (not 3 — 5 items across 3 columns leaves an awkward gap; 2 columns gives clean rows with the fifth card left-aligned alone in the last row, which is fine — don't invent a 6th placeholder card to fill it).

Each card: type badge (top) → title → stack row (mono, small) → summary (2–3 lines) → GitHub link if available. Keep all four type badges (Web/Embedded/Hardware/Game) in the same single `--color-signal` accent — differentiate by label text, not by inventing three more hues (`AGENTS.md` §3.1: one accent color, period).

## Interaction
Cards get a hover lift — `translateY(-4px)` plus a slightly stronger border, `duration-fast`. This is the one section where a more noticeable hover is earned, since these are the actual product being shown. Scroll-reveal staggers card-by-card at ~80ms apart as the grid enters view.

## Reference
harshitparmar.in's project cards: a consistent template of tech-tag row + status/type badge + GitHub/live links, repeated for every project. Apply that same template five times here, restyled in this project's tokens.