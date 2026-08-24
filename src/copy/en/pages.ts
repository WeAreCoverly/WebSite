import type { FaqContent, PricingContent, SecurityContent } from '../types';

/** English pricing page, translated from src/copy/it/pages.ts. */
export const pricing: PricingContent = {
	meta: {
		title: 'Coverly pricing, CHF 99 a year or free through your broker',
		description:
			'Direct customer CHF 99 a year. Customer through a broker: free. Broker: CHF 2 a year per managed client, no base fee. Prices in Swiss francs, billed annually.',
		heading: 'Pricing',
		intro:
			'Three situations, three prices, all of them stated. In Swiss francs and billed annually.',
	},

	plans: [
		{
			name: 'Through your broker',
			audience: 'If your broker offers you Coverly',
			price: '0',
			period: 'for you',
			priceNote: 'The broker carries the cost',
			description:
				'You receive the invitation from your broker and use Coverly as part of the service they already provide.',
			features: [
				'Every customer feature',
				'Unlimited policies, unlimited insurers',
				'AI assistant citing the clause',
				'Expiry alerts',
				'You decide what to delegate to your broker, and you can revoke it',
			],
			cta: 'Sign in with your invitation',
		},
		{
			name: 'Direct customer',
			audience: 'If you want to use Coverly on your own',
			price: '99',
			period: 'per year',
			priceNote: 'Excluding VAT, where due',
			description:
				'You have no broker, or you prefer the independence. Annual subscription, no activation fee.',
			features: [
				'Every customer feature',
				'Unlimited policies, unlimited insurers',
				'AI assistant citing the clause',
				'Expiry and cancellation window alerts',
				'Step by step guidance for reporting a claim',
				'You can still connect a broker later',
			],
			cta: 'Get started',
			highlighted: true,
		},
		{
			name: 'Broker',
			audience: 'If you distribute Coverly to your clients',
			price: '2',
			period: 'per client, per year',
			priceNote: 'One client is counted per active delegation',
			description:
				'No base fee and no minimum. The cost grows only with the clients you genuinely serve.',
			features: [
				'Broker portal with a portfolio view',
				'Client invitations and delegation management',
				'Uploading on the client behalf, with a broad delegation',
				'Alerts on expiries and open cases',
				'Your clients pay nothing',
			],
			cta: 'Go to the broker portal',
		},
	],

	included: {
		title: 'In every plan',
		lead: 'No security feature is reserved for the higher plans: the guarantees are the same for everyone.',
		items: [
			'Data and documents hosted in Switzerland',
			'Answers generated only from your documents, citing the clause',
			'Data separation verified on the server, policy by policy',
			'Record of accesses and operations',
			'Interface in Italian, German, French and English',
			'Intake by photo, scan or PDF',
		],
	},

	notes: {
		title: 'Commercial terms',
		items: [
			'All prices are in Swiss francs (CHF).',
			'Billing is annual, both for the direct customer and for the broker.',
			'For a broker, one client is counted per active delegation. The count follows the delegations actually in place.',
			'A customer served through a broker has no payment relationship with Coverly.',
			'Payments are handled by Stripe. Coverly does not store your card details.',
			'Swiss VAT is applied where due.',
		],
	},

	faq: {
		title: 'Questions about pricing',
		items: [
			{
				question: 'If I arrive through a broker, do I pay anything?',
				answer: [
					'No. A customer served by a broker pays Coverly nothing: the broker carries the cost, as part of the service they provide to you.',
				],
			},
			{
				question: 'What happens if my broker stops using Coverly?',
				answer: [
					'Your policies stay yours. You can move to a direct subscription and carry on, or delegate them to another broker.',
				],
			},
			{
				question: 'How is a managed client counted?',
				answer: [
					'A client is counted when they hold an active delegation towards you. If the delegation is revoked, that client is no longer counted.',
				],
			},
			{
				question: 'Are there activation fees or minimums?',
				answer: [
					'No. There is no base fee for brokers, no activation cost and no minimum number of clients.',
				],
			},
		],
	},

	finalCta: {
		title: 'Ready to start?',
		lead: 'One policy is enough to tell whether Coverly is useful to you.',
		primary: 'Get started',
	},
};

