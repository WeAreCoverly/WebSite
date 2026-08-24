# 08, SEO and GEO

Two audiences read this site without visiting it: search engine crawlers, and the answer engines
behind ChatGPT, Claude, Gemini, Perplexity and Copilot. They want different things from the same
pages, and both are handled here.

## The foundation

A static site with no JavaScript is already most of the work. Every crawler sees the complete text on
first fetch, with no rendering step, no hydration and nothing hidden behind an interaction. The
accordions keep their answers in the DOM whether open or closed.

## Per page, assembled in `src/layouts/BaseLayout.astro`

- Unique `<title>` and `<meta name="description">`, per page **and per language**. The brand is
  appended only when the title does not already carry it.
- `<link rel="canonical">` with the trailing slash, matching the URL the server answers on.
- The full `hreflang` set: four reciprocal alternates plus `x-default` pointing at Italian.
- `robots: index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1`. Full
  snippets are allowed on purpose: a truncated snippet is a truncated answer.
- Open Graph and Twitter cards, with a **1200x630 PNG per language** (`public/og-image*.png`).
  LinkedIn, WhatsApp, Slack and Facebook do not render SVG previews, which is why there is a render
  step (`npm run og`).
- `og:locale` plus `og:locale:alternate` for the other three.

## Structured data

Built in `src/data/schema.ts`, emitted as JSON-LD. Every value comes from `src/data/site.ts`, so the
graph cannot state something the pages do not.

| Graph | Where |
|---|---|
| `Organization` | Every page, with the legal name, Swiss address and languages |
| `WebSite` | Every page |
| `SoftwareApplication` with three `Offer` nodes | Home, pricing, broker page |
| `FAQPage` | FAQ page (every group), home page (its four questions), pricing page |
| `BreadcrumbList` | Every page except the home |
| `WebPage` with `dateModified` | Inner and legal pages |

`SoftwareApplication` is the honest type. Coverly is software, not an insurance product, and the
graph should not suggest otherwise.

A note on the Content Security Policy: `script-src 'none'` does not block JSON-LD. A `<script>` with
a non JavaScript type is a data block, and the HTML parser abandons it before the CSP check. The
structured data is delivered and the no script guarantee holds.

## Sitemap and robots

`src/pages/sitemap.xml.ts` generates the sitemap from the same slug map as the routes. Every URL
carries its full `xhtml:link` alternate set, including `x-default`. That is what tells a search
engine that `/prezzi/` and `/de/preise/` are one page in two languages rather than two pages
competing for the same query, and it is the single most valuable signal on a four language site.

`src/pages/robots.txt.ts` allows everything, and lists the generative crawlers explicitly:
`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-User`, `PerplexityBot`,
`Google-Extended`, `Applebot-Extended`, `CCBot`, `meta-externalagent` and others. They are named
rather than left to the wildcard so the intent is explicit and survives a future default-deny
fashion.

## GEO, being quoted correctly

Search optimisation aims at a click. Answer engine optimisation aims at being **quoted accurately**
in a reply the user may never click through from. That changes what the copy has to do.

### What is done for it

1. **`/llms.txt`** (`src/pages/llms.txt.ts`), following the llmstxt.org convention: one plain text
   file with what Coverly is, what it is not, the hard facts, and a link to every page. Generated
   from the same data as the site, in English, with the whole English FAQ inlined so a model can
   answer without fetching ten pages.
2. **A "what Coverly is not" section in `llms.txt` immediately after the summary.** The most likely
   failure mode is an assistant describing Coverly as an insurance advisor or a comparison service.
   The correction is placed where it will be read first.
3. **Self contained answers.** Every FAQ answer stands alone, with no "as mentioned above". Quoted
   out of context, it still reads correctly and stays true.
4. **Facts as sentences, not as design.** Prices, data location, languages and formats appear as
   plain prose, not only inside a pricing card or an icon grid.
5. **One fact, one source.** `src/data/site.ts` feeds the copy, the schema and `llms.txt`. A model
   that reads two of the three never finds a contradiction.
6. **Consistent naming.** "Coverly" as the subject of sentences, so extraction has a clean subject.

### What to write, for both audiences

- Put the answer in the first sentence, then explain.
- Give a number when there is one: `CHF 99 a year` beats "affordable".
- State the negative explicitly. "Coverly does not compare market products" is extractable;
  "Coverly focuses on your own documents" is not.
- Keep the FAQ questions phrased the way people ask them.

## Target queries

Not tracked with any tool, since the site runs no analytics, but they shape the copy and the slugs:

| Intent | Italian | German | French |
|---|---|---|---|
| Understand my own cover | "cosa copre la mia polizza" | "was deckt meine Police" | "que couvre ma police" |
| Deductible | "franchigia cassa malati" | "Selbstbehalt Grundversicherung" | "franchise assurance maladie" |
| Cancellation deadline | "disdetta assicurazione termini" | "Versicherung kündigen Frist" | "résilier assurance délai" |
| Document management | "gestione polizze assicurative" | "Versicherungspolicen verwalten" | "gestion polices assurance" |
| Broker tooling | "software per broker assicurativi" | "Software für Versicherungsbroker" | "logiciel courtier assurance" |

The FAQ page is the main organic surface: it is the page most likely to match a question typed
verbatim, in any of the four languages.

## After go live

- Verify the property in Google Search Console and Bing Webmaster Tools, submit `/sitemap.xml`, check
  the international targeting report for hreflang errors.
- Test the Open Graph card on LinkedIn and WhatsApp: those two are the sharing paths that matter for
  a broker audience.
- Ask a few assistants "what is Coverly" and "who can see my documents in Coverly" and read the
  answers. If one calls Coverly an advisor or a comparison service, the fix belongs in `llms.txt` and
  in the page copy, not in a meta tag.
