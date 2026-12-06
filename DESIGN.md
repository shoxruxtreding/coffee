---
name: Soft Bean
project: Soft Bean Coffee Shop (projects/16565756387541727896)
colorMode: LIGHT
colorVariant: FIDELITY
roundness: ROUND_EIGHT
overrideColors:
  primary: '#b07d55'
  secondary: '#efe2d0'
  neutral: '#3e2a1f'
  background: '#faf3e8'
colors:
  surface: '#fff8f6'
  surface-dim: '#f5d3c3'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff1eb'
  surface-container: '#ffeae0'
  surface-container-high: '#ffe2d5'
  surface-container-highest: '#fedccb'
  on-surface: '#29170d'
  on-surface-variant: '#51443c'
  inverse-surface: '#402c21'
  inverse-on-surface: '#ffede5'
  outline: '#83746a'
  outline-variant: '#d5c3b8'
  surface-tint: '#815430'
  primary: '#7e522e'
  on-primary: '#ffffff'
  primary-container: '#9a6a44'
  on-primary-container: '#fffbff'
  inverse-primary: '#f5ba8e'
  secondary: '#665d4f'
  on-secondary: '#ffffff'
  secondary-container: '#eee1cf'
  on-secondary-container: '#6c6355'
  tertiary: '#2c636f'
  on-tertiary: '#ffffff'
  tertiary-container: '#477c88'
  on-tertiary-container: '#f8fdff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdcc4'
  primary-fixed-dim: '#f5ba8e'
  on-primary-fixed: '#2f1500'
  on-primary-fixed-variant: '#653d1b'
  secondary-fixed: '#eee1cf'
  secondary-fixed-dim: '#d1c5b4'
  on-secondary-fixed: '#211b10'
  on-secondary-fixed-variant: '#4e4639'
  tertiary-fixed: '#b5ebf9'
  tertiary-fixed-dim: '#99cfdc'
  on-tertiary-fixed: '#001f25'
  on-tertiary-fixed-variant: '#104e59'
  background: '#fff8f6'
  on-background: '#29170d'
  surface-variant: '#fedccb'
typography:
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
    letterSpacing: 0em
  title-lg:
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0em
  title-md:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 26px
    letterSpacing: 0em
  body-lg:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: 0em
  body-md:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: 0.01em
  label-lg:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

# Soft Bean Design System

## Brand & Style

This design system embodies the calm, handcrafted, and unhurried atmosphere of a boutique specialty coffee shop. Designed for discerning coffee enthusiasts and neighborhood regulars, the interface evokes warmth, sensory comfort, and understated luxury.

The aesthetic blends **Minimalism** with **Tactile** warmth. Generous whitespace and restrained content density allow warm-toned photography and editorial typography to breathe, while soft, rounded surfaces and subtle ambient shadows create a welcoming, physical presence. Every interaction should feel intentional, unhurried, and grounded.

## Colors

### Core Brand Palette
The palette is anchored in four warm, organic tones that mirror the visual language of roasted coffee, steamed milk, and natural linen:

- **Background (`#FAF3E8`):** A warm cream canvas used as the primary page background.
- **Surface (`#EFE2D0`):** A soft beige tone reserved for elevated cards, input fields, and secondary containers.
- **Primary Accent (`#B07D55`):** A warm caramel brown used sparingly for primary calls to action, active states, and key highlights.
- **Text & Ink (`#3E2A1F`):** A deep espresso brown used for all primary typography, icons, and high-contrast elements. Secondary or muted text should use `#3E2A1F` at 70% opacity rather than introducing new gray hex values.

Avoid pure black (`#000000`) or pure white (`#FFFFFF`) anywhere in the interface to preserve the cohesive, warm-toned atmosphere.

### Extended Theme Tokens
- **Primary:** `#7e522e` (`on-primary`: `#ffffff`, `primary-container`: `#9a6a44`, `on-primary-container`: `#fffbff`, `inverse-primary`: `#f5ba8e`)
- **Secondary:** `#665d4f` (`on-secondary`: `#ffffff`, `secondary-container`: `#eee1cf`, `on-secondary-container`: `#6c6355`)
- **Tertiary:** `#2c636f` (`on-tertiary`: `#ffffff`, `tertiary-container`: `#477c88`, `on-tertiary-container`: `#f8fdff`)
- **Surface & Background:** `surface` / `background` `#fff8f6`, `surface-dim` `#f5d3c3`, `surface-container-low` `#fff1eb`, `surface-container` `#ffeae0`, `surface-container-high` `#ffe2d5`, `surface-container-highest` `#fedccb`, `surface-container-lowest` `#ffffff`, `inverse-surface` `#402c21`, `inverse-on-surface` `#ffede5`
- **Text & Outlines:** `on-surface` / `on-background` `#29170d`, `on-surface-variant` `#51443c`, `outline` `#83746a`, `outline-variant` `#d5c3b8`
- **Error:** `#ba1a1a` (`on-error`: `#ffffff`, `error-container`: `#ffdad6`, `on-error-container`: `#93000a`)

## Typography

The typographic hierarchy pairs **Playfair Display** for editorial headlines with **DM Sans** for clean, legible body copy and interface labels.

- **Headlines:** Set in Playfair Display with tight letter spacing and generous line height to evoke the feel of a printed specialty menu or artisanal journal. Use `headline-lg-mobile` on viewports below 768px to prevent awkward line wrapping.
- **Body & UI:** Set in DM Sans with comfortable line heights (`1.5x` to `1.6x`) to ensure effortless reading across tasting notes, origin stories, and order summaries.
- **Labels:** Set in DM Sans at medium weight with subtle positive tracking (`0.02em`–`0.04em`) for buttons, category tags, and metadata.

