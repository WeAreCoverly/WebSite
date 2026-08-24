/**
 * Chrome strings: header, footer, calls to action, the 404 page.
 * Page copy does not live here, it lives in src/copy/<lang>/.
 *
 * House rules for every user facing string on this site (docs/07-i18n.md):
 *   - no em dash, ever. Use a comma, a colon or parentheses;
 *   - German follows Swiss orthography: "ss", never the sharp s;
 *   - no claim that Coverly advises, compares the market or sells insurance.
 */

import type { Lang, PageKey } from './config';

export interface Ui {
	/** Accessible name of the site header navigation. */
	navLabel: string;
	/** Accessible name of the language switcher. */
	langLabel: string;
	/** Skip link target text. */
	skipToContent: string;
	/** Mobile navigation disclosure label. */
	menu: string;
	/** Page names as they appear in navigation. */
	nav: Record<PageKey, string>;
	/** Primary call to action, customer side. */
	ctaPrimary: string;
	/** Footer column titles. */
	footerProduct: string;
	footerLegal: string;
	footerLanguage: string;
	/** Footer positioning line, taken from the approved sign-in copy in WebApp/infra/branding. */
	footerTagline: string;
	/** Footer boundary statement. Legally load bearing, keep the four negatives. */
	footerDisclaimer: string;
	/** Copyright line, the year is appended by the component. */
	footerRights: string;
	/** Shown next to the company block while the entity is still being incorporated. */
	footerIncorporation: string;
	/** Last updated label on legal pages. */
	lastUpdated: string;
	/** Note at the top of a translated legal page. */
	legalTranslationNote: string;
	/** 404 page. */
	notFoundTitle: string;
	notFoundBody: string;
	notFoundCta: string;
}

const it: Ui = {
	navLabel: 'Navigazione principale',
	langLabel: 'Lingua del sito',
	skipToContent: 'Vai al contenuto principale',
	menu: 'Menu',
	nav: {
		home: 'Home',
		brokers: 'Per i broker',
		pricing: 'Prezzi',
		security: 'Sicurezza',
		faq: 'Domande frequenti',
		accessibility: 'Accessibilità',
		privacy: 'Privacy',
		cookies: 'Cookie',
		terms: 'Condizioni di utilizzo',
		legalNotice: 'Note legali',
	},
	ctaPrimary: 'Inizia ora',
	footerProduct: 'Prodotto',
	footerLegal: 'Informazioni legali',
	footerLanguage: 'Lingua',
	footerTagline: 'I tuoi documenti restano tuoi. Coverly risponde solo a partire dalle tue polizze.',
	footerDisclaimer:
		'Coverly non è una compagnia assicurativa, non è un broker, non è un comparatore e non fornisce consulenza assicurativa.',
	footerRights: 'Tutti i diritti riservati.',
	footerIncorporation: 'Società in costituzione. I dati societari saranno completati a iscrizione avvenuta.',
	lastUpdated: 'Ultimo aggiornamento',
	legalTranslationNote:
		'La versione italiana di questo documento fa fede. Le altre versioni linguistiche sono traduzioni di cortesia.',
	notFoundTitle: 'Pagina non trovata',
	notFoundBody: 'La pagina che cercavi non esiste o è stata spostata.',
	notFoundCta: 'Torna alla home',
};