/** English security page. */
export const security: SecurityContent = {
	meta: {
		title: 'Coverly security and privacy, data hosted in Switzerland',
		description:
			'Documents hosted in Switzerland, access authorised policy by policy, revocable delegations, access records. How Coverly protects your insurance documents.',
		heading: 'Security and privacy',
		intro:
			'Coverly holds documents that say a great deal about a person. This page explains, without hedging, how they are protected and who can see them.',
	},

	pillars: [
		{
			title: 'Only your documents',
			text: 'The assistant answers exclusively from documents that you (or a broker you authorised) uploaded. If the information is not there, it tells you.',
		},
		{
			title: 'Authorisation per policy',
			text: 'Every request is judged on the server by asking whether the requester holds an active right over that specific policy. Not over that customer: over that policy.',
		},
		{
			title: 'Data in Switzerland',
			text: 'Documents and data sit on infrastructure located in Switzerland, in the Switzerland North region.',
		},
		{
			title: 'Every access leaves a trace',
			text: 'Changes and accesses to data are recorded, distinguishing your own actions from those carried out by a broker on your behalf.',
		},
	],

	delegation: {
		title: 'Who can see your policies',
		lead: 'The short answer: you, and only the brokers you granted an active delegation on that policy.',
		items: [
			{
				title: 'You grant the delegation',
				text: 'A broker does not get access because they are a broker. They get it because you authorise them, through an explicit action, after an invitation bound to your specific relationship.',
			},
			{
				title: 'You choose the scope',
				text: 'A single policy, or all your present and future policies. You can work with several brokers at the same time, each with a different scope.',
			},
			{
				title: 'You can revoke whenever you want',
				text: 'Revocation is immediate and affects only that delegation. The others remain valid.',
			},
			{
				title: 'What happens after revocation',
				text: 'The broker keeps the documents received while the delegation was active, exactly as happens today with paper documents they already hold. They do not see the policies you add afterwards.',
			},
		],
	},

	data: {
		title: 'Where the data lives',
		lead: 'No ambiguity about location: it is a recurring question in the Swiss market, and there is only one answer.',
		items: [
			{
				title: 'Swiss infrastructure',
				text: 'The services that process documents and data run in the Swiss region of the cloud provider (Azure Switzerland North).',
			},
			{
				title: 'Documents kept, not scattered',
				text: 'Uploaded files are held in dedicated storage, reachable only by the application services and only after the authorisation check.',
			},
			{
				title: 'No data selling',
				text: 'Your documents exist to answer you. They are not passed on, they feed no advertising profile, and they are not a product.',
			},
		],
	},

	ai: {
		title: 'How the assistant works',
		lead: 'The most delicate part: what the AI actually does when you ask a question.',
		items: [
			{
				title: 'It searches inside the authorised scope first',
				text: 'The search starts already limited to the documents the asker is allowed to read. The filter is applied before, not after.',
			},
			{
				title: 'It cites the document and the clause',
				text: 'Every answer names the document it came from and, where one exists, the specific article. The citation quotes the text as written in your policy.',
			},
			{
				title: 'It says when it does not know',
				text: 'If the information is not in your documents, the answer states it. It is not filled in with general knowledge.',
			},
			{
				title: 'Information, not advice',
				text: 'Every answer carries that warning. Coverly shows you what your contracts say, not what you should do.',
			},
		],
	},

	site: {
		title: 'And this website?',
		lead: 'The page you are reading is a static site, and behaves accordingly.',
		items: [
			'It uses no cookies and writes nothing to your device.',
			'It uses no analytics and does not track visits.',
			'It loads no content from external services: fonts, images and styles come only from here.',
			'It contains no forms: there is nothing you could send us from this page.',
			'As with any website, the hosting provider records requests in its own technical logs. The privacy page explains exactly what data and why.',
		],
	},

	finalCta: {
		title: 'Want to see how it works?',
		lead: 'You can start with a single policy and judge it on your own documents.',
		primary: 'Get started',
	},
};

