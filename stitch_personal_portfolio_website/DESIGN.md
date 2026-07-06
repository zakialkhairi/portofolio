---
name: Synthetic Noir
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c8'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c6c6c7'
  primary: '#ffffff'
  on-primary: '#2f3131'
  primary-container: '#e2e2e2'
  on-primary-container: '#636565'
  inverse-primary: '#5d5f5f'
  secondary: '#c8c6c5'
  on-secondary: '#303030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#ffffff'
  on-tertiary: '#002e6a'
  tertiary-container: '#d8e2ff'
  on-tertiary-container: '#0060ce'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c7'
  on-primary-fixed: '#1a1c1c'
  on-primary-fixed-variant: '#454747'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1b1b1c'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#d8e2ff'
  tertiary-fixed-dim: '#adc6ff'
  on-tertiary-fixed: '#001a42'
  on-tertiary-fixed-variant: '#004395'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.1em
  code:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.6'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  stack-xs: 4px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  stack-xl: 64px
---

## Brand & Style

This design system embodies a "Synthetic Noir" aesthetic—a fusion of cinematic darkness and technical precision. It is designed for developers, technical founders, and high-end SaaS platforms that value clarity, depth, and a touch of late-night digital mystery.

The visual style is **Corporate Modern with a Minimalist/Technical edge**. It prioritizes extreme legibility and structured information density. Key characteristics include:
- **Atmospheric Depth:** Layers are defined by varying levels of dark-grey luminosity rather than pure black, creating a sense of infinite digital space.
- **Precision Engineering:** Subtle 1px grid overlays and hairline borders suggest a CAD-like or IDE-inspired environment.
- **Glassmorphism:** Strategic use of background blurs on floating elements (modals, nav bars) to maintain context while providing focus.
- **Functional Sophistication:** A blend of high-end Swiss typography (Inter) and developer-centric monospace (JetBrains Mono) creates an "engineered" yet premium feel.

## Colors

The palette is rooted in a monochromatic spectrum to maximize focus and minimize visual noise. 

- **Backgrounds:** The base layer uses a deep charcoal (#0A0A0A). Sub-layers and card surfaces use subtle elevations of grey (#141414, #1E1E1E).
- **Primary:** Pure White (#FFFFFF) is reserved for high-priority text and primary iconography to ensure maximum contrast against dark backgrounds.
- **Secondary:** Mid-range greys (#737373, #A3A3A3) handle secondary information and meta-data.
- **Accents:** A technical "Electric Blue" (#3B82F6) is used sparingly for interactive states, links, and status indicators.
- **Semantic:** Success (Emerald), Warning (Amber), and Error (Rose) use desaturated tones to remain harmonious with the dark aesthetic.

## Typography

Typography is the backbone of this design system. It uses a dual-font approach:

1.  **Inter:** Used for all UI headings and body copy. It provides a clean, neutral, and highly readable canvas. Tighten letter-spacing on larger headings to achieve the "editorial" look seen in the references.
2.  **JetBrains Mono:** Used for tech tags, code snippets, metadata labels, and secondary buttons. This font should always be set in uppercase for labels to reinforce the "instrumentation" feel.

Ensure a vertical rhythm is maintained by adhering strictly to the defined line heights. Mobile typography should scale down headlines by approximately 20% while keeping body text at 16px for accessibility.

## Layout & Spacing

This design system utilizes a **Fixed Grid** model on desktop and a **Fluid** model on mobile.

- **Desktop:** A 12-column grid centered in a 1200px container. Elements should align to the grid lines. 
- **The "Grid Pattern":** A subtle, semi-transparent 32px square grid pattern is used as a background element in large whitespace areas (like hero sections) to provide texture and a sense of "underlying structure."
- **Refined Spacing:** Use generous padding (stack-xl) between major sections to allow the content to breathe. Cards should use consistent internal padding of 24px or 32px.
- **Breakpoints:**
    - Desktop: 1024px+ (12 columns)
    - Tablet: 768px - 1023px (8 columns, 24px margins)
    - Mobile: <767px (4 columns, 16px margins)

## Elevation & Depth

Depth is achieved through **Tonal Layers** and **Glassmorphism**, avoiding traditional heavy drop shadows.

- **Surface Levels:**
    - **Level 0 (Background):** #0A0A0A.
    - **Level 1 (Card/Container):** #141414 with a subtle 1px border (#262626).
    - **Level 2 (Hover/Active):** #1E1E1E.
- **Glass Effects:** Navigation bars and dropdown menus should use a background color of `rgba(10, 10, 10, 0.7)` with a `backdrop-filter: blur(12px)`.
- **Borders:** Instead of shadows, use 1px solid borders. For interactive elements, use a "glow" border effect on hover by increasing the border brightness or adding a very faint outer glow (2px blur) in the accent color.

## Shapes

The shape language is "Sharp-Technical." 

- **Primary Radius:** A consistent **4px (0.25rem)** radius is used for cards, buttons, and input fields. This provides just enough softness to feel modern while maintaining a disciplined, professional edge.
- **Tags/Chips:** Can use a slightly more rounded 8px radius or remain 4px for consistency.
- **Icons:** Use linear, 2px stroke icons with square terminals to match the font geometry.

## Components

- **Buttons:** 
    - *Primary:* Solid White background with black Inter Medium text. No border.
    - *Secondary:* Ghost style with 1px white border (20% opacity) and white text. 
    - *Tertiary:* JetBrains Mono text, uppercase, with a small leading icon and no background.
- **Cards:** Background #141414, 1px border #262626. For "Project Cards," images should have a 4px corner radius and a subtle dimming overlay that clears on hover.
- **Tech Tags:** Small, rectangular containers using JetBrains Mono (label-sm). Use a dark grey background (#1E1E1E) with a subtle #333 border.
- **Input Fields:** Darker than the card surface (#0F0F0F), 1px border. Focus state changes border to white or the primary accent blue.
- **Lists:** Use subtle 1px horizontal dividers (#1A1A1A). List items should have a hover state that slightly lightens the background.
- **Subtle Grid:** A background utility class that applies a repeating 32x32px linear-gradient grid in #1A1A1A at 30% opacity.