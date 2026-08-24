/**
 * Language and URL map for the whole site.
 *
 * Italian is the pilot language and lives at the root, so `/` is a real page and never a
 * redirect: GitHub Pages cannot redirect, and a client side redirect is not an option on a
 * site that ships no JavaScript. The other three languages live under a prefix.
 *
 * Slugs are translated. A German visitor should read /de/preise/, not /de/pricing/, and the
 * search engines index the words people actually type (docs/08-seo.md).
 *
 * Adding a page means: add a key to PageKey, one slug per language in SLUGS, and one route
 * file per language under src/pages/. Nothing else.
 */

export const LANGUAGES = ['it', 'de', 'fr', 'en'] as const;
export type Lang = (typeof LANGUAGES)[number];

/** Italian is the pilot language, the site root and the hreflang x-default. */
export const DEFAULT_LANG: Lang = 'it';

/** Display names, in the language itself, for the language switcher. */
export const LANG_NAMES: Record<Lang, string> = {
	it: 'Italiano',
	de: 'Deutsch',
	fr: 'Français',
	en: 'English',
};

/** Short labels for the compact switcher in the header. */
export const LANG_SHORT: Record<Lang, string> = {
	it: 'IT',
	de: 'DE',
	fr: 'FR',
	en: 'EN',
};

/** BCP 47 tags. Swiss variants: the audience, the currency and the law are Swiss. */
export const HTML_LANG: Record<Lang, string> = {
	it: 'it-CH',
	de: 'de-CH',
	fr: 'fr-CH',
	en: 'en',
};

/** Open Graph locales. */
export const OG_LOCALE: Record<Lang, string> = {
	it: 'it_CH',
	de: 'de_CH',
	fr: 'fr_CH',
	en: 'en_US',
};

export type PageKey =
	| 'home'
	| 'brokers'
	| 'pricing'
	| 'security'
	| 'faq'
	| 'accessibility'
	| 'privacy'
	| 'cookies'
	| 'terms'
	| 'legalNotice';

/** Translated slug of every page, per language. An empty slug is the language home page. */
export const SLUGS: Record<PageKey, Record<Lang, string>> = {
	home: { it: '', de: '', fr: '', en: '' },
	brokers: { it: 'broker', de: 'broker', fr: 'courtiers', en: 'brokers' },
	pricing: { it: 'prezzi', de: 'preise', fr: 'tarifs', en: 'pricing' },
	security: { it: 'sicurezza', de: 'sicherheit', fr: 'securite', en: 'security' },
	faq: { it: 'domande-frequenti', de: 'haeufige-fragen', fr: 'questions-frequentes', en: 'faq' },
	accessibility: {
		it: 'accessibilita',
		de: 'barrierefreiheit',
		fr: 'accessibilite',
		en: 'accessibility',
	},
	privacy: { it: 'privacy', de: 'datenschutz', fr: 'confidentialite', en: 'privacy' },
	cookies: { it: 'cookie', de: 'cookies', fr: 'cookies', en: 'cookies' },
	terms: {
		it: 'condizioni-di-utilizzo',
		de: 'nutzungsbedingungen',
		fr: 'conditions-utilisation',
		en: 'terms-of-use',
	},
	legalNotice: {
		it: 'note-legali',
		de: 'impressum',
		fr: 'mentions-legales',
		en: 'legal-notice',
	},
};

/**
 * Path of a page in a language, always absolute and always with a trailing slash so it matches
 * exactly what the server answers on (astro.config.mjs sets trailingSlash: 'always').
 */
export function localizedPath(lang: Lang, key: PageKey): string {
	const slug = SLUGS[key][lang];
	const prefix = lang === DEFAULT_LANG ? '' : `/${lang}`;
	if (!slug) return `${prefix}/`;
	return `${prefix}/${slug}/`;
}

/** Every language variant of a page, for the hreflang block and the sitemap. */
export function alternates(key: PageKey): { lang: Lang; path: string; hreflang: string }[] {
	return LANGUAGES.map((lang) => ({
		lang,
		path: localizedPath(lang, key),
		hreflang: HTML_LANG[lang],
	}));
}

/** Pages listed in the primary navigation, in order. */
export const NAV_KEYS: PageKey[] = ['brokers', 'pricing', 'security', 'faq'];

/** Pages listed in the footer legal column, in order. */
export const LEGAL_KEYS: PageKey[] = [
	'legalNotice',
	'privacy',
	'cookies',
	'terms',
	'accessibility',
];

/**
 * Relative weight in the sitemap. Not a ranking signal by itself, but it states which pages
 * we consider primary when a crawler has to choose what to fetch first.
 */
export const SITEMAP_PRIORITY: Record<PageKey, number> = {
	home: 1.0,
	brokers: 0.9,
	pricing: 0.9,
	security: 0.8,
	faq: 0.8,
	accessibility: 0.3,
	privacy: 0.3,
	cookies: 0.3,
	terms: 0.3,
	legalNotice: 0.3,
};
