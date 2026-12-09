# Design Guidelines

Design system extracted from [coderslab.com/en](https://coderslab.com/en) on 2026-12-09. Values come from computed styles in a real Chrome browser after the cookie banner was dismissed. The machine-readable source of truth is [design-tokens.json](../assets/design-tokens.json).

## Assets

| Asset | Path | Notes |
|---|---|---|
| Homepage screenshot | [homepage.png](../assets/homepage.png) | Full-page visual reference, no overlays |
| Logo | [logo.svg](../assets/logo.svg) | White "Coders" + yellow "Lab" wordmark; for dark backgrounds only |
| Favicon | [favicon.ico](../assets/favicon.ico) | From `/favicon.ico` |
| Design tokens | [design-tokens.json](../assets/design-tokens.json) | Colors, typography, spacing, radii, components |

## Colors

| Token | Hex | Usage |
|---|---|---|
| `brand.primary` | `#FABA20` | Primary buttons, full-width brand bands (stats counters, graduates), carousel arrow rings |
| `brand.primaryLogo` | `#FCB832` | "Lab" in the logo; treat as the same yellow as `brand.primary` |
| `brand.dark` | `#2A3030` | Main text color, header background, secondary (dark) buttons |
| `brand.accent` | `#69CCEA` | Light-blue promotional band ("Not sure which course is right for you?") |
| `brand.error` | `#FF0000` | Validation and required-field markers |
| `background.default` | `#FFFFFF` | Page and card background |
| `background.light` | `#F3F3F3` | Subtle section and panel background |
| `background.header` | `rgba(42, 48, 48, 0.98)` | Sticky top header |
| `background.black` | `#000000` | Dark promo/media sections |
| `background.divider` | `#CCCCCC` | Dividers and disabled surfaces |
| `text.primary` | `#2A3030` | Headings and body copy |
| `text.secondary` | `#4D4D4F` | Form input text, secondary copy |
| `text.muted` | `#606060` | Captions, helper text |
| `text.onDark` | `#FFFFFF` | Text on header, hero, and dark buttons |
| `text.onBrand` | `#2A3030` | Text on yellow buttons and bands |
| `border.input` | `#D7D7D7` | Form input borders |

The palette is deliberately small: yellow + near-black slate on white. Text on yellow is dark slate, not white.

## Typography

| Role | Family | Weights |
|---|---|---|
| Headings, navigation, buttons | `Ubuntu, sans-serif` | 500 (headings), 600 (h3, buttons), 400 (nav) |
| Body copy | `"Open Sans", sans-serif` | 400 |

The site does not self-host these fonts (`@font-face` only declares an icon font, `revicons`), so no font files were downloaded. In Chrome, Ubuntu falls back to the system sans-serif when the font is not installed locally. Ubuntu (Ubuntu Font Licence) and Open Sans (SIL OFL) are freely available from Google Fonts; verify the licence terms before bundling them.

| Token | Size | Typical use |
|---|---|---|
| `sm` | 14px | Navigation, inputs, header button |
| `base` | 16px | Body text |
| `md` | 18px | Buttons |
| `lg` | 24px | Card headings (h3), line-height 1.1 |
| `xl` | 28px | Hero headline (h1), line-height 1.1 |
| `2xl` | 36px | Section headings (h2), weight 500 |

Section headings are large, short, and centered, for example "What makes us stand out?" and "Why join IT courses?".

## Spacing

The site uses a loose 5px base with common values of `5, 10, 12, 15, 20, 25, 30, 40, 50px`.

- Section vertical padding: `20px 0 40px`; brand bands use `20px 0`.
- Section side padding: `40px`.
- Button padding: `12px 30px` (primary), `12px 40px` (dark).
- Navigation offset from the logo: `50px`.

## Border radius

| Token | Value | Usage |
|---|---|---|
| `xs` | 5px | Small chips and badges |
| `sm` | 10px | Cards |
| `cardTop` | 10px 10px 0 0 | Images at the top of cards |
| `md` | 15px | Larger panels |
| `input` | 25px | Text inputs (pill-shaped) |
| `pill` | 40px | All buttons |
| `pillLg` | 50px | Large form submit button |
| `circle` | 50% | Avatars, carousel arrows |

Interactive elements are consistently pill-shaped; containers use soft 10px corners.

## Components

**Header:** fixed bar, `rgba(42, 48, 48, 0.98)`, about 50px high. The logo is on the left, white 14px nav links follow 50px from the logo, and an outlined "Contact" button sits on the right.

**Buttons:**

- Primary: `#FABA20` background, `#2A3030` text, `2px solid #FABA20` border, 40px radius, `12px 30px` padding, 18px/600, 50px height. Used for main CTAs ("Download the handbook", "Take an aptitude test").
- Dark: `#2A3030` background, white text, transparent 2px border, 40px radius, `12px 40px` padding, 18px/600. Used on yellow or light-blue bands.
- Outline on dark: transparent background, white text, `1px solid #FFFFFF`, 40px radius, `0 20px` padding, 14px, 31px height. Used in the header.

**Inputs:** white background, `#4D4D4F` text, `1px solid #D7D7D7` border, 25px radius, `12px 12px 12px 24px` padding, 14px, 37px height.

**Cards:** white, 10px radius, top photo with `10px 10px 0 0` corners, Ubuntu 24px/600 heading, Open Sans body.

**Brand bands:** full-width `#FABA20` blocks for statistics ("8 000+ graduates") and testimonials, with dark slate text.

**Hero carousel:** full-width photo with a grey overlay, white Ubuntu headline, and yellow-ringed circular arrow buttons on both sides.

**FAQ:** full-width accordion rows separated by thin dividers, with a chevron on the right.

## Logo usage

- Use [logo.svg](../assets/logo.svg) on dark backgrounds only (`#2A3030` or darker). "Coders" and "IT ACADEMY" are white (`#FFF`) and "Lab" is yellow (`#FCB832`), so the wordmark disappears on white.
- Display it at about 120 x 30px in the header, aligned left.
- No inverted (light-background) variant was available on the site. Do not recolor the wordmark without an approved variant.

## Visual style summary

Coders Lab presents itself as an energetic, approachable IT school. A warm yellow (`#FABA20`) carries every call to action and brand band, against a calm near-black slate (`#2A3030`) and lots of white space. Pill-shaped buttons and inputs, soft 10px cards, and real student photography make it friendly rather than corporate. Large short headings and concise copy keep the focus on career outcomes and getting started.
