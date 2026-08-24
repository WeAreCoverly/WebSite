import type { BrokersContent } from '../types';

/** German broker page, translated from src/copy/it/brokers.ts. */
export const brokers: BrokersContent = {
	meta: {
		title: 'Coverly für Broker, weniger Rückfragen, mehr Mandat',
		description:
			'Coverly macht Ihre Kundinnen und Kunden bei einfachen Fragen selbstständig und zeigt Ihnen nur die Policen, die sie Ihnen delegieren. CHF 2 pro Jahr und betreutem Kunden, ohne Grundgebühr.',
		heading: 'Ihre Zeit gehört wieder den Gesprächen, auf die es ankommt',
		intro:
			'Coverly ist dafür gemacht, von unabhängigen Brokern vertrieben zu werden. Sie nehmen es in Ihr Mandat auf, die Kundschaft wird bei alltäglichen Fragen selbstständig, und Sie bleiben die Ansprechperson für alles Übrige.',
	},

	hero: {
		eyebrow: 'Broker-Portal',
		title: 'Ihre Zeit gehört wieder den Gesprächen, auf die es ankommt',
		lead: 'Jede Woche gehen Stunden für Fragen drauf, deren Antwort bereits in der Police der Kundin oder des Kunden steht. Coverly beantwortet genau diese, mit Verweis auf das Dokument, und überlässt Ihnen die eigentliche Beratung.',
		ctaPrimary: 'Zum Broker-Portal',
		ctaSecondary: 'Preise ansehen',
		trust: [
			'CHF 2 pro Jahr und betreutem Kunden',
			'Keine Grundgebühr',
			'Zugriff nur mit Vollmacht der Kundschaft',
		],
	},

	problem: {
		eyebrow: 'Die Ausgangslage',
		title: 'Ein kleiner Kunde kostet fast gleich viel Betreuung wie ein grosser',
		lead: 'Der Ertrag ist dagegen ein Bruchteil. Deshalb konzentrieren sich Portfolios auf die grossen Kunden, obwohl der Rest in der Summe deutlich mehr wert ist.',
		items: [
			{
				title: 'Immer dieselben Rückfragen',
				text: 'Selbstbehalte, Fristen, was gedeckt ist und was nicht. Berechtigte Fragen, deren Antwort aber bereits in den Dokumenten steht, die die Kundschaft besitzt.',
			},
			{
				title: 'Nie aktuelle Dokumente',
				text: 'Ihre Version und die der Kundschaft laufen mit der Zeit auseinander. Den tatsächlichen Stand zu rekonstruieren kostet Telefonate und Anhänge.',
			},
			{
				title: 'Das Mandat muss sichtbar sein',
				text: 'Wer die Arbeit nicht sieht, die für ihn geleistet wird, erkennt ihren Wert schwer. Und schaut dann nur noch auf den Preis.',
			},
			{
				title: 'Der kleine Kunde rechnet sich nicht',
				text: 'Mit den klassischen Methoden geht die Rechnung nicht auf. Den Betreuungsaufwand in diesem Segment zu senken, ist der einzige Weg, es zu halten, und zwar gut zu halten.',
			},
		],
	},

	economics: {
		eyebrow: 'Die Rechnung',
		title: 'Was es konkret kostet',
		lead: 'Bezahlt wird pro betreutem Kunden, also pro Kunde mit aktiver Vollmacht. Keine Eintrittsgebühr, kein Minimum, keine Kosten für die Kundschaft.',
		rows: [
			{ label: '50 betreute Kunden', value: 'CHF 100 pro Jahr', note: 'weniger als CHF 9 im Monat' },
			{ label: '200 betreute Kunden', value: 'CHF 400 pro Jahr', note: 'rund CHF 33 im Monat' },
			{ label: '500 betreute Kunden', value: 'CHF 1’000 pro Jahr', note: 'rund CHF 83 im Monat' },
		],
		footnote:
			'CHF 2.00 pro Jahr und Kunde mit aktiver Vollmacht, jährliche Rechnungsstellung in Schweizer Franken. Wer Ihnen eine Vollmacht erteilt, zahlt nichts.',
	},

	delegation: {
		eyebrow: 'So kommt ein Kunde dazu',
		title: 'Die Vollmacht, mit Zustimmung der Kundschaft',
		lead: 'Der Zugriff eines Brokers ist keine administrative Einstellung: Es ist eine Berechtigung, die die Kundin oder der Kunde erteilt und wieder zurücknehmen kann.',
		steps: [
			{
				number: '1',
				title: 'Sie laden ein',
				text: 'Die Kundschaft erhält eine Einladung mit einem einmaligen, befristeten Link, der genau an dieses Broker-Kunden-Paar gebunden ist. Die E-Mail enthält keine Policendaten.',
			},
			{
				number: '2',
				title: 'Die Kundschaft nimmt an',
				text: 'Sie meldet sich an und wählt, was sie Ihnen delegiert: eine einzelne Police oder alle, heutige und künftige. Die Annahme vervollständigt die Zustimmung.',
			},
			{
				number: '3',
				title: 'Sie arbeiten im erteilten Rahmen',
				text: 'Sie sehen die delegierten Policen und können bei weiter Vollmacht Dokumente im Namen der Kundschaft hochladen. Jede Handlung bleibt der handelnden Person zugeordnet.',
			},
		],
		note: 'Der Widerruf ist jederzeit möglich. Danach behalten Sie die Dokumente, die Sie während der aktiven Vollmacht erhalten haben, wie es in der Praxis ohnehin der Fall ist, sehen aber die später hinzugefügten Policen nicht mehr.',
	},

	portal: {
		eyebrow: 'Im Portal',
		title: 'Was Sie sehen',
		lead: 'Eine aggregierte Sicht auf Ihr Portfolio, strikt begrenzt auf aktive Vollmachten.',
		items: [
			{
				title: 'Portfolio auf einen Blick',
				text: 'Betreute Kunden, Policen nach Risikokategorie, anstehende Fristen, offene Schadenfälle. Von jeder Zahl gelangen Sie ins Detail, immer innerhalb des Vollmachtsrahmens.',
			},
			{
				title: 'Wer Sie braucht, und wer nicht',
				text: 'Die Kundschaft trennt sich von selbst in jene, die sich selbst organisiert, und jene, die ein Eingreifen braucht. Ihre Zeit geht dorthin, wo sie zählt.',
			},
			{
				title: 'Hinweise, die vorausgehen',
				text: 'Fristen innerhalb von neunzig Tagen, Verlängerungen ohne Rückmeldung, offene Fälle. Sie kommen an, bevor daraus ein Problem wird.',
			},
			{
				title: 'Hochladen im Namen der Kundschaft',
				text: 'Bei weiter Vollmacht laden Sie die Dokumente selbst hoch. Festgehalten bleibt, dass Sie es waren, für diesen Kunden, zu diesem Zeitpunkt.',
			},
		],
	},

	boundaries: {
		title: 'Was Coverly nicht tut, und nicht tun wird',
		lead: 'Die Grenze gilt auch Ihnen gegenüber: Sie ist der Grund, weshalb Coverly neben Ihrer Arbeit stehen kann, ohne in sie einzugreifen.',
		items: [
			'Vermittelt keine Verträge und zieht keine Prämien ein.',
			'Vergleicht keine Marktprodukte und leitet Ihren Kundinnen und Kunden keine Offerten weiter.',
			'Berät Ihre Kundschaft nicht: es zeigt, was in ihren Dokumenten steht.',
			'Kontaktiert Ihre Kundschaft nicht auf eigene Rechnung.',
			'Zeigt Ihnen keine Kunden oder Policen ohne aktive Vollmacht.',
		],
	},

	access: {
		title: 'So erhalten Sie einen Broker-Zugang',
		lead: 'Das Broker-Profil aktiviert sich nicht von selbst: Es wird von Coverly freigeschaltet, weil es erlaubt, Kunden einzuladen und Vollmachten zu erhalten.',
		steps: [
			'Erstellen Sie ein Coverly-Konto mit Ihrer geschäftlichen E-Mail-Adresse.',
			'Beantragen Sie im Supportbereich der Anwendung die Freischaltung des Broker-Profils.',
			'Nach der Freischaltung finden Sie das Broker-Portal bei Ihrer nächsten Anmeldung.',
		],
		note: 'Auf dieser Website gibt es keine Kontaktformulare: Alles Nötige geschieht in der Anwendung, wo wir bereits wissen, wer Sie sind.',
	},

	finalCta: {
		title: 'Sehen Sie sich das Broker-Portal an',
		lead: 'Haben Sie bereits einen Zugang, melden Sie sich an. Falls noch nicht, erstellen Sie das Konto und beantragen Sie die Freischaltung in der Anwendung.',
		primary: 'Zum Broker-Portal',
		secondary: 'Preise ansehen',
	},
};
