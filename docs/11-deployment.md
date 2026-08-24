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

**Order matters, and it is the opposite of the intuitive one.** GitHub is explicit about it: claim
the domain in GitHub *before* pointing DNS at it. DNS that points at GitHub Pages for a domain no
repository has claimed is exactly the setup a domain takeover exploits.

1. Create the repository under the `WeAreCoverly` organisation and **push this project to `main`**.
   This has to come first. On an empty repository the Pages settings are inert: the page says
   "GitHub Pages is currently disabled. You must first add content to your repository", the source
   cannot be switched, and saving a custom domain answers **404** on
   `/settings/pages/cname`, because the endpoint does not exist until Pages is enabled.
2. **Settings > Pages > Build and deployment > Source: GitHub Actions.** Not "Deploy from a branch",
   which is the default and would publish the repository source instead of the built site.
3. Let the first deploy finish, then set the custom domain to `www.wearecoverly.com` under
   Settings > Pages. **The `CNAME` file in the artifact does not register it.** That is legacy
   branch-build behaviour; with the Actions build type the domain lives in the repository settings,
   and `public/CNAME` exists so a later deploy does not clear it. Registering the domain here, before
   DNS points at it, is also what closes the takeover window.
4. **Only now** create the DNS records below.
5. Wait for the DNS check to pass, then tick **Enforce HTTPS**. The certificate can take up to 24
   hours to become available, though it is usually minutes.

Two things to expect on the very first push, neither of which is a failure:

- `actions/configure-pages@v5` enables Pages by itself, but it enables it as the **legacy** build
  type, which starts a second, competing `pages-build-deployment` run that publishes the repository
  source through Jekyll instead of the built site. Switching the source to GitHub Actions and
  re-running the deploy replaces it;
- until the custom domain is set, the site answers on the project path
  `wearecoverly.github.io/WebSite/`, where every asset and link is broken. The site is built for a
  domain root, not a subpath, so that URL is not a useful preview. Use `npm run preview` locally.

Keep `public/CNAME` in the repository. If the domain were only set in the repository settings, a
deploy would clear it.

### Verify the domain for the organisation

Recommended, not required, and worth the five minutes: it stops anyone else from claiming a
`wearecoverly.com` subdomain on GitHub Pages if this repository is ever deleted, made private, or
unlinked.

**Organisation settings > Pages > Add a domain.** GitHub issues a token; add it as a TXT record named
`_github-pages-challenge-wearecoverly`, then confirm.

## DNS, at GoDaddy

The zone is on GoDaddy nameservers (`ns67`/`ns68.domaincontrol.com`) and already carries the
application and the Microsoft 365 mail setup. The records below are additions and replacements for
the web root only; nothing about the application or email changes.

### Add

| Type | Name | Value | TTL |
|---|---|---|---|
| CNAME | `www` | `wearecoverly.github.io` | 600 |
| A | `@` | `185.199.108.153` | 600 |
| A | `@` | `185.199.109.153` | 600 |
| A | `@` | `185.199.110.153` | 600 |
| A | `@` | `185.199.111.153` | 600 |
| AAAA | `@` | `2606:50c0:8000::153` | 600 |
| AAAA | `@` | `2606:50c0:8001::153` | 600 |
| AAAA | `@` | `2606:50c0:8002::153` | 600 |
| TXT | `_github-pages-challenge-wearecoverly` | token from GitHub | 600 |

The CNAME target is the **organisation** Pages host, without the repository name.

### Remove or replace

- the parked A records on `@`, which currently point at GoDaddy parking;
- the default `www` CNAME pointing at `@`.

Both have to be **edited or deleted**, not worked around. GoDaddy refuses a second CNAME with the
same name, so adding `www` while the default `www` still points at `@` silently does nothing: the
zone keeps the old record and the site never resolves.

### Disconnect the GoDaddy site products first

This one costs an afternoon if it is missed. A **Website Builder** site (Websites + Marketing) or a
**Domain Forwarding** rule lives *outside* the DNS records table, and either one overrides `@` and
`www` at publish time whatever the table says. The records look correct in the control panel, the
zone serial increments when you edit them, and the authoritative nameservers keep answering with
GoDaddy's addresses.

The visible symptom is a GoDaddy holding page on the domain, "Coming soon" or similar, with a
GoDaddy promotional banner across the top.

Deleting the `A @ WebsiteBuilder Site` row from the records table does **not** fix it: the product
re-asserts the connection. The site itself has to be unpublished, deleted, or pointed at a different
domain, from **My Products > Websites + Marketing**.

The signature is unmistakable once you know it. Ask the domain who is answering:

```bash
curl -sI http://www.wearecoverly.com/
```

```
HTTP/1.1 301 Moved Permanently
location: http://wearecoverly.com/
server: DPS/2.0.0+sha-...        <- GoDaddy Domain Parking Service
x-siteid: eu-central-1
```

`server: DPS` is GoDaddy. GitHub Pages answers with `server: GitHub.com`. That one header settles
whether the problem is DNS or a GoDaddy product holding the name.

Once the site is disconnected, re-check the `www` CNAME: while GoDaddy held the name it may not have
published your edit, so it can need saving a second time.

A related symptom, worth recognising: forwarding only holds IPv4. If the AAAA records are already
correct the domain answers from GitHub over IPv6 and from GoDaddy over IPv4 at the same time, which
is enough for GitHub to validate the domain and issue the certificate while the site still does not
load for most people.

### Check what the zone actually contains

Public resolvers cache, so they can show the old answer for up to an hour after a change and the new
one before it is really live. Ask GoDaddy's own nameservers instead, which is the authoritative
answer with no cache in the way:

```bash
nslookup -type=CNAME www.wearecoverly.com ns67.domaincontrol.com
nslookup -type=A wearecoverly.com ns67.domaincontrol.com
nslookup -type=AAAA wearecoverly.com ns67.domaincontrol.com
```

`www` must answer `wearecoverly.github.io`, and the apex must answer the four `185.199.10x.153`
addresses. Anything else means the records were not saved, whatever the control panel shows.

### Never touch

`MX`, `SPF`, `DMARC`, `autodiscover` and the Microsoft verification TXT: the domain runs Microsoft
365 email. The `app` and `appdev` CNAMEs belong to the Azure App Service.

### Caveats

- GoDaddy does not support `ALIAS`/`ANAME` records, which is why the apex uses eight A and AAAA
  records rather than one alias to `wearecoverly.github.io`.
- Do not add a wildcard record (`*.wearecoverly.com`). GitHub warns that it is an immediate domain
  takeover risk even on a verified domain.
- No `CAA` records exist on the zone today. If any are added later they must allow `letsencrypt.org`,
  otherwise the managed certificate cannot be issued.
- Re-check the GitHub Pages IP addresses in their documentation before entering them. They change
  rarely, but they do change, and a stale set fails silently as a domain that simply does not answer.

The apex records exist so `wearecoverly.com` redirects to `www.wearecoverly.com`. GitHub creates that
redirect itself once both are configured. Do not use GoDaddy Forwarding for it: forwarding breaks the
certificate on the apex.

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
- [ ] Custom domain registered in GitHub **first**, then DNS records in place, DNS check passed,
      domain verified for the organisation, Enforce HTTPS ticked.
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
