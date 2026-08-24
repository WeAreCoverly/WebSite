import type { BrokersContent } from '../types';

/** English broker page, translated from src/copy/it/brokers.ts. */
export const brokers: BrokersContent = {
	meta: {
		title: 'Coverly for brokers, fewer questions, a stronger mandate',
		description:
			'Coverly makes your clients self-sufficient on simple questions and shows you only the policies they delegate. CHF 2 per year per managed client, no base fee.',
		heading: 'Your time goes back to the conversations that matter',
		intro:
			'Coverly is built to be distributed by independent brokers. You include it in your mandate, the client becomes self-sufficient on everyday questions, and you stay the reference for everything else.',
	},

	hero: {
		eyebrow: 'Broker portal',
		title: 'Your time goes back to the conversations that matter',
		lead: 'Every week, hours disappear into questions whose answer is already written in the client policy. Coverly answers those, citing the document, and leaves you the real advisory work.',
		ctaPrimary: 'Go to the broker portal',
		ctaSecondary: 'See pricing',
		trust: [
			'CHF 2 per year per managed client',
			'No base fee',
			'Access only through client delegation',
		],
	},

	problem: {
		eyebrow: 'The situation',
		title: 'Serving a small client costs almost as much as serving a large one',
		lead: 'The revenue, though, is a fraction. That is why portfolios concentrate on the larger clients, even though the rest is worth far more in aggregate.',
		items: [
			{
				title: 'Repetitive questions, always the same ones',
				text: 'Deductibles, deadlines, what is covered and what is not. Legitimate requests, but the answer already sits in documents the client owns.',
			},
			{
				title: 'Documents that are never current',
				text: 'Your copy and the client copy drift apart over time. Reconstructing the real picture takes calls and attachments.',
			},
			{
				title: 'The mandate has to justify itself',
				text: 'A client who cannot see the work done for them struggles to value it, and ends up looking only at the price.',
			},
			{
				title: 'The small client is not profitable',
				text: 'With traditional methods the maths does not work. Cutting the operating load on that segment is the only way to keep it, and to serve it well.',
			},
		],
	},

	economics: {
		eyebrow: 'The maths',
		title: 'What it costs, concretely',
		lead: 'You pay per managed client, meaning a client with an active delegation. No entry fee, no minimum, no cost for the client.',
		rows: [
			{ label: '50 managed clients', value: 'CHF 100 per year', note: 'under CHF 9 a month' },
			{ label: '200 managed clients', value: 'CHF 400 per year', note: 'about CHF 33 a month' },
			{ label: '500 managed clients', value: 'CHF 1,000 per year', note: 'about CHF 83 a month' },
		],
		footnote:
			'CHF 2.00 per year per client with an active delegation, billed annually in Swiss francs. The client who delegates to you pays nothing.',
	},

	delegation: {
		eyebrow: 'How a client is activated',
		title: 'Delegation, with the client consent',
		lead: 'Broker access is not an administrative setting: it is an authorisation the client grants and can withdraw.',
		steps: [
			{
				number: '1',
				title: 'You invite the client',
				text: 'The client receives an invitation with a single-use, time-limited link bound to that specific broker and client pair. The email carries no policy content.',
			},
			{
				number: '2',
				title: 'The client accepts',
				text: 'They sign in and choose what to delegate: one policy, or all of them, present and future. Acceptance completes the consent.',
			},
			{
				number: '3',
				title: 'You work inside the granted scope',
				text: 'You see the delegated policies and, with a broad delegation, you can upload documents on the client behalf. Every action stays attributed to whoever performed it.',
			},
		],
		note: 'The client can revoke at any time. After revocation you keep the documents received while the delegation was active, as already happens in practice, but you do not see the policies added afterwards.',
	},

	portal: {
		eyebrow: 'Inside the portal',
		title: 'What you see',
		lead: 'An aggregated view of your portfolio, strictly bounded by active delegations.',
		items: [
			{
				title: 'The portfolio at a glance',
				text: 'Managed clients, policies by risk category, upcoming expiries, open claims. Every figure drills down to the detail, always inside the delegation scope.',
			},
			{
				title: 'Who needs you, and who does not',
				text: 'Clients separate themselves into those who manage on their own and those who need you to step in. Your time goes where it counts.',
			},
			{
				title: 'Alerts that arrive early',
				text: 'Expiries within ninety days, renewals without a reply, open cases. They reach you before they become a problem.',
			},
			{
				title: 'Uploading on the client behalf',
				text: 'With a broad delegation you upload the documents yourself. The record shows that it was you, for that client, at that moment.',
			},
		],
	},

	boundaries: {
		title: 'What Coverly does not do, and will not do',
		lead: 'The boundary applies to you as well: it is the reason Coverly can sit beside your work without stepping into it.',
		items: [
			'It intermediates no contracts and collects no premiums.',
			'It compares no market products and routes no offers to your clients.',
			'It does not advise your client: it shows what their documents say.',
			'It does not contact your clients on its own account.',
			'It shows you no client and no policy without an active delegation.',
		],
	},

	access: {
		title: 'How to get broker access',
		lead: 'The broker profile does not activate itself: Coverly enables it, because it opens the ability to invite clients and to receive delegations.',
		steps: [
			'Create a Coverly account with your professional email address.',
			'From the support section inside the application, request broker profile activation.',
			'Once enabled, the broker portal is there at your next sign-in.',
		],
		note: 'This website carries no contact forms: everything needed happens inside the application, where we already know who you are.',
	},

	finalCta: {
		title: 'Take a look at the broker portal',
		lead: 'If you already have access, sign in. If not, create the account and request activation from the application.',
		primary: 'Go to the broker portal',
		secondary: 'See pricing',
	},
};
