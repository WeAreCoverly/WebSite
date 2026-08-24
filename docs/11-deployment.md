# 11, Deployment

Target: **GitHub Pages**, custom domain `www.wearecoverly.com`, published by GitHub Actions on every
push to `main`.

## What GitHub Pages gives, and what it does not

Static files over HTTPS, a free managed certificate, and an automatic redirect from the apex domain
to `www` once both are configured. That is all it does, and the site is designed around the gaps:

| Not available | Consequence |
|---|---|
| Server side redirects | Italian lives at the root as a real page. Language routing is static, never a redirect |
| Custom HTTP headers | The CSP is a `<meta http-equiv>` tag. HSTS is not ours to set: GitHub "Enforce HTTPS" covers the transport |
| Rewrites | Every internal link, canonical and sitemap entry uses the exact URL with its trailing slash |
| Server logs we can read | No traffic data at all. See [12](12-roadmap.md) |
| Pages on a private repo | Needs GitHub Team or Enterprise. On the free plan the repository must be public |

## Repository setup, once

1. Create the repository under the `WeAreCoverly` organisation, push this project to `main`.
2. **Settings > Pages > Build and deployment > Source: GitHub Actions.** Not "Deploy from a branch".
3. **Settings > Pages > Custom domain:** `www.wearecoverly.com`. Wait for the DNS check.
4. Tick **Enforce HTTPS** once the certificate is issued (usually a few minutes, sometimes an hour).

`public/CNAME` already contains the domain and is copied into every build. Keep it: if the domain
were only set in the repository settings, a deploy would clear it.

## DNS, at GoDaddy

The zone already carries `app` and `appdev` pointing at the Azure App Service. These records are new
and independent; nothing about the application changes.

| Record | Name | Value |
|---|---|---|
| CNAME | `www` | `wearecoverly.github.io` |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

The apex records make `wearecoverly.com` redirect to `www.wearecoverly.com`, handled by GitHub. Check
the current GitHub Pages IP addresses in their documentation before entering them: they change rarely
but they do change.

## The workflows

`.github/workflows/deploy.yml` on push to `main`: install, `npm run build` (which runs `astro check`
first), verify the artifact, upload, deploy. Concurrency group `pages`, never cancelling a deploy in
flight.

`.github/workflows/ci.yml` on every other branch and on pull requests: the same build, without the
deploy.

Both assert five files exist in `dist/` before publishing, because each of these fails silently and
is only visible once the site is live:

| File | If missing |
|---|---|
| `CNAME` | The custom domain is cleared and the site answers only on `*.github.io` |
| `.nojekyll` | Jekyll drops folders beginning with `_`, including Astro `_astro/`. The site loads with no CSS |
| `404.html` | Unmatched paths get GitHub generic error page |
| `sitemap.xml` | Indexing degrades quietly |
| `robots.txt` | Same |

## Go live checklist

Content and legal:

- [ ] Placeholders replaced, see [09](09-legal.md).
- [ ] Legal texts reviewed by a lawyer.
- [ ] The support section exists inside the application and accepts broker activation requests, since
      the site promises it in four languages. See [02](02-audience-and-funnels.md).

Technical:

- [ ] `npm run build` green locally.
- [ ] `npm run preview` and walk all ten pages in all four languages.
- [ ] Both colour schemes, 375px and 1400px, keyboard pass on the home page.
- [ ] Open Graph images current (`npm run og` after any headline change).
- [ ] DNS records in place, DNS check passed, Enforce HTTPS ticked.
- [ ] `https://www.wearecoverly.com/sitemap.xml`, `/robots.txt`, `/llms.txt` all answer.
- [ ] `https://wearecoverly.com` redirects to `www`.
- [ ] A wrong URL returns the 404 page, not GitHub default.
- [ ] Every call to action lands on `app.wearecoverly.com`.
- [ ] Share the home page URL into LinkedIn and WhatsApp and check the preview card.

After launch:

- [ ] Google Search Console and Bing Webmaster Tools: verify, submit the sitemap, check hreflang.
- [ ] Ask a few assistants what Coverly is and read the answers. See [08](08-seo.md).

## Rollback

Every deploy is a full static artifact. To roll back, revert the commit on `main` and let the
workflow republish, or re-run the previous successful run from the Actions tab. There is no state, no
database and no migration: the previous version is simply the previous set of files.

## Cost

Zero. GitHub Pages on a public repository, GitHub Actions minutes on a public repository, and a
domain you already own.
