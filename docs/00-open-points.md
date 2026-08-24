# 00, Open points

Everything still to close, in one place. Ordered by what blocks the launch.

Status: `BLOCKING` cannot go live without it, `DECISION` needs a call from the owner, `TODO` is work
to schedule, `ACCEPTED` is a known limitation we chose and documented.

> Same rule as the rest of `docs/`: **this repository is public.** Keep this list to facts already
> visible on the published site or to plain operational steps. No commercial strategy, no
> application infrastructure, nothing that reads as a security weakness.

Last reviewed: 2026-08-24.

---

## 1. Blocking, before the site is announced

### 1.1 The support section inside the application `BLOCKING`

The site tells brokers, in four languages, to create an account and then request broker profile
activation **from the support section inside the application**. It is the only broker acquisition
path on the site, because there is no form and no contact address.

The broker role is granted server side, not chosen at sign up, so a broker cannot self serve.

- Appears in: broker page (`access` block), FAQ, legal notice, accessibility statement, `llms.txt`.
- Owner: product team, in the application repository.
- Until it exists: the last step of the broker funnel leads nowhere, and the accessibility statement
  promises a reporting channel that does not answer.
- Files if the wording has to change: `src/copy/*/brokers.ts`, `src/copy/*/pages.ts`,
  `src/copy/*/legal.ts`. Four languages each.

### 1.2 Legal entity placeholders `BLOCKING`

Every identity field in `COMPANY` (`src/data/site.ts`) is a visible placeholder. They surface in the
footer, the legal notice, the privacy policy and the terms.

Replace all of them, set `isPlaceholder: false`, update `LEGAL_UPDATED`, then re-read the five legal
documents in four languages: some sentences are phrased around an entity in formation.

Checklist: [09, legal pages](09-legal.md).

### 1.3 Legal review `BLOCKING`

The legal texts are standard and honest, not legal advice. Two points need a Swiss lawyer:

1. **The contact obligation.** UWG / LCD art. 3 para. 1 lit. s requires a commercial site engaged in
   electronic commerce to state a clear identity and an electronic contact address. This site sells
   nothing directly and publishes no address, by decision. There is a visible placeholder note in the
   legal notice. If the answer is that an address is required, the smallest change is one line in
   `src/copy/*/legal.ts`, not a form.
2. **The wording on hosting log transfers.** The privacy page names GitHub, Inc. (United States) and
   refers to the provider contractual safeguards. Confirm the phrasing.

---

## 2. Decisions needed

### 2.1 Contact email, if the lawyer requires one `DECISION`

Only relevant if 1.3 point 1 comes back requiring an address. If so, decide which address is
published and add it to `COMPANY`. It stays a plain text line: **no mailto link, no form**, per the
product decision.

### 2.2 Analytics `DECISION` (currently: none, deliberately)

With no analytics there is no traffic data at all: GitHub Pages gives no readable logs. That is the
price of the no cookie promise, and the promise is a selling point on a privacy product.

If measurement becomes necessary, the options and what each costs are in
[12, roadmap](12-roadmap.md). Whichever is chosen, `src/copy/*/legal.ts` and the security page must be
rewritten **before** shipping it.

Free and with no tracking on the site: Search Console and Bing Webmaster Tools. Do that regardless.

### 2.3 Repository visibility `DECISION` (currently: public)

GitHub Pages on a private repository needs a Team or Enterprise plan. The current decision is a public
repository, which is why `docs/` is written to be publication safe. If the plan changes and the repo
becomes private, that constraint on `docs/` can be relaxed.

---

## 3. Go live, operational

All of these are in the checklist in [11, deployment](11-deployment.md). Listed here so nothing is
tracked in two places by accident.

| | Step | Status |
|---|---|---|
| 3.1 | Repository created under `WeAreCoverly` | `DONE` |
| 3.2 | `main` pushed, build and deploy workflows green | `DONE` |
| 3.3 | Pages source switched from the legacy branch build to **GitHub Actions** | `DONE` |
| 3.4 | Custom domain `www.wearecoverly.com` registered in Settings > Pages | `DONE` |
| 3.5 | **DNS at GoDaddy**: CNAME `www`, eight A and AAAA on the apex, parking records removed, Domain Forwarding off | `TODO` |
| 3.6 | Verify the domain for the organisation: TXT `_github-pages-challenge-wearecoverly` | `TODO` |
| 3.7 | DNS check passed, tick **Enforce HTTPS** (the certificate can take up to 24 hours) | `TODO` |
| 3.8 | Verify `wearecoverly.com` redirects to `www` | `TODO` |
| 3.9 | Verify `/sitemap.xml`, `/robots.txt`, `/llms.txt` answer on the live domain | `TODO` |
| 3.10 | Search Console and Bing Webmaster Tools: verify, submit the sitemap, check hreflang | `TODO` |
| 3.11 | Share the home URL into LinkedIn and WhatsApp, check the preview card | `TODO` |

