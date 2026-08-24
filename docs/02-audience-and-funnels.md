# 02, Audience and funnels

Who the site talks to, where every button leads, and why nothing on it can be filled in.

## Two audiences, two pages

The most common way to get a B2B2C site wrong is to blend both audiences into one home page that
persuades neither. Coverly has two buyers whose pain is not the same, so it has two entry pages.

| | Customer | Broker |
|---|---|---|
| Entry page | `/` (home) | `/broker/` and its translations |
| The pain | "I do not know what my policy covers, so I call someone and wait" | "Hours a week answering questions whose answer is already in the client policy" |
| The promise | Answers from your own documents, any time, with the clause | Lower operating cost, a mandate the client can see, small clients that finally pay for themselves |
| Proof | An answer citing two documents that disagree, and resolving them | The arithmetic: 200 clients is CHF 400 a year |
| Where it ends | Create an account | Sign in to the broker portal, or request broker activation from inside the app |

The home page carries one cross link to the broker page, in the hero and again in a dedicated band.
The broker page never tries to sell to the end customer.

## Every call to action, and its destination

There is exactly one external destination on this site: `APP_URL` in `src/data/site.ts`, which is
`https://app.wearecoverly.com`.

| Where | Label (Italian) | Goes to |
|---|---|---|
| Header, all pages | Inizia ora | Application |
| Home hero, primary | Inizia ora | Application |
| Home hero, secondary | Sei un broker? | `/broker/` |
| Home, broker band | Scopri il portale broker | `/broker/` |
| Home, trust section | Come proteggiamo i tuoi dati | `/sicurezza/` |
| Home, pricing teaser | Vedi tutti i prezzi | `/prezzi/` |
| Home, FAQ | Tutte le domande frequenti | `/domande-frequenti/` |
| Pricing, each plan | plan specific | Application |
| Broker page, primary | Accedi al portale broker | Application |
| Footer | Inizia ora | Application |

Nothing else leaves the site. No social profiles, no external documentation, no third party.

## Why there are no forms

A decision, not an omission, and the site says so out loud on the FAQ page and in the legal notice.

The consequences are deliberate and worth stating plainly:

- **No contact form, no newsletter, no demo request.** Anyone who wants to go further creates an
  account first.
- **No email address and no phone number** printed anywhere, including the legal notice.
- **No consent banner**, because with no form, no analytics and no third party asset there is nothing
  to consent to. This is only true as long as rules 1 and 2 in [the README](README.md) hold.
- **No server side anything.** The site is a folder of files. There is no endpoint that could receive
  a submission, which also means there is no endpoint to secure, rate limit or keep patched.

## The one gap this creates, and how it is handled

A broker who discovers the site and does not yet have an account cannot be contacted, and cannot
self serve either: the broker role is granted by Coverly, not chosen at sign up, because it carries
the ability to invite clients and receive delegations.

The broker page therefore ends with an explicit three step route, and it is the only place on the
site that explains it:

1. create a Coverly account with a professional email address;
2. from the support section inside the application, request broker profile activation;
3. sign in again, the broker portal is there.

**This route depends on the application actually having a support section that accepts that request.**
If that section does not exist yet, this is the site dependency to close first: without it, the last
step of the only broker acquisition path on the site leads nowhere. The FAQ and the legal notice make
the same promise, in all four languages.

## What the site does not try to do

- It does not measure anything. There is no analytics, so there are no conversion numbers. If that
  becomes necessary, see [12, roadmap](12-roadmap.md) for the options and what each one costs in
  terms of the no cookie promise.
- It does not carry customer testimonials, logos or case studies. Nothing of the sort exists yet, and
  inventing social proof on a trust product is the fastest way to lose the trust.
- It does not show screenshots of the application. The product illustration on the home page is drawn
  in HTML and CSS and is labelled as an example. See [04](04-content-and-copy.md).
