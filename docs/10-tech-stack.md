# 10, Tech stack

## What it is

**Astro 5, TypeScript strict, plain modern CSS, static output.** No UI framework, no CSS framework,
no client runtime. The build produces a folder of HTML, CSS, two fonts and five images.

## Why not reuse the application frontend

The product is a React 19 SPA built on a Bootstrap admin template, with around sixty runtime
dependencies (MSAL, ApexCharts, Formik, a calendar, a rich text editor). It is the right tool for an
authenticated application and the wrong one for a marketing site: client rendered, heavy, and
invisible to a crawler without a rendering pass.

What is shared with the product is the part that should be: the design tokens, the typeface, the
shape language and the vocabulary. Those are restated as CSS custom properties in
`src/styles/tokens.css` with the source values noted in comments, so the two stay recognisably one
brand. See [05](05-design-system.md).

## Why Astro

- Static output by default, zero JavaScript unless you ask for it. That is the whole requirement.
- File based routing plus `getStaticPaths`, which lets one route file generate forty localised pages
  from the slug map.
- Scoped component styles without a CSS-in-JS runtime.
- `astro check` type checks components and page props, so a missing translation is a build error.
- No lock in: the output is plain HTML.

## The zero JavaScript rule

The site ships no scripts. Every interactive pattern is either a link or a native `<details>`:

| Need | Solution |
|---|---|
| Mobile menu | `<details>` in `Header.astro` |
| FAQ accordions | `<details>` in `Accordion.astro` |
| Language switch | Four `<a>` elements |
| Dark mode | `prefers-color-scheme`, no toggle, nothing stored |
| Smooth scroll | `scroll-behavior`, disabled under reduced motion |

In production `BaseLayout.astro` emits a Content Security Policy meta tag with `script-src 'none'`,
`connect-src 'none'`, `form-action 'none'` and `img-src 'self' data:`. The promise becomes something
the browser enforces, and a third party asset added by accident fails visibly in the console instead
of quietly shipping.

It is skipped in dev, because the Astro dev server injects its own hot reload client.

If a future requirement genuinely needs JavaScript, it needs a decision, not a script tag: the CSP,
the cookie page and the accessibility statement all describe a site that has none.

## Project layout

```
astro.config.mjs           site URL, trailing slash, static output
src/
  data/
    site.ts                URLs, company identity, prices, product facts. One source for all of them
    schema.ts              JSON-LD builders
  i18n/
    config.ts              languages, page keys, translated slugs, path helpers
    ui.ts                  chrome strings in four languages
  copy/
    types.ts               the shape of every page
    index.ts               registry, Lang -> content
    it|de|fr|en/           home, brokers, pages, legal
  components/              Logo, Header, Footer, LanguageSwitcher, Icon, ChatSample, Accordion
  layouts/BaseLayout.astro head, header, main, footer
  page-templates/          one per page type, language agnostic
  pages/
    [...slug].astro        all forty pages
    404.astro              multilingual, noindex
    sitemap.xml.ts robots.txt.ts llms.txt.ts
  styles/
    tokens.css global.css
public/                    CNAME, .nojekyll, favicons, OG images, fonts
scripts/render-og.mjs      Open Graph rendering, headless Chrome
docs/                      this documentation
```

## Conventions

- **Tabs** for indentation, matching the application repo. `.editorconfig` carries it.
- **English** in code, comments, commit messages and documentation. Only the copy values are
  translated. Same rule as the product repo.
- **No raw hex outside `tokens.css`.**
- **No copy inside markup.** Templates read from `src/copy/`, so one template serves four languages.
- **No fact typed twice.** Prices, URLs and company identity come from `src/data/site.ts`.
- Comments explain **why**, not what. Where a value looks arbitrary (a contrast ratio, a
  pre-computed shade, a workaround for a Chrome quirk), the reason is written down next to it.

## Commands

```bash
npm run dev        # dev server on 4321
npm run build      # astro check, then static build into dist/
npm run build:fast # skips the type check, for a quick look
npm run preview    # serves dist/ exactly as it will be published
npm run check      # type check only
npm run og         # re-render the Open Graph images (needs Chrome or Edge)
```

## Dependencies

One runtime dependency, `astro`, plus `@astrojs/check` and `typescript` for the type check. That is
deliberate: on a site whose privacy page claims no third party assets, every dependency added is a
claim to re-verify.

Before adding one, ask whether it would put a request, a cookie or a script on the page. If yes, the
answer is no.