/** English FAQ page. */
export const faq: FaqContent = {
	meta: {
		title: 'Frequently asked questions about Coverly',
		description:
			'How Coverly works, who can see your documents, how to delegate to a broker, what it costs, which languages the assistant answers in. The answers, in short.',
		heading: 'Frequently asked questions',
		intro:
			'If a question is missing, it is probably because we do not have an honest answer for it yet. We add them as we go.',
	},

	groups: [
		{
			title: 'The product',
			items: [
				{
					question: 'What exactly does Coverly do?',
					answer: [
						'Coverly keeps your insurance policies and their general terms, classifies them automatically, and lets you ask questions about your cover in natural language.',
						'The answer comes back in plain language and always names the document, and where possible the clause, it was drawn from.',
					],
				},
				{
					question: 'Does Coverly tell me which insurance is best?',
					answer: [
						'No, and that is not a technical limit: it is a decision. Coverly does not compare market products, does not route offers and gives no insurance advice. It shows what the contracts you already hold actually say.',
					],
				},
				{
					question: 'What documents can I upload?',
					answer: [
						'Policies and general terms as PDF, or a photo or a scan (JPG, PNG). If a document is too damaged to be read reliably, Coverly tells you and asks for a new upload, rather than returning wrong data.',
					],
				},
				{
					question: 'Do I have to fill in forms with the policy details?',
					answer: [
						'No. Insurer, policy number, validity dates, premium and deductible are extracted from the document. All that is left for you is the confirmation.',
					],
				},
				{
					question: 'Do I need to install an app?',
					answer: [
						'No. Coverly runs in the browser, on your phone and on your computer, and can be added to the home screen like a regular app. There is nothing to download from an app store.',
					],
				},
			],
		},
		{
			title: 'The AI assistant',
			items: [
				{
					question: 'Where do the answers come from?',
					answer: [
						'Only from the documents in your own space. Not from the internet, not from general knowledge about the insurance market, not from other users documents.',
					],
				},
				{
					question: 'What if the answer is not in my documents?',
					answer: [
						'It tells you explicitly. That is the correct behaviour: an invented answer about insurance cover can cost far more than a plain "this information is not in your documents".',
					],
				},
				{
					question: 'Can the AI be wrong?',
					answer: [
						'Yes, like any automated system. That is why every answer carries its source: you can verify it in a second. And every answer is a reminder that this is information based on your documents, not advice.',
					],
				},
				{
					question: 'Can I ask in a language other than the policy language?',
					answer: [
						'Yes. You can ask in English even if the policy is in Italian. The citation is shown in the original language of the document though, because what matters is how your policy is written, not a translation.',
					],
				},
			],
		},
		{
			title: 'Documents, privacy, access',
			items: [
				{
					question: 'Who can see my documents?',
					answer: [
						'You, and the brokers you granted an active delegation to. No other Coverly user can reach your policies, by any route.',
					],
				},
				{
					question: 'Where is the data stored?',
					answer: [
						'On infrastructure located in Switzerland, in the Switzerland North region of the cloud provider.',
					],
				},
				{
					question: 'Can I delete my documents?',
					answer: [
						'Yes, you can remove policies from your space. If a broker held an active delegation when the document was shared, what the security page describes about revocation still applies.',
					],
				},
			],
		},
		{
			title: 'Brokers and delegations',
			items: [
				{
					question: 'What is a delegation?',
					answer: [
						'It is the authorisation by which you let a broker access your policies, and in some cases upload on your behalf. It can cover a single policy or all of them, and you can revoke it whenever you want.',
					],
				},
				{
					question: 'Can I work with more than one broker?',
					answer: [
						'Yes. You can hold several active delegations at once, each with a different scope. Each broker sees only their own part.',
					],
				},
				{
					question: 'What happens if I revoke a delegation?',
					answer: [
						'The broker stops seeing the policies you add from that moment on. They keep the documents received while the delegation was active, as already happens with the documents a broker holds under their mandate.',
					],
				},
				{
					question: 'I am a broker, how do I get portal access?',
					answer: [
						'Create a Coverly account with your professional address, then request broker profile activation from the support section inside the application. This website carries no contact forms.',
					],
				},
			],
		},
		{
			title: 'Pricing and account',
			items: [
				{
					question: 'What does it cost?',
					answer: [
						'If you arrive through your broker, it is free for you. As a direct customer it is CHF 99 a year. For a broker it is CHF 2 a year per managed client, with no base fee.',
					],
				},
				{
					question: 'How do I sign in?',
					answer: [
						'With your email address and a one-time code sent to you by email. There is no password to remember.',
					],
				},
			],
		},
		{
			title: 'This website',
			items: [
				{
					question: 'Why is there no contact form?',
					answer: [
						'By choice. This site collects no data of any kind: no forms, no cookies, no analytics. Everything you might need happens inside the application, where we already know who you are.',
					],
				},
				{
					question: 'Does the site use cookies?',
					answer: [
						'No. We use no cookies, no analytics, and load no content from external services. That is why you see no consent banner.',
					],
				},
			],
		},
	],

	finalCta: {
		title: 'The fastest way to understand it is to try it',
		lead: 'Upload one policy and ask the first question.',
		primary: 'Get started',
	},
};
