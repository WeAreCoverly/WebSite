# 01, Product brief

What the site has to communicate, and the lines it may not cross.

## What Coverly is

A Swiss web application. A customer uploads their insurance policies and the general terms that come
with them, from a phone photo, a scan or a PDF. The documents are read automatically: insurer, policy
number, validity dates, premium, deductible and category are extracted, with no form to fill in.
The customer can then ask questions about their own cover in natural language, and the assistant
answers from those documents, citing the document and, where one exists, the clause.

It is distributed through independent insurance brokers, and is also available directly to customers
who have no broker.

## The three commercial profiles

| Profile | Relationship | Pays |
|---|---|---|
| Customer through a broker | Receives Coverly as part of the service their broker already provides | Nothing |
| Direct customer | Uses Coverly on their own | CHF 99 per year |
| Broker | Distributes Coverly to their clients | CHF 2 per year per managed client, no base fee |

A managed client is a client who has granted the broker an active delegation. These figures are
published on the site; they live in `src/data/site.ts` and are never retyped in the copy.

## The four negatives

Coverly is **not** an insurance company, **not** an insurance broker or intermediary, **not** a
comparison service, and **not** an advisor. It sells no policies, collects no premiums, compares no
market products, routes no offers, and makes no recommendation about what to buy.

This is not a legal disclaimer bolted to the footer. It is the boundary that keeps the product
outside the regulated advisory perimeter, and on this site it is treated as a selling point: the home
page states it in the middle of the page, in a section of its own, next to what Coverly does do.

Every phrasing in [04, content and copy](04-content-and-copy.md) follows from it.

## What makes the product different, and therefore what the site must show

Three things, in this order of importance:

1. **The answer cites the customer own document.** Not a general explanation of how deductibles
   work: the deductible written in their policy, with the file it came from. The home page carries a
   worked example of exactly this, including the case where the policy and the general terms state
   two different amounts and the assistant explains which one applies.
2. **The assistant says when it does not know.** If the information is not in the uploaded documents,
   it says so instead of filling the gap with general knowledge.
3. **A broker sees only what the customer delegated.** Authorisation is granted per policy, not per
   customer, and it can be revoked. A customer can work with several brokers, each seeing a different
   subset.

## Trust signals the site is allowed to state

- Documents and data are hosted on Swiss infrastructure (Azure, Switzerland North region).
- Authorisation is enforced server side, at the level of the individual policy.
- Accesses and changes are recorded, distinguishing customer actions from broker on behalf actions.
- The interface exists in Italian, German, French and English.
- Intake accepts PDF, JPG and PNG.
- The product runs in a browser. There is no app store download.

Anything not on this list needs to be verified against the product before it appears on a page.

## Market

Switzerland, all cantons. The customer audience is Swiss residents holding several policies who do
not fully understand their cover. The broker audience is independent brokers with portfolios where
the smaller clients cost nearly as much to serve as the larger ones.

Italian is the pilot language and the site default; German, French and English are complete.
