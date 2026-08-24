# 05, Design system

The site and the product are one brand. Every value here is taken from the application theme
(`Coverly/src/frontend/src/styles/themes/_coverly-professional.scss` and its frontend guidelines) and
restated as CSS custom properties in `src/styles/tokens.css`.

**Rule: no raw hex outside `tokens.css`.** Components reference `var(--cv-*)` only.

## Colour

| Token | Light | Dark | Role |
|---|---|---|---|
| `--cv-navy` | `#1E3A5F` | `#16283F` | Brand, primary button, navy bands, footer |
| `--cv-navy-dark` | `#162C48` | `#101D2E` | Hover of the primary button |
| `--cv-blue` | `#2D6DB5` | same | Eyebrow labels, accents in text |
| `--cv-accent` | `#00B4D8` | same | AI cues, rules, glows. **Decorative only** |
| `--cv-bg` | `#F7F9FC` | `#0F172A` | Page background |
| `--cv-bg-alt` | `#EEF2F8` | `#131F38` | Alternating band |
| `--cv-surface` | `#FFFFFF` | `#1E293B` | Cards, header |
| `--cv-border` | `#E2E8F0` | `#334155` | Separators |
| `--cv-text` | `#1A1A2E` | `#E2E8F0` | Body text |
| `--cv-text-muted` | `#5A6472` | `#A9B6C8` | Secondary text |
| `--cv-link` | `#2D6DB5` | `#8FC2F0` | Links |
| `--cv-outline` | `#1E3A5F` | `#C3D0E0` | Ghost button border and label |
| `--cv-focus` | `#1E3A5F` | `#00B4D8` | Focus ring |
| `--cv-navy-fixed` | `#1E3A5F` | same | Brand navy that never flips, for foregrounds on surfaces that stay light |
| `--cv-icon-bg` / `--cv-icon-fg` | `#CDF1FA` / `#1E3A5F` | `#14384A` / `#7DD8F0` | Icon chip inside a card |
| `--cv-marker-bg` / `--cv-marker-fg` | `#1E3A5F` / `#FFFFFF` | `#C3D0E0` / `#0F172A` | Numbered step markers |
| `--cv-on-navy-surface` | `#FFFFFF` | `#F1F5FB` | The light button sitting on a navy band |

### The failure mode these last four exist to prevent

Half the pair from a flipping token and half from a fixed one. It is invisible in light mode and
produces navy on navy in dark mode. Two real cases, both caught in review:

- the card icon took its background from `--cv-accent-soft` (which flips to a dark teal) and its
  glyph from `--cv-navy` (which flips *darker*): the icon vanished;
- the footer button took its background from `--cv-surface` (which flips to slate) and its label
  from `--cv-navy`: the button vanished.

**Rule: a filled shape carrying a glyph takes both halves from the same pair.** If a new one is
needed, add a pair to `tokens.css` rather than combining two existing tokens.

### The same mistake, one level up: a card on a coloured band

`.section--navy` sets `color: white` on everything inside it. A component that paints its own light
background and does **not** set its own `color` inherits that white and ends up white on white.

This shipped once, in `ChatSample.astro`. It was invisible in two ways at once: the component only
renders inside the navy band below 62rem, so no desktop screenshot showed it, and in dark mode the
card surface is dark, so white text on it looked correct. It was only wrong in light mode, on a
phone.

**Rule: any component that sets `background-color` also sets `color`.** Never inherit a text colour
across a background change. Elements that sit *outside* the card, on the band itself, do the
opposite and follow the band: see the `:global(.section--navy) .chat__note` rule.

### Contrast, measured

These are the ratios that decided the palette. Recheck them if a value changes.

