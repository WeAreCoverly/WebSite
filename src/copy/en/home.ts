import type { HomeContent } from '../types';

/** English home page, translated from src/copy/it/home.ts. */
export const home: HomeContent = {
	meta: {
		title: 'Coverly, your insurance explained from your own documents',
		description:
			'Upload your Swiss policies and ask in plain words what you are covered for. Coverly answers only from your documents and always cites the clause. Data hosted in Switzerland.',
		heading: 'Your insurance, finally understandable',
	},

	hero: {
		eyebrow: 'Personal insurance assistant',
		title: 'Your insurance, finally understandable',
		lead: 'Upload your policies, ask your question in plain words, and get the answer with the exact clause from your own contract. Without waiting for someone to have time for you.',
		ctaPrimary: 'Get started',
		ctaSecondary: 'Are you a broker?',
		trust: [
			'Data hosted in Switzerland',
			'Answers only from your own documents',
			'Italian, German, French, English',
		],
	},

	problem: {
		eyebrow: 'The problem',
		title: 'A policy gets read exactly once',
		lead: 'Then it disappears into a drawer or a mail folder, and on the day it actually matters nobody remembers what it says.',
		items: [
			{
				title: 'Forty pages of technical language',
				text: 'The cover is there, but written in a way nobody rereads willingly. The answers almost always sit in the general terms, the document that is rarely attached and even more rarely opened.',
			},
			{
				title: 'Documents scattered everywhere',
				text: 'Email, several insurer portals, drawers at home. At the moment you need them, finding them takes more time than you have.',
			},
			{
				title: 'Deadlines discovered too late',
				text: 'Automatic renewals and cancellation windows pass quietly. You notice once nothing can be changed any more.',
			},
			{
				title: 'When in doubt, you call',
				text: 'A simple question ends up as a message to your broker, and then a wait. Even when the answer is already there, in black and white, in your own policy.',
			},
		],
	},

	how: {
		eyebrow: 'How it works',
		title: 'Three steps, no forms to fill in',
		lead: 'Coverly does the tedious part. You are left with the question.',
		steps: [
			{
				number: '1',
				title: 'Upload the documents',
				text: 'A phone photo, a scan or a PDF. You can upload the policy together with its general terms: that is the part holding the answers.',
			},
			{
				number: '2',
				title: 'The AI reads and sorts',
				text: 'It recognises the insurer, the policy number, the validity dates, the premium and the deductible, and assigns the right category. No fields to type, no folders to create.',
			},
			{
				number: '3',
				title: 'Ask what you want to know',
				text: 'Write the question the way you would say it out loud. The answer comes back in plain language, with a pointer to the document and the clause it came from.',
			},
		],
	},

	proof: {
		eyebrow: 'The difference',
		title: 'Every answer cites your policy',
		lead: 'Coverly does not tell you what a policy like yours "usually" covers. It reads yours, and shows you where the answer came from. If something is not in your documents, it says so instead of inventing it.',
		question: 'What is my deductible?',
		answer: [
			'The deductible on your policy is CHF 500.00.',
			'The general terms state a general deductible of CHF 1,000 per claim (art. 18). The amount stated in your policy prevails, so CHF 500.00.',
		],
		citations: [
			{ label: 'POLICY', reference: 'policy.pdf' },
			{ label: 'GENERAL TERMS (CGA)', reference: 'cga.pdf, art. 18' },
		],
		disclaimer: 'Information based on your documents, not insurance advice.',
		note: 'Illustrative example, built on a real test case where the policy and the general terms state two different amounts.',
	},

	questions: {
		title: 'The questions everybody asks',
		lead: 'They are the ones that end up on the phone today. In Coverly they have an immediate answer, taken from your documents.',
		items: [
			'Am I covered if my bike is stolen?',
			'What is my deductible on basic health insurance?',
			'What should I do after a car accident?',
			'Does my household insurance cover water damage?',
			'When does my motor liability policy expire?',
			'Do I have legal protection, and up to what amount?',
			'Is my luggage covered when I travel?',
			'What damage does my partial casco cover?',
		],
	},

	categories: {
		title: 'It knows the Swiss categories',
		lead: 'Every document is classified automatically, so the list stays tidy without you managing folders.',
		items: [
			'LaMal',
			'LCA',
			'Private liability',
			'Household',
			'Motor liability',
			'Casco',
			'Pillar 3',
			'Life',
			'Legal protection',
			'Travel',
		],
		note: 'No limit on the number of insurers or policies.',
	},

	boundaries: {
		eyebrow: 'Transparency',
		title: 'What Coverly does, and what it does not',
		lead: 'We would rather say it upfront. The boundary is part of the product, not a footnote at the bottom of the page.',
		doesTitle: 'Coverly does this',
		does: [
			'Keeps your policies and their general terms in order, in one place.',
			'Answers your questions, citing the document and the clause.',
			'Tells you explicitly when the answer is not in your documents.',
			'Warns you ahead of expiry dates and cancellation windows.',
			'Walks you through reporting a claim, step by step.',
		],
		doesNotTitle: 'Coverly does not do this',
		doesNot: [
			'It does not sell policies and does not collect premiums.',
			'It does not compare market products and does not route offers to you.',
			'It does not tell you which insurance is worth buying: that would be advice.',
			'It does not answer from general knowledge found online.',
			'It does not show your documents to anyone you have not authorised.',
		],
	},

	trust: {
		eyebrow: 'Security',
		title: 'Your documents stay yours',
		lead: 'Insurance runs on trust, and trust is built on precise rules, not on general promises.',
		items: [
			{
				title: 'Your broker sees only what you delegate',
				text: 'A broker gets access through an explicit delegation that you grant and can revoke. The unit of authorisation is the individual policy, not the person: you can work with several brokers and give each of them a different part.',
			},
			{
				title: 'Data hosted in Switzerland',
				text: 'Documents and data sit on infrastructure located in Switzerland (Azure, Switzerland North region).',
			},
			{
				title: 'Separation enforced on the server',
				text: 'Data separation is not an effect of the interface. Every request is checked on the server, policy by policy, before anything is returned.',
			},
			{
				title: 'Every access leaves a trace',
				text: 'Operations on documents and accesses are recorded, distinguishing what you do from what a broker does on your behalf.',
			},
		],
		cta: 'How we protect your data',
	},

	forBrokers: {
		eyebrow: 'For brokers',
		title: 'If you distribute insurance, Coverly works for you',
		lead: 'Every week, hours go into answering questions whose answer is already in the client policy. Coverly answers those, and leaves you the conversations that actually matter.',
		points: [
			'Clients find the simple answers themselves, around the clock.',
			'You see only the clients and policies you hold an active delegation for.',
			'The cost scales with the clients you genuinely serve.',
		],
		cta: 'See the broker portal',
	},

	pricing: {
		eyebrow: 'Pricing',
		title: 'Transparent, in francs, no surprises',
		lead: 'If you arrive through your broker, Coverly is free for you. If you choose to use it on your own, it is an annual subscription.',
		cta: 'See all prices',
	},

	faq: {
		title: 'Frequently asked questions',
		lead: 'The short answers. The long ones live on their own page.',
		items: [
			{
				question: 'Who can see my documents?',
				answer: [
					'Only you, and the brokers you have granted an active delegation to. A delegation covers a single policy or all of them, and can be revoked at any time.',
				],
			},
			{
				question: 'Can the AI be wrong?',
				answer: [
					'It can, as with any automated system. That is why every answer names the document and the clause it came from: you can verify in a second. And when the information is not in your documents, Coverly says so instead of improvising.',
				],
			},
			{
				question: 'Do I need to install an app?',
				answer: [
					'No. Coverly runs in the browser, on your phone and on your computer, and can be added to the home screen like a regular app.',
				],
			},
			{
				question: 'Which languages does it work in?',
				answer: [
					'The interface is available in Italian, German, French and English. You can ask in one language even if the policy is written in another.',
				],
			},
		],
		cta: 'All frequently asked questions',
	},

	finalCta: {
		title: 'Start with one policy',
		lead: 'One is enough to see how it works. The rest can follow whenever you want.',
		primary: 'Get started',
		secondary: 'See pricing',
	},
};
