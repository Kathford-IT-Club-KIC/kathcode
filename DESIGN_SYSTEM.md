# KathCode 2.0 Design System

Extracted from the Figma file **KathCode 2.0 brand guide**:

- **File key:** `BTdAGjbjcwp5WHFMOJrkdu`
- **Figma URL:** <https://www.figma.com/design/BTdAGjbjcwp5WHFMOJrkdu/Kathcode-2.0-brand-guide?node-id=0-1>
- **Page:** `0:1` — “Brand guide”
- **Source frame:** `1:2` — “Kathcode 2.0 brand guide” (1800 × 2469 px)
- **Published variables:** `Kathcode/White`, `Kathcode/Midnight`, `Kathcode/Cyan`

**Generated token files**

| File | Purpose |
| --- | --- |
| [`tokens.css`](./tokens.css) | CSS custom properties for colors, typography, spacing, borders, radii, and layout |
| [`tailwind.config.mjs`](./tailwind.config.mjs) | Tailwind theme extension mirroring the same tokens |

> The guide is deliberately minimal: **three colors, two fonts, square corners, 2px rules, and no shadows**.

---

## 1. Brand foundations

- **Colors:** White `#FFFFFF`, Midnight `#0B1033`, Cyan `#2CB3E3`. Photos are the only exception to the three-color rule.
- **No black or grey:** not for text, borders, backgrounds, or shadows.
- **No shadows:** no drop shadows, text shadows, glows, or blurred elevation.
- **Sharp geometry:** every UI corner is square (`0px` radius). The circular white plate behind the club badge is the only circular shape.
- **Two fonts:** Jersey 15 for display headlines; Poppins for everything else.
- **One decoration per design:** choose one of pixel steps, code tags, or dot network, placed along an edge or corner.
- **Consistent hierarchy:** logo → one big message → details → one button/action.
- **Recommended color balance:** roughly **50% White / 30% Midnight / 20% Cyan**, shown in the guide as swatch widths `900 / 540 / 360` on an `1800px` band.
- **Borders:** `2px` solid by default; `3px` for checklist checkboxes; `2px` dashed Cyan only for clear-space/safe-area guides.

---

## 2. Color

### 2.1 Palette

| CSS token | Figma variable | Name | Hex | RGB | Role | Share |
| --- | --- | --- | --- | --- | --- | --- |
| `--kc-color-white` | `Kathcode/White` | White | `#FFFFFF` | `255, 255, 255` | Main background | ~50% |
| `--kc-color-midnight` | `Kathcode/Midnight` | Midnight | `#0B1033` | `11, 16, 51` | Text, dark backgrounds | ~30% |
| `--kc-color-cyan` | `Kathcode/Cyan` | Cyan | `#2CB3E3` | `44, 179, 227` | Buttons, highlights | ~20% |

### 2.2 Approved text/background pairs

The guide shows four readable pairs and crosses out two pairs as “too faint to read”.

| Pair | Background | Foreground | Status | Contrast ratio* |
| --- | --- | --- | --- | --- |
| Midnight on White | `#FFFFFF` | `#0B1033` | Allowed | 18.48:1 |
| White on Midnight | `#0B1033` | `#FFFFFF` | Allowed | 18.48:1 |
| Cyan on Midnight | `#0B1033` | `#2CB3E3` | Allowed | 7.63:1 |
| Midnight on Cyan | `#2CB3E3` | `#0B1033` | Allowed | 7.63:1 |
| White on Cyan | `#2CB3E3` | `#FFFFFF` | **Forbidden — crossed out** | 2.42:1 |
| Cyan on White | `#FFFFFF` | `#2CB3E3` | **Forbidden — crossed out** | 2.42:1 |

\* Contrast ratios calculated from the guide’s hex values using the WCAG 2.1 relative-luminance formula; the guide itself only marks the pairs as readable or crossed out.

**Rule:** “The crossed-out pairs are too faint to read. Don’t use black or grey, not even for text or shadows.”

### 2.3 Color usage notes

