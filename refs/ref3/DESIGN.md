---
name: Lithe Fit Nest
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#cecece'
  on-tertiary: '#2f3131'
  tertiary-container: '#b2b3b3'
  on-tertiary-container: '#434546'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 80px
    fontWeight: '700'
    lineHeight: 90px
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 52px
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 32px
  margin-desktop: 80px
  margin-mobile: 24px
  section-gap: 160px
---

## Brand & Style
The design system embodies a "Digital Luxury" aesthetic, merging the precision of high-end sports engineering with the editorial elegance of luxury fashion. It is designed for an elite clientele who value performance as a form of art.

The visual style is a sophisticated blend of **Minimalism** and **Glassmorphism**. It utilizes expansive black-on-black layering to create a sense of infinite depth, punctuated by metallic gold accents that signify exclusivity and achievement. The interface should feel like a premium physical space: quiet, powerful, and impeccably curated. Every interaction must feel intentional, utilizing high-contrast visuals and generous whitespace to guide the user toward high-value conversion points.

## Colors
The palette is rooted in an "Obsidian & Gold" theme. 

- **Primary (Gold):** Used sparingly for calls-to-action, high-level status indicators, and premium iconography. It represents the "trophy" element of the brand.
- **Backgrounds:** Pure Black (#000000) is the canvas. Use Deep Obsidian (#121212) for primary containers to create subtle contrast.
- **Glass Effects:** Semi-transparent layers of grey and gold tints are used to create the signature glassmorphic cards.
- **Functional Colors:** Use muted versions of standard status colors (Success, Error) to avoid breaking the luxury immersion; prioritize typography and iconography over loud background fills for alerts.

## Typography
Typography is used as a primary design element rather than just a medium for information. 

- **Headlines:** Montserrat provides a bold, geometric, and architectural feel. Large display text should use tight tracking and heavy weights to command attention.
- **Body:** Hanken Grotesk offers a clean, contemporary feel that ensures readability in low-light (dark mode) environments.
- **Labels:** Space Grotesk is used for technical data (metrics, timers, specs) to provide a subtle "performance-tech" edge.
- **Editorial Flourish:** Always ensure a high ratio of "empty" space around large headlines to maintain the Awwwards-inspired editorial look.

## Layout & Spacing
This design system utilizes an **Asymmetric Editorial Grid**. While it respects a 12-column foundation for consistency, elements should frequently "break" the grid or be offset to create visual tension and interest.

- **Whitespace:** Use aggressive vertical spacing (Section Gaps) to allow the high-end imagery and typography to breathe.
- **Desktop:** 12-column grid with wide margins (80px) to center-focus the content.
- **Mobile:** Single column with 24px side margins. Horizontal swiping cards (carousels) should be used for data-heavy sections to maintain a clean vertical profile.
- **Alignment:** Mix center-aligned hero typography with left-aligned body copy to achieve a modern, boutique look.

## Elevation & Depth
Depth is created through **Glassmorphism** and **Tonal Layering** rather than traditional drop shadows.

- **Surfaces:** Use a 5-10% white or gold opacity fill on background layers with a 20px-40px backdrop blur.
- **Borders:** Every card or elevated element should have a 1px "inner-glow" border. On the top and left, use a 20% white stroke; on the bottom and right, use a 10% white stroke to simulate a light source.
- **Gold Accents:** Use a subtle "Gold Rim" (1px #D4AF37 at 30% opacity) for high-priority cards or "Premium" features.
- **Shadows:** If used, they must be extremely diffused (60px-80px blur) and tinted with a hint of gold (#D4AF37 at 5% opacity) to create an ambient "glow" rather than a hard shadow.

## Shapes
The shape language is "Sophisticated Softness." 

- **Primary Radius:** 0.5rem (8px) for small elements like inputs and buttons.
- **Card Radius:** 1rem (16px) to 1.5rem (24px) for major sections.
- **Interactive Elements:** Buttons should use a refined "Soft-Square" look or a full Pill-shape specifically for "Join Now" or "Book" actions to differentiate them from functional UI.
- **Imagery:** Media should always feature slightly rounded corners to match the UI, reinforcing the integrated, "contained" luxury feel.

## Components
- **Buttons:** 
    - *Primary:* Solid Gold (#D4AF37) with black text. No shadow, but a subtle outer gold glow on hover.
    - *Secondary:* Transparent with a 1px Gold border.
- **Glass Cards:** The signature component. High backdrop blur (30px+), 1px stroke (white at 10%), and white text.
- **Inputs:** Underlined or subtle dark-grey fills (#1A1A1A). On focus, the bottom border transitions to Gold.
- **Chips/Badges:** Small, all-caps labels using Space Grotesk. Use "Gold Tint" (Gold text on 10% Gold background) for "Elite" or "Pro" levels.
- **Lists:** High-contrast separators (1px #333). Large list items with significant vertical padding (24px+) to maintain the premium feel.
- **Data Visualizations:** Use thin, elegant lines in Gold or White. Avoid heavy fills; prefer outlines and glowing points to represent fitness progress or metrics.