---
name: AfriWear
colors:
  surface: '#fff8f6'
  surface-dim: '#fad2be'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff1eb'
  surface-container: '#ffeae0'
  surface-container-high: '#ffe2d5'
  surface-container-highest: '#ffdbca'
  on-surface: '#2b160a'
  on-surface-variant: '#59413a'
  inverse-surface: '#432b1d'
  inverse-on-surface: '#ffede5'
  outline: '#8d7168'
  outline-variant: '#e1bfb5'
  surface-tint: '#aa3600'
  primary: '#9b3100'
  on-primary: '#ffffff'
  primary-container: '#c1440e'
  on-primary-container: '#ffeee9'
  inverse-primary: '#ffb59c'
  secondary: '#835400'
  on-secondary: '#ffffff'
  secondary-container: '#feb64e'
  on-secondary-container: '#714800'
  tertiary: '#4c5a38'
  on-tertiary: '#ffffff'
  tertiary-container: '#64734e'
  on-tertiary-container: '#e7f8ca'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbcf'
  primary-fixed-dim: '#ffb59c'
  on-primary-fixed: '#390c00'
  on-primary-fixed-variant: '#822800'
  secondary-fixed: '#ffddb5'
  secondary-fixed-dim: '#ffb956'
  on-secondary-fixed: '#2a1800'
  on-secondary-fixed-variant: '#643f00'
  tertiary-fixed: '#d8e9bc'
  tertiary-fixed-dim: '#bccda1'
  on-tertiary-fixed: '#131f04'
  on-tertiary-fixed-variant: '#3d4b2a'
  background: '#fff8f6'
  on-background: '#2b160a'
  surface-variant: '#ffdbca'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 56px
    fontWeight: '600'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.01em
  display-md:
    fontFamily: Playfair Display
    fontSize: 44px
    fontWeight: '500'
    lineHeight: 52px
    letterSpacing: -0.01em
  display-md-mobile:
    fontFamily: Playfair Display
    fontSize: 30px
    fontWeight: '500'
    lineHeight: 38px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 26px
    fontWeight: '500'
    lineHeight: 34px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.04em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.06em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.08em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.75rem
  space-xl: 3rem
---

## Brand & Style

This design system embodies modern African luxury fashion: rooted in artisanal heritage yet engineered for a global, contemporary marketplace. It reconciles high-fashion editorial restraint with the expressive, tactile warmth of African craftsmanship.

The visual language bridges architectural modernism and organic tradition:
- **Atmosphere:** Sun-drenched, sophisticated, grounded, and unapologetically premium.
- **Editorial Presence:** Generous negative space balances saturated textile photography and sculptural silhouettes.
- **Stylistic Fusion:** High-end editorial typography meets soft organic geometries, enriched with signature micro-details such as woven multi-color divider lines reminiscent of traditional Kente warp and weft.
- **Audience Feel:** Discerning global patrons of luxury, conscious culture enthusiasts, and contemporary tastemakers seeking provenance, authenticity, and bespoke craftsmanship.

## Colors

The palette draws directly from earth pigments, sunlit brass, and raw botanical tones:

- **Primary (`#C1440E` Terracotta):** The foundational brand color for primary call-to-actions, hero highlights, and interactive states. Interactive hover state descends into rich baked earth (`#9A3412`).
- **Secondary / Accent (`#E8A33D` Gold):** Evokes hand-cast bronze and artisanal jewelry. Used for badges, price highlights, curated tags, and focal ratings.
- **Tertiary Accent (`#5C6B47` Olive):** Adds botanical depth and organic equilibrium. Ideal for sustainability tags, artisan provenance callouts, and secondary indicators.
- **Deep Neutral (`#3B2417` Espresso & `#2A1A10` Midnight Espresso):** Anchors headlines, primary text, and dark structural canvas surfaces. Replaces harsh blacks with rich roasted depth.
- **Light Canvas (`#FBF3E4` Sand & `#F7EAD3` Sunlit Sand Card):** Soft, unbleached linen tones providing warm high-end contrast without clinical glare.

### Micro-Accent Pattern: The Woven Accent
Where traditional dividers appear, use a 4-color micro-stripe or subtle gradient blend containing Terracotta (`#C1440E`), Gold (`#E8A33D`), Olive (`#5C6B47`), and Espresso (`#3B2417`) at a height of 2px to 3px.

## Typography

Typography balances dramatic editorial high-fashion with crisp, modern e-commerce utility:

