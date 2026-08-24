# 06, Accessibility

Target: **WCAG 2.2, level AA**, on every page and in both colour schemes.

In Switzerland the formal obligation (LDis / BehiG and its ordinance) applies to public bodies, not
to a private company, and the European Accessibility Act does not reach a Swiss only market. So this
is a voluntary commitment. It is published as such on the accessibility statement page, without
claiming a conformity that has not been independently audited.

## What was built for it

### Structure

- One `<h1>` per page, headings in order with no skipped levels.
- Real landmarks: `<header>`, `<nav>`, `<main id="main">`, `<footer>`. Every `<nav>` has an
  `aria-label`, so the four of them on a page are distinguishable.
- A skip link, first focusable element on the page, visible on focus.
- Lists are lists, tables have `<th scope="row">`, the accordion questions are headings inside their
  `<summary>` so the outline stays correct.

### Keyboard

- Everything interactive is a link or a native `<details>`. There is no custom widget, so there is no
  custom focus management to get wrong.
- `:focus-visible` gives a 3px outline with 3px offset, and it is never removed. The ring colour
  switches per context: navy on light surfaces (11.5:1), turquoise on navy bands and in dark mode
  (7.2:1). WCAG 1.4.11 needs 3:1 and turquoise on white is only 2.5:1, which is why it is not used
  there.
- Tab order is document order. Nothing is positioned out of sequence.

### Colour and contrast

- Body text at 4.5:1 or better, interface elements at 3:1 or better, in both schemes. The measured
  table is in [05, design system](05-design-system.md).
- **No information carried by colour alone.** The current page in the navigation is marked by weight
  and an underline as well as colour; the current language likewise; the does / does not lists use a
  glyph as well as a tint.

### Text and layout

- Sizes in rem with `clamp()`, so browser zoom and user font size settings work. Readable and usable
  at 200% zoom, with no horizontal scrolling.
- Usable from 320px wide. Verified at 375px.
- Wide content (the broker pricing table) scrolls inside its own `.table-wrap`; the page body never
  scrolls sideways.
- Line height 1.6 for body, 1.75 for long form legal text.

### Motion and preferences

- `prefers-reduced-motion: reduce` disables every transition, animation and smooth scroll.
- `prefers-color-scheme` is respected, and no colour choice is stored on the device.

### Language

- `<html lang>` carries the right BCP 47 tag per version (`it-CH`, `de-CH`, `fr-CH`, `en`).
- The language switcher links carry `lang` and `hreflang` on each option, so a screen reader
  pronounces "Deutsch" in German.
- The 404 page marks each translated block with its own `lang`.

### No JavaScript

The site ships none. Nothing on it depends on scripts being enabled, available or having finished
loading. In production a Content Security Policy with `script-src 'none'` makes that enforceable
rather than merely intended.

## Known limitations, stated on the site

1. The review was internal: manual checks plus automated tooling. No independent third party audit
   has been carried out.
2. German, French and English are translations of the Italian master and may read less naturally.

Both appear in the published accessibility statement. Do not quietly drop them.

## How to check a change

Manual, in this order, on the page you touched:

1. **Keyboard only.** Tab from the top. The skip link appears first. Every stop shows a visible ring.
   The mobile menu opens with Enter and closes with Enter or Escape. Nothing is reachable that should
   not be, nothing interactive is skipped.
2. **200% zoom** in the browser. No horizontal scrollbar, no clipped text, no overlapping.
3. **320px width.** Use a 320px iframe if your headless Chrome enforces a minimum window width, which
   it does on Windows: a screenshot at `--window-size=375` renders the layout at about 500px and
   silently crops it, which looks exactly like an overflow bug and is not one.
4. **Both colour schemes**, with the `--blink-settings=preferredColorScheme` flag.
5. **Contrast** of any new colour pair, against the table in [05](05-design-system.md). New pair, new
   measurement, no exceptions. Pay particular attention to filled shapes carrying a glyph: both
   halves come from the same token pair, never one flipping token plus one fixed one.
6. **Scripts disabled.** Nothing should change, because there are none.

Automated tooling (axe, Lighthouse, WAVE) catches the mechanical failures and should stay clean, but
it cannot see the ones that matter most here: a heading level used for visual size, a link labelled
"read more", or an illustration whose caption was dropped.

## When adding a component

- Prefer a native element. If the answer involves `role=`, look for the element that already does it.
- New colour pair, measure it.
- New icon: decorative, `aria-hidden="true"`, always beside a text label. Never an icon alone as the
  only label of a link.
- New interactive pattern: if it cannot be built without JavaScript, it does not belong on this site.