- Cyan is an **accent**: fills buttons and call-to-action blocks, highlights the code brand mark, and can be used as a decorative pixel/code surface.
- On Cyan surfaces, use Midnight for text/icons and the all-Midnight logo.
- On Midnight surfaces, use White or Cyan for text/graphics; place the club badge on a White circle.
- Do not introduce tints, opacity-based greys, black, or additional brand colors. The palette is intentionally closed.
- Avoid Cyan text on White or White text on Cyan, even though those combinations appear as natural defaults in some UI libraries.

---

## 3. Typography

### 3.1 Font families

| Role | Family | Weights used | Source | Usage |
| --- | --- | --- | --- | --- |
| Display | **Jersey 15** | Regular `400` | [Google Fonts](https://fonts.google.com/specimen/Jersey+15) | Headlines, under 7 words |
| Body / UI | **Poppins** | Regular `400`, SemiBold `600`, Bold `700` | [Google Fonts](https://fonts.google.com/specimen/Poppins) | Dates, venues, buttons, details, captions, labels |

Load both families from Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Jersey+15&family=Poppins:wght@400;600;700&display=swap"
  rel="stylesheet"
/>
```

- No italic styles appear in the guide.
- Only the three Poppins weights above are used.
- Poppins supports Devanagari/Nepali; the guide explicitly shows body copy in Nepali.

### 3.2 Typographic roles

| Role | Font | Weight | Size on a 1080px-wide post | Notes |
| --- | --- | --- | --- | --- |
| Headline / display | Jersey 15 | Regular | **110–180px** | Headlines under 7 words; line-height ≈ `0.95` on artboards |
| Date, venue, buttons | Poppins | Bold | **44–56px** | Strong compact labels; button labels use line-height `1` |
| Details | Poppins | Regular | **32px or larger** | Details in English or Nepali; line-height ≈ `1.45` |
| UI labels / metadata | Poppins | SemiBold | n/a | Used for hex chips, readable-pair chips, speaker names, and compact sample details |

> “Sizes are for a 1080 px wide post. Write the name as ‘Kathcode 2.0’ in text. Never type the logo out in a font, and never add ‘2.0’ inside it.”

### 3.3 Brand-guide / document type scale

| CSS token | Usage | Font | Weight | Size | Line-height |
| --- | --- | --- | --- | --- | --- |
| `--kc-text-display-1` / `--kc-leading-display-1` | Guide H1 | Jersey 15 | Regular | 60px | 60px (1.0) |
| `--kc-text-display-2` / `--kc-leading-display-2` | Guide H2 | Jersey 15 | Regular | 40px | 40px (1.0) |
| `--kc-text-swatch-title` / `--kc-leading-swatch-title` | Color swatch name | Jersey 15 | Regular | 38px | 38px (1.0) |
| `--kc-text-code-tag` / `--kc-leading-code-tag` | `<build />` code decoration | Jersey 15 | Regular | 34px | 37.4px (1.1) |
| `--kc-text-display-sample` / `--kc-leading-display-sample` | Type specimen “Jersey 15” | Jersey 15 | Regular | 64px | 64px (1.0) |
| `--kc-text-heading-3` / `--kc-leading-heading-3` | Figure/card titles | Poppins | Bold | 16px | 20.8px (1.3) |
| `--kc-text-body` / `--kc-leading-body` | Paragraphs | Poppins | Regular | 16px | 23.2px (1.45) |
| `--kc-text-label` / `--kc-leading-label` | Readable-pair chips | Poppins | SemiBold | 16px | 23.2px (1.45) |
| `--kc-text-hex` / `--kc-leading-hex` | Hex-value chips | Poppins | SemiBold | 16px | 16px (1.0) |
| `--kc-text-small` / `--kc-leading-small` | Captions, meta, notes | Poppins | Regular | 14px | 19.6px (1.4) |
| `--kc-text-small` + Bold | Figure labels / emphasis | Poppins | Bold | 14px | 19.6px (1.4) |

Additional type samples shown in the guide:

- Poppins Bold specimen: `27px / 39.15px` (1.45).
- Poppins Regular specimen: `20px / 29px` (1.45).
- Specimen-row rules: `2px` Midnight top border; final row also has a `2px` bottom border. Notes on the right are Poppins `14px / 19.6px`, regular for usage and bold for size.

### 3.4 Typography rules

- Use **Jersey 15** only for big display/headline moments, ideally **under 7 words**.
- Use **Poppins** for body copy, details, buttons, labels, captions, and metadata.
- Do not add “2.0” inside the logo; write the name **“Kathcode 2.0”** in text instead.
- Avoid mixing additional fonts or weights.
- Display headlines are tight (`0.95` line-height on artboards); body copy is airy (`1.45` line-height).
- For 1080px-wide posts, keep detail text at **32px or larger** and display headlines in the **110–180px** range.

---

## 4. Spacing, layout, borders, and radii

### 4.1 Spacing scale

These values are the spacing steps observed in the brand guide layout and component padding. They are exposed in `tokens.css` as `--kc-space-*`.

| Token | Value | Observed usage |
| --- | --- | --- |
| `--kc-space-0` | 0px | Reset / none |
| `--kc-space-1` | 4px | Heading container top padding |
| `--kc-space-1-5` | 6px | Heading → paragraph gap; figure caption inner gap; chip vertical padding |
| `--kc-space-2` | 8px | Caption top padding; paragraph top padding; list row gap; button/card internal padding |
| `--kc-space-2-5` | 10px | Type specimen container gap |
| `--kc-space-3` | 12px | Grid gap (decorations); card/button horizontal padding; swatch vertical padding; section inner top gap |
| `--kc-space-3-5` | 14px | Grid gap (4-column logo and video figures) |
| `--kc-space-4` | 16px | Logo clear-space sample padding; swatch internal padding |
| `--kc-space-4-5` | 18px | Header/hero H1 top padding; logo clear-space sample (16px padding + 2px border) |
| `--kc-space-5` | 20px | Section vertical padding; layout-card grid gap; swatch gap between title and meta |
| `--kc-space-5-5` | 22px | Section top padding variation |
| `--kc-space-6` | 24px | Checklist checkbox size |
| `--kc-space-7` | 28px | Swatch horizontal padding; list column gap; card internal padding |
| `--kc-space-7-5` | 30px | Checklist item text indent (checkbox gutter) |
| `--kc-space-8` | 32px | Video grid ↔ specs-list gap; section horizontal padding |
| `--kc-space-9` | 36px | Typography ↔ decorations grid gap |
| `--kc-space-18` | 72px | Page left/right gutter |

### 4.2 Layout framework

- **Guide artboard:** `1800px` wide; content width `1656px` after `72px` left/right gutters.
- **Section rhythm:** typically `20px` vertical padding (`py-20`); logo section uses `22px` top / `20px` bottom; header uses `30px` top / `20px` bottom.
- **Section heading pattern:** Jersey 15 `40px / 40px`; paragraph below with `6px` top padding; content starts `12px` after the intro block.
- **Common grid gaps:** `12px` (decoration tiles), `14px` (4-up logo cards and video frames), `20px` (layout cards), `28px` (checklist columns), `32px` (video frames to spec list; checklist title to list), `36px` (typography column to decoration column).
- **Column templates observed:**
  - Header: `981.81px` white copy panel + `818.19px` Midnight brand panel.
  - Color balance band: `900px` White / `540px` Midnight / `360px` Cyan.
  - Logo card grid: 4 × `403.5px` with `14px` gap.
  - Typography/decorations split: `900px` + `36px` gap + `720px`.
  - Decoration specimens: 3 × `232px` with `12px` gap.
  - Layout card grid: `331.83 / 233.38 / 293.34 / 737.45px` with `20px` gaps (Instagram post, Story/Reel, Poster, Slide).
  - Video frames: 4 × `303.22px` with `14px` gap; specs list `369.09px` beside it with `32px` gap.
  - Checklist band: `353.03px` heading column + `32px` gap + `1270.97px` list.
- **List spacing:** row gap `8px`; column gap `28px`; list item text indented `30px` when a checkbox precedes it.
- **Figure cards:** caption sits `8px` below the visual; caption label and description are separated by `6px`.

### 4.3 Borders, radii, and elevation

| Property | Value | Notes |
| --- | --- | --- |
| Default border width | `2px` | Solid Midnight on light surfaces; White on Midnight; Cyan for “wrong usage” frames and clear-space guides |
| Strong border width | `3px` | Checklist checkbox only |
| Border styles | `solid` | `dashed` is reserved for Cyan clear-space/safe-area guides |
| Corner radius | `0px` everywhere | Buttons, cards, chips, fields, swatches, and panels are square |
| Circular exception | `50%` | White circle behind club badge (`290px` circle / `270px` badge in header; poster uses `63.73px` circle / `55.73px` badge) |
| Shadows | `none` | No drop shadows, text shadows, glows, or elevation |

---

## 5. Component patterns

### 5.1 Logo usage

The **kathcode** logo leads; the **Kathford IT Club badge** supports it, smaller and in a corner.

| Context | Asset / treatment |
| --- | --- |
| White / light background | `kathcode-colour.png` — Midnight + Cyan mark |
| Midnight background | `kathcode-on-dark.png` — White + Cyan mark |
| Cyan background | Use the **all-Midnight logo** (stated on the poster example) |
| Club badge | `kathford-it-club.png`; on Midnight place it inside a **White circle** |
| Logo under `300px` wide | Use the **no-tagline** file |

- **Clear space:** leave at least the **height of the letter “o”** around the logo. The guide illustrates this with a `2px` dashed Cyan rectangle and an `18px` sample clear-space inset.
- **Hierarchy:** logo first, badge secondary and in a corner; badge should never compete with the logo.
- **Never:**
  - stretch or squash the logo;
  - change its colors;
  - tilt it or add shadows;
  - place Midnight lettering on Midnight or on a busy photo;
  - type the logo out in a font;
  - add “2.0” inside the logo.

The logo card pattern in the guide is a `120px`-tall, `2px` bordered container with the mark centered; wrong-usage cards use a `2px` Cyan border and a `28 × 28px` Midnight square with a `16 × 16px` “X” in the top-right corner.

### 5.2 Color swatch

A proportional color band made of three adjacent panels:

- Widths: White `900px` / Midnight `540px` / Cyan `360px` on the `1800px` guide (50/30/20).
- Minimum height: `150px`.
- `2px` Midnight borders on top and bottom.
- Vertical padding `12px`; horizontal padding `28px` (the outer White panel honors the `72px` page gutter on its left).
- **Swatch title:** Jersey 15 Regular `38px / 38px` in the contrast-safe text color.
- **Hex chip:** outlined `2px` box, `34px` tall, corner radius `0`, Poppins SemiBold `16px / 16px` centered; border/text follow the surface contrast (Midnight on White/Cyan, White on Midnight).
- **Meta:** Poppins Regular `14px / 19.6px`, two lines: `RGB …` and the color’s role.

### 5.3 Readable-pair chips

Used to demonstrate approved and forbidden color combinations.

- Border: `2px`; radius `0`.
- Padding: `12px` horizontal × `6px` vertical.
- Text: Poppins SemiBold `16px / 23.2px`.
- Background/fill follows the pair being demonstrated; forbidden pairs use `line-through` and are explained below the row.
- Allowed pairs: Midnight on White, White on Midnight, Cyan on Midnight, Midnight on Cyan.
- Forbidden pairs: White on Cyan, Cyan on White.

### 5.4 Buttons / calls to action

- Fill: Cyan `#2CB3E3`.
- Text: Midnight `#0B1033`, Poppins Bold, line-height `1` (in layouts, label size scales with the format; `44–56px` on a 1080px-wide post).
- Padding: approximately `0.65em` horizontal × `0.5em` vertical (base token values: `12px × 8px`), square corners, no shadow, no border required.
- One primary action per layout, placed after the details. Example labels in the guide: **“Register now”**, **“Sign up”**.
- The video end card pairs the logo with **one** action.

### 5.5 Figure cards and captions

- Visual container: `2px` border, radius `0`, `overflow: hidden`.
- Border colors: Midnight on White; White on Midnight; Cyan for wrong-usage examples; White around pixel/code panels that sit on dark surfaces.
- Caption: `8px` top padding.
  - Label: Poppins Bold `14px / 19.6px`.
  - Description: Poppins Regular `14px / 19.6px`.
  - Label/description gap: `6px`.
- Caption text uses the section’s contrast-safe text color (Midnight on White, White on Midnight/Cyan panels where applicable).

### 5.6 Decorative motifs

Three approved decorations. **Use one per design, along an edge or corner.**

| Motif | Visual construction | Caption in guide |
| --- | --- | --- |
| **Pixel steps** | Cyan squares in a stepped pixel pattern; squares only, no curves; can be cropped along an edge/corner | “Squares only, no curves” |
| **Code tags** | Cyan tile with Midnight monospace-style Jersey 15 text, e.g. `<build />` (`34px / 37.4px`, centered); around one short word | “Around one short word” |
| **Dot network** | Constellation of dots/lines derived from the club badge; White/Cyan marks on Midnight | “From the club badge” |

The guide’s specimen row shows these as `232 × 112px` tiles with `12px` gaps. Use the third motif, the dot network, only as a graphic derived from the badge; do not turn it into a busy background behind text.

### 5.7 Layout templates

Every layout follows the same order:

> **logo → one big message → details → one button/action**

The wording in the examples is illustrative only.

| Format | Canvas | Background | Composition | Example content |
| --- | --- | --- | --- | --- |
| **Instagram post** | `1080 × 1350 px` | White | Logo top-left, club badge top-right, Jersey 15 message left, date/venue details, Cyan button, pixel steps along the bottom/right edge | “Got an idea?” / Date / Venue / Register now |
| **Story or reel** | `1080 × 1920 px` | Midnight (with `2px` White outer border in the reference) | White logo top-left, centered/stacked Jersey 15 message in White, Cyan button, pixel steps along the bottom edge | “Join the build” / Sign up |
| **Poster** | A3, 300 dpi, export as PDF | Cyan | All-Midnight logo top-left, Midnight Jersey 15 multi-line message, Midnight details, club badge in a White circle at bottom-right, pixel steps along an edge | “Code. Build. Invent.” / Date · Venue |
| **Slide, thumbnail, or screen** | `1920 × 1080 px` | White | Logo top-left, club badge top-right, one large Midnight message, speaker name/role, pixel steps along the right/bottom edge | “Opening ceremony” / Speaker name, role |

Format-specific rules:

- **Instagram post:** `1080 × 1350 px`; display message in Jersey 15 `110–180px`; keep details at Poppins `32px+` and buttons/dates at Poppins Bold `44–56px` on the full-size artboard.
- **Story or reel:** `1080 × 1920 px`; **keep text off the top `250px` and bottom `350px`**. The reference uses a Midnight background with a `2px` White border.
- **Poster:** A3, `300 dpi`, export as PDF. On Cyan, use the all-Midnight logo and **Midnight for every text element, including details**. Never use White on Cyan. The reference shows the club badge inside a White circle near the bottom-right.
- **Slide / thumbnail / screen:** `1920 × 1080 px`; one idea per slide; keep the logo in the same position every time.
- In all formats, the guide’s display examples are scaled previews; use the typographic ranges above for real 1080px-wide outputs. The reference previews use display line-height `0.95` and button padding around `0.65em × 0.5em`.

### 5.8 Video sequence

Build videos in this order:

| Order | Frame | Caption / treatment |
| --- | --- | --- |
| 1 | **Logo, 2 seconds** | White logo on Midnight |
| 2 | **People** | Name on a Cyan bar, lower left |
| 3 | **Story with captions** | White Poppins on a Midnight box |
| 4 | **End card, 3 seconds** | Logo and one action |

**Technical and motion rules**

- Export **MP4 (H.264), 1080p, 30 fps**.
- **Motion:** straight cuts, or pixels that snap in. **No spins or bounces.**
- **Sound:** licensed music only, quieter than the voice.
- Use the same palette, type, square geometry, and logo rules as static layouts.

### 5.9 Pre-post checklist

A Cyan footer band closes the guide:

- Band padding: `72px` left/right, `20px` top/bottom.
- Left block: Jersey 15 `40px / 40px` heading + Poppins Regular `16px / 23.2px` intro with `6px` top padding.
- Checklist layout: 3 columns × 2 rows; column gap `28px`; row gap `8px`.
- Checkbox: `24 × 24px`, White fill, `3px` Midnight border, `0px` radius.
- Item text: Poppins Regular `16px / 23.2px`, Midnight, indented `30px` from the checkbox.

**Checklist items**

- [ ] The logo is sharp, untouched and easy to spot
- [ ] Only the three colours, plus photos
- [ ] Only Jersey 15 and Poppins
- [ ] You can read it on a phone at arm’s length
- [ ] Date, venue and link are correct
- [ ] A second person has checked the spelling

### 5.10 Brand-guide header pattern

The guide opens with a split header that demonstrates how the system composes at document scale:

- `1800px` wide, split into a White copy panel (`~981.8px`) and a Midnight brand panel (`~818.2px`).
- Left panel: `72px` horizontal padding, `30px` top padding, `20px` bottom padding; logo followed by H1 (Jersey 15 `60px / 60px`, Midnight) and an intro paragraph (Poppins Regular `16px / 23.2px`, max width `~522px`).
- Right panel: Midnight `#0B1033`, pixel-step decoration cropped at the edge, and the Kathford IT Club badge inside a `290px` White circle (`270px` badge, `10px` ring).
- All corners remain square; the circle is only the badge plate.

---

## 6. Implementation notes

### 6.1 Using the tokens

`tokens.css` contains CSS custom properties for all tokens. Import it once in your global stylesheet:

```css
@import "./tokens.css";
```

Example button using tokens:

```css
.kc-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--kc-button-padding-y) var(--kc-button-padding-x);
  border: 0;
  border-radius: var(--kc-radius-none);
  background: var(--kc-color-cyan);
  color: var(--kc-color-text-on-accent);
  box-shadow: var(--kc-shadow-none);
  font-family: var(--kc-font-body);
  font-weight: var(--kc-font-weight-bold);
  line-height: 1;
}
```

Font files are not bundled in this repository; load Jersey 15 and Poppins from Google Fonts using the link in section 3.1.

### 6.2 Tailwind usage

`tailwind.config.mjs` mirrors the palette, typography, spacing, borders, radii, and no-shadow rule as Tailwind theme extensions. Example utilities:

```html
<div class="bg-white text-midnight font-body">
  <h2 class="font-display text-display-2">Pick the logo that suits the background</h2>
  <p class="text-body">The kathcode logo leads. The club badge supports it.</p>
  <button class="rounded-none border-0 bg-cyan px-3 py-2 font-bold text-midnight shadow-none">
    Register now
  </button>
</div>
```

- Tailwind is not currently a dependency of this Astro project; the config is ready to be used if/when Tailwind is added.
- `rounded-full` is included only for the circular badge plate; all other radius utilities resolve to `0`.
- `border` defaults to `2px` in this config to match the brand guide.
- Existing styles in `src/styles/base.css` and `src/styles/custom.css` use an older palette and Instrument Sans. They were intentionally left untouched; migrate them to these tokens when ready.

### 6.3 Source notes and resolved decisions

- **Poster text on Cyan:** Midnight on Cyan is the canonical treatment for all poster text, including “Date · Venue” and all detail copy, consistent with the poster logo, headline, and the approved readability pairs. White on Cyan is forbidden and must not be used on posters; any White-on-Cyan preview is non-canonical.
- **“Black” in layer names:** some Figma image layers use the word “black” in their names, but the actual documented palette and visible mark are **Midnight + Cyan**. Do not introduce `#000000`.
- **Not specified in the guide:** interactive hover/focus/pressed/disabled states, responsive breakpoints, dark-mode theme switching, and animation easing beyond the video rules. Keep those additions within the three-color, square-corner, no-shadow constraints when extending the system.