const de: Ui = {
	navLabel: 'Hauptnavigation',
	langLabel: 'Sprache der Website',
	skipToContent: 'Zum Hauptinhalt springen',
	menu: 'Menü',
	nav: {
		home: 'Startseite',
		brokers: 'Für Broker',
		pricing: 'Preise',
		security: 'Sicherheit',
		faq: 'Häufige Fragen',
		accessibility: 'Barrierefreiheit',
		privacy: 'Datenschutz',
		cookies: 'Cookies',
		terms: 'Nutzungsbedingungen',
		legalNotice: 'Impressum',
	},
	ctaPrimary: 'Jetzt starten',
	footerProduct: 'Produkt',
	footerLegal: 'Rechtliches',
	footerLanguage: 'Sprache',
	footerTagline:
		'Ihre Dokumente bleiben Ihre. Coverly antwortet ausschliesslich auf Basis Ihrer Policen.',
	footerDisclaimer:
		'Coverly ist keine Versicherung, kein Broker, kein Vergleichsportal und erteilt keine Versicherungsberatung.',
	footerRights: 'Alle Rechte vorbehalten.',
	footerIncorporation:
		'Gesellschaft in Gründung. Die Firmenangaben werden nach dem Handelsregistereintrag vervollständigt.',
	lastUpdated: 'Letzte Aktualisierung',
	legalTranslationNote:
		'Massgebend ist die italienische Fassung dieses Dokuments. Die übrigen Sprachfassungen sind unverbindliche Übersetzungen.',
	notFoundTitle: 'Seite nicht gefunden',
	notFoundBody: 'Die gesuchte Seite existiert nicht oder wurde verschoben.',
	notFoundCta: 'Zur Startseite',
};

const fr: Ui = {
	navLabel: 'Navigation principale',
	langLabel: 'Langue du site',
	skipToContent: 'Aller au contenu principal',
	menu: 'Menu',
	nav: {
		home: 'Accueil',
		brokers: 'Pour les courtiers',
		pricing: 'Tarifs',
		security: 'Sécurité',
		faq: 'Questions fréquentes',
		accessibility: 'Accessibilité',
		privacy: 'Confidentialité',
		cookies: 'Cookies',
		terms: 'Conditions d’utilisation',
		legalNotice: 'Mentions légales',
	},
	ctaPrimary: 'Commencer',
	footerProduct: 'Produit',
	footerLegal: 'Informations légales',
	footerLanguage: 'Langue',
	footerTagline:
		'Vos documents restent les vôtres. Coverly répond uniquement à partir de vos polices.',
	footerDisclaimer:
		'Coverly n’est ni un assureur, ni un courtier, ni un comparateur, et ne fournit aucun conseil en assurance.',
	footerRights: 'Tous droits réservés.',
	footerIncorporation:
		'Société en cours de constitution. Les données de la société seront complétées après l’inscription.',
	lastUpdated: 'Dernière mise à jour',
	legalTranslationNote:
		'La version italienne de ce document fait foi. Les autres versions linguistiques sont des traductions de courtoisie.',
	notFoundTitle: 'Page introuvable',
	notFoundBody: 'La page que vous cherchez n’existe pas ou a été déplacée.',
	notFoundCta: 'Retour à l’accueil',
};

const en: Ui = {
	navLabel: 'Main navigation',
	langLabel: 'Site language',
	skipToContent: 'Skip to main content',
	menu: 'Menu',
	nav: {
		home: 'Home',
		brokers: 'For brokers',
		pricing: 'Pricing',
		security: 'Security',
		faq: 'FAQ',
		accessibility: 'Accessibility',
		privacy: 'Privacy',
		cookies: 'Cookies',
		terms: 'Terms of use',
		legalNotice: 'Legal notice',
	},
	ctaPrimary: 'Get started',
	footerProduct: 'Product',
	footerLegal: 'Legal',
	footerLanguage: 'Language',
	footerTagline: 'Your documents stay yours. Coverly answers only from your own policies.',
	footerDisclaimer:
		'Coverly is not an insurer, not a broker, not a comparison service, and gives no insurance advice.',
	footerRights: 'All rights reserved.',
	footerIncorporation:
		'Company being incorporated. Company details will be completed once registration is finalised.',
	lastUpdated: 'Last updated',
	legalTranslationNote:
		'The Italian version of this document prevails. The other language versions are courtesy translations.',
	notFoundTitle: 'Page not found',
	notFoundBody: 'The page you were looking for does not exist or has been moved.',
	notFoundCta: 'Back to the home page',
};

export const UI: Record<Lang, Ui> = { it, de, fr, en };

export function ui(lang: Lang): Ui {
	return UI[lang];
}
