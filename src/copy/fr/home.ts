import type { HomeContent } from '../types';

/** French home page, translated from src/copy/it/home.ts. Swiss French audience. */
export const home: HomeContent = {
	meta: {
		title: 'Coverly, vos assurances expliquées par vos documents',
		description:
			'Chargez vos polices suisses et demandez avec vos mots ce qui est couvert. Coverly répond uniquement à partir de vos documents et cite toujours la clause. Données hébergées en Suisse.',
		heading: 'Vos assurances, enfin compréhensibles',
	},

	hero: {
		eyebrow: 'Assistant d’assurance personnel',
		title: 'Vos assurances, enfin compréhensibles',
		lead: 'Vous chargez vos polices, vous posez la question avec vos mots et vous recevez la réponse avec la clause exacte de votre contrat. Sans attendre que quelqu’un ait le temps de vous répondre.',
		ctaPrimary: 'Commencer',
		ctaSecondary: 'Vous êtes courtier?',
		trust: [
			'Données hébergées en Suisse',
			'Réponses uniquement issues de vos documents',
			'Italien, allemand, français, anglais',
		],
	},

	problem: {
		eyebrow: 'Le problème',
		title: 'Une police se lit une seule fois',
		lead: 'Elle finit ensuite dans un tiroir ou dans un dossier de messagerie, et le jour où elle compte vraiment, plus personne ne s’en souvient.',
		items: [
			{
				title: 'Quarante pages de langage technique',
				text: 'La couverture existe, mais elle est écrite d’une manière que personne ne relit volontiers. Les réponses se trouvent presque toujours dans les conditions générales, ce document que l’on joint rarement et que l’on ouvre encore moins.',
			},
			{
				title: 'Des documents dispersés partout',
				text: 'Courriels, portails des différents assureurs, tiroirs de la maison. Au moment où ils servent, les retrouver prend plus de temps qu’on n’en a.',
			},
			{
				title: 'Des échéances découvertes trop tard',
				text: 'Reconductions tacites et délais de résiliation passent en silence. On s’en aperçoit quand il n’est plus possible d’agir.',
			},
			{
				title: 'Dans le doute, on téléphone',
				text: 'Pour une question simple, on finit par écrire au courtier et attendre. Même lorsque la réponse est déjà écrite, noir sur blanc, dans sa propre police.',
			},
		],
	},

	how: {
		eyebrow: 'Comment ça marche',
		title: 'Trois étapes, aucun formulaire',
		lead: 'Le travail fastidieux, c’est Coverly qui le fait. Il vous reste la question.',
		steps: [
			{
				number: '1',
				title: 'Vous chargez les documents',
				text: 'Photo prise au téléphone, scan ou PDF. Vous pouvez charger la police et, avec elle, ses conditions générales: c’est la partie qui contient les réponses.',
			},
			{
				number: '2',
				title: 'L’IA lit et met en ordre',
				text: 'Elle reconnaît la compagnie, le numéro de police, les dates de validité, la prime et la franchise, et attribue la bonne catégorie. Aucun champ à remplir, aucun dossier à créer.',
			},
			{
				number: '3',
				title: 'Vous demandez ce que vous voulez savoir',
				text: 'Écrivez la question comme vous la diriez à voix haute. La réponse arrive en langage simple, avec le renvoi au document et à la clause dont elle est tirée.',
			},
		],
	},

	proof: {
		eyebrow: 'La différence',
		title: 'Chaque réponse cite votre police',
		lead: 'Coverly ne vous dit pas ce que prévoit «d’habitude» une police comme la vôtre. Il lit la vôtre et vous montre d’où vient la réponse. Si une information ne figure pas dans vos documents, il le dit au lieu de l’inventer.',
		question: 'Quel est le montant de ma franchise?',
		answer: [
			'La franchise de votre police est de CHF 500.00.',
			'Les conditions générales indiquent une franchise générale de CHF 1’000 par sinistre (art. 18). C’est le montant indiqué dans votre police qui prévaut, soit CHF 500.00.',
		],
		citations: [
			{ label: 'POLICE', reference: 'police.pdf' },
			{ label: 'CONDITIONS GÉNÉRALES (CGA)', reference: 'cga.pdf, art. 18' },
		],
		disclaimer: 'Information fondée sur vos documents, pas un conseil en assurance.',
		note: 'Exemple illustratif, construit sur un cas de test réel où la police et les conditions générales indiquent deux montants différents.',
	},

	questions: {
		title: 'Les questions que tout le monde se pose',
		lead: 'Ce sont celles qui finissent aujourd’hui au téléphone. Dans Coverly, elles ont une réponse immédiate, tirée de vos documents.',
		items: [
			'Suis-je couvert si mon vélo est volé?',
			'Quelle est ma franchise à l’assurance maladie de base?',
			'Que dois-je faire en cas d’accident de voiture?',
			'Mon assurance ménage couvre-t-elle les dégâts d’eau?',
			'Quand expire ma responsabilité civile véhicule?',
			'Ai-je une protection juridique, et jusqu’à quel montant?',
			'Mes bagages sont-ils couverts en voyage?',
			'Quels dommages couvre ma casco partielle?',
		],
	},

	categories: {
		title: 'Il reconnaît les catégories suisses',
		lead: 'Chaque document est classé automatiquement, pour que la liste reste ordonnée sans que vous ayez à gérer des dossiers.',
		items: [
			'LAMal',
			'LCA',
			'RC privée',
			'Ménage',
			'RC véhicule',
			'Casco',
			'3e pilier',
			'Vie',
			'Protection juridique',
			'Voyage',
		],
		note: 'Aucune limite au nombre de compagnies ou de polices.',
	},

	boundaries: {
		eyebrow: 'Transparence',
		title: 'Ce que Coverly fait, et ce qu’il ne fait pas',
		lead: 'Nous préférons le dire d’emblée. La limite fait partie du produit, ce n’est pas une note en bas de page.',
		doesTitle: 'Coverly fait ceci',
		does: [
			'Garde vos polices et leurs conditions générales en ordre, au même endroit.',
			'Répond à vos questions en citant le document et la clause.',
			'Vous dit explicitement quand la réponse ne figure pas dans vos documents.',
			'Vous avertit avant les échéances et les délais de résiliation.',
			'Vous accompagne pas à pas lors d’une déclaration de sinistre.',
		],
		doesNotTitle: 'Coverly ne fait pas ceci',
		doesNot: [
			'Ne vend pas de polices et n’encaisse pas de primes.',
			'Ne compare pas les produits du marché et ne transmet aucune offre.',
			'Ne vous dit pas quelle assurance choisir: ce serait du conseil.',
			'Ne répond pas avec des connaissances générales trouvées sur internet.',
			'Ne montre vos documents à personne sans votre autorisation.',
		],
	},

	trust: {
		eyebrow: 'Sécurité',
		title: 'Vos documents restent les vôtres',
		lead: 'L’assurance est une affaire de confiance, et la confiance repose sur des règles précises, pas sur des promesses générales.',
		items: [
			{
				title: 'Le courtier ne voit que ce que vous déléguez',
				text: 'L’accès d’un courtier repose sur une procuration explicite, que vous accordez et pouvez révoquer. L’unité d’autorisation est la police, pas la personne: vous pouvez travailler avec plusieurs courtiers et donner à chacun une part différente.',
			},
			{
				title: 'Données hébergées en Suisse',
				text: 'Documents et données résident sur une infrastructure située en Suisse (Azure, région Switzerland North).',
			},
			{
				title: 'Séparation appliquée côté serveur',
				text: 'La séparation des données n’est pas un effet de l’interface. Chaque requête est vérifiée sur le serveur, police par police, avant de renvoyer quoi que ce soit.',
			},
			{
				title: 'Chaque accès laisse une trace',
				text: 'Les opérations sur les documents et les accès sont enregistrés, en distinguant ce que vous faites de ce qu’un courtier fait pour votre compte.',
			},
		],
		cta: 'Comment nous protégeons vos données',
	},

	forBrokers: {
		eyebrow: 'Pour les courtiers',
		title: 'Si vous distribuez de l’assurance, Coverly travaille pour vous',
		lead: 'Chaque semaine, des heures partent en réponses à des questions dont la réponse figure déjà dans la police du client. Coverly rend le client autonome sur celles-là et vous laisse les conversations qui comptent.',
		points: [
			'Vos clients trouvent seuls les réponses simples, 24 heures sur 24.',
			'Vous ne voyez que les clients et les polices pour lesquels une procuration est active.',
			'Le coût suit le nombre de clients que vous gérez réellement.',
		],
		cta: 'Découvrir le portail courtier',
	},

	pricing: {
		eyebrow: 'Tarifs',
		title: 'Transparents, en francs, sans surprise',
		lead: 'Si vous arrivez par votre courtier, Coverly est gratuit pour vous. Si vous choisissez de l’utiliser seul, c’est un abonnement annuel.',
		cta: 'Voir tous les tarifs',
	},

	faq: {
		title: 'Questions fréquentes',
		lead: 'Les réponses courtes. Les longues sont sur la page dédiée.',
		items: [
			{
				question: 'Qui peut voir mes documents?',
				answer: [
					'Vous seul, et les courtiers auxquels vous avez accordé une procuration active. La procuration porte sur une police précise ou sur toutes, et se révoque à tout moment.',
				],
			},
			{
				question: 'L’IA peut-elle se tromper?',
				answer: [
					'Cela peut arriver, comme avec tout système automatique. C’est pourquoi chaque réponse indique le document et la clause d’où elle provient: vous pouvez vérifier en une seconde. Et lorsque l’information ne figure pas dans vos documents, Coverly le dit plutôt que d’improviser.',
				],
			},
			{
				question: 'Faut-il installer une application?',
				answer: [
					'Non. Coverly fonctionne dans le navigateur, sur téléphone et sur ordinateur, et peut être ajouté à l’écran d’accueil comme une application ordinaire.',
				],
			},
			{
				question: 'Dans quelles langues fonctionne-t-il?',
				answer: [
					'L’interface est disponible en italien, allemand, français et anglais. Vous pouvez poser une question dans une langue même si la police est rédigée dans une autre.',
				],
			},
		],
		cta: 'Toutes les questions fréquentes',
	},

	finalCta: {
		title: 'Commencez avec une police',
		lead: 'Une seule suffit pour comprendre comment cela fonctionne. Le reste s’ajoute quand vous voulez.',
		primary: 'Commencer',
		secondary: 'Voir les tarifs',
	},
};