- **Editorial Headings (`Playfair Display`):** Reserved for luxury brand statements, lookbook headings, and collection titles. Its sharp serifs and high contrast evoke traditional print magazine covers.
- **Interface & Text (`Plus Jakarta Sans`):** Provides warm, rounded, geometric legibility across mobile displays, specifications, metadata, and buttons.
- **Styling Rules:**
  - Headings should use tight line-heights to emphasize editorial grandeur.
  - Price tags, category markers, and utility chips use `label-md` or `label-sm` with subtle uppercase tracking to reinforce luxury catalog conventions.

## Layout & Spacing

The layout embraces expansive pacing, deliberate asymmetry, and fluid responsive grids:

- **Grid Architecture:** 12-column responsive fluid grid on desktop (`max-width: 1440px`), collapsing to 8 columns on tablet and 4 columns on mobile.
- **Rhythm:** Negative space is treated as an active design element. Product galleries must breathe with ample `margin` and `space-xl` separators between curated curations.
- **Adaptive Rules:**
  - **Desktop (1024px+):** Outer margins scale to `margin` (3rem) with `gutter` (1.5rem). Staggered editorial lookbook layouts break rigid rows.
  - **Tablet (768px - 1023px):** Side margins drop to 2rem; product cards adapt to 2-column or 3-column rhythms.
  - **Mobile (<768px):** Side margins contract to `margin-mobile` (1.25rem) to maximize screen area for high-resolution textile imagery.

## Elevation & Depth

Depth is tactile and warm, avoiding clinical cold greys or aggressive drop-shadows:

- **Surface Tonal Layers:** Stacking builds primarily via subtle color shifts from canvas Sand (`#FBF3E4`) to elevated card surfaces (`#F7EAD3`).
- **Warm Ambient Shadows:** Shadows carry an amber-terracotta undertone rather than neutral grey:
  - **Card Rest:** `0px 8px 24px -4px rgba(59, 36, 23, 0.06), 0px 2px 6px -1px rgba(59, 36, 23, 0.04)`
  - **Card Hover / Floating Overlays:** `0px 18px 36px -8px rgba(59, 36, 23, 0.12), 0px 4px 12px -2px rgba(59, 36, 23, 0.06)`
- **Borders & Framing:** Hairline borders (`1px solid rgba(59, 36, 23, 0.08)`) frame cards, inputs, and drawers to provide crisp definition on warm surfaces.

## Shapes

The shape system pairs pillular action points with softly rounded exhibition cards:

- **Pill Radius (`rounded-full` / Level 3):** Reserved for interactive items like buttons, chips, search bars, and quantity steppers to evoke smooth river pebbles and bespoke organic shapes.
- **Container Curvature (`rounded-2xl` / 1.25rem to 1.5rem):** Applied to product imagery, editorial story cards, modal dialogs, and flyout navigation trays.
- **Media Radii:** Product thumbnails and media containers must mirror the outer container's curvature minus internal padding to ensure optical harmony.

## Components

### Buttons
- **Primary:** Full pill radius (`rounded-full`), Terracotta background (`#C1440E`), cream Sand text (`#FBF3E4`). Transitions smoothly to `#9A3412` on hover with a warm ambient glow.
- **Secondary / Outline:** Pill radius, 1.5px border in Espresso (`#3B2417`), transparent background, Espresso text. Transitions to subtle Sand tint (`#F7EAD3`) on hover.
- **Tertiary / Text:** Underlined editorial link in Espresso or Terracotta with extended letter-spacing.

### Chips & Badges
- **Pill Silhouette:** Compact height (28px - 32px), subtle warm background (`#F7EAD3`), Espresso text.
- **Artisan / Provenance Badges:** Olive background (`#5C6B47`) with light Sand text, or delicate Gold borders (`#E8A33D`) celebrating hand-woven certifications.

### Cards
- **Product & Editorial Cards:** Sand surface (`#F7EAD3`), 20px–24px rounded corners (`rounded-2xl`), delicate border (`rgba(59, 36, 23, 0.08)`), and soft ambient shadows.
- **Image Treatment:** Aspect ratios default to 3:4 portrait crop for fashion silhouettes. Top corners smoothly match the parent card radius.

### Input Fields & Controls
- **Form Inputs:** Soft pill or rounded-xl shape, background in pure Sand or white linen, 1px border in `rgba(59, 36, 23, 0.2)`. Active focus state features an explicit Terracotta ring (`#C1440E`) with an ethereal glow.
- **Checkboxes & Radios:** Hand-finished aesthetic. Radios use concentric circular rings; checkboxes use Terracotta fills with warm Sand checks upon selection.

### Signature Decorative Accents
- **Woven Kente Dividers:** Slim horizontal separator (2px–3px) segmented into repeating blocks of Terracotta, Gold, Espresso, and Olive to delineate major editorial narrative blocks.
- **Artisan Provenance Stamp:** Small circular or pill badge containing artisan workshop origins, stamped in Olive or Gold leaf tones.
