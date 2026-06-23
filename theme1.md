
---
name: Radical Ledger
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#444933'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#747a60'
  outline-variant: '#c4c9ac'
  surface-tint: '#506600'
  primary: '#506600'
  on-primary: '#ffffff'
  primary-container: '#ccff00'
  on-primary-container: '#5b7300'
  inverse-primary: '#abd600'
  secondary: '#8d00d9'
  on-secondary: '#ffffff'
  secondary-container: '#aa30fa'
  on-secondary-container: '#fffbff'
  tertiary: '#5e5e5e'
  on-tertiary: '#ffffff'
  tertiary-container: '#ededed'
  on-tertiary-container: '#6b6b6b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c3f400'
  primary-fixed-dim: '#abd600'
  on-primary-fixed: '#161e00'
  on-primary-fixed-variant: '#3c4d00'
  secondary-fixed: '#f3daff'
  secondary-fixed-dim: '#e3b5ff'
  on-secondary-fixed: '#2f004c'
  on-secondary-fixed-variant: '#6e00ab'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1b1b1b'
  on-tertiary-fixed-variant: '#474747'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: JetBrains Mono
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: JetBrains Mono
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: JetBrains Mono
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-bold:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.4'
  mono-data:
    fontFamily: JetBrains Mono
    fontSize: 20px
    fontWeight: '500'
    lineHeight: '1.2'
spacing:
  base: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  border-width: 4px
  hard-shadow-offset: 8px
---

## Brand & Style

This design system is built on the philosophy of **Neo-Brutalism**, specifically tailored for a high-velocity money transfer environment. It rejects the soft, apologetic aesthetics of traditional fintech in favor of raw, industrial honesty. The target audience is the digitally native user who values transparency, speed, and a distinctive visual identity that breaks the "corporate blue" mold.

The personality is **unapologetically bold**. It utilizes aggressive high-contrast borders, a "retro-tech" industrial vibe, and ASCII-inspired textures to ground the digital experience in a tactile, almost physical reality. This is contrasted by 3D claymorphic assets—soft, bulbous representations of cards and coins—that provide a focal point of high-fidelity visual interest against the rigid, flat grid. The emotional response should be one of total clarity, power, and avant-garde confidence.

## Colors

The palette is designed for maximum visual impact and legibility. 

- **Electric Lime (#CCFF00):** Used for primary actions, success states, and high-priority highlights. It serves as the "energy" of the UI.
- **Vibrant Purple (#A020F0):** Used for secondary interactions, brand elements, and to create depth within the brutalist structure.
- **Deep Black (#000000) & Stark White (#FFFFFF):** These form the structural foundation. Black is used for the 4px+ heavy strokes and primary typography, while white provides the clinical background for data.
- **Accent Backgrounds:** Occasionally, a very light gray (#F2F2F2) may be used for ASCII texture overlays to prevent pure white eye strain in dense data views.

## Typography

The typography system uses a dual-font approach to balance technical precision with readability. 

**JetBrains Mono** is the primary driver for headlines, labels, and financial data. Its monospaced nature reinforces the "retro-tech" and ledger-based theme. Headlines should be set with tight letter-spacing and heavy weights.

**Inter** is utilized for body copy and descriptions. It provides a necessary neutral counterbalance to the aggressive headlines, ensuring that long-form information or instructional text remains highly legible.

**Key Rule:** All financial figures (balances, transaction amounts) must use JetBrains Mono to ensure characters align vertically in lists, mimicking a physical receipt or bank statement.

## Layout & Spacing

This design system employs a **rigid, high-contrast grid**. The layout is strictly compartmentalized using 4px black borders that create a "box-in-box" effect.

- **Grid Model:** 12-column fluid grid for desktop; 4-column for mobile.
- **Top Menu Bar:** A persistent, oversized header (height: 80px) houses primary navigation and "Global Search," defined by a thick bottom border.
- **Sectioning:** Content is divided by "Industrial Dividers"—thin lines made of ASCII characters (e.g., `_ _ _ _`, `> > > >`, or `+ + + +`) instead of standard vector lines.
- **Rhythm:** Spacing follows a strict 8px base unit. Gaps between cards and containers should be generous (24px+) to allow the heavy borders "room to breathe."

## Elevation & Depth

Standard shadows are strictly prohibited. Depth is achieved through **Hard Shadows** and **Tonal Stacking**:

- **Hard Shadows:** Elements utilize a 100% opaque black offset shadow (usually 8px down and 8px right) to create a "raised" effect. This is a hallmark of Neo-Brutalism.
- **Claymorphism Contrast:** While the UI containers are flat and bordered, the 3D assets (coins, credit cards, status icons) use soft, internal glows and high-fidelity gradients. These assets should appear as if they are "floating" inside the flat boxes.
- **ASCII Textures:** Backgrounds for secondary containers use repetitive ASCII patterns (e.g., dot grids or slashes) to create a sense of tactile surface without using gradients or blurs.

## Shapes

The shape language is **Sharp (0)**. Everything is a perfect rectangle or square to emphasize the industrial, uncompromising nature of the application. 

**Exceptions:** 
- The 3D claymorphic assets are the only "soft" shapes in the system. 
- Interactive "pills" for status tags (e.g., "PENDING") may use a 100% rounded corner, but only when they are nested inside a sharp-cornered parent container.

## Components

### Buttons
Primary buttons are **Electric Lime** with a 4px black border and a 6px black hard shadow. On hover, the shadow disappears, and the button "moves" down and right by 2px to simulate a physical press. Label is JetBrains Mono Bold, all-caps.

### Input Fields
Stark white backgrounds with 4px black borders. The focused state changes the border to **Vibrant Purple** or increases the border width to 6px. Placeholder text is JetBrains Mono in a mid-gray.

### Cards
Cards are containers for 3D assets and transaction data. They must have a 4px black border. To highlight a "Premium" card, use a Vibrant Purple background with white text.

### Chips & Tags
Small rectangular boxes with 2px borders. Use ASCII prefixing for status (e.g., `[*] SUCCESS` or `[!] ALERT`).

### Lists
Transaction lists are separated by ASCII horizontal rules. Each row should clearly align the monospaced currency values on the right-hand side for easy scanning.

### Progress Bars
Represented as a series of filled blocks (e.g., `[██████░░░░]`), reinforcing the retro-tech terminal aesthetic.