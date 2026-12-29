# Connect

> Inherits every design token, motion rule, and anti-pattern from `AGENTS.md`. This file covers Connect-specific content and layout only. Source data: `components/reference/Muhammad_Zaki_Al_Khairi_CV_EN.md`.

## Purpose
Give a way to reach out and a way to verify credibility, without turning the page into a lead-gen form or over-exposing personal contact info.

## Content

| Channel | Value | Show? |
|---|---|---|
| Email | zakialkhairi16@gmail.com | Yes |
| GitHub | github.com/zakialkhairi | Yes |
| LinkedIn | linkedin.com/in/zakialkhairi | Yes |
| Location | Jakarta Selatan, Indonesia | Yes (city-level only) |
| Phone | (not stored in this repo) | **No** — share it only in direct applications |

The CV's own "Portfolio" field (`zakialkhairi.vercel.app`) is this site — don't render a link back to itself.

## Layout
Not a contact form — a static site has nowhere to send form submissions without extra backend infra that isn't in scope here. Render as a row of link items (icon + label), wrapping to two columns on mobile. No input fields, no submit button.

## Interaction
Standard `duration-fast` hover only: icon nudges `translateX(2px)` and the label shifts to `--color-signal`. Nothing more elaborate — this section is a utility, not a moment.

## Reference
kaizakin.site and portfolio.fuyuki-connect.net both treat "connect" as a flat link list, not a form. Same instinct applies here.