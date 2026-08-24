# 03, Information architecture

Pages, URLs, routing, and the order of the sections on each page.

## The ten pages

| Key | Purpose | In navigation |
|---|---|---|
| `home` | Customer entry page, the full argument in one scroll | header, footer |
| `brokers` | Broker entry page | header, footer |
| `pricing` | The three plans in full, with commercial terms | header, footer |
| `security` | Delegation, data location, how the assistant is scoped, what this site does | header, footer |
| `faq` | Grouped questions with self contained answers | header, footer |
| `legalNotice` | Company identification | footer |
| `privacy` | Privacy policy for this website | footer |
| `cookies` | Why this site sets none | footer |
| `terms` | Terms of use of this website | footer |
| `accessibility` | Accessibility statement | footer |

Ten pages in four languages is forty routes, plus `/404.html`, `/sitemap.xml`, `/robots.txt` and
`/llms.txt`.

## URLs

Italian is the pilot language and lives at the site root, so `/` is a real page and never a redirect.
GitHub Pages cannot redirect, and a client side redirect is impossible on a site that ships no
JavaScript. The other three languages sit under a prefix.

Slugs are translated. A German visitor reads `/de/preise/`, not `/de/pricing/`.

```
/                          /de/                     /fr/                        /en/
/broker/                   /de/broker/              /fr/courtiers/              /en/brokers/
/prezzi/                   /de/preise/              /fr/tarifs/                 /en/pricing/
/sicurezza/                /de/sicherheit/          /fr/securite/               /en/security/
/domande-frequenti/        /de/haeufige-fragen/     /fr/questions-frequentes/   /en/faq/
/note-legali/              /de/impressum/           /fr/mentions-legales/       /en/legal-notice/
/privacy/                  /de/datenschutz/         /fr/confidentialite/        /en/privacy/
/cookie/                   /de/cookies/             /fr/cookies/                /en/cookies/
/condizioni-di-utilizzo/   /de/nutzungsbedingungen/ /fr/conditions-utilisation/ /en/terms-of-use/
/accessibilita/            /de/barrierefreiheit/    /fr/accessibilite/          /en/accessibility/
```

Every URL ends with a trailing slash, matching `trailingSlash: 'always'` in `astro.config.mjs`, so
internal links, canonicals and sitemap entries are byte identical to what the server answers on. No
redirect is ever needed, which matters because none is available.

## Where this is defined

`src/i18n/config.ts` is the single source of truth: the language list, the page keys, the slug per
language, the navigation order and the sitemap priority. From it come the routes, the header and
footer links, the language switcher, the hreflang block and the sitemap.

`src/pages/[...slug].astro` turns that map into forty static pages. There are no per page route
files: adding a page means adding a key and four slugs, and everything else follows.

## Section order, home page

Deliberate, and worth keeping:

1. **Hero.** Headline, one paragraph, two calls to action, three trust lines. On wide screens the
   product illustration sits beside it.
2. **The problem.** Four cards. Nothing about Coverly yet, only the situation the reader recognises.
3. **How it works.** Three steps: upload, the AI reads and sorts, ask.
4. **The proof.** The answer with its citations, on a navy band. On wide screens the illustration is
   already in the hero, so this section keeps the argument and drops the duplicate card.
5. **The questions everybody asks.** Real questions as chips, then the Swiss categories.
6. **What Coverly does, and does not.** Two columns, side by side. The negatives get equal weight.
7. **Security.** Four points, then a link to the security page.
8. **For brokers.** Navy band, the cross link to the other funnel.
9. **Pricing teaser.** Three figures, then a link to the pricing page.
10. **FAQ.** Four questions, then a link to the FAQ page.
11. **Final call to action**, with the four negatives repeated as a single line.

The alternating background bands (`.section--alt`, `.section--navy`) separate the argument into
movements: problem, mechanism, proof, boundary, trust, price.

## Section order, broker page

Hero, the situation, the arithmetic, how a client is activated, what the portal shows, what Coverly
does not do, how to get broker access, final call to action.

The arithmetic sits early and in a table because it is the argument a broker checks first.

## Navigation

The header carries four links (brokers, pricing, security, FAQ), the language switcher and one call
to action. Below 62rem it collapses into a native `<details>` disclosure.

The footer carries the product column, the legal column, the language column and the company block
with the incorporation notice.

The language switcher always links to the **same page** in the other language, never to that
language home page. That is the behaviour the hreflang block declares, and search engines check it.
