/**
 * Single source of every fact the site states about the company, the product and its prices.
 *
 * Nothing here may be duplicated in a page or a content file: a number that appears twice
 * eventually disagrees with itself. Pages import from here.
 *
 * Prices are the ones confirmed with the client and wired into Stripe; see the WebApp repo,
 * docs/areas/billing/userstories.md and docs/go-live-plan.md.
 */

/** Canonical origin of the public site. Must match `site` in astro.config.mjs. */
export const SITE_URL = 'https://www.wearecoverly.com';

/** The application. Every call to action on the site points here. */
export const APP_URL = 'https://app.wearecoverly.com';

/**
 * Company identity.
 *
 * The legal entity is being incorporated. Every value marked as a placeholder below is
 * deliberately visible as such, so an unreplaced field is obvious on the page instead of
 * silently shipping something false. Replace them all at incorporation, in this file only:
 * the legal notice, the privacy page, the terms and the JSON-LD all read from here.
 *
 * See docs/09-legal.md for the replacement checklist.
 */
export const COMPANY = {
	/** Trading name. Safe to use before incorporation. */
	brand: 'Coverly',
	/** PLACEHOLDER - registered company name. */
	legalName: 'Coverly SA (in costituzione)',
	/** PLACEHOLDER - street and number. */
	street: 'Via da definire 1',
	/** PLACEHOLDER - postal code. */
	postalCode: '6900',
	/** PLACEHOLDER - city. */
	city: 'Lugano',
	/** PLACEHOLDER - canton. */
	region: 'Ticino',
	country: 'Svizzera',
	countryCode: 'CH',
	/** PLACEHOLDER - Swiss business identification number (IDI / UID). */
	uid: 'CHE-000.000.000',
	/** PLACEHOLDER - commercial register entry. */
	registerEntry: 'Registro di commercio: iscrizione in corso',
	/** PLACEHOLDER - VAT number, if and when the company is VAT registered. */
	vat: 'IVA: non ancora attribuita',
	/** True while the entity is not yet incorporated: pages surface an honest notice. */
	isPlaceholder: true,
} as const;

/**
 * Prices. Confirmed 18 Aug 2026 against the Stripe sandbox prices.
 * Both plans bill annually, in CHF. There is no broker base fee.
 */
export const PRICING = {
	currency: 'CHF',
	/** Direct customer, annual subscription. */
	customerAnnual: 99,
	/** Broker, per managed client and per year. A managed client is one with an active delegation. */
	brokerSeatAnnual: 2,
	/** A customer served through their broker pays nothing. */
	viaBrokerAnnual: 0,
} as const;

/**
 * Product facts reused across pages and in the structured data. Keep them literally true:
 * these are the sentences an answer engine is most likely to quote (docs/08-seo.md).
 */
export const PRODUCT = {
	/** Where customer data and documents are hosted. English: this feeds llms.txt and the schema. */
	dataRegion: 'Switzerland (Azure Switzerland North region)',
	/** Interface and assistant languages. */
	languages: ['it', 'de', 'fr', 'en'],
	/** Accepted document intake formats. */
	intakeFormats: ['PDF', 'JPG', 'PNG'],
	/** The site itself sets no cookies and loads nothing from third parties. */
	siteUsesCookies: false,
	/** Accessibility target the site is built and reviewed against. */
	accessibilityTarget: 'WCAG 2.2 AA',
} as const;

/** Last review dates for the legal pages, shown on each page and used in the sitemap. */
export const LEGAL_UPDATED = '2026-08-24';
