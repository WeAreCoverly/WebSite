/**
 * Shape of every piece of page copy on the site.
 *
 * Copy lives in data, not in markup: the same template renders four languages, so a section
 * added in Italian is impossible to forget in German. TypeScript is the check, a missing key
 * fails the build (`npm run build` runs `astro check`).
 *
 * See docs/04-content-and-copy.md for the tone of voice and the claims that are off limits.
 */

/** Head metadata. One unique pair per page and per language (docs/08-seo.md). */
export interface PageMeta {
	/** <title>. Aim for 50 to 60 characters, the brand is appended by the layout. */
	title: string;
	/** Meta description. Aim for 140 to 160 characters, written to be quotable. */
	description: string;
	/** Visible page heading. There is exactly one h1 per page. */
	heading: string;
	/** Optional standfirst under the heading. */
	intro?: string;
}

export interface Cta {
	label: string;
	/** Only used for links that stay on the site. App links are built from APP_URL. */
	href?: string;
}

export interface FeatureItem {
	title: string;
	text: string;
}

export interface Step extends FeatureItem {
	/** Short label rendered in the step marker, for example "1". */
	number: string;
}

export interface QaItem {
	question: string;
	answer: string[];
}

/** A cited source line under the sample answer. */
export interface Citation {
	/** Document class, for example "POLIZZA" or "CONDIZIONI GENERALI (CGA)". */
	label: string;
	/** File and clause reference. */
	reference: string;
}

export interface HomeContent {
	meta: PageMeta;
	hero: {
		eyebrow: string;
		title: string;
		lead: string;
		ctaPrimary: string;
		ctaSecondary: string;
		trust: string[];
	};
	problem: {
		eyebrow: string;
		title: string;
		lead: string;
		items: FeatureItem[];
	};
	how: {
		eyebrow: string;
		title: string;
		lead: string;
		steps: Step[];
	};
	proof: {
		eyebrow: string;
		title: string;
		lead: string;
		question: string;
		answer: string[];
		citations: Citation[];
		disclaimer: string;
		note: string;
	};
	questions: {
		title: string;
		lead: string;
		items: string[];
	};
	categories: {
		title: string;
		lead: string;
		items: string[];
		note: string;
	};
	boundaries: {
		eyebrow: string;
		title: string;
		lead: string;
		doesTitle: string;
		does: string[];
		doesNotTitle: string;
		doesNot: string[];
	};
	trust: {
		eyebrow: string;
		title: string;
		lead: string;
		items: FeatureItem[];
		cta: string;
	};
	forBrokers: {
		eyebrow: string;
		title: string;
		lead: string;
		points: string[];
		cta: string;
	};
	pricing: {
		eyebrow: string;
		title: string;
		lead: string;
		cta: string;
	};
	faq: {
		title: string;
		lead: string;
		items: QaItem[];
		cta: string;
	};
	finalCta: {
		title: string;
		lead: string;
		primary: string;
		secondary: string;
	};
}

export interface BrokersContent {
	meta: PageMeta;
	hero: {
		eyebrow: string;
		title: string;
		lead: string;
		ctaPrimary: string;
		ctaSecondary: string;
		trust: string[];
	};
	problem: {
		eyebrow: string;
		title: string;
		lead: string;
		items: FeatureItem[];
	};
	economics: {
		eyebrow: string;
		title: string;
		lead: string;
		rows: { label: string; value: string; note: string }[];
		footnote: string;
	};
	delegation: {
		eyebrow: string;
		title: string;
		lead: string;
		steps: Step[];
		note: string;
	};
	portal: {
		eyebrow: string;
		title: string;
		lead: string;
		items: FeatureItem[];
	};
	boundaries: {
		title: string;
		lead: string;
		items: string[];
	};
	access: {
		title: string;
		lead: string;
		steps: string[];
		note: string;
	};
	finalCta: {
		title: string;
		lead: string;
		primary: string;
		secondary: string;
	};
}

export interface PricingPlan {
	name: string;
	audience: string;
	/** Rendered as a large figure. Use the number only, the currency comes from PRICING. */
	price: string;
	period: string;
	description: string;
	features: string[];
	cta: string;
	highlighted?: boolean;
	/** Optional line under the price, for example how a seat is counted. */
	priceNote?: string;
}

export interface PricingContent {
	meta: PageMeta;
	plans: PricingPlan[];
	included: {
		title: string;
		lead: string;
		items: string[];
	};
	notes: {
		title: string;
		items: string[];
	};
	faq: {
		title: string;
		items: QaItem[];
	};
	finalCta: {
		title: string;
		lead: string;
		primary: string;
	};
}

export interface SecurityContent {
	meta: PageMeta;
	pillars: FeatureItem[];
	delegation: {
		title: string;
		lead: string;
		items: FeatureItem[];
	};
	data: {
		title: string;
		lead: string;
		items: FeatureItem[];
	};
	ai: {
		title: string;
		lead: string;
		items: FeatureItem[];
	};
	site: {
		title: string;
		lead: string;
		items: string[];
	};
	finalCta: {
		title: string;
		lead: string;
		primary: string;
	};
}

export interface FaqGroup {
	title: string;
	items: QaItem[];
}

export interface FaqContent {
	meta: PageMeta;
	groups: FaqGroup[];
	finalCta: {
		title: string;
		lead: string;
		primary: string;
	};
}

/** A block inside a legal document. */
export type LegalBlock =
	| { kind: 'p'; text: string }
	| { kind: 'h2'; text: string }
	| { kind: 'h3'; text: string }
	| { kind: 'ul'; items: string[] }
	| { kind: 'ol'; items: string[] }
	| { kind: 'note'; text: string }
	| { kind: 'dl'; items: { term: string; value: string }[] };

export interface LegalDocument {
	meta: PageMeta;
	/** ISO date shown as the last review date. */
	updated: string;
	blocks: LegalBlock[];
}

export interface LegalContent {
	legalNotice: LegalDocument;
	privacy: LegalDocument;
	cookies: LegalDocument;
	terms: LegalDocument;
	accessibility: LegalDocument;
}

/** Everything one language provides. */
export interface LanguageContent {
	home: HomeContent;
	brokers: BrokersContent;
	pricing: PricingContent;
	security: SecurityContent;
	faq: FaqContent;
	legal: LegalContent;
}
