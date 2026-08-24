# 09, Legal pages

Five documents, in four languages: legal notice, privacy policy, cookies, terms of use, accessibility
statement.

> **These are standard, honest texts, not legal advice.** They were written to describe accurately
> what this website does, and they must be reviewed by a Swiss lawyer before the site is announced
> publicly. Two things in particular need a professional eye: the contact obligation (below) and the
> wording on the transfer of hosting logs abroad.

## Where they live

`src/copy/<lang>/legal.ts`, as `LegalDocument` objects: a `meta` block, an ISO `updated` date, and an
array of typed blocks (`p`, `h2`, `h3`, `ul`, `ol`, `note`, `dl`). `src/page-templates/LegalPage.astro`
renders them.

Every language except Italian shows a note at the top saying the Italian version prevails. That is
standard practice and it saves you from having to guarantee that four texts are legally equivalent.

## Placeholders, and how to replace them

The company is being incorporated, so the identity fields are placeholders. They are **visible as
placeholders** rather than quietly omitted: an unreplaced field has to be obvious on the page, not
hidden behind an empty string.

All of them live in `COMPANY` in `src/data/site.ts`, and the legal texts reference them as `{{token}}`.
Replacing them is a one file change that propagates to twenty pages.

| Token | Current value | Replace with |
|---|---|---|
| `legalName` | `Coverly SA (in costituzione)` | The registered company name |
| `street` | `Via da definire 1` | Street and number |
| `postalCode` | `6900` | Postal code |
| `city` | `Lugano` | City |
| `region` | `Ticino` | Canton |
| `uid` | `CHE-000.000.000` | The Swiss UID / IDE |
| `registerEntry` | `Registro di commercio: iscrizione in corso` | The register entry |
| `vat` | `IVA: non ancora attribuita` | The VAT number, or a line saying the company is not VAT registered |
| `isPlaceholder` | `true` | `false`, which removes the incorporation notice from the footer and the legal notice |

Also update `LEGAL_UPDATED` in the same file, and re-read all five documents: some sentences are
phrased around an entity that does not exist yet.

## What each document says

### Legal notice

Company identification, the activity described in one paragraph, the four negatives, intellectual
property, liability, applicable law. It states in plain words that the site carries no contact form,
no email address and no phone number, and that user requests go through the support section inside
the application.

**Open point.** Swiss unfair competition law (UWG / LCD art. 3 para. 1 lit. s) requires a commercial
website engaged in electronic commerce to state a clear identity and an electronic contact address.
This site sells nothing directly, the subscription is taken inside the application, and the decision
was made not to publish any address here. There is a visible placeholder note in the legal notice
saying the formal contact address will be published at incorporation. **Get this confirmed by a
lawyer before launch**, and if the answer is that an address is required, the smallest change is one
line in the legal notice, not a form.

### Privacy policy

Scoped to **this website only**, and it says so in the first paragraph. The application has its own
notice, which is where the processing of insurance documents is described.

The structure is deliberate:

1. it starts with what the site does **not** do (no cookies, no analytics, no forms, no third party
   assets, no profiling), because that is most of the answer;
2. then it states what it **does**: the hosting provider, like every web server, records the request
   IP address, timestamp, path, user agent and referrer in technical logs;
3. it names the provider, GitHub Pages (GitHub, Inc., United States), and says the logs may involve a
   transfer abroad under that provider safeguards;
4. it adds a highlighted note warning the reader not to confuse the two: **application documents are
   hosted in Switzerland, these are the marketing site logs.**

That third point is the one most sites omit. Leaving it out would have made the page untrue.

### Cookies

Short, because the truth is short: no cookies, no browser storage, no analytics, no third party
assets, and the language is in the URL rather than in a stored preference. It explains why there is
no consent banner, and separates cookies from server logs.

**This page is only true while rules 1 and 2 in [the README](README.md) hold.** Adding any analytics,
any embedded video, any external font or any form invalidates it. Rewrite this page and the privacy
page *before* shipping such a change, not after.

### Terms of use

For the website, not for the service. Content is informational and not an offer, not advice, not a
recommendation. It restates that Coverly is not an insurer, not an intermediary and not a comparison
service, and that the sample answers shown are illustrative. Prices are stated as indicative, with
the binding terms being the ones accepted inside the application. Swiss law, jurisdiction at the
registered office.

The **general terms of the service** (subscription, renewal, cancellation, payment) are a separate
document that belongs with the application and Stripe. It is referenced here and not published on
this site. Note that a local Swiss payment method cannot be enabled until the company is incorporated
and public terms exist, so that document is on the critical path for payments, not just for tidiness.

### Accessibility statement

The commitment, the standard (WCAG 2.2 AA), the list of what was built for it, two honest limitations
(internal review only, translations from Italian), and how to report a barrier: through the support
section inside the application, since there is no form here. Reviewed at every significant change and
at least annually. Details in [06](06-accessibility.md).

## Before the site is announced

- [ ] Replace every placeholder in `COMPANY` and set `isPlaceholder` to `false`.
- [ ] Update `LEGAL_UPDATED` and re-read all five documents for sentences written around an entity
      in formation.
- [ ] Confirm the contact obligation with a Swiss lawyer, and add an address if required.
- [ ] Confirm the wording on the transfer of hosting logs.
- [ ] Publish the application privacy notice, and check that this site references it correctly.
- [ ] Publish the general terms of the service inside the application.
- [ ] Check the four language versions of every legal page render with the placeholders resolved.