| Pair | Ratio | Verdict |
|---|---|---|
| Navy on white | 11.5:1 | Passes AAA. Carries body text, buttons, the focus ring |
| White on navy | 11.5:1 | The navy bands and the footer are safe |
| `--cv-blue` on white | 5.3:1 | Passes AA for text |
| `--cv-text-muted` on white | 6.1:1 | Passes AA. Note this is **darker** than the application `$text-muted` (`#6B7280`, 4.6:1), which was tightened here for a page of continuous reading |
| **Turquoise on white** | **2.5:1** | **Fails AA for text and fails 1.4.11 for controls.** Decorative only: rules, glows, small icons beside a label, never text on light, never a button fill under white text |
| Turquoise on the dark body | 7.2:1 | Passes, which is why the dark mode focus ring is allowed to be turquoise |
| `--cv-link` dark on the dark body | 9.5:1 | The light mode blue would be 3.4:1 there and fails, hence the separate token |
| `--cv-outline` dark | 8.9:1 | The brand navy on a dark surface is about 1.2:1 and would be invisible |

The last three rows are the reason dark mode has its own tokens rather than a filter.

## Typography

**Inter**, self hosted as two variable woff2 subsets (latin, latin extended) in `public/fonts/`.
Never from Google Fonts: that request would send every visitor IP to a third party, and the privacy
page would have to declare it.

Sizes are fluid `clamp()` values in rem, from a 375px minimum to a 1280px maximum, so browser zoom
and user font size settings keep working (WCAG 1.4.4).

| Token | Use |
|---|---|
| `--cv-text-4xl` | h1 |
| `--cv-text-3xl` | h2, large figures |
| `--cv-text-xl` | h3 |
| `--cv-text-lg` | Lead paragraphs, accordion questions |
| `--cv-text-base` | Body |
| `--cv-text-sm` | Secondary, navigation, captions |
| `--cv-text-xs` | Legal fine print, citation labels |

Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`. Figures use
`font-variant-numeric: tabular-nums` through the `.tabular` class.

## Spacing and shape

8px base scale, `--cv-1` (0.25rem) to `--cv-11` (6rem). Section padding is fluid
(`--cv-section-y`), as is the page gutter (`--cv-gutter`).

Card radius 16px, button radius 12px, input radius 10px, pill 999px. Card shadow
`0 2px 8px rgb(0 0 0 / 8%)`, raised to 12% on hover. All of it matches the application.

Two container widths: `--cv-container` (74rem) for wide layouts, `--cv-container-narrow` (46rem) for
reading pages (FAQ, legal).

## Components

In `src/components/`:

| File | Notes |
|---|---|
| `Logo.astro` | The lockup redrawn inline so it inherits the current colour. The check inside the shield is painted with the surface colour behind the mark, so it survives both palettes and the navy footer |
| `Header.astro` | Sticky. Mobile menu is a native `<details>` |
| `Footer.astro` | Navy. Carries the company block and the incorporation notice |
| `LanguageSwitcher.astro` | Four plain links, not a dropdown |
| `Icon.astro` | One inline SVG set, Material silhouettes, decorative and `aria-hidden` |
| `ChatSample.astro` | The sample answer with citations |
| `Accordion.astro` | Native `<details>`, no script |

Shared classes (`.btn`, `.card`, `.chip`, `.badge`, `.list-check`, `.list-cross`, `.accordion`,
`.prose`, `.table-wrap`) live in `src/styles/global.css`. Anything used by one page stays in that
page scoped `<style>` block.

## Dark mode

Follows `prefers-color-scheme` only. There is no toggle, because a toggle needs to remember a choice,
and the site writes nothing to the visitor device. Every token has a dark value; nothing is inverted
with a filter.

Test both modes on every change. In headless Chrome, force one with
`--blink-settings=preferredColorScheme=1` (light) or `=2` (dark).

## Motion

Transitions are 160ms and limited to colour, border, transform and shadow. Everything is disabled
under `prefers-reduced-motion: reduce`, including smooth scrolling.

## Imagery

No photography, no stock, no application screenshots. The visual language is: the brand mark, the
inline icon set, the HTML and CSS product illustration, tinted card surfaces, and one turquoise
radial glow in the hero backgrounds.

The Open Graph previews (`public/og-image*.png`, one per language) are the only raster images, and
they are generated by `npm run og` from `scripts/render-og.mjs`.
