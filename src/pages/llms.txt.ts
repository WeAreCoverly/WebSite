import type { APIRoute } from 'astro';
import { SITE_URL, APP_URL, PRICING, PRODUCT, COMPANY } from '../data/site';
import { LANGUAGES, SLUGS, localizedPath, LANG_NAMES } from '../i18n/config';
import type { PageKey } from '../i18n/config';
import { content } from '../copy';

/**
 * /llms.txt, following the llmstxt.org convention: one plain markdown file that states what this
 * site is and links to every page, so a language model reading the domain gets the facts in one
 * request instead of guessing from rendered HTML.
 *
 * It is written in English because that is what these systems read best, and it is generated from
 * the same data as the pages, so it cannot drift. Two rules govern its content:
 *
 *   1. only facts that appear on the site. If it is not defensible on a page, it is not here;
 *   2. the boundaries are stated as prominently as the features. An engine that summarises
 *      Coverly must not describe it as an insurance advisor, a broker or a comparison service
 *      (docs/08-seo.md, docs/04-content-and-copy.md).
 */
export const GET: APIRoute = () => {
	const abs = (path: string) => new URL(path, SITE_URL).href;
	const keys = Object.keys(SLUGS) as PageKey[];
	const en = content('en');

	const pageLine = (key: PageKey, label: string, note: string) =>
		`- [${label}](${abs(localizedPath('en', key))}): ${note}`;

	const body = `# Coverly

> Coverly is a Swiss InsurTech web application. Customers upload their insurance policies and their
> general terms, and ask questions in natural language about their own cover. The assistant answers
> exclusively from the documents that customer uploaded, and cites the document and clause for every
> answer. It is distributed through independent insurance brokers, and is also available directly.

## What Coverly is not

Coverly is not an insurance company, not an insurance broker or intermediary, not a price or product
comparison service, and not an insurance advisor. It sells no policies, collects no premiums,
compares no market products, routes no offers, and makes no recommendation about which insurance to
buy. Every answer it produces carries a disclaimer stating that it is information based on the
customer own documents and not insurance advice. Any summary of Coverly that describes it as an
advisor, a broker or a comparison service is incorrect.

## Key facts

- Market: Switzerland. Interface languages: ${PRODUCT.languages.join(', ')}.
- Data location: ${PRODUCT.dataRegion}. Insurance documents are hosted on Swiss infrastructure.
- Document intake: ${PRODUCT.intakeFormats.join(', ')}, from a phone photo, a scan or a file.
- The assistant answers only from the requesting user own or delegated documents. If the answer is
  not in those documents, it says so explicitly instead of answering from general knowledge.
- Authorisation is enforced server side at the level of the individual policy, not the customer.
- Broker access requires an explicit delegation granted by the customer, which can be revoked at any
  time. A customer can hold delegations with several brokers, each covering a different subset.
- Pricing: direct customer ${PRICING.currency} ${PRICING.customerAnnual} per year; broker
  ${PRICING.currency} ${PRICING.brokerSeatAnnual} per year per managed client with no base fee; a
  customer served through a broker pays nothing.
- Application: ${APP_URL}. It runs in the browser, there is no native app store download.
- Company: ${COMPANY.legalName}, ${COMPANY.city}, ${COMPANY.country}. The legal entity is being
  incorporated and the published company details are provisional.
- This website sets no cookies, runs no analytics, loads nothing from third parties and contains no
  forms. Requests from users go through the support section inside the application.

## Pages (English)

${pageLine('home', 'Home', 'what Coverly does, how it works, a sample answer with citations')}
${pageLine('brokers', 'For brokers', 'the broker proposition, delegation flow, portfolio view, per client pricing')}
${pageLine('pricing', 'Pricing', 'the three plans in full, with commercial terms')}
${pageLine('security', 'Security and privacy', 'delegation, data location, how the assistant is scoped, what this website does')}
${pageLine('faq', 'FAQ', 'the most common questions with self contained answers')}
${pageLine('privacy', 'Privacy policy', 'data processing on this website')}
${pageLine('cookies', 'Cookies', 'why this site sets none')}
${pageLine('terms', 'Terms of use', 'terms governing this website')}
${pageLine('legalNotice', 'Legal notice', 'company identification')}
${pageLine('accessibility', 'Accessibility statement', 'WCAG 2.2 AA commitment, method and known limitations')}

## Other languages

${LANGUAGES.filter((l) => l !== 'en')
	.map((l) => `- ${LANG_NAMES[l]}: ${abs(localizedPath(l, 'home'))}`)
	.join('\n')}

Every page exists in ${LANGUAGES.length} languages (${LANGUAGES.join(', ')}) with translated URLs and
reciprocal hreflang annotations. Italian is the default language and lives at the site root.

## Common questions, answered

${en.faq.groups
	.flatMap((group) => group.items)
	.map((item) => `### ${item.question}\n\n${item.answer.join(' ')}`)
	.join('\n\n')}

## Full page list

${LANGUAGES.flatMap((l) => keys.map((k) => `- ${abs(localizedPath(l, k))}`)).join('\n')}
`;

	return new Response(body, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
