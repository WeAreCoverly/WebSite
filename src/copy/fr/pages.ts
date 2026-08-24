import type { FaqContent, PricingContent, SecurityContent } from '../types';

/** French pricing page, translated from src/copy/it/pages.ts. */
export const pricing: PricingContent = {
	meta: {
		title: 'Tarifs de Coverly, CHF 99 par an ou gratuit avec votre courtier',
		description:
			'Client direct CHF 99 par an. Client via un courtier: gratuit. Courtier: CHF 2 par an et par client géré, sans forfait fixe. Tarifs en francs, facturation annuelle.',
		heading: 'Tarifs',
		intro:
			'Trois situations, trois tarifs, tous annoncés. En francs suisses et avec facturation annuelle.',
	},

	plans: [
		{
			name: 'Avec votre courtier',
			audience: 'Si votre courtier vous propose Coverly',
			price: '0',
			period: 'pour vous',
			priceNote: 'Le coût est à la charge du courtier',
			description:
				'Vous recevez l’invitation de votre courtier et accédez à Coverly dans le cadre du service qu’il vous rend déjà.',
			features: [
				'Toutes les fonctions destinées au client',
				'Polices illimitées, compagnies illimitées',
				'Assistant IA citant la clause',
				'Alertes d’échéance',
				'Vous décidez de ce que vous déléguez, et vous pouvez révoquer',
			],
			cta: 'Accéder avec votre invitation',
		},
		{
			name: 'Client direct',
			audience: 'Si vous souhaitez utiliser Coverly par vous-même',
			price: '99',
			period: 'par an',
			priceNote: 'TVA non comprise, si due',
			description:
				'Vous n’avez pas de courtier, ou vous préférez l’autonomie. Abonnement annuel, sans frais d’activation.',
			features: [
				'Toutes les fonctions destinées au client',
				'Polices illimitées, compagnies illimitées',
				'Assistant IA citant la clause',
				'Alertes d’échéance et de délai de résiliation',
				'Guide pas à pas pour la déclaration de sinistre',
				'Vous pouvez tout de même relier un courtier par la suite',
			],
			cta: 'Commencer',
			highlighted: true,
		},
		{
			name: 'Courtier',
			audience: 'Si vous distribuez Coverly à vos clients',
			price: '2',
			period: 'par client et par an',
			priceNote: 'On compte un client par procuration active',
			description:
				'Aucun forfait fixe et aucun minimum. Le coût ne croît qu’avec les clients que vous gérez réellement.',
			features: [
				'Portail courtier avec vue de portefeuille',
				'Invitations aux clients et gestion des procurations',
				'Chargement pour le compte du client, avec procuration étendue',
				'Alertes sur les échéances et les dossiers ouverts',
				'Vos clients ne paient rien',
			],
			cta: 'Accéder au portail courtier',
		},
	],

	included: {
		title: 'Dans toutes les formules',
		lead: 'Aucune fonction de sécurité n’est réservée aux formules supérieures: les garanties sont les mêmes pour tous.',
		items: [
			'Données et documents hébergés en Suisse',
			'Réponses générées uniquement à partir de vos documents, avec citation de la clause',
			'Séparation des données vérifiée côté serveur, police par police',
			'Journal des accès et des opérations',
			'Interface en italien, allemand, français et anglais',
			'Chargement par photo, scan ou PDF',
		],
	},

	notes: {
		title: 'Conditions économiques',
		items: [
			'Tous les prix sont en francs suisses (CHF).',
			'La facturation est annuelle, tant pour le client direct que pour le courtier.',
			'Pour le courtier, on compte un client par procuration active. Le décompte suit les procurations réellement en vigueur.',
			'Un client servi par un courtier n’a aucune relation de paiement avec Coverly.',
			'Les paiements sont gérés par Stripe. Coverly ne conserve pas les données de votre carte.',
			'La TVA suisse est appliquée lorsqu’elle est due.',
		],
	},

	faq: {
		title: 'Questions sur les tarifs',
		items: [
			{
				question: 'Si j’arrive par un courtier, dois-je payer quelque chose?',
				answer: [
					'Non. Le client servi par un courtier ne paie rien à Coverly: le coût est à la charge du courtier, dans le cadre du service qu’il vous rend.',
				],
			},
			{
				question: 'Que se passe-t-il si mon courtier cesse d’utiliser Coverly?',
				answer: [
					'Vos polices restent les vôtres. Vous pouvez passer à un abonnement direct et continuer, ou les déléguer à un autre courtier.',
				],
			},
			{
				question: 'Comment un client géré est-il compté?',
				answer: [
					'Un client est compté lorsqu’il dispose d’une procuration active envers vous. Si la procuration est révoquée, ce client n’est plus compté.',
				],
			},
			{
				question: 'Y a-t-il des frais d’activation ou des minimums?',
				answer: [
					'Non. Pas de forfait fixe pour le courtier, pas de frais d’activation et pas de nombre minimum de clients.',
				],
			},
		],
	},

	finalCta: {
		title: 'Prêt à commencer?',
		lead: 'Une seule police suffit pour savoir si Coverly vous est utile.',
		primary: 'Commencer',
	},
};

