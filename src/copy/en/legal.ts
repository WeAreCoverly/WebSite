import type { LegalContent } from '../types';
import { LEGAL_UPDATED } from '../../data/site';

/** English legal pages, translated from src/copy/it/legal.ts. The Italian version prevails. */
export const legal: LegalContent = {
	legalNotice: {
		meta: {
			title: 'Legal notice',
			description:
				'Identification of the company operating Coverly and the website www.wearecoverly.com.',
			heading: 'Legal notice',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{
				kind: 'note',
				text: 'The company is being incorporated. The company details below are provisional and will be completed once the commercial register entry is made.',
			},
			{ kind: 'h2', text: 'Responsible for this website' },
			{
				kind: 'dl',
				items: [
					{ term: 'Company name', value: '{{legalName}}' },
					{ term: 'Address', value: '{{street}}, {{postalCode}} {{city}}, {{country}}' },
					{ term: 'Business identification number (UID)', value: '{{uid}}' },
					{ term: 'Commercial register', value: '{{registerEntry}}' },
					{ term: 'VAT', value: '{{vat}}' },
				],
			},
			{ kind: 'h2', text: 'Contact' },
			{
				kind: 'p',
				text: 'This website carries no contact forms, email addresses or phone numbers: that is a decision, not an oversight. User requests go through the support section inside the Coverly application, where the person is already identified and the request can be handled traceably.',
			},
			{
				kind: 'note',
				text: 'Placeholder: the formal contact address of the company will be published in this section at incorporation.',
			},
			{ kind: 'h2', text: 'Activity' },
			{
				kind: 'p',
				text: 'Coverly is a software service for managing insurance policy documents and for consulting your own documents through an automated assistant.',
			},
			{
				kind: 'p',
				text: 'Coverly is not an insurance company, not an insurance intermediary, not a comparison service and gives no insurance advice. It intermediates no contracts, collects no premiums and routes no offers.',
			},
			{ kind: 'h2', text: 'Intellectual property' },
			{
				kind: 'p',
				text: 'The Coverly name, the logo, the texts, the design and the code of this website are protected by copyright and trademark law. Any reproduction, in whole or in part, requires written authorisation, subject to the exceptions provided by law.',
			},
			{ kind: 'h2', text: 'Liability' },
			{
				kind: 'p',
				text: 'The content of this website is informational and describes the service in general terms. It constitutes neither a contractual offer nor advice of any kind. While the information is prepared with care, its completeness and permanent accuracy cannot be guaranteed.',
			},
			{
				kind: 'p',
				text: 'This website links to the Coverly application, hosted on a separate domain. The terms and privacy notice applying to the use of the application are those published within it.',
			},
			{ kind: 'h2', text: 'Applicable law' },
			{
				kind: 'p',
				text: 'Use of this website is governed by Swiss law. The place of jurisdiction is the registered office of the company, subject to any mandatory jurisdiction provided by law.',
			},
		],
	},

	privacy: {
		meta: {
			title: 'Website privacy policy',
			description:
				'How www.wearecoverly.com handles data: no cookies, no analytics, no forms. What the hosting provider logs and what rights you have.',
			heading: 'Privacy policy',
			intro:
				'This policy covers the marketing website www.wearecoverly.com. The Coverly application, which lives on a separate address, has its own policy: the processing of insurance documents is described there.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: '1. Controller' },
			{
				kind: 'dl',
				items: [
					{ term: 'Controller', value: '{{legalName}}' },
					{ term: 'Address', value: '{{street}}, {{postalCode}} {{city}}, {{country}}' },
				],
			},
			{
				kind: 'note',
				text: 'Placeholder: controller details will be completed once the company is incorporated. The channel for exercising your rights is in section 7.',
			},
			{ kind: 'h2', text: '2. What this website does not do' },
			{
				kind: 'p',
				text: 'The rest of this policy makes more sense starting here. This website is made of static pages and:',
			},
			{
				kind: 'ul',
				items: [
					'uses no cookies and writes nothing into your browser storage;',
					'uses no analytics, statistics or traffic measurement tools;',
					'contains no contact forms, sign-ups or input fields of any kind;',
					'loads no fonts, images, scripts or content from third party services;',
					'uses no tracking pixels, advertising tools or profiling.',
				],
			},
			{
				kind: 'p',
				text: 'That is why you see no consent banner: there is nothing to consent to.',
			},
			{ kind: 'h2', text: '3. Data processed by the hosting provider' },
			{
				kind: 'p',
				text: 'Like any web server, the infrastructure delivering these pages automatically records some technical information with every request:',
			},
			{
				kind: 'ul',
				items: [
					'IP address of the requesting device;',
					'date and time of the request;',
					'page or file requested;',
					'browser and operating system type and version (user agent);',
					'referring page, if any.',
				],
			},
			{
				kind: 'p',
				text: 'This data is needed to deliver the pages, keep the infrastructure secure and prevent abuse. We do not use it for analysis, we do not combine it with other information, and it does not let us identify you.',
			},
			{ kind: 'h3', text: 'Provider and location' },
			{
				kind: 'p',
				text: 'The website is hosted on GitHub Pages, a service of GitHub, Inc. (United States). The technical logs described above are processed by the provider under its own privacy notice and may involve a transfer abroad, covered by the contractual safeguards and transfer mechanisms put in place by that provider.',
			},
			{
				kind: 'note',
				text: 'Two different things, not to be confused: the insurance documents uploaded into the Coverly application are hosted on infrastructure in Switzerland. This section is exclusively about the technical logs of the marketing website.',
			},
			{ kind: 'h2', text: '4. Legal basis and purpose' },
			{
				kind: 'p',
				text: 'Processing of the technical logs rests on the legitimate interest in delivering the website in a functioning and secure way, under the Swiss Federal Act on Data Protection (FADP) and, where applicable, the European GDPR. No processing takes place for marketing purposes.',
			},
			{ kind: 'h2', text: '5. Retention' },
			{
				kind: 'p',
				text: 'Technical logs are retained by the hosting provider for as long as needed for security and diagnostics, according to its own retention policies. We keep no copies and derive no statistics from them.',
			},
			{ kind: 'h2', text: '6. Disclosure to third parties' },
			{
				kind: 'p',
				text: 'We do not disclose, sell or transfer data collected through this website. The only party involved is the hosting provider, to the technical extent described in section 3.',
			},
			{ kind: 'h2', text: '7. Your rights' },
			{
				kind: 'p',
				text: 'The law gives you the right to access data concerning you, to have it corrected or deleted, to object to processing and, in the cases provided, to obtain its release.',
			},
			{
				kind: 'p',
				text: 'Since this website collects no data that identifies you, in practice there is no data of ours on which those rights could be exercised from the visit alone. If you have a Coverly account, you can exercise your rights from the support section inside the application.',
			},
			{
				kind: 'p',
				text: 'You also have the right to contact the Swiss Federal Data Protection and Information Commissioner (FDPIC) or, if you are in the European Union, the supervisory authority of your country.',
			},
			{ kind: 'h2', text: '8. External links' },
			{
				kind: 'p',
				text: 'These pages link to the Coverly application, hosted on a separate domain. From that point the policy and terms published inside the application apply, covering authentication and the documents you upload.',
			},
			{ kind: 'h2', text: '9. Changes' },
			{
				kind: 'p',
				text: 'This policy may be updated when the way the website works changes. The date of the last update is shown at the top of the page. If we ever introduce tools that collect data, this page will say so before it happens.',
			},
		],
	},

	cookies: {
		meta: {
			title: 'Cookies',
			description:
				'www.wearecoverly.com uses no cookies, does not track visits and asks for no consent. The full explanation.',
			heading: 'Cookies',
			intro: 'The short version: this website uses no cookies. Here is the long one.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: 'What a cookie is' },
			{
				kind: 'p',
				text: 'A cookie is a small file a website stores in your browser to recognise you on your next visit. It is used to keep a session open, to remember preferences or, far more often, to measure and profile visitor behaviour.',
			},
			{ kind: 'h2', text: 'What this website does' },
			{
				kind: 'p',
				text: 'None of that. The website is made of static pages and stores nothing on your device:',
			},
			{
				kind: 'ul',
				items: [
					'no cookies, neither technical nor third party;',
					'no use of browser storage (local storage, session storage, IndexedDB);',
					'no analytics or traffic measurement tools;',
					'no pixels, tags or advertising scripts;',
					'no content loaded from external domains: even the typefaces are served from here.',
				],
			},
			{
				kind: 'p',
				text: 'The language you are reading is stored nowhere: it is part of the page address. Changing language changes the address, and that is all.',
			},
			{ kind: 'h2', text: 'Why there is no banner' },
			{
				kind: 'p',
				text: 'A consent banner exists to collect permission for tools that gather data. There are none here, so there is nothing to permit. Adding a pointless banner would only be one more annoyance.',
			},
			{ kind: 'h2', text: 'Server logs, which are a different thing' },
			{
				kind: 'p',
				text: 'Cookies should not be confused with the technical logs of the server. Like any website, the infrastructure delivering these pages notes the requests it receives (IP address, date, page requested). That is not a cookie and needs no consent, but it is fair that you know: the privacy page describes it in detail.',
			},
			{ kind: 'h2', text: 'And the Coverly application?' },
			{
				kind: 'p',
				text: 'The application is a different thing from this website. To work, it has to keep you signed in, so it uses the technical means needed to maintain the session. It is all described in the privacy notice published inside the application.',
			},
			{ kind: 'h2', text: 'If it ever changes' },
			{
				kind: 'p',
				text: 'If we introduce a tool that collects data in future, we will update this page before switching it on and, where the law requires it, ask for your consent.',
			},
		],
	},

	terms: {
		meta: {
			title: 'Website terms of use',
			description:
				'Terms governing the use of www.wearecoverly.com: informational content, intellectual property, exclusion of warranty, Swiss law.',
			heading: 'Website terms of use',
			intro:
				'These terms govern the use of this marketing website. Use of the Coverly application and any subscription are governed by the general terms of service published inside the application.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: '1. Scope' },
			{
				kind: 'p',
				text: 'By browsing www.wearecoverly.com you accept these terms. If you do not agree with them, please do not use the website.',
			},
			{
				kind: 'p',
				text: 'The website is operated by {{legalName}}, {{street}}, {{postalCode}} {{city}}, {{country}}.',
			},
			{ kind: 'h2', text: '2. Nature of the content' },
			{
				kind: 'p',
				text: 'The published content describes the Coverly service for information purposes. It constitutes neither a binding contractual offer, nor insurance, financial, tax or legal advice, nor a recommendation to purchase an insurance product.',
			},
			{
				kind: 'p',
				text: 'Coverly is not an insurance company, not an insurance intermediary and not a comparison service. The sample answers shown on the website are illustrative and do not describe the cover of a real contract.',
			},
			{ kind: 'h2', text: '3. Stated prices' },
			{
				kind: 'p',
				text: 'Published prices are expressed in Swiss francs and refer to the conditions in force at the time of publication. The binding commercial terms are those accepted inside the application at the time of subscription.',
			},
			{ kind: 'h2', text: '4. Intellectual property' },
			{
				kind: 'p',
				text: 'The Coverly name, the logo, the texts, the design, the structure and the code of the website are protected. You may read the pages and share their links. You may not reproduce, adapt or reuse the content for commercial purposes without written authorisation.',
			},
			{ kind: 'h2', text: '5. Availability and liability' },
			{
				kind: 'p',
				text: 'The website is provided as is. We do not guarantee that it is always available, free of errors or up to date in every part. To the extent permitted by law, any liability for damage arising from the use or the impossibility of using the website is excluded.',
			},
			{ kind: 'h2', text: '6. Links to other websites' },
			{
				kind: 'p',
				text: 'The website links to the Coverly application and may link to other resources. We are not responsible for the content of third party websites or for their data practices.',
			},
			{ kind: 'h2', text: '7. Proper use' },
			{
				kind: 'p',
				text: 'You may not attempt to compromise the operation or security of the website, use it for unlawful purposes, or extract its content in bulk for commercial purposes.',
			},
			{ kind: 'h2', text: '8. Changes' },
			{
				kind: 'p',
				text: 'These terms may be amended. The applicable version is the one published on this page at the time of the visit, with the update date shown at the top.',
			},
			{ kind: 'h2', text: '9. Applicable law and jurisdiction' },
			{
				kind: 'p',
				text: 'Swiss law applies, excluding its conflict of law rules. The place of jurisdiction is the registered office of the company, subject to any mandatory jurisdiction provided by law.',
			},
		],
	},

	accessibility: {
		meta: {
			title: 'Accessibility statement',
			description:
				'www.wearecoverly.com is designed to WCAG 2.2 level AA: verified contrast, keyboard navigation, no content that depends on JavaScript.',
			heading: 'Accessibility statement',
			intro:
				'A website about documents that are hard to read cannot itself be hard to read. This page states exactly where we stand.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: 'Commitment' },
			{
				kind: 'p',
				text: 'We design this website so that it can be used by as many people as possible, including those who navigate by keyboard only, use a screen reader, enlarge the page or prefer reduced motion.',
			},
			{ kind: 'h2', text: 'Reference standard' },
			{
				kind: 'p',
				text: 'The website is built and reviewed against the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. In Switzerland the formal conformity obligation applies to public bodies: for us this is a voluntary choice, not a compliance exercise.',
			},
			{ kind: 'h2', text: 'What we have done' },
			{
				kind: 'ul',
				items: [
					'Semantic structure: headings in hierarchical order, a single top level heading per page, page regions identified.',
					'Full keyboard navigation, with a focus indicator that is always visible and never removed.',
					'A link to skip straight to the main content.',
					'Verified colour contrast: text reaches at least 4.5:1 and interface elements at least 3:1, in both light and dark mode.',
					'No information conveyed by colour alone.',
					'Text resizable to 200 per cent without loss of content and without horizontal scrolling.',
					'Layout usable from 320 pixels wide.',
					'The system preference for reduced motion is respected.',
					'Page language declared correctly, for each of the four language versions.',
					'No content that depends on JavaScript: the website works with scripts disabled, because it uses none.',
				],
			},
			{ kind: 'h2', text: 'Known limitations' },
			{ kind: 'p', text: 'We are open about two points:' },
			{
				kind: 'ul',
				items: [
					'the review was carried out internally, with manual checks and automated tools. No independent third party assessment has been carried out yet;',
					'the German, French and English versions are translations of the Italian one and may contain phrasing that reads less naturally than the original.',
				],
			},
			{ kind: 'h2', text: 'Reporting a barrier' },
			{
				kind: 'p',
				text: 'If you hit a barrier, we want to know. This website carries no contact forms: reports go through the support section inside the Coverly application, stating the page, the browser and the assistive technology in use.',
			},
			{ kind: 'h2', text: 'Review' },
			{
				kind: 'p',
				text: 'This statement is reviewed at every significant change to the website, and at least once a year.',
			},
		],
	},
};
