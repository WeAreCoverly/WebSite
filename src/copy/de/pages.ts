import type { FaqContent, PricingContent, SecurityContent } from '../types';

/** German pricing page, translated from src/copy/it/pages.ts. */
export const pricing: PricingContent = {
	meta: {
		title: 'Preise von Coverly, CHF 99 pro Jahr oder gratis über Ihren Broker',
		description:
			'Direktkunde CHF 99 pro Jahr. Kunde über einen Broker: kostenlos. Broker: CHF 2 pro Jahr und betreutem Kunden, ohne Grundgebühr. Preise in Franken, jährliche Rechnung.',
		heading: 'Preise',
		intro:
			'Drei Situationen, drei Preise, alle offen deklariert. In Schweizer Franken und mit jährlicher Rechnungsstellung.',
	},

	plans: [
		{
			name: 'Über Ihren Broker',
			audience: 'Wenn Ihr Broker Ihnen Coverly anbietet',
			price: '0',
			period: 'für Sie',
			priceNote: 'Die Kosten trägt der Broker',
			description:
				'Sie erhalten die Einladung Ihres Brokers und nutzen Coverly als Teil der Dienstleistung, die er Ihnen ohnehin erbringt.',
			features: [
				'Alle Funktionen für Kundinnen und Kunden',
				'Unbegrenzt Policen, unbegrenzt Gesellschaften',
				'KI-Assistent mit Zitat der Klausel',
				'Hinweise auf Fristen',
				'Sie entscheiden, was Sie dem Broker delegieren, und können widerrufen',
			],
			cta: 'Mit Ihrer Einladung anmelden',
		},
		{
			name: 'Direktkunde',
			audience: 'Wenn Sie Coverly auf eigene Rechnung nutzen',
			price: '99',
			period: 'pro Jahr',
			priceNote: 'Exklusive MWST, sofern geschuldet',
			description:
				'Sie haben keinen Broker oder bevorzugen die Selbstständigkeit. Jahresabonnement, keine Aktivierungsgebühr.',
			features: [
				'Alle Funktionen für Kundinnen und Kunden',
				'Unbegrenzt Policen, unbegrenzt Gesellschaften',
				'KI-Assistent mit Zitat der Klausel',
				'Hinweise auf Ablauf- und Kündigungsfristen',
				'Schritt-für-Schritt-Anleitung für die Schadenmeldung',
				'Sie können später trotzdem einen Broker verbinden',
			],
			cta: 'Jetzt starten',
			highlighted: true,
		},
		{
			name: 'Broker',
			audience: 'Wenn Sie Coverly Ihren Kundinnen und Kunden anbieten',
			price: '2',
			period: 'pro Kunde und Jahr',
			priceNote: 'Gezählt wird ein Kunde pro aktiver Vollmacht',
			description:
				'Keine Grundgebühr und kein Minimum. Die Kosten wachsen nur mit den Kunden, die Sie wirklich betreuen.',
			features: [
				'Broker-Portal mit Portfoliosicht',
				'Einladungen an Kunden und Verwaltung der Vollmachten',
				'Hochladen im Namen der Kundschaft, bei weiter Vollmacht',
				'Hinweise auf Fristen und offene Fälle',
				'Ihre Kundinnen und Kunden zahlen nichts',
			],
			cta: 'Zum Broker-Portal',
		},
	],

	included: {
		title: 'In allen Varianten enthalten',
		lead: 'Es gibt keine Sicherheitsfunktionen, die höheren Preisen vorbehalten sind: die Garantien sind für alle dieselben.',
		items: [
			'Daten und Dokumente in der Schweiz gehostet',
			'Antworten ausschliesslich aus Ihren Dokumenten, mit Zitat der Klausel',
			'Serverseitig geprüfte Datentrennung, Police für Police',
			'Protokoll der Zugriffe und Vorgänge',
			'Oberfläche auf Italienisch, Deutsch, Französisch und Englisch',
			'Erfassung per Foto, Scan oder PDF',
		],
	},

	notes: {
		title: 'Wirtschaftliche Bedingungen',
		items: [
			'Alle Preise verstehen sich in Schweizer Franken (CHF).',
			'Die Rechnungsstellung erfolgt jährlich, sowohl für Direktkunden als auch für Broker.',
			'Beim Broker wird ein Kunde pro aktiver Vollmacht gezählt. Die Zählung folgt den tatsächlich bestehenden Vollmachten.',
			'Eine Kundin oder ein Kunde mit Betreuung über einen Broker hat keine Zahlungsbeziehung zu Coverly.',
			'Die Zahlungen werden von Stripe abgewickelt. Coverly speichert keine Kartendaten.',
			'Die schweizerische Mehrwertsteuer wird erhoben, wo sie geschuldet ist.',
		],
	},

	faq: {
		title: 'Fragen zu den Preisen',
		items: [
			{
				question: 'Zahle ich etwas, wenn ich über einen Broker komme?',
				answer: [
					'Nein. Wer über einen Broker betreut wird, zahlt Coverly nichts: die Kosten trägt der Broker als Teil seiner Dienstleistung.',
				],
			},
			{
				question: 'Was passiert, wenn mein Broker Coverly nicht mehr nutzt?',
				answer: [
					'Ihre Policen bleiben Ihre. Sie können auf ein Direktabonnement wechseln und weiterarbeiten oder sie einem anderen Broker delegieren.',
				],
			},
			{
				question: 'Wie wird ein betreuter Kunde gezählt?',
				answer: [
					'Gezählt wird, wer eine aktive Vollmacht auf Sie hat. Wird die Vollmacht widerrufen, zählt dieser Kunde nicht mehr.',
				],
			},
			{
				question: 'Gibt es Aktivierungskosten oder Mindestmengen?',
				answer: [
					'Nein. Für Broker gibt es keine Grundgebühr, keine Aktivierungskosten und keine Mindestzahl an Kunden.',
				],
			},
		],
	},

	finalCta: {
		title: 'Bereit für den Start?',
		lead: 'Eine Police genügt, um zu sehen, ob Coverly Ihnen nützt.',
		primary: 'Jetzt starten',
	},
};

