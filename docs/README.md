# Coverly website, documentation

The public marketing site for Coverly: `www.wearecoverly.com`. Static, four languages, zero
JavaScript, published to GitHub Pages.

This is a separate repository from the product. The application lives in the `Coverly` repo and is
served from `app.wearecoverly.com`; nothing here builds, imports or deploys it.

> **This repository is public.** These documents describe how the website is built and why. They
> deliberately contain no commercial strategy, no infrastructure detail of the application, and no
> internal reasoning that is not already visible on the published pages. If a note would be
> uncomfortable to read on the site itself, it does not belong here.

## Read in this order

| # | Document | What it answers |
|---|---|---|
| 00 | [Open points](00-open-points.md) | What is still to close, what blocks the launch, what is fragile |
| 01 | [Product brief](01-product-brief.md) | What Coverly is, and the boundaries the copy must respect |
| 02 | [Audience and funnels](02-audience-and-funnels.md) | Who the site talks to, where every button goes, why there are no forms |
| 03 | [Information architecture](03-information-architecture.md) | Pages, URLs, language routing, section order |
| 04 | [Content and copy](04-content-and-copy.md) | Tone of voice, claims that are off limits, how to edit copy |
| 05 | [Design system](05-design-system.md) | Colour, type, spacing, components, and the measured contrast ratios |
| 06 | [Accessibility](06-accessibility.md) | The WCAG 2.2 AA target, what was built for it, how to check it |
| 07 | [Internationalisation](07-i18n.md) | Four languages, translated slugs, how to add or change a string |
| 08 | [SEO and GEO](08-seo.md) | Indexing for search engines and for answer engines |
| 09 | [Legal pages](09-legal.md) | What each legal document says, and the placeholder replacement checklist |
| 10 | [Tech stack](10-tech-stack.md) | Astro, the zero JavaScript rule, project layout, conventions |
| 11 | [Deployment](11-deployment.md) | GitHub Pages, DNS, the go-live checklist |
| 12 | [Roadmap](12-roadmap.md) | What ships at launch, what is deliberately deferred |

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # astro check, then a static build into dist/
npm run preview    # serve dist/ exactly as it will be published
npm run og         # re-render the Open Graph preview images
```

## The five rules this site does not break

1. **No forms, anywhere.** No contact form, no newsletter, no email address, no phone number. Every
   action leads into the application. See [02](02-audience-and-funnels.md).
2. **No cookies, no analytics, no third party requests.** Which is why there is no consent banner,
   and why the fonts are self hosted. See [09](09-legal.md).
3. **No JavaScript.** Every interactive pattern is a link or a native `<details>`. In production a
   Content Security Policy with `script-src 'none'` enforces it. See [10](10-tech-stack.md).
4. **No claim that Coverly advises, compares or sells insurance.** See [01](01-product-brief.md).
5. **No page in fewer than four languages.** The build fails if a translation is missing. See
   [07](07-i18n.md).
