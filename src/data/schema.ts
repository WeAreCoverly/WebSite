/**
 * Structured data builders (schema.org, JSON-LD).
 *
 * These serve two audiences. Search engines use them for rich results. Answer engines use them
 * as the machine readable version of the same facts the page states in prose, which is what a
 * generative engine quotes when it summarises "what is Coverly" (docs/08-seo.md).
 *
 * Every value comes from src/data/site.ts. Nothing here may state a fact the pages do not.
 */

import { SITE_URL, APP_URL, COMPANY, PRICING, PRODUCT } from './site';
import { HTML_LANG, localizedPath, LANGUAGES } from '../i18n/config';
import type { Lang, PageKey } from '../i18n/config';
import type { QaItem } from '../copy/types';

const abs = (path: string) => new URL(path, SITE_URL).href;

/** Stable node ids, so the graphs reference each other instead of repeating themselves. */
export const ORG_ID = `${SITE_URL}/#organization`;
export const SITE_ID = `${SITE_URL}/#website`;

export function organizationSchema(): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		'@id': ORG_ID,
		name: 'Coverly',
		legalName: COMPANY.legalName,
		url: SITE_URL,
		logo: abs('/og-image.png'),
		description:
			'Coverly stores Swiss insurance policies and answers questions about them using only the customer own documents, always citing the clause.',
		address: {
			'@type': 'PostalAddress',
			streetAddress: COMPANY.street,
			postalCode: COMPANY.postalCode,
			addressLocality: COMPANY.city,
			addressRegion: COMPANY.region,
			addressCountry: COMPANY.countryCode,
		},
		areaServed: { '@type': 'Country', name: 'Switzerland' },
		knowsLanguage: PRODUCT.languages,
	};
}

export function webSiteSchema(lang: Lang): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': SITE_ID,
		url: SITE_URL,
		name: 'Coverly',
		inLanguage: HTML_LANG[lang],
		publisher: { '@id': ORG_ID },
	};
}

/**
 * The product itself, with both published prices. `SoftwareApplication` is the honest type:
 * Coverly is software, not an insurance product, and the graph should not suggest otherwise.
 */
export function softwareApplicationSchema(lang: Lang): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: 'Coverly',
		applicationCategory: 'BusinessApplication',
		applicationSubCategory: 'InsurTech document management and question answering',
		operatingSystem: 'Web browser',
		url: APP_URL,
		inLanguage: PRODUCT.languages,
		availableLanguage: PRODUCT.languages,
		provider: { '@id': ORG_ID },
		offers: [
			{
				'@type': 'Offer',
				name: 'Direct customer',
				price: String(PRICING.customerAnnual),
				priceCurrency: PRICING.currency,
				category: 'Annual subscription',
				url: abs(localizedPath(lang, 'pricing')),
			},
			{
				'@type': 'Offer',
				name: 'Broker, per managed client',
				price: String(PRICING.brokerSeatAnnual),
				priceCurrency: PRICING.currency,
				category: 'Annual subscription per managed client',
				url: abs(localizedPath(lang, 'brokers')),
			},
			{
				'@type': 'Offer',
				name: 'Customer served through a broker',
				price: String(PRICING.viaBrokerAnnual),
				priceCurrency: PRICING.currency,
				category: 'Free for the customer, paid by the broker',
				url: abs(localizedPath(lang, 'pricing')),
			},
		],
	};
}

/** FAQ rich result. Answers are flattened to plain text, as the schema expects. */
export function faqPageSchema(items: QaItem[], lang: Lang): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		inLanguage: HTML_LANG[lang],
		mainEntity: items.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: item.answer.join(' '),
			},
		})),
	};
}

/** Breadcrumb from the language home page down to the current page. */
export function breadcrumbSchema(
	lang: Lang,
	pageKey: PageKey,
	homeLabel: string,
	pageLabel: string,
): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{
				'@type': 'ListItem',
				position: 1,
				name: homeLabel,
				item: abs(localizedPath(lang, 'home')),
			},
			{
				'@type': 'ListItem',
				position: 2,
				name: pageLabel,
				item: abs(localizedPath(lang, pageKey)),
			},
		],
	};
}

/** Generic page node, used by the legal and accessibility pages. */
export function webPageSchema(
	lang: Lang,
	pageKey: PageKey,
	name: string,
	description: string,
	updated?: string,
): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		name,
		description,
		url: abs(localizedPath(lang, pageKey)),
		inLanguage: HTML_LANG[lang],
		isPartOf: { '@id': SITE_ID },
		publisher: { '@id': ORG_ID },
		...(updated ? { dateModified: updated } : {}),
		availableLanguage: LANGUAGES.map((l) => HTML_LANG[l]),
	};
}