**The order of 3.4 and 3.5 is not interchangeable.** GitHub is explicit: DNS pointing at Pages for a
domain no repository has claimed is the setup a domain takeover exploits.

Nothing about the application changes: `app` and `appdev` keep pointing at the Azure App Service.

---

## 4. Content, to schedule

### 4.1 Product visuals `TODO`

The home page carries one product illustration drawn in HTML and CSS, labelled as an example. There
are no application screenshots, by decision: the interface is still moving and stale screenshots
damage trust more than they help.

Worth revisiting once the product interface settles. If screenshots are added: four languages, both
colour schemes, and a process for re-capturing at each release, otherwise they rot.

### 4.2 Social proof `TODO`

No testimonials, customer names or user counts. None exist yet, and inventing them on a trust product
is the fastest way to lose the trust. Add them when they are real and the customer has agreed.

### 4.3 Blog and guides `TODO`

The strongest organic channel for this market, and the most work: four languages per article, and the
same off limits list from [04, content and copy](04-content-and-copy.md), which means an article may
explain how a deductible works but may not recommend one.

`src/content/` is deliberately free for an Astro content collection: the page copy lives in
`src/copy/` precisely so a future blog can take the conventional folder without a rename.

---

## 5. Depends on the application, not on this repository

| | Item | Why it matters here |
|---|---|---|
| 5.1 | Support section that accepts broker activation requests | See 1.1. Blocking |
| 5.2 | Privacy notice of the **service** | The site privacy page is scoped to the website and points at it. Without it, that pointer is dangling |
| 5.3 | General terms of the **service** | Referenced by the site terms. Also a prerequisite for enabling a local Swiss payment method after incorporation |

---

## 6. Accepted limitations

Documented on the site itself. Do not quietly drop them.

| | Limitation | Where it is stated |
|---|---|---|
| 6.1 | Accessibility reviewed internally, no independent third party audit | Accessibility statement |
| 6.2 | German, French and English are translations of the Italian master | Accessibility statement, and the note on every translated legal page |
| 6.3 | No analytics, therefore no traffic data | Privacy page, cookie page, security page |
| 6.4 | No contact form, no email address, no phone number on the site | Legal notice, FAQ, broker page |
| 6.5 | The hosting provider logs visitor IP addresses. Application documents are in Switzerland, these logs are not | Privacy page, section 3, with a highlighted note against confusing the two |

---

## 7. Fragile by design, check before changing

Things that are correct today and quietly break a published promise if touched.

| Change | What it breaks | Fix first |
|---|---|---|
| Adding any third party asset (font, video, script, embed) | The cookie page, the privacy page, the security page and the CSP all state there are none | Rewrite those pages, then relax the CSP |
| Adding JavaScript | `script-src 'none'` in the production CSP, and the accessibility statement | A decision, not a script tag |
| Adding a form | "No forms" appears in the legal notice, the FAQ and the broker page. There is also no backend | See [12, roadmap](12-roadmap.md) |
| Removing `public/.nojekyll` | Jekyll drops `_astro/` and the site loads unstyled | The workflows assert it exists |
| Removing `public/CNAME` | The custom domain is cleared on the next deploy | The workflows assert it exists |
| Changing a price in the copy instead of `src/data/site.ts` | The page, the JSON-LD and `llms.txt` start disagreeing | One fact, one source |
| Changing a headline without `npm run og` | The Open Graph card keeps the old headline | Re-render the four images |
| Combining a flipping token with a fixed one on a filled shape | The shape disappears in dark mode, invisibly in light mode | Take both halves from the same pair in `tokens.css`, see [05](05-design-system.md) |

Verifying dark mode in headless Chrome: `--blink-settings=preferredColorScheme=2` is ignored on a
fresh profile in current versions. Force it through the DevTools Protocol instead
(`Emulation.setEmulatedMedia`), or check it in a real browser.
