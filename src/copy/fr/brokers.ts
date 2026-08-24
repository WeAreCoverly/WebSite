import type { BrokersContent } from '../types';

/** French broker page, translated from src/copy/it/brokers.ts. */
export const brokers: BrokersContent = {
	meta: {
		title: 'Coverly pour les courtiers, moins de questions, plus de mandat',
		description:
			'Coverly rend vos clients autonomes sur les questions simples et ne vous montre que les polices qu’ils vous délèguent. CHF 2 par an et par client géré, sans forfait fixe.',
		heading: 'Votre temps revient aux conversations qui comptent',
		intro:
			'Coverly est conçu pour être distribué par des courtiers indépendants. Vous l’intégrez à votre mandat, le client devient autonome sur les questions ordinaires, et vous restez la référence pour tout le reste.',
	},

	hero: {
		eyebrow: 'Portail courtier',
		title: 'Votre temps revient aux conversations qui comptent',
		lead: 'Chaque semaine, des heures partent en réponses à des questions dont la réponse est déjà écrite dans la police du client. Coverly répond à celles-là, en citant le document, et vous laisse le vrai conseil.',
		ctaPrimary: 'Accéder au portail courtier',
		ctaSecondary: 'Voir les tarifs',
		trust: [
			'CHF 2 par an et par client géré',
			'Aucun forfait fixe',
			'Accès uniquement sur procuration du client',
		],
	},

	problem: {
		eyebrow: 'La situation',
		title: 'Servir un petit client coûte presque autant que d’en servir un grand',
		lead: 'Le revenu, lui, n’est qu’une fraction. C’est la raison pour laquelle les portefeuilles se concentrent sur les gros clients, alors que le reste vaut, en agrégé, bien davantage.',
		items: [
			{
				title: 'Des questions répétitives, toujours les mêmes',
				text: 'Franchises, échéances, ce qui est couvert et ce qui ne l’est pas. Ce sont des demandes légitimes, mais la réponse figure déjà dans les documents que le client possède.',
			},
			{
				title: 'Des documents jamais à jour',
				text: 'Votre version et celle du client divergent avec le temps. Reconstituer la situation réelle demande des appels et des pièces jointes.',
			},
			{
				title: 'Le mandat doit se justifier',
				text: 'Un client qui ne voit pas le travail effectué pour lui en perçoit mal la valeur, et finit par ne regarder que le prix.',
			},
			{
				title: 'Le petit client n’est pas rentable',
				text: 'Avec les méthodes traditionnelles, le compte n’y est pas. Réduire la charge opérationnelle sur ce segment est le seul moyen de le conserver, et de bien le servir.',
			},
		],
	},

	economics: {
		eyebrow: 'Le calcul',
		title: 'Ce que cela coûte, concrètement',
		lead: 'On paie par client géré, c’est-à-dire par client disposant d’une procuration active. Aucun droit d’entrée, aucun minimum, aucun coût pour le client.',
		rows: [
			{ label: '50 clients gérés', value: 'CHF 100 par an', note: 'moins de CHF 9 par mois' },
			{ label: '200 clients gérés', value: 'CHF 400 par an', note: 'environ CHF 33 par mois' },
			{ label: '500 clients gérés', value: 'CHF 1’000 par an', note: 'environ CHF 83 par mois' },
		],
		footnote:
			'CHF 2.00 par an et par client disposant d’une procuration active, facturation annuelle en francs suisses. Le client qui vous délègue ne paie rien.',
	},

	delegation: {
		eyebrow: 'Comment activer un client',
		title: 'La procuration, avec le consentement du client',
		lead: 'L’accès d’un courtier n’est pas un réglage administratif: c’est une autorisation que le client accorde et peut retirer.',
		steps: [
			{
				number: '1',
				title: 'Vous invitez le client',
				text: 'Le client reçoit une invitation avec un lien à usage unique, limité dans le temps, lié à ce couple courtier-client précis. Le courriel ne contient aucune donnée de police.',
			},
			{
				number: '2',
				title: 'Le client accepte',
				text: 'Il se connecte et choisit ce qu’il vous délègue: une police précise ou toutes, présentes et futures. L’acceptation complète le consentement.',
			},
			{
				number: '3',
				title: 'Vous travaillez dans le périmètre accordé',
				text: 'Vous voyez les polices déléguées et, si la procuration est étendue, vous pouvez charger des documents pour le compte du client. Chaque opération reste attribuée à son auteur.',
			},
		],
		note: 'Le client peut révoquer à tout moment. Après la révocation, vous conservez les documents reçus pendant la période active, comme c’est déjà le cas dans la pratique, mais vous ne voyez plus les polices ajoutées ensuite.',
	},

	portal: {
		eyebrow: 'Dans le portail',
		title: 'Ce que vous voyez',
		lead: 'Une vue agrégée de votre portefeuille, strictement limitée aux procurations actives.',
		items: [
			{
				title: 'Le portefeuille d’un coup d’oeil',
				text: 'Clients gérés, polices par catégorie de risque, échéances à venir, sinistres ouverts. Chaque chiffre se déplie vers le détail, toujours dans le périmètre de la procuration.',
			},
			{
				title: 'Qui a besoin de vous, et qui non',
				text: 'Les clients se séparent d’eux-mêmes entre ceux qui se gèrent seuls et ceux qui demandent une intervention. Votre temps va là où il compte.',
			},
			{
				title: 'Des alertes qui anticipent',
				text: 'Échéances à nonante jours, renouvellements sans réponse, dossiers ouverts. Elles arrivent avant que cela ne devienne un problème.',
			},
			{
				title: 'Chargement pour le compte du client',
				text: 'Avec une procuration étendue, vous chargez vous-même les documents. Il reste enregistré que c’est vous qui l’avez fait, pour ce client, à ce moment.',
			},
		],
	},

	boundaries: {
		title: 'Ce que Coverly ne fait pas, et ne fera pas',
		lead: 'Le périmètre vaut aussi envers vous: c’est ce qui permet à Coverly de se placer à côté de votre travail sans y entrer.',
		items: [
			'N’intermédie aucun contrat et n’encaisse aucune prime.',
			'Ne compare pas les produits du marché et n’adresse aucune offre à vos clients.',
			'Ne conseille pas votre client: il montre ce que disent ses documents.',
			'Ne contacte pas vos clients pour son propre compte.',
			'Ne vous montre aucun client ni aucune police sans procuration active.',
		],
	},

	access: {
		title: 'Comment obtenir un accès courtier',
		lead: 'Le profil courtier ne s’active pas tout seul: il est habilité par Coverly, car il ouvre la possibilité d’inviter des clients et de recevoir des procurations.',
		steps: [
			'Créez un compte Coverly avec votre adresse professionnelle.',
			'Depuis la section support de l’application, demandez l’activation du profil courtier.',
			'Une fois habilité, vous trouvez le portail courtier à votre connexion suivante.',
		],
		note: 'Ce site ne contient aucun formulaire de contact: tout se fait dans l’application, où nous savons déjà qui vous êtes.',
	},

	finalCta: {
		title: 'Découvrez le portail courtier',
		lead: 'Si vous avez déjà un accès, connectez-vous. Sinon, créez le compte et demandez l’activation depuis l’application.',
		primary: 'Accéder au portail courtier',
		secondary: 'Voir les tarifs',
	},
};
