# 12, Roadmap

What ships at launch, what was deliberately left out, and what to do when the constraints change.

## In the first release

Ten pages in four languages, forty routes. Home, broker page, pricing, security, FAQ, and five legal
documents. Sitemap with hreflang alternates, robots allowing every crawler including the generative
ones, `llms.txt`, per language Open Graph images, a multilingual 404.

Zero JavaScript, zero cookies, zero third party requests, zero forms. WCAG 2.2 AA. Dark mode.
Published to GitHub Pages on `www.wearecoverly.com`.

## Deliberately not in it

| Left out | Why | What it would cost |
|---|---|---|
| Analytics | The no cookie promise is a selling point on a privacy product, and no marketing is planned yet | See below |
| Contact form, newsletter, demo booking | Product decision: anyone who wants to go further creates an account | A form needs a backend the site does not have |
| Application screenshots | The product interface is still moving, and stale screenshots damage trust | Re-capturing at every release, in four languages |
| Testimonials, customer logos, user counts | None exist. Inventing social proof on a trust product is the fastest way to lose the trust | Nothing, once real ones exist |
| Blog, guides, glossary | The best organic channel for this market, and also the most work | See below |
| Dark mode toggle | It would need to remember a choice, and the site stores nothing on the device | The cookie page would need rewriting |
| Cookie banner | Nothing to consent to | It arrives with the first tracker |

## Blocking, before the site is announced

1. **Legal placeholders.** [09](09-legal.md) has the checklist.
2. **Legal review.** In particular the contact obligation and the wording on hosting log transfers.
3. **The support section inside the application.** The site tells brokers, in four languages, to
   request activation there. Until it exists, the only broker acquisition path on the site ends
   nowhere. This is the single most important dependency and it is not in this repository.

## Worth doing soon

- **Application privacy notice.** The site privacy page is scoped to the website and points at it.
- **A first external accessibility check**, so the known limitation in the statement can be dropped.
- **Search Console and Bing Webmaster Tools**, which give indexing coverage and query data without a
  single line of tracking on the site.

## When the constraints change

### If measurement becomes necessary

Options, in increasing order of what they cost the privacy story:

1. **Search Console only.** Impressions, queries, click through. No tracking on the site. Free, and
   it should be done regardless.
2. **A cookieless analytics tool** (Plausible, Umami, GoatCounter), self hosted or Swiss hosted. No
   cookie, no cross site identifier, usually no banner required, but it does add a third party
   request. The cookie page and the privacy page both need rewriting, and the site can no longer say
   it loads nothing from outside.
3. **Google Analytics.** Cookies, a banner, and a privacy page that contradicts what the product
   sells. Not recommended for this site.

Whichever is chosen: update `src/copy/*/legal.ts` and the security page **before** shipping it, not
after.

### If a blog is added

The organic opportunity is real: people search "franchigia LaMal", "Versicherung kündigen Frist",
"résilier assurance délai" in large numbers, and the FAQ page already ranks for that shape of query.

Constraints that carry over: four languages per article, no advice (an article explaining how a
deductible works is information, an article recommending a deductible is not), and the same off
limits list from [04](04-content-and-copy.md).

Astro content collections are the natural fit, and `src/content/` is free for exactly that: the page
copy deliberately lives in `src/copy/`, so a future collection can take the conventional folder
without a rename.

### If a form is ever needed

There is no backend and no endpoint. The options are an external service, which sends visitor data
off the site and out of Switzerland, or a small function in the Azure resource group where the
application already lives, which keeps the data in the same place as everything else. The second is
the only one consistent with what the site says about itself.

That decision changes the privacy page, the cookie page, the CSP (`form-action` and `connect-src`)
and the "no forms" line in the legal notice and FAQ.

### If the product changes

The pages most likely to go stale, in order: pricing, security (data location and delegation
behaviour), FAQ, and the sample answer on the home page. Prices live in `src/data/site.ts` and are
the easy case. The others are prose in four languages, so a product change that touches delegation or
data residency is a copy change here as well.