/** French security page. */
export const security: SecurityContent = {
	meta: {
		title: 'Sécurité et confidentialité de Coverly, données en Suisse',
		description:
			'Documents hébergés en Suisse, accès autorisé police par police, procurations révocables, journal des accès. Comment Coverly protège vos documents d’assurance.',
		heading: 'Sécurité et confidentialité',
		intro:
			'Coverly conserve des documents qui en disent long sur une personne. Cette page explique, sans détour, comment ils sont protégés et qui peut les voir.',
	},

	pillars: [
		{
			title: 'Uniquement vos documents',
			text: 'L’assistant répond exclusivement à partir des documents que vous (ou un courtier que vous avez autorisé) avez chargés. Si l’information n’y figure pas, il vous le dit.',
		},
		{
			title: 'Autorisation par police',
			text: 'Chaque requête est évaluée côté serveur en se demandant si son auteur détient un droit actif sur cette police précise. Pas sur ce client: sur cette police.',
		},
		{
			title: 'Données en Suisse',
			text: 'Documents et données résident sur une infrastructure située en Suisse, dans la région Switzerland North.',
		},
		{
			title: 'Chaque accès laisse une trace',
			text: 'Les modifications et les accès aux données sont enregistrés, en distinguant vos actions de celles effectuées par un courtier pour votre compte.',
		},
	],

	delegation: {
		title: 'Qui peut voir vos polices',
		lead: 'La réponse courte: vous, et uniquement les courtiers auxquels vous avez donné une procuration active sur cette police.',
		items: [
			{
				title: 'C’est vous qui accordez la procuration',
				text: 'Un courtier n’obtient pas l’accès parce qu’il est courtier. Il l’obtient parce que vous l’autorisez, par une action explicite, après une invitation liée à votre relation précise.',
			},
			{
				title: 'Vous choisissez le périmètre',
				text: 'Une seule police, ou toutes vos polices présentes et futures. Vous pouvez travailler avec plusieurs courtiers en même temps, chacun avec un périmètre différent.',
			},
			{
				title: 'Vous pouvez révoquer quand vous voulez',
				text: 'La révocation est immédiate et ne concerne que cette procuration. Les autres restent valables.',
			},
			{
				title: 'Ce qui se passe après la révocation',
				text: 'Le courtier conserve les documents reçus pendant que la procuration était active, exactement comme pour les documents papier qu’il détient déjà. Il ne voit pas les polices que vous ajoutez ensuite.',
			},
		],
	},

	data: {
		title: 'Où sont les données',
		lead: 'Aucune ambiguïté sur la localisation: c’est une demande récurrente du marché suisse, et la réponse est unique.',
		items: [
			{
				title: 'Infrastructure suisse',
				text: 'Les services qui traitent documents et données sont hébergés dans la région suisse du fournisseur cloud (Azure Switzerland North).',
			},
			{
				title: 'Des documents conservés, pas dispersés',
				text: 'Les fichiers chargés sont conservés dans un stockage dédié, accessible uniquement par les services de l’application et seulement après le contrôle d’autorisation.',
			},
			{
				title: 'Aucune vente de données',
				text: 'Vos documents servent à vous répondre. Ils ne sont pas cédés, n’alimentent aucun profilage publicitaire et ne sont pas un produit.',
			},
		],
	},

	ai: {
		title: 'Comment travaille l’assistant',
		lead: 'La partie la plus délicate: ce que fait exactement l’IA lorsque vous posez une question.',
		items: [
			{
				title: 'Il cherche d’abord dans le périmètre autorisé',
				text: 'La recherche démarre déjà limitée aux documents que l’auteur de la question a le droit de lire. Le filtre s’applique avant, pas après.',
			},
			{
				title: 'Il cite le document et la clause',
				text: 'Chaque réponse indique de quel document elle provient et, lorsqu’il existe, l’article précis. La citation reprend le texte tel qu’il est écrit dans votre police.',
			},
			{
				title: 'Il dit quand il ne sait pas',
				text: 'Si l’information ne figure pas dans vos documents, la réponse le déclare. Elle n’est pas comblée par des connaissances générales.',
			},
			{
				title: 'Information, pas conseil',
				text: 'Chaque réponse porte cet avertissement. Coverly vous montre ce que disent vos contrats, pas ce que vous devriez faire.',
			},
		],
	},

	site: {
		title: 'Et ce site?',
		lead: 'La page que vous lisez est un site statique, et se comporte comme tel.',
		items: [
			'Il n’utilise pas de cookies et n’écrit rien sur votre appareil.',
			'Il n’utilise aucun outil de mesure et ne suit pas les visites.',
			'Il ne charge aucun contenu depuis des services externes: polices, images et styles viennent uniquement d’ici.',
			'Il ne contient aucun formulaire: il n’y a rien que vous puissiez nous envoyer depuis cette page.',
			'Comme pour tout site, l’hébergeur enregistre les requêtes dans ses journaux techniques. La page de confidentialité explique précisément quelles données et pourquoi.',
		],
	},

	finalCta: {
		title: 'Envie de voir comment cela fonctionne?',
		lead: 'Vous pouvez commencer avec une seule police et juger sur vos propres documents.',
		primary: 'Commencer',
	},
};