| Token | Font Family | Size | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `headline-lg` | Playfair Display | 48px | 600 | 56px | -0.02em |
| `headline-lg-mobile` | Playfair Display | 32px | 600 | 40px | -0.01em |
| `headline-md` | Playfair Display | 32px | 500 | 40px | -0.01em |
| `headline-sm` | Playfair Display | 24px | 500 | 32px | 0em |
| `title-lg` | DM Sans | 20px | 600 | 28px | 0em |
| `title-md` | DM Sans | 18px | 500 | 26px | 0em |
| `body-lg` | DM Sans | 16px | 400 | 26px | 0em |
| `body-md` | DM Sans | 14px | 400 | 22px | 0.01em |
| `label-lg` | DM Sans | 14px | 500 | 20px | 0.02em |
| `label-sm` | DM Sans | 12px | 500 | 16px | 0.04em |

## Layout & Spacing

This design system uses a **12-column fluid grid** with generous outer margins and breathing room between content blocks to maintain a calm, uncluttered rhythm.

### Spacing Tokens
- `space-xs`: `0.25rem` (4px)
- `space-sm`: `0.5rem` (8px)
- `space-md`: `1rem` (16px)
- `space-lg`: `1.5rem` (24px)
- `space-xl`: `2.5rem` (40px)
- `gutter`: `1.5rem` (24px)
- `margin`: `1.5rem` (24px)

### Responsive Grid
- **Mobile (< 768px):** 4-column fluid grid with `1.5rem` (24px) outer margins and `1rem` (16px) gutters. Cards and media stack vertically with `space-lg` gaps.
- **Tablet (768px – 1023px):** 8-column fluid grid with `2rem` (32px) outer margins and `1.5rem` (24px) gutters. Product grids transition to 2 columns.
- **Desktop (>= 1024px):** 12-column fluid grid capped at a `1200px` maximum container width, centered with `2.5rem` (40px) outer margins and `1.5rem` (24px) gutters.

Prioritize whitespace over density: use `space-xl` (40px) or larger between distinct page sections, and `space-lg` (24px) for internal card padding.

## Border Radius & Shapes

The shape language is soft and inviting, anchored by generous rounded corners (`ROUND_EIGHT` base theme, `16px`–`24px` for primary surfaces).

### Radius Tokens
- `sm`: `0.25rem` (4px)
- `DEFAULT`: `0.5rem` (8px)
- `md`: `0.75rem` (12px)
- `lg`: `1rem` (16px)
- `xl`: `1.5rem` (24px)
- `full`: `9999px` (pill)

### Usage
- **Cards & Containers:** Use `1.5rem` (24px) border radius (`rounded-xl`) for large product cards, editorial banners, and modal sheets.
- **Buttons & Inputs:** Use `1rem` (16px) border radius (`rounded-lg`) for standard buttons, text fields, and smaller interactive tiles.
- **Chips & Badges:** Use full pill rounding (`9999px`) for roast-level tags, flavor note chips, and status indicators.
- **Photography:** All warm-toned coffee and cafe photography should inherit the container's `1rem` or `1.5rem` corner radius—never use sharp `0px` corners.

## Elevation & Depth

Depth is conveyed through a combination of **tonal layers** and **soft ambient shadows**, avoiding harsh drop shadows or heavy borders.

- **Tonal Layering:** Primary content rests on the `#FAF3E8` cream background, while interactive cards, modals, and grouped containers sit on the `#EFE2D0` soft beige surface.
- **Ambient Shadows:** Elevated elements (such as floating action bars, dropdowns, and hovered product cards) use a diffused, low-opacity shadow tinted with deep espresso (`rgba(62, 42, 31, 0.08)`) with a large blur radius (`20px`–`32px`) and a subtle vertical offset (`8px`–`12px`).
- **Borders:** Avoid visible borders wherever possible. When separation is required inside a surface, use a `1px` hairline divider in `#3E2A1F` at `10%` opacity.

## Components

- **Buttons:** Primary buttons use the `#B07D55` caramel fill with `#FAF3E8` cream text, `1rem` (16px) corner radius, and `label-lg` typography. Secondary buttons use a transparent fill with a `1px` `#B07D55` outline and `#3E2A1F` text. Hover states gently darken the caramel fill by 8% with a soft ambient shadow.
- **Cards:** Product and menu cards sit on `#EFE2D0` soft beige surfaces with `1.5rem` (24px) rounded corners, `space-lg` (24px) internal padding, and warm-toned photography framed cleanly at the top.
- **Chips:** Flavor notes (e.g., "Roasted Hazelnut", "Dark Cocoa") use pill-shaped containers in `#FAF3E8` on `#EFE2D0` cards, or `#EFE2D0` on `#FAF3E8` backgrounds, with `label-sm` text in `#3E2A1F`.
- **Input Fields:** Text inputs and search bars use `#EFE2D0` backgrounds with `1rem` (16px) rounded corners, `space-md` (16px) horizontal padding, and no default border. Focus states introduce a subtle `1.5px` `#B07D55` ring.
- **Checkboxes & Radio Buttons:** Styled with `6px` rounded corners (checkboxes) or circles (radios), using `#B07D55` for selected fills and `#FAF3E8` for the inner check/dot.
- **Lists:** Menu and order summary lists avoid heavy dividing lines, relying instead on `space-md` (16px) vertical spacing and subtle `#3E2A1F` (10% opacity) hairlines only when grouping distinct order sections.
