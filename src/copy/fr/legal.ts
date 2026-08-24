import type { LegalContent } from '../types';
import { LEGAL_UPDATED } from '../../data/site';

/** French legal pages, translated from src/copy/it/legal.ts. The Italian version prevails. */
export const legal: LegalContent = {
	legalNotice: {
		meta: {
			title: 'Mentions légales',
			description:
				'Identification de la société qui exploite Coverly et le site www.wearecoverly.com.',
			heading: 'Mentions légales',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{
				kind: 'note',
				text: 'La société est en cours de constitution. Les données figurant ci-dessous sont provisoires et seront complétées lors de l’inscription au registre du commerce.',
			},
			{ kind: 'h2', text: 'Responsable du site' },
			{
				kind: 'dl',
				items: [
					{ term: 'Raison sociale', value: '{{legalName}}' },
					{ term: 'Adresse', value: '{{street}}, {{postalCode}} {{city}}, {{country}}' },
					{ term: 'Numéro d’identification (IDE)', value: '{{uid}}' },
					{ term: 'Registre du commerce', value: '{{registerEntry}}' },
					{ term: 'TVA', value: '{{vat}}' },
				],
			},
			{ kind: 'h2', text: 'Contact' },
			{
				kind: 'p',
				text: 'Ce site ne contient ni formulaire de contact, ni adresse électronique, ni numéro de téléphone: c’est un choix, pas un oubli. Les demandes des utilisateurs passent par la section support de l’application Coverly, où la personne est déjà identifiée et où la demande peut être traitée de manière traçable.',
			},
			{
				kind: 'note',
				text: 'Espace réservé: l’adresse de contact formelle de la société sera publiée ici au moment de la constitution.',
			},
			{ kind: 'h2', text: 'Activité' },
			{
				kind: 'p',
				text: 'Coverly est un service informatique de gestion documentaire des polices d’assurance et de consultation de ses propres documents au moyen d’un assistant automatique.',
			},
			{
				kind: 'p',
				text: 'Coverly n’est pas une compagnie d’assurance, n’est pas un intermédiaire en assurance, n’est pas un comparateur et ne fournit pas de conseil en assurance. Il n’intermédie aucun contrat, n’encaisse aucune prime et ne transmet aucune offre.',
			},
			{ kind: 'h2', text: 'Propriété intellectuelle' },
			{
				kind: 'p',
				text: 'Le nom Coverly, le logo, les textes, les éléments graphiques et le code de ce site sont protégés par le droit d’auteur et le droit des marques. Toute reproduction, totale ou partielle, requiert une autorisation écrite, sous réserve des exceptions légales.',
			},
			{ kind: 'h2', text: 'Responsabilité' },
			{
				kind: 'p',
				text: 'Les contenus de ce site ont une finalité informative et décrivent le service de manière générale. Ils ne constituent ni une offre contractuelle, ni un conseil de quelque nature que ce soit. Malgré le soin apporté aux informations, leur exhaustivité et leur actualité permanente ne peuvent être garanties.',
			},
			{
				kind: 'p',
				text: 'Ce site renvoie à l’application Coverly, hébergée sur un domaine distinct. Les conditions et la politique de confidentialité applicables à l’usage de l’application sont celles publiées en son sein.',
			},
			{ kind: 'h2', text: 'Droit applicable' },
			{
				kind: 'p',
				text: 'L’utilisation de ce site est régie par le droit suisse. Le for est celui du siège de la société, sous réserve d’un for impératif prévu par la loi.',
			},
		],
	},

	privacy: {
		meta: {
			title: 'Politique de confidentialité du site',
			description:
				'Comment le site www.wearecoverly.com traite les données: aucun cookie, aucun outil de mesure, aucun formulaire. Ce que l’hébergeur enregistre et quels sont vos droits.',
			heading: 'Politique de confidentialité',
			intro:
				'Cette politique concerne le site vitrine www.wearecoverly.com. L’application Coverly, qui se trouve à une adresse distincte, dispose de sa propre politique: le traitement des documents d’assurance y est décrit.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: '1. Responsable du traitement' },
			{
				kind: 'dl',
				items: [
					{ term: 'Responsable', value: '{{legalName}}' },
					{ term: 'Adresse', value: '{{street}}, {{postalCode}} {{city}}, {{country}}' },
				],
			},
			{
				kind: 'note',
				text: 'Espace réservé: les données du responsable seront complétées avec la constitution de la société. Le canal pour exercer vos droits figure au point 7.',
			},
			{ kind: 'h2', text: '2. Ce que ce site ne fait pas' },
			{
				kind: 'p',
				text: 'Pour comprendre le reste, autant commencer par là. Ce site est composé de pages statiques et:',
			},
			{
				kind: 'ul',
				items: [
					'n’utilise pas de cookies et n’écrit rien dans la mémoire de votre navigateur;',
					'n’utilise aucun outil d’analyse, de statistique ou de mesure d’audience;',
					'ne contient aucun formulaire de contact, inscription ou champ de saisie;',
					'ne charge aucune police, image, script ou contenu depuis des services tiers;',
					'n’utilise ni pixel de suivi, ni outil publicitaire, ni profilage.',
				],
			},
			{
				kind: 'p',
				text: 'C’est la raison pour laquelle vous ne voyez pas de bandeau de consentement: il n’y a rien à consentir.',
			},
			{ kind: 'h2', text: '3. Données traitées par l’hébergeur' },
			{
				kind: 'p',
				text: 'Comme tout serveur web, l’infrastructure qui livre ces pages enregistre automatiquement certaines informations techniques à chaque requête:',
			},
			{
				kind: 'ul',
				items: [
					'adresse IP de l’appareil qui effectue la requête;',
					'date et heure de la requête;',
					'page ou fichier demandé;',
					'type et version du navigateur et du système d’exploitation (user agent);',
					'page de provenance éventuelle (referrer).',
				],
			},
			{
				kind: 'p',
				text: 'Ces données sont nécessaires pour livrer les pages, garantir la sécurité de l’infrastructure et prévenir les abus. Nous ne les utilisons pas à des fins d’analyse, ne les croisons avec aucune autre information, et elles ne permettent pas de remonter à votre identité.',
			},
			{ kind: 'h3', text: 'Fournisseur et localisation' },
			{
				kind: 'p',
				text: 'Le site est hébergé sur GitHub Pages, service de GitHub, Inc. (États-Unis). Les journaux techniques décrits ci-dessus sont traités par le fournisseur selon sa propre politique et peuvent impliquer un transfert à l’étranger, couvert par les garanties contractuelles et les mécanismes de transfert prévus par ce fournisseur.',
			},
			{
				kind: 'note',
				text: 'À ne pas confondre: les documents d’assurance chargés dans l’application Coverly sont hébergés sur une infrastructure située en Suisse. Cette section concerne uniquement les journaux techniques du site vitrine.',
			},
			{ kind: 'h2', text: '4. Base légale et finalités' },
			{
				kind: 'p',
				text: 'Le traitement des journaux techniques repose sur l’intérêt légitime à fournir le site de manière fonctionnelle et sécurisée, au sens de la loi fédérale suisse sur la protection des données (LPD) et, lorsqu’il s’applique, du règlement européen (RGPD). Aucun traitement à des fins de marketing n’est effectué.',
			},
			{ kind: 'h2', text: '5. Conservation' },
			{
				kind: 'p',
				text: 'Les journaux techniques sont conservés par l’hébergeur le temps nécessaire aux finalités de sécurité et de diagnostic, selon ses propres règles de conservation. Nous n’en conservons aucune copie et n’en tirons aucune statistique.',
			},
			{ kind: 'h2', text: '6. Communication à des tiers' },
			{
				kind: 'p',
				text: 'Nous ne communiquons, ne vendons ni ne cédons aucune donnée recueillie via ce site. Le seul acteur impliqué est l’hébergeur, dans la mesure technique décrite au point 3.',
			},
			{ kind: 'h2', text: '7. Vos droits' },
			{
				kind: 'p',
				text: 'La loi vous reconnaît le droit d’accéder aux données qui vous concernent, de les faire rectifier ou supprimer, de vous opposer au traitement et, dans les cas prévus, d’en obtenir la remise.',
			},
			{
				kind: 'p',
				text: 'Ce site ne collectant aucune donnée permettant de vous identifier, il n’existe en pratique aucune donnée chez nous sur laquelle exercer ces droits du seul fait de la visite. Si vous disposez d’un compte Coverly, vous pouvez exercer vos droits depuis la section support de l’application.',
			},
			{
				kind: 'p',
				text: 'Vous avez également le droit de vous adresser au Préposé fédéral à la protection des données et à la transparence (PFPDT) ou, si vous vous trouvez dans l’Union européenne, à l’autorité de contrôle de votre pays.',
			},
			{ kind: 'h2', text: '8. Liens externes' },
			{
				kind: 'p',
				text: 'Les pages contiennent des liens vers l’application Coverly, hébergée sur un domaine distinct. À partir de ce moment s’appliquent la politique et les conditions publiées dans l’application, qui couvrent notamment l’authentification et les documents chargés.',
			},
			{ kind: 'h2', text: '9. Modifications' },
			{
				kind: 'p',
				text: 'Cette politique peut être mise à jour lorsque le fonctionnement du site change. La date de la dernière mise à jour figure en haut de la page. Si nous introduisons un jour des outils qui collectent des données, cette page le dira avant que cela n’arrive.',
			},
		],
	},

	cookies: {
		meta: {
			title: 'Cookies',
			description:
				'Le site www.wearecoverly.com n’utilise pas de cookies, ne suit pas les visites et ne demande aucun consentement. Explication complète.',
			heading: 'Cookies',
			intro: 'La version courte: ce site n’utilise pas de cookies. Voici la version longue.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: 'Qu’est-ce qu’un cookie' },
			{
				kind: 'p',
				text: 'Un cookie est un petit fichier qu’un site enregistre dans votre navigateur pour vous reconnaître lors de la visite suivante. Il sert à maintenir une session ouverte, à mémoriser des préférences ou, bien plus souvent, à mesurer et profiler le comportement des visiteurs.',
			},
			{ kind: 'h2', text: 'Ce que fait ce site' },
			{
				kind: 'p',
				text: 'Rien de tout cela. Le site est composé de pages statiques et n’enregistre rien sur votre appareil:',
			},
			{
				kind: 'ul',
				items: [
					'aucun cookie, ni technique ni de tiers;',
					'aucun recours au stockage local du navigateur (local storage, session storage, IndexedDB);',
					'aucun outil d’analyse ou de mesure d’audience;',
					'aucun pixel, balise ou script publicitaire;',
					'aucun contenu chargé depuis des domaines externes: même les polices de caractères sont servies d’ici.',
				],
			},
			{
				kind: 'p',
				text: 'La langue que vous lisez n’est mémorisée nulle part: elle figure dans l’adresse de la page. En changeant de langue, vous changez d’adresse, et c’est tout.',
			},
			{ kind: 'h2', text: 'Pourquoi il n’y a pas de bandeau' },
			{
				kind: 'p',
				text: 'Le bandeau de consentement sert à recueillir une autorisation pour des outils qui collectent des données. Ici il n’y en a aucun, donc rien à autoriser. Ajouter un bandeau inutile ne serait qu’une gêne supplémentaire.',
			},
			{ kind: 'h2', text: 'Les journaux du serveur, qui sont autre chose' },
			{
				kind: 'p',
				text: 'Les cookies ne doivent pas être confondus avec les journaux techniques du serveur. Comme tout site, l’infrastructure qui livre ces pages note les requêtes reçues (adresse IP, date, page demandée). Ce n’est pas un cookie et cela ne requiert pas de consentement, mais il est juste de le savoir: la page de confidentialité le décrit en détail.',
			},
			{ kind: 'h2', text: 'Et l’application Coverly?' },
			{
				kind: 'p',
				text: 'L’application est distincte de ce site. Pour fonctionner, elle doit vous maintenir authentifié et utilise donc les moyens techniques nécessaires à la session. Tout est décrit dans la politique publiée au sein de l’application.',
			},
			{ kind: 'h2', text: 'Si cela devait changer' },
			{
				kind: 'p',
				text: 'Si nous introduisons à l’avenir un outil qui collecte des données, nous mettrons à jour cette page avant de l’activer et, lorsque la loi l’exige, nous demanderons votre consentement.',
			},
		],
	},

	terms: {
		meta: {
			title: 'Conditions d’utilisation du site',
			description:
				'Conditions régissant l’usage du site www.wearecoverly.com: contenus informatifs, propriété intellectuelle, exclusion de garantie, droit suisse.',
			heading: 'Conditions d’utilisation du site',
			intro:
				'Ces conditions régissent l’usage de ce site vitrine. L’usage de l’application Coverly et un éventuel abonnement sont régis par les conditions générales du service, publiées dans l’application.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: '1. Champ d’application' },
			{
				kind: 'p',
				text: 'En naviguant sur www.wearecoverly.com, vous acceptez ces conditions. Si vous ne les partagez pas, nous vous invitons à ne pas utiliser le site.',
			},
			{
				kind: 'p',
				text: 'Le site est exploité par {{legalName}}, {{street}}, {{postalCode}} {{city}}, {{country}}.',
			},
			{ kind: 'h2', text: '2. Nature des contenus' },
			{
				kind: 'p',
				text: 'Les contenus publiés décrivent le service Coverly à titre informatif. Ils ne constituent ni une offre contractuelle contraignante, ni un conseil en assurance, financier, fiscal ou juridique, ni une recommandation d’achat d’un produit d’assurance.',
			},
			{
				kind: 'p',
				text: 'Coverly n’est pas une compagnie d’assurance, n’est pas un intermédiaire en assurance et n’est pas un comparateur. Les exemples de réponse présentés sur le site sont illustratifs et ne décrivent pas la couverture d’un contrat réel.',
			},
			{ kind: 'h2', text: '3. Prix indiqués' },
			{
				kind: 'p',
				text: 'Les prix publiés sont exprimés en francs suisses et se réfèrent aux conditions en vigueur au moment de la publication. Les conditions économiques contraignantes sont celles acceptées dans l’application au moment de la souscription.',
			},
			{ kind: 'h2', text: '4. Propriété intellectuelle' },
			{
				kind: 'p',
				text: 'Le nom Coverly, le logo, les textes, les éléments graphiques, la structure et le code du site sont protégés. Il est permis de consulter les pages et d’en partager le lien. Il n’est pas permis de reproduire, adapter ou réutiliser les contenus à des fins commerciales sans autorisation écrite.',
			},
			{ kind: 'h2', text: '5. Disponibilité et responsabilité' },
			{
				kind: 'p',
				text: 'Le site est mis à disposition en l’état. Nous ne garantissons ni sa disponibilité permanente, ni l’absence d’erreurs, ni l’actualité de chacune de ses parties. Dans les limites permises par la loi, toute responsabilité pour des dommages résultant de l’usage ou de l’impossibilité d’usage du site est exclue.',
			},
			{ kind: 'h2', text: '6. Liens vers d’autres sites' },
			{
				kind: 'p',
				text: 'Le site renvoie à l’application Coverly et peut renvoyer à d’autres ressources. Nous ne répondons ni des contenus de sites tiers, ni de leurs pratiques en matière de données.',
			},
			{ kind: 'h2', text: '7. Usage correct' },
			{
				kind: 'p',
				text: 'Il est interdit de tenter de compromettre le fonctionnement ou la sécurité du site, de l’utiliser à des fins illicites ou d’en extraire massivement les contenus à des fins commerciales.',
			},
			{ kind: 'h2', text: '8. Modifications' },
			{
				kind: 'p',
				text: 'Ces conditions peuvent être modifiées. La version applicable est celle publiée sur cette page au moment de la visite, avec la date de mise à jour indiquée en haut.',
			},
			{ kind: 'h2', text: '9. Droit applicable et for' },
			{
				kind: 'p',
				text: 'Le droit suisse s’applique, à l’exclusion des règles de conflit de lois. Le for est celui du siège de la société, sous réserve d’un for impératif prévu par la loi.',
			},
		],
	},

	accessibility: {
		meta: {
			title: 'Déclaration d’accessibilité',
			description:
				'Le site www.wearecoverly.com est conçu selon les lignes directrices WCAG 2.2 niveau AA: contrastes vérifiés, navigation au clavier, aucun contenu dépendant de JavaScript.',
			heading: 'Déclaration d’accessibilité',
			intro:
				'Un site qui parle de documents difficiles à lire ne peut pas être lui-même difficile à lire. Cette page dit précisément où nous en sommes.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: 'Engagement' },
			{
				kind: 'p',
				text: 'Nous concevons ce site pour qu’il soit utilisable par le plus grand nombre, y compris les personnes qui naviguent uniquement au clavier, qui utilisent un lecteur d’écran, qui agrandissent la page ou qui préfèrent réduire les animations.',
			},
			{ kind: 'h2', text: 'Standard de référence' },
			{
				kind: 'p',
				text: 'Le site est réalisé et vérifié selon les Web Content Accessibility Guidelines (WCAG) 2.2, niveau AA. En Suisse, l’obligation formelle de conformité concerne les collectivités publiques: pour nous, il s’agit d’un choix volontaire et non d’une contrainte réglementaire.',
			},
			{ kind: 'h2', text: 'Ce que nous avons fait' },
			{
				kind: 'ul',
				items: [
					'Structure sémantique: titres hiérarchisés, un seul titre de premier niveau par page, régions de page identifiées.',
					'Navigation complète au clavier, avec indicateur de focus toujours visible et jamais supprimé.',
					'Lien permettant d’aller directement au contenu principal.',
					'Contrastes de couleur vérifiés: le texte atteint au moins 4.5:1 et les éléments d’interface au moins 3:1, en mode clair comme en mode sombre.',
					'Aucune information transmise uniquement par la couleur.',
					'Texte redimensionnable jusqu’à 200 pour cent sans perte de contenu ni défilement horizontal.',
					'Mise en page utilisable dès 320 pixels de largeur.',
					'Respect de la préférence système pour la réduction des animations.',
					'Langue de la page correctement déclarée, pour chacune des quatre versions linguistiques.',
					'Aucun contenu dépendant de JavaScript: le site fonctionne aussi avec les scripts désactivés, puisqu’il n’en utilise pas.',
				],
			},
			{ kind: 'h2', text: 'Limites connues' },
			{ kind: 'p', text: 'Nous sommes transparents sur deux points:' },
			{
				kind: 'ul',
				items: [
					'la vérification a été menée en interne, avec des contrôles manuels et des outils automatiques. Aucune évaluation indépendante par un tiers n’a encore été réalisée;',
					'les versions allemande, française et anglaise sont des traductions de la version italienne: elles peuvent contenir des formulations moins naturelles que la langue d’origine.',
				],
			},
			{ kind: 'h2', text: 'Signalements' },
			{
				kind: 'p',
				text: 'Si vous rencontrez un obstacle, nous voulons le savoir. Ce site ne contient aucun formulaire de contact: les signalements se font depuis la section support de l’application Coverly, en indiquant la page, le navigateur et la technologie d’assistance utilisée.',
			},
			{ kind: 'h2', text: 'Réexamen' },
			{
				kind: 'p',
				text: 'Cette déclaration est réexaminée à chaque modification significative du site, et au minimum une fois par an.',
			},
		],
	},
};
