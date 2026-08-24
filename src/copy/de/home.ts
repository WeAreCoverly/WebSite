import type { HomeContent } from '../types';

/**
 * German home page, translated from src/copy/it/home.ts.
 * Swiss orthography: "ss" instead of the sharp s, everywhere.
 */
export const home: HomeContent = {
	meta: {
		title: 'Coverly, Ihre Versicherungen aus Ihren Dokumenten erklärt',
		description:
			'Laden Sie Ihre Schweizer Policen hoch und fragen Sie in eigenen Worten, was gedeckt ist. Coverly antwortet nur aus Ihren Dokumenten und nennt immer die Klausel. Daten in der Schweiz.',
		heading: 'Ihre Versicherungen, endlich verständlich',
	},

	hero: {
		eyebrow: 'Persönlicher Versicherungsassistent',
		title: 'Ihre Versicherungen, endlich verständlich',
		lead: 'Sie laden Ihre Policen hoch, stellen Ihre Frage in eigenen Worten und erhalten die Antwort mit der genauen Klausel aus Ihrem Vertrag. Ohne zu warten, bis jemand Zeit für Sie hat.',
		ctaPrimary: 'Jetzt starten',
		ctaSecondary: 'Sind Sie Broker?',
		trust: [
			'Daten in der Schweiz gehostet',
			'Antworten nur aus Ihren Dokumenten',
			'Italienisch, Deutsch, Französisch, Englisch',
		],
	},

	problem: {
		eyebrow: 'Das Problem',
		title: 'Eine Police liest man genau einmal',
		lead: 'Danach verschwindet sie in einer Schublade oder in einem Mailordner, und wenn es darauf ankommt, erinnert sich niemand an ihren Inhalt.',
		items: [
			{
				title: 'Vierzig Seiten Fachsprache',
				text: 'Die Deckung ist da, aber so formuliert, dass sie niemand freiwillig ein zweites Mal liest. Die Antworten stehen meist in den allgemeinen Bedingungen, dem Dokument, das selten beigelegt und noch seltener geöffnet wird.',
			},
			{
				title: 'Dokumente überall verstreut',
				text: 'E-Mails, Portale verschiedener Versicherer, Ordner zu Hause. Genau dann, wenn man sie braucht, kostet das Suchen mehr Zeit, als man hat.',
			},
			{
				title: 'Fristen zu spät bemerkt',
				text: 'Stillschweigende Verlängerungen und Kündigungsfristen laufen leise ab. Man merkt es, wenn sich nichts mehr ändern lässt.',
			},
			{
				title: 'Im Zweifel greift man zum Telefon',
				text: 'Für eine einfache Frage schreibt man dem Broker und wartet. Auch dann, wenn die Antwort längst schwarz auf weiss in der eigenen Police steht.',
			},
		],
	},

	how: {
		eyebrow: 'So funktioniert es',
		title: 'Drei Schritte, kein Formular',
		lead: 'Die mühsame Arbeit übernimmt Coverly. Ihnen bleibt die Frage.',
		steps: [
			{
				number: '1',
				title: 'Dokumente hochladen',
				text: 'Handyfoto, Scan oder PDF. Sie können die Police zusammen mit ihren allgemeinen Bedingungen hochladen: dort stehen die Antworten.',
			},
			{
				number: '2',
				title: 'Die KI liest und ordnet',
				text: 'Sie erkennt Gesellschaft, Policennummer, Laufzeit, Prämie und Selbstbehalt und weist die richtige Kategorie zu. Keine Felder ausfüllen, keine Ordner anlegen.',
			},
			{
				number: '3',
				title: 'Fragen, was Sie wissen möchten',
				text: 'Schreiben Sie die Frage so, wie Sie sie aussprechen würden. Die Antwort kommt in einfacher Sprache, mit Verweis auf Dokument und Klausel.',
			},
		],
	},

	proof: {
		eyebrow: 'Der Unterschied',
		title: 'Jede Antwort zitiert Ihre Police',
		lead: 'Coverly sagt Ihnen nicht, was eine Police wie Ihre “üblicherweise” vorsieht. Es liest Ihre und zeigt Ihnen, woher die Antwort stammt. Steht etwas nicht in Ihren Dokumenten, sagt es das, statt es zu erfinden.',
		question: 'Wie hoch ist mein Selbstbehalt?',
		answer: [
			'Der Selbstbehalt Ihrer Police beträgt CHF 500.00.',
			'Die allgemeinen Bedingungen nennen einen generellen Selbstbehalt von CHF 1’000 pro Schadenfall (Art. 18). Massgebend ist der in Ihrer Police genannte Betrag, also CHF 500.00.',
		],
		citations: [
			{ label: 'POLICE', reference: 'police.pdf' },
			{ label: 'ALLGEMEINE BEDINGUNGEN (AVB)', reference: 'avb.pdf, Art. 18' },
		],
		disclaimer: 'Information auf Basis Ihrer Dokumente, keine Versicherungsberatung.',
		note: 'Illustratives Beispiel, aufgebaut auf einem realen Testfall, in dem Police und allgemeine Bedingungen zwei unterschiedliche Beträge nennen.',
	},

	questions: {
		title: 'Die Fragen, die alle stellen',
		lead: 'Es sind dieselben, die heute am Telefon landen. In Coverly haben sie sofort eine Antwort, gestützt auf Ihre Dokumente.',
		items: [
			'Bin ich gedeckt, wenn mein Velo gestohlen wird?',
			'Wie hoch ist mein Selbstbehalt in der Grundversicherung?',
			'Was muss ich nach einem Autounfall tun?',
			'Deckt meine Hausratversicherung Wasserschäden?',
			'Wann läuft meine Motorfahrzeughaftpflicht ab?',
			'Habe ich eine Rechtsschutzversicherung, und bis zu welchem Betrag?',
			'Ist mein Gepäck auf Reisen gedeckt?',
			'Welche Schäden deckt meine Teilkasko?',
		],
	},

	categories: {
		title: 'Erkennt die Schweizer Kategorien',
		lead: 'Jedes Dokument wird automatisch eingeordnet, damit die Liste übersichtlich bleibt, ohne dass Sie Ordner verwalten müssen.',
		items: [
			'KVG',
			'VVG',
			'Privathaftpflicht',
			'Hausrat',
			'Motorfahrzeughaftpflicht',
			'Kasko',
			'Säule 3',
			'Leben',
			'Rechtsschutz',
			'Reise',
		],
		note: 'Keine Begrenzung bei Anzahl Gesellschaften oder Policen.',
	},

	boundaries: {
		eyebrow: 'Transparenz',
		title: 'Was Coverly tut, und was nicht',
		lead: 'Wir sagen es lieber vorab. Die Grenze gehört zum Produkt und ist keine Fussnote am Seitenende.',
		doesTitle: 'Das tut Coverly',
		does: [
			'Hält Ihre Policen und deren allgemeine Bedingungen an einem Ort geordnet.',
			'Beantwortet Ihre Fragen und nennt dabei Dokument und Klausel.',
			'Sagt ausdrücklich, wenn die Antwort in Ihren Dokumenten nicht steht.',
			'Weist Sie vor Ablauf- und Kündigungsfristen darauf hin.',
			'Begleitet Sie Schritt für Schritt bei einer Schadenmeldung.',
		],
		doesNotTitle: 'Das tut Coverly nicht',
		doesNot: [
			'Verkauft keine Policen und zieht keine Prämien ein.',
			'Vergleicht keine Marktprodukte und leitet keine Offerten weiter.',
			'Sagt Ihnen nicht, welche Versicherung sich lohnt: das wäre Beratung.',
			'Antwortet nicht mit allgemeinem Wissen aus dem Internet.',
			'Zeigt Ihre Dokumente niemandem, den Sie nicht autorisiert haben.',
		],
	},

	trust: {
		eyebrow: 'Sicherheit',
		title: 'Ihre Dokumente bleiben Ihre',
		lead: 'Versicherungen sind eine Vertrauenssache, und Vertrauen entsteht durch klare Regeln, nicht durch allgemeine Versprechen.',
		items: [
			{
				title: 'Der Broker sieht nur, was Sie delegieren',
				text: 'Der Zugriff eines Brokers beruht auf einer ausdrücklichen Vollmacht, die Sie erteilen und jederzeit widerrufen können. Autorisiert wird die einzelne Police, nicht die Person: Sie können mit mehreren Brokern arbeiten und jedem einen anderen Teil geben.',
			},
			{
				title: 'Daten in der Schweiz gehostet',
				text: 'Dokumente und Daten liegen auf Infrastruktur in der Schweiz (Azure, Region Switzerland North).',
			},
			{
				title: 'Trennung serverseitig durchgesetzt',
				text: 'Die Trennung der Daten ist kein Effekt der Oberfläche. Jede Anfrage wird auf dem Server geprüft, Police für Police, bevor irgendetwas zurückgegeben wird.',
			},
			{
				title: 'Jeder Zugriff hinterlässt eine Spur',
				text: 'Vorgänge an Dokumenten und Zugriffe werden protokolliert, wobei Ihre eigenen Handlungen von denen eines Brokers in Ihrem Namen unterschieden werden.',
			},
		],
		cta: 'Wie wir Ihre Daten schützen',
	},

	forBrokers: {
		eyebrow: 'Für Broker',
		title: 'Wenn Sie Versicherungen vermitteln, arbeitet Coverly für Sie',
		lead: 'Jede Woche gehen Stunden für Fragen drauf, deren Antwort bereits in der Police der Kundin oder des Kunden steht. Coverly macht dort selbstständig, und lässt Ihnen die Gespräche, auf die es ankommt.',
		points: [
			'Kundinnen und Kunden finden einfache Antworten selbst, rund um die Uhr.',
			'Sie sehen nur Kunden und Policen, für die eine aktive Vollmacht besteht.',
			'Die Kosten wachsen mit den Kunden, die Sie tatsächlich betreuen.',
		],
		cta: 'Das Broker-Portal entdecken',
	},

	pricing: {
		eyebrow: 'Preise',
		title: 'Transparent, in Franken, ohne Überraschungen',
		lead: 'Kommen Sie über Ihren Broker, ist Coverly für Sie kostenlos. Nutzen Sie es auf eigene Rechnung, ist es ein Jahresabonnement.',
		cta: 'Alle Preise ansehen',
	},

	faq: {
		title: 'Häufige Fragen',
		lead: 'Die kurzen Antworten. Die ausführlichen stehen auf der eigenen Seite.',
		items: [
			{
				question: 'Wer kann meine Dokumente sehen?',
				answer: [
					'Nur Sie und die Broker, denen Sie eine aktive Vollmacht erteilt haben. Die Vollmacht gilt für eine einzelne Police oder für alle und lässt sich jederzeit widerrufen.',
				],
			},
			{
				question: 'Kann die KI sich irren?',
				answer: [
					'Das kann vorkommen, wie bei jedem automatischen System. Deshalb nennt jede Antwort Dokument und Klausel: Sie können in Sekunden nachprüfen. Und wenn die Information in Ihren Dokumenten fehlt, sagt Coverly das, statt zu improvisieren.',
				],
			},
			{
				question: 'Muss ich eine App installieren?',
				answer: [
					'Nein. Coverly läuft im Browser, auf dem Handy und am Computer, und lässt sich wie eine gewöhnliche App zum Startbildschirm hinzufügen.',
				],
			},
			{
				question: 'In welchen Sprachen funktioniert es?',
				answer: [
					'Die Oberfläche gibt es auf Italienisch, Deutsch, Französisch und Englisch. Sie können in einer Sprache fragen, auch wenn die Police in einer anderen verfasst ist.',
				],
			},
		],
		cta: 'Alle häufigen Fragen',
	},

	finalCta: {
		title: 'Beginnen Sie mit einer Police',
		lead: 'Eine genügt, um zu sehen, wie es funktioniert. Der Rest kommt dazu, wann Sie wollen.',
		primary: 'Jetzt starten',
		secondary: 'Preise ansehen',
	},
};