/** German security page. */
export const security: SecurityContent = {
	meta: {
		title: 'Sicherheit und Datenschutz bei Coverly, Daten in der Schweiz',
		description:
			'Dokumente in der Schweiz gehostet, Zugriff Police für Police autorisiert, widerrufbare Vollmachten, Zugriffsprotokoll. So schützt Coverly Ihre Versicherungsdokumente.',
		heading: 'Sicherheit und Datenschutz',
		intro:
			'Coverly verwahrt Dokumente, die viel über einen Menschen aussagen. Diese Seite erklärt ohne Umschweife, wie sie geschützt sind und wer sie sehen kann.',
	},

	pillars: [
		{
			title: 'Nur Ihre Dokumente',
			text: 'Der Assistent antwortet ausschliesslich aus den Dokumenten, die Sie (oder ein von Ihnen autorisierter Broker) hochgeladen haben. Fehlt die Information dort, sagt er es.',
		},
		{
			title: 'Autorisierung pro Police',
			text: 'Jede Anfrage wird auf dem Server danach beurteilt, ob die anfragende Person ein aktives Recht an genau dieser Police hat. Nicht an diesem Kunden: an dieser Police.',
		},
		{
			title: 'Daten in der Schweiz',
			text: 'Dokumente und Daten liegen auf Infrastruktur in der Schweiz, in der Region Switzerland North.',
		},
		{
			title: 'Jeder Zugriff hinterlässt eine Spur',
			text: 'Änderungen und Zugriffe auf Daten werden protokolliert, wobei Ihre eigenen Handlungen von jenen eines Brokers in Ihrem Namen unterschieden werden.',
		},
	],

	delegation: {
		title: 'Wer Ihre Policen sehen kann',
		lead: 'Die kurze Antwort: Sie, und ausschliesslich die Broker, denen Sie eine aktive Vollmacht für diese Police erteilt haben.',
		items: [
			{
				title: 'Die Vollmacht erteilen Sie',
				text: 'Ein Broker erhält keinen Zugriff, weil er Broker ist. Er erhält ihn, weil Sie ihn ausdrücklich autorisieren, nach einer Einladung, die an Ihre konkrete Beziehung gebunden ist.',
			},
			{
				title: 'Sie wählen den Umfang',
				text: 'Eine einzelne Police oder alle Ihre heutigen und künftigen Policen. Sie können gleichzeitig mit mehreren Brokern arbeiten, jeder mit einem anderen Umfang.',
			},
			{
				title: 'Sie können jederzeit widerrufen',
				text: 'Der Widerruf wirkt sofort und betrifft nur diese eine Vollmacht. Die übrigen bleiben bestehen.',
			},
			{
				title: 'Was nach dem Widerruf geschieht',
				text: 'Der Broker behält die Dokumente, die er während der aktiven Vollmacht erhalten hat, genau wie bei Papierdokumenten, die er ohnehin besitzt. Die Policen, die Sie danach hinzufügen, sieht er nicht.',
			},
		],
	},

	data: {
		title: 'Wo die Daten liegen',
		lead: 'Keine Unklarheit beim Standort: Es ist eine wiederkehrende Frage des Schweizer Marktes, und die Antwort ist eindeutig.',
		items: [
			{
				title: 'Schweizer Infrastruktur',
				text: 'Die Dienste, die Dokumente und Daten verarbeiten, laufen in der Schweizer Region des Cloud-Anbieters (Azure Switzerland North).',
			},
			{
				title: 'Dokumente werden aufbewahrt, nicht verstreut',
				text: 'Hochgeladene Dateien liegen in einem dedizierten Speicher, erreichbar nur durch die Dienste der Anwendung und erst nach der Autorisierungsprüfung.',
			},
			{
				title: 'Kein Datenverkauf',
				text: 'Ihre Dokumente dienen dazu, Ihnen zu antworten. Sie werden nicht weitergegeben, speisen keine Werbeprofile und sind kein Produkt.',
			},
		],
	},

	ai: {
		title: 'Wie der Assistent arbeitet',
		lead: 'Der heikelste Teil: was die KI genau tut, wenn Sie eine Frage stellen.',
		items: [
			{
				title: 'Sucht zuerst im autorisierten Bereich',
				text: 'Die Suche startet bereits eingegrenzt auf die Dokumente, die die fragende Person lesen darf. Der Filter greift vorher, nicht nachher.',
			},
			{
				title: 'Zitiert Dokument und Klausel',
				text: 'Jede Antwort nennt das Dokument und, wo vorhanden, den konkreten Artikel. Das Zitat gibt den Text so wieder, wie er in Ihrer Police steht.',
			},
			{
				title: 'Sagt, wenn sie es nicht weiss',
				text: 'Fehlt die Information in Ihren Dokumenten, erklärt die Antwort das. Sie wird nicht mit allgemeinem Wissen aufgefüllt.',
			},
			{
				title: 'Information, keine Beratung',
				text: 'Jede Antwort trägt diesen Hinweis. Coverly zeigt Ihnen, was Ihre Verträge sagen, nicht, was Sie tun sollten.',
			},
		],
	},

	site: {
		title: 'Und diese Website?',
		lead: 'Die Seite, die Sie gerade lesen, ist eine statische Website und verhält sich entsprechend.',
		items: [
			'Sie verwendet keine Cookies und schreibt nichts auf Ihr Gerät.',
			'Sie verwendet keine Analysewerkzeuge und verfolgt keine Besuche.',
			'Sie lädt keine Inhalte von externen Diensten: Schriften, Bilder und Stile kommen nur von hier.',
			'Sie enthält keine Formulare: Es gibt nichts, was Sie uns von dieser Seite aus senden könnten.',
			'Wie bei jeder Website protokolliert der Hosting-Anbieter die Anfragen in seinen technischen Logs. Die Datenschutzseite erklärt genau, welche Daten und warum.',
		],
	},

	finalCta: {
		title: 'Möchten Sie sehen, wie es funktioniert?',
		lead: 'Sie können mit einer einzigen Police beginnen und es mit Ihren eigenen Dokumenten beurteilen.',
		primary: 'Jetzt starten',
	},
};

