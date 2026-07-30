---
name: Obsidian Prime
colors:
  surface: '#141313'
  surface-dim: '#141313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2b2a2a'
  surface-container-highest: '#353434'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c9c6c5'
  primary: '#c9c6c5'
  on-primary: '#313030'
  primary-container: '#050505'
  on-primary-container: '#797777'
  inverse-primary: '#5f5e5e'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#c8c6c5'
  on-tertiary: '#303030'
  tertiary-container: '#050505'
  on-tertiary-container: '#787777'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c9c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e4e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#474746'
  background: '#141313'
  on-background: '#e5e2e1'
  surface-variant: '#353434'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0em
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
  code-sm:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 80px
  container-max: 1440px
  gutter: 24px
---

## Brand & Style

The design system is engineered for the high-end PropTech market, targeting discerning investors, developers, and luxury real estate professionals. The brand personality is authoritative, precise, and understated, evoking the feeling of a private gallery or a premium architectural firm.

The design style is a blend of **Minimalism** and **Architectural Structuredness**. It avoids decorative flourishes in favor of structural integrity, utilizing a strict monochromatic palette to allow property imagery and data to remain the focal point. Success is measured by "quiet luxury"—where the interface feels expensive not through gold or glitter, but through perfect alignment, ample whitespace, and razor-sharp typography.

## Colors

This design system utilizes a "Deep Dark" foundation to create a sense of infinite depth and exclusivity. 

- **Base Layer:** The primary `#050505` is used for the main canvas.
- **Surface Layers:** `#1A1A1A` and `#262626` are used for containers, cards, and navigation elements to create subtle hierarchical separation without relying on shadows.
- **Accents:** Muted steel blue (`#94A3B8`) is reserved strictly for interactive affordances, active states, and critical data highlights. 
- **Typography:** High-contrast white is used for primary headings, while muted zinc/greys are used for secondary information to maintain a clear visual rhythm.

## Typography

The typography system relies on **Hanken Grotesk** for its geometric clarity and modern technical feel. 

- **Headlines:** Use tight letter-spacing and heavy weights to create a "locked-in" architectural feel. 
- **Labels:** Small-scale labels should always be uppercase with increased tracking (letter-spacing) to ensure legibility and a premium "blueprint" aesthetic.
- **Body:** Maintain generous line heights (1.5x+) for long-form data or property descriptions to ensure the dark background doesn't fatigue the eye.
- **Hierarchy:** Contrast is achieved primarily through weight and case changes rather than varying font families.

## Layout & Spacing

The layout philosophy follows a **Fixed-Fluid Hybrid Grid**. Content is housed within a max-width container of 1440px for desktop, centered with wide margins to emphasize exclusivity.

- **Grid:** Use a 12-column grid for desktop and a 4-column grid for mobile.
- **Rhythm:** A 4px baseline shift is used. All margins and paddings must be multiples of 8px (sm, md, lg, xl).
- **Whitespace:** Use "intentional voids." Larger gaps (`xxl`) between sections are encouraged to separate property listings and high-level analytics, mirroring the spaciousness of luxury real estate.
- **Mobile:** Margins shrink to 16px, and multi-column grids collapse into a single-column vertical stack with 24px internal gutters.

## Elevation & Depth

This design system rejects traditional "fuzzy" shadows. Instead, it uses **Tonal Layering** and **Micro-Borders** to communicate depth.

- **Layering:** Elements at "higher" elevations use lighter background hex codes (moving from `#050505` to `#1A1A1A` and finally `#262626`).
- **Borders:** Define surfaces using 1px solid borders. Use `#262626` for subtle separation and the accent steel blue at 20% opacity for interactive elements.
- **Inner Glows:** For primary buttons or active cards, a subtle top-edge highlight (1px inner shadow, white at 10% opacity) simulates architectural lighting hitting a sharp edge.

## Shapes

The shape language is "Soft-Geometric." We avoid perfectly sharp corners to prevent the UI from feeling hostile, but we avoid high-radius "bubbly" corners to maintain a professional, high-end tone.

- **Base Radius:** 4px (Soft) for buttons, inputs, and small widgets.
- **Large Radius:** 8px for cards and image containers.
- **Interactive:** State changes should be reflected through color and border intensity rather than shape morphing.

## Components

- **Buttons:** Primary buttons are solid white with black text for maximum contrast. Secondary buttons are ghost-style with a `#262626` border and white text.
- **Input Fields:** Use the `#1A1A1A` surface with a 1px border. Focus states transition the border to the muted steel blue accent.
- **Cards:** Cards do not have shadows. They are defined by a `#1A1A1A` background and a 1px `#262626` border. 
- **Chips/Badges:** Small, rectangular with a 2px radius. Use the `label-caps` typography style.
- **Lists:** Separated by 1px horizontal rules using `#1A1A1A`. Hover states for list items should use a subtle background shift to `#1A1A1A`.
- **Data Visualizations:** Use the muted steel blue as the primary data color, supported by a secondary palette of desaturated slate and cool greys. Avoid "traffic light" colors (red/green) unless indicating critical financial loss/gain.
