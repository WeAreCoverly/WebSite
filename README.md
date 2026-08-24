# Coverly, website

The public marketing site for **Coverly**, a Swiss InsurTech platform: `www.wearecoverly.com`.

Static, four languages, zero JavaScript, zero cookies, published to GitHub Pages.

This repository contains only the website. The product is a separate repository and is served from
`app.wearecoverly.com`; nothing here builds, imports or deploys it.

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type check, then a static build into dist/
npm run preview    # serve dist/ exactly as it will be published
npm run og         # re-render the Open Graph preview images (needs Chrome or Edge)
```

## What it is

| | |
|---|---|
| Framework | Astro 5, TypeScript strict, plain modern CSS |
| Output | 40 static pages: 10 pages in Italian, German, French and English |
| JavaScript shipped | None. In production a CSP with `script-src 'none'` enforces it |
| Cookies, analytics, third party requests | None. Which is why there is no consent banner |
| Forms | None. Every call to action leads into the application |
| Accessibility | WCAG 2.2 AA, light and dark |
| Hosting | GitHub Pages, custom domain, deployed by GitHub Actions on push to `main` |

## Layout

```
src/data/          facts stated once: URLs, company identity, prices, structured data
src/i18n/          languages, translated slugs, chrome strings
src/copy/          page copy, one folder per language
src/components/    header, footer, logo, icons, the sample answer, the accordion
src/page-templates/one template per page type, language agnostic
src/pages/         one dynamic route generates every page, plus sitemap, robots, llms.txt, 404
src/styles/        design tokens and the global stylesheet
public/            CNAME, .nojekyll, favicons, Open Graph images, self hosted fonts
docs/              how this site is built and why
```

## Documentation

Start at [docs/README.md](docs/README.md). The four worth reading before the first change:

- [00, open points](docs/00-open-points.md), what is still to close and what is fragile by design;
- [02, audience and funnels](docs/02-audience-and-funnels.md), why there are no forms and where every
  button goes;
- [04, content and copy](docs/04-content-and-copy.md), the tone and the claims that are off limits;
- [09, legal pages](docs/09-legal.md), the placeholders to replace before launch.

## Before going live

The company is being incorporated, so the identity fields in `src/data/site.ts` are visible
placeholders. The full checklist is in [docs/11-deployment.md](docs/11-deployment.md).

## License

Proprietary. All rights reserved.
