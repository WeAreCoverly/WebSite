# 04, Content and copy

Where the words live, how they sound, and what they are not allowed to say.

## Where the copy lives

All of it is in `src/copy/<lang>/`, as typed TypeScript, never inside markup:

```
src/copy/types.ts        the shape of every page
src/copy/index.ts        the registry, Lang -> content
src/copy/it/home.ts      the Italian home page
src/copy/it/brokers.ts   the Italian broker page
src/copy/it/pages.ts     pricing, security, FAQ
src/copy/it/legal.ts     the five legal documents
src/copy/de|fr|en/...    the same four files, translated
```

Chrome strings (navigation, footer, button labels, the 404 page) live in `src/i18n/ui.ts`.

The shape is enforced by TypeScript: a section added in Italian and forgotten in German fails
`npm run build`. That is the whole point of putting the copy in typed data rather than in markup.

Italian is the master. A change to `src/copy/it/` is not finished until the other three follow.

## Tone of voice

Plain, factual, unhurried. The reader is an adult who has been talked at by insurance documents for
years, and can tell the difference between clarity and marketing.

- **Short sentences. One idea each.** If a sentence needs a comma to hold two claims together, it is
  two sentences.
- **Concrete over abstract.** Not "advanced document intelligence", but "it recognises the insurer,
  the policy number and the deductible".
- **Say the limits.** "It can be wrong, that is why every answer cites its source" reads as more
  trustworthy than a promise of perfection, and it is also true.
- **No hype vocabulary.** No revolutionary, no seamless, no cutting edge, no "powered by AI" as a
  boast. The AI is described by what it does.
- **No exclamation marks.**
- **Second person singular in Italian** (`tu`), formal in German (`Sie`) and French (`vous`). That is
  the register the Swiss market expects from each.

## Claims that are off limits

Anything in this list is a bug in the copy, not a matter of taste. It follows from
[01, product brief](01-product-brief.md).

| Never say | Because |
|---|---|
| "the best policy for you", "we recommend" | That is advice, and Coverly does not advise |
| "compare offers", "find a cheaper policy" | That is comparison, and Coverly does not compare |
| "save X per cent" | Implies a commercial outcome Coverly does not produce |
| "your insurance advisor" / "your digital broker" | Both are regulated roles Coverly does not hold |
| "always correct", "guaranteed accurate" | Not true of any automated system, and the citations exist precisely because of that |
| "we do not store your documents" | Untrue, they are stored, that is the product |
| "your data never leaves Switzerland" | Untrue as an absolute: the **application** data is hosted in Switzerland, this **website** is served by a hosting provider that logs request IP addresses. The distinction is stated on the privacy page |
| "GDPR compliant", "ISO certified" | Certification claims need certificates |
| Customer names, logos, testimonials, user counts | None exist yet |

The positive form of the same rules: describe what the product does, name the document it reads, and
let the boundary do the persuading.

## Typography rules for user facing text

- **No em dash.** Anywhere, in any language. Use a comma, a colon, parentheses or a full stop. This
  matches the application convention.
- **Typographic apostrophes** in Italian and French (`l’assicurazione`, not `l'assicurazione`).
- **Swiss German orthography**: `ss`, never the sharp s. `ausschliesslich`, `massgebend`.
- **Swiss number format** where it appears in prose: `CHF 1’000`, `CHF 500.00`.
- **Sentence case** for headings. No Title Case, no ALL CAPS except the small eyebrow labels, where
  the capitals come from CSS and the underlying text stays sentence case for screen readers.

## The sample answer

The illustration on the home page is the single most important piece of content on the site. Rules
for it:

- it is **drawn in HTML and CSS** (`src/components/ChatSample.astro`), not a screenshot. It stays
  sharp at any size, translates with the page, works in dark mode, is readable by a screen reader,
  and does not go stale when the product interface changes;
- it reproduces a **real verified behaviour**: a policy stating a CHF 500 deductible and general
  terms stating CHF 1'000, with the assistant explaining which prevails and citing both documents;
- it is **labelled as an example** in a caption directly underneath, in every language;
- it carries the **same disclaimer** the product shows on every answer.

Never present it as a screenshot of a real contract, and never remove the caption.

## Editing checklist

Before committing a copy change:

- [ ] the same change is made in all four languages;
- [ ] no em dash anywhere in the diff;
- [ ] no claim from the off limits table;
- [ ] figures come from `src/data/site.ts`, not typed into a sentence;
- [ ] `npm run build` passes, which also type checks the copy;
- [ ] if a heading changed, the page `meta.title` and `meta.description` still describe the page.