/** French FAQ page. */
export const faq: FaqContent = {
	meta: {
		title: 'Questions fréquentes sur Coverly',
		description:
			'Comment fonctionne Coverly, qui voit vos documents, comment déléguer à un courtier, combien cela coûte, dans quelles langues répond l’assistant. Les réponses, en bref.',
		heading: 'Questions fréquentes',
		intro:
			'S’il manque une question, c’est probablement que nous n’avons pas encore de réponse honnête à donner. Nous les ajoutons au fur et à mesure.',
	},

	groups: [
		{
			title: 'Le produit',
			items: [
				{
					question: 'Que fait exactement Coverly?',
					answer: [
						'Coverly conserve vos polices d’assurance et leurs conditions générales, les classe automatiquement et vous permet de poser des questions en langage naturel sur vos couvertures.',
						'La réponse arrive en langage simple et indique toujours le document, et si possible la clause, dont elle est tirée.',
					],
				},
				{
					question: 'Coverly me dit-il quelle assurance choisir?',
					answer: [
						'Non, et ce n’est pas une limite technique: c’est un choix. Coverly ne compare pas les produits du marché, ne transmet aucune offre et ne fournit aucun conseil en assurance. Il montre ce que prévoient les contrats que vous avez déjà.',
					],
				},
				{
					question: 'Quels documents puis-je charger?',
					answer: [
						'Des polices et des conditions générales en PDF, ou une photo ou un scan (JPG, PNG). Si un document est trop abîmé pour être lu de manière fiable, Coverly vous le dit et vous demande de le recharger, plutôt que de vous renvoyer des données fausses.',
					],
				},
				{
					question: 'Dois-je remplir des formulaires avec les données de la police?',
					answer: [
						'Non. Compagnie, numéro de police, dates de validité, prime et franchise sont extraits du document. Il vous reste à confirmer.',
					],
				},
				{
					question: 'Faut-il installer une application?',
					answer: [
						'Non. Coverly fonctionne dans le navigateur, sur téléphone et sur ordinateur, et peut être ajouté à l’écran d’accueil comme une application ordinaire. Il n’y a rien à télécharger depuis un magasin d’applications.',
					],
				},
			],
		},
		{
			title: 'L’assistant IA',
			items: [
				{
					question: 'D’où viennent les réponses?',
					answer: [
						'Uniquement des documents chargés dans votre espace. Pas d’internet, pas de connaissances générales sur le marché de l’assurance, pas des documents d’autres utilisateurs.',
					],
				},
				{
					question: 'Et si la réponse ne figure pas dans mes documents?',
					answer: [
						'Il vous le dit explicitement. C’est le comportement correct: une réponse inventée sur une couverture d’assurance peut coûter bien plus cher qu’un «cette information ne figure pas dans vos documents».',
					],
				},
				{
					question: 'L’IA peut-elle se tromper?',
					answer: [
						'Oui, comme tout système automatique. C’est pourquoi chaque réponse porte sa source: vous pouvez la vérifier en une seconde. Et chaque réponse rappelle qu’il s’agit d’une information fondée sur vos documents, non d’un conseil.',
					],
				},
				{
					question: 'Puis-je poser une question dans une autre langue que la police?',
					answer: [
						'Oui. Vous pouvez demander en français même si la police est en allemand. La citation vous est toutefois présentée dans la langue d’origine du document, car ce qui compte est la manière dont votre police est rédigée, pas une traduction.',
					],
				},
			],
		},
		{
			title: 'Documents, confidentialité, accès',
			items: [
				{
					question: 'Qui peut voir mes documents?',
					answer: [
						'Vous, et les courtiers auxquels vous avez accordé une procuration active. Aucun autre utilisateur de Coverly ne peut atteindre vos polices, par aucun chemin.',
					],
				},
				{
					question: 'Où sont conservées les données?',
					answer: [
						'Sur une infrastructure située en Suisse, dans la région Switzerland North du fournisseur cloud.',
					],
				},
				{
					question: 'Puis-je supprimer mes documents?',
					answer: [
						'Oui, vous pouvez retirer des polices de votre espace. Si un courtier disposait d’une procuration active au moment du partage, ce qui est décrit sur la page sécurité au sujet de la révocation reste valable.',
					],
				},
			],
		},
		{
			title: 'Courtiers et procurations',
			items: [
				{
					question: 'Qu’est-ce qu’une procuration?',
					answer: [
						'C’est l’autorisation par laquelle vous permettez à un courtier d’accéder à vos polices, et dans certains cas d’en charger pour votre compte. Elle peut porter sur une seule police ou sur toutes, et se révoque quand vous voulez.',
					],
				},
				{
					question: 'Puis-je travailler avec plusieurs courtiers?',
					answer: [
						'Oui. Vous pouvez avoir plusieurs procurations actives en même temps, chacune avec un périmètre différent. Chaque courtier ne voit que sa part.',
					],
				},
				{
					question: 'Que se passe-t-il si je révoque une procuration?',
					answer: [
						'Le courtier cesse de voir les polices que vous ajoutez à partir de ce moment. Il conserve les documents reçus pendant la période active, comme c’est déjà le cas pour les documents qu’un courtier détient dans le cadre de son mandat.',
					],
				},
				{
					question: 'Je suis courtier, comment obtenir l’accès au portail?',
					answer: [
						'Créez un compte Coverly avec votre adresse professionnelle, puis demandez l’activation du profil courtier depuis la section support de l’application. Ce site ne contient aucun formulaire de contact.',
					],
				},
			],
		},
		{
			title: 'Tarifs et compte',
			items: [
				{
					question: 'Combien cela coûte-t-il?',
					answer: [
						'Si vous arrivez par votre courtier, c’est gratuit pour vous. En client direct, CHF 99 par an. Pour un courtier, CHF 2 par an et par client géré, sans forfait fixe.',
					],
				},
				{
					question: 'Comment se connecte-t-on?',
					answer: [
						'Avec votre adresse e-mail et un code à usage unique reçu par courriel. Il n’y a pas de mot de passe à retenir.',
					],
				},
			],
		},
		{
			title: 'Ce site',
			items: [
				{
					question: 'Pourquoi n’y a-t-il pas de formulaire de contact?',
					answer: [
						'Par choix. Ce site ne collecte aucune donnée: aucun formulaire, aucun cookie, aucun outil de mesure. Tout se fait dans l’application, où nous savons déjà qui vous êtes.',
					],
				},
				{
					question: 'Le site utilise-t-il des cookies?',
					answer: [
						'Non. Nous n’utilisons ni cookies, ni outils de mesure, et nous ne chargeons aucun contenu depuis des services externes. C’est la raison pour laquelle vous ne voyez pas de bandeau de consentement.',
					],
				},
			],
		},
	],

	finalCta: {
		title: 'Le plus rapide pour comprendre, c’est d’essayer',
		lead: 'Chargez une police et posez la première question.',
		primary: 'Commencer',
	},
};
