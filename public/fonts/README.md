# Fonts

**Inter**, by Rasmus Andersson, licensed under the SIL Open Font License 1.1. The full licence text
is in `OFL.txt` next to the font files, as the licence requires when the fonts are redistributed.

| File | Subset | Weights |
|---|---|---|
| `inter-latin.woff2` | latin | 400 to 700, variable |
| `inter-latin-ext.woff2` | latin extended | 400 to 700, variable |

Two subsets, split by `unicode-range` in `src/styles/global.css`, so a page that never needs a
latin extended character never downloads that file.

## Why they are here and not on a CDN

A request to Google Fonts would send every visitor IP address to a third party, which the privacy
page would then have to declare, and which would contradict what the site says about itself. Self
hosting keeps every request first party. See `docs/09-legal.md`.

## Replacing them

Fetch the woff2 files Google Fonts serves for Inter and keep the `unicode-range` declarations in
`global.css` in sync with the subsets you download. The `<link rel="preload">` in
`src/layouts/BaseLayout.astro` points at the latin subset, which covers most of what these four
languages need.