/** German FAQ page. */
export const faq: FaqContent = {
	meta: {
		title: 'Häufige Fragen zu Coverly',
		description:
			'Wie Coverly funktioniert, wer Ihre Dokumente sieht, wie eine Vollmacht erteilt wird, was es kostet und in welchen Sprachen der Assistent antwortet.',
		heading: 'Häufige Fragen',
		intro:
			'Fehlt eine Frage, liegt es wahrscheinlich daran, dass wir noch keine ehrliche Antwort darauf haben. Wir ergänzen sie laufend.',
	},

	groups: [
		{
			title: 'Das Produkt',
			items: [
				{
					question: 'Was macht Coverly genau?',
					answer: [
						'Coverly bewahrt Ihre Versicherungspolicen und deren allgemeine Bedingungen auf, ordnet sie automatisch ein und erlaubt Ihnen, in natürlicher Sprache Fragen zu Ihren Deckungen zu stellen.',
						'Die Antwort kommt in einfacher Sprache und nennt immer das Dokument und, wo möglich, die Klausel, aus der sie stammt.',
					],
				},
				{
					question: 'Sagt Coverly mir, welche Versicherung sich lohnt?',
					answer: [
						'Nein, und das ist keine technische Grenze, sondern eine Entscheidung. Coverly vergleicht keine Marktprodukte, leitet keine Offerten weiter und erteilt keine Versicherungsberatung. Es zeigt, was in den Verträgen steht, die Sie bereits haben.',
					],
				},
				{
					question: 'Welche Dokumente kann ich hochladen?',
					answer: [
						'Policen und allgemeine Bedingungen als PDF oder als Foto beziehungsweise Scan (JPG, PNG). Ist ein Dokument zu beschädigt, um zuverlässig gelesen zu werden, sagt Coverly das und bittet um einen neuen Upload, statt falsche Daten zurückzugeben.',
					],
				},
				{
					question: 'Muss ich Formulare mit den Policendaten ausfüllen?',
					answer: [
						'Nein. Gesellschaft, Policennummer, Laufzeit, Prämie und Selbstbehalt werden aus dem Dokument ausgelesen. Ihnen bleibt die Bestätigung.',
					],
				},
				{
					question: 'Muss ich eine App installieren?',
					answer: [
						'Nein. Coverly läuft im Browser, auf dem Handy und am Computer, und lässt sich wie eine gewöhnliche App zum Startbildschirm hinzufügen. Es gibt keine App aus einem Store.',
					],
				},
			],
		},
		{
			title: 'Der KI-Assistent',
			items: [
				{
					question: 'Woher nimmt er die Antworten?',
					answer: [
						'Ausschliesslich aus den Dokumenten in Ihrem Bereich. Nicht aus dem Internet, nicht aus allgemeinem Wissen über den Versicherungsmarkt, nicht aus den Dokumenten anderer Nutzerinnen und Nutzer.',
					],
				},
				{
					question: 'Und wenn die Antwort in meinen Dokumenten nicht steht?',
					answer: [
						'Dann sagt er es ausdrücklich. Das ist das richtige Verhalten: eine erfundene Antwort zu einer Versicherungsdeckung kann weit mehr kosten als ein “diese Information steht nicht in Ihren Dokumenten”.',
					],
				},
				{
					question: 'Kann die KI sich irren?',
					answer: [
						'Ja, wie jedes automatische System. Deshalb trägt jede Antwort ihre Quelle mit sich: Sie können sie in Sekunden prüfen. Und jede Antwort erinnert daran, dass es sich um Information auf Basis Ihrer Dokumente handelt, nicht um Beratung.',
					],
				},
				{
					question: 'Kann ich in einer anderen Sprache fragen als der Police?',
					answer: [
						'Ja. Sie können auf Deutsch fragen, auch wenn die Police italienisch ist. Das Zitat wird Ihnen jedoch in der Originalsprache des Dokuments gezeigt, denn massgebend ist, wie Ihre Police geschrieben ist, nicht eine Übersetzung.',
					],
				},
			],
		},
		{
			title: 'Dokumente, Datenschutz, Zugriffe',
			items: [
				{
					question: 'Wer kann meine Dokumente sehen?',
					answer: [
						'Sie, und die Broker, denen Sie eine aktive Vollmacht erteilt haben. Kein anderer Coverly-Nutzer erreicht Ihre Policen, auf keinem Weg.',
					],
				},
				{
					question: 'Wo werden die Daten aufbewahrt?',
					answer: [
						'Auf Infrastruktur in der Schweiz, in der Region Switzerland North des Cloud-Anbieters.',
					],
				},
				{
					question: 'Kann ich meine Dokumente löschen?',
					answer: [
						'Ja, Sie können Policen aus Ihrem Bereich entfernen. Hatte ein Broker eine aktive Vollmacht, als das Dokument geteilt wurde, gilt weiterhin, was die Sicherheitsseite zum Widerruf beschreibt.',
					],
				},
			],
		},
		{
			title: 'Broker und Vollmachten',
			items: [
				{
					question: 'Was ist eine Vollmacht?',
					answer: [
						'Sie ist die Berechtigung, mit der Sie einem Broker den Zugriff auf Ihre Policen erlauben und ihm in bestimmten Fällen erlauben, Dokumente in Ihrem Namen hochzuladen. Sie kann eine einzelne Police oder alle betreffen und ist jederzeit widerrufbar.',
					],
				},
				{
					question: 'Kann ich mit mehreren Brokern arbeiten?',
					answer: [
						'Ja. Sie können mehrere Vollmachten gleichzeitig aktiv haben, jede mit einem anderen Umfang. Jeder Broker sieht nur seinen Teil.',
					],
				},
				{
					question: 'Was passiert, wenn ich eine Vollmacht widerrufe?',
					answer: [
						'Der Broker sieht die Policen nicht mehr, die Sie ab diesem Zeitpunkt hinzufügen. Die während der aktiven Vollmacht erhaltenen Dokumente behält er, wie es schon heute bei Dokumenten der Fall ist, die ein Broker für sein Mandat besitzt.',
					],
				},
				{
					question: 'Ich bin Broker, wie erhalte ich Zugang zum Portal?',
					answer: [
						'Erstellen Sie ein Coverly-Konto mit Ihrer geschäftlichen Adresse und beantragen Sie im Supportbereich der Anwendung die Freischaltung des Broker-Profils. Auf dieser Website gibt es keine Kontaktformulare.',
					],
				},
			],
		},
		{
			title: 'Preise und Konto',
			items: [
				{
					question: 'Was kostet es?',
					answer: [
						'Kommen Sie über Ihren Broker, ist es für Sie kostenlos. Als Direktkunde sind es CHF 99 pro Jahr. Für einen Broker sind es CHF 2 pro Jahr und betreutem Kunden, ohne Grundgebühr.',
					],
				},
				{
					question: 'Wie meldet man sich an?',
					answer: [
						'Mit Ihrer E-Mail-Adresse und einem Einmalcode, den Sie per E-Mail erhalten. Es gibt kein Passwort zu merken.',
					],
				},
			],
		},
		{
			title: 'Diese Website',
			items: [
				{
					question: 'Warum gibt es kein Kontaktformular?',
					answer: [
						'Aus Überzeugung. Diese Website erhebt keinerlei Daten: keine Formulare, keine Cookies, keine Analysewerkzeuge. Alles Nötige geschieht in der Anwendung, wo wir bereits wissen, wer Sie sind.',
					],
				},
				{
					question: 'Verwendet die Website Cookies?',
					answer: [
						'Nein. Wir verwenden keine Cookies, keine Analysewerkzeuge und laden keine Inhalte von externen Diensten. Deshalb sehen Sie auch kein Consent-Banner.',
					],
				},
			],
		},
	],

	finalCta: {
		title: 'Am schnellsten versteht man es, indem man es ausprobiert',
		lead: 'Laden Sie eine Police hoch und stellen Sie die erste Frage.',
		primary: 'Jetzt starten',
	},
};
