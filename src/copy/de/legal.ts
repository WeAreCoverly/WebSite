import type { LegalContent } from '../types';
import { LEGAL_UPDATED } from '../../data/site';

/** German legal pages, translated from src/copy/it/legal.ts. The Italian version prevails. */
export const legal: LegalContent = {
	legalNotice: {
		meta: {
			title: 'Impressum',
			description:
				'Angaben zur Gesellschaft, die Coverly und die Website www.wearecoverly.com betreibt.',
			heading: 'Impressum',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{
				kind: 'note',
				text: 'Die Gesellschaft befindet sich in Gründung. Die nachstehenden Firmenangaben sind provisorisch und werden mit dem Handelsregistereintrag vervollständigt.',
			},
			{ kind: 'h2', text: 'Verantwortlich für die Website' },
			{
				kind: 'dl',
				items: [
					{ term: 'Firma', value: '{{legalName}}' },
					{ term: 'Adresse', value: '{{street}}, {{postalCode}} {{city}}, {{country}}' },
					{ term: 'Unternehmens-Identifikationsnummer (UID)', value: '{{uid}}' },
					{ term: 'Handelsregister', value: '{{registerEntry}}' },
					{ term: 'MWST', value: '{{vat}}' },
				],
			},
			{ kind: 'h2', text: 'Kontakt' },
			{
				kind: 'p',
				text: 'Diese Website enthält keine Kontaktformulare, E-Mail-Adressen oder Telefonnummern: Das ist eine Entscheidung, kein Versehen. Anfragen von Nutzerinnen und Nutzern laufen über den Supportbereich innerhalb der Anwendung Coverly, wo die Person bereits identifiziert ist und die Anfrage nachvollziehbar bearbeitet werden kann.',
			},
			{
				kind: 'note',
				text: 'Platzhalter: Die formelle Kontaktadresse der Gesellschaft wird an dieser Stelle mit der Gründung veröffentlicht.',
			},
			{ kind: 'h2', text: 'Tätigkeit' },
			{
				kind: 'p',
				text: 'Coverly ist ein Softwaredienst für die Dokumentenverwaltung von Versicherungspolicen und für die Abfrage der eigenen Dokumente über einen automatischen Assistenten.',
			},
			{
				kind: 'p',
				text: 'Coverly ist keine Versicherungsgesellschaft, kein Versicherungsvermittler, kein Vergleichsportal und erteilt keine Versicherungsberatung. Es vermittelt keine Verträge, zieht keine Prämien ein und leitet keine Offerten weiter.',
			},
			{ kind: 'h2', text: 'Geistiges Eigentum' },
			{
				kind: 'p',
				text: 'Der Name Coverly, das Logo, die Texte, die Gestaltung und der Code dieser Website sind urheber- und markenrechtlich geschützt. Jede vollständige oder teilweise Vervielfältigung bedarf einer schriftlichen Zustimmung, vorbehalten bleiben die gesetzlichen Ausnahmen.',
			},
			{ kind: 'h2', text: 'Haftung' },
			{
				kind: 'p',
				text: 'Die Inhalte dieser Website dienen der Information und beschreiben den Dienst allgemein. Sie stellen weder ein vertragliches Angebot noch eine Beratung irgendwelcher Art dar. Trotz sorgfältiger Bearbeitung kann keine Gewähr für Vollständigkeit und dauerhafte Aktualität übernommen werden.',
			},
			{
				kind: 'p',
				text: 'Diese Website verweist auf die Anwendung Coverly, die unter einer eigenen Domain betrieben wird. Für die Nutzung der Anwendung gelten die dort veröffentlichten Bedingungen und Datenschutzhinweise.',
			},
			{ kind: 'h2', text: 'Anwendbares Recht' },
			{
				kind: 'p',
				text: 'Die Nutzung dieser Website untersteht schweizerischem Recht. Gerichtsstand ist der Sitz der Gesellschaft, vorbehalten bleiben zwingende gesetzliche Gerichtsstände.',
			},
		],
	},

	privacy: {
		meta: {
			title: 'Datenschutzerklärung der Website',
			description:
				'Wie die Website www.wearecoverly.com Daten bearbeitet: keine Cookies, keine Analysewerkzeuge, keine Formulare. Was der Hosting-Anbieter protokolliert und welche Rechte Sie haben.',
			heading: 'Datenschutzerklärung',
			intro:
				'Diese Erklärung betrifft die Website www.wearecoverly.com. Die Anwendung Coverly, die unter einer eigenen Adresse läuft, hat ihre eigene Datenschutzerklärung: die Bearbeitung der Versicherungsdokumente ist dort beschrieben.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: '1. Verantwortliche Stelle' },
			{
				kind: 'dl',
				items: [
					{ term: 'Verantwortlich', value: '{{legalName}}' },
					{ term: 'Adresse', value: '{{street}}, {{postalCode}} {{city}}, {{country}}' },
				],
			},
			{
				kind: 'note',
				text: 'Platzhalter: Die Angaben zur verantwortlichen Stelle werden mit der Gründung der Gesellschaft vervollständigt. Der Kanal zur Ausübung Ihrer Rechte steht unter Ziffer 7.',
			},
			{ kind: 'h2', text: '2. Was diese Website nicht tut' },
			{
				kind: 'p',
				text: 'Um den Rest zu verstehen, beginnt man am besten hier. Diese Website besteht aus statischen Seiten und:',
			},
			{
				kind: 'ul',
				items: [
					'verwendet keine Cookies und schreibt nichts in den Speicher Ihres Browsers;',
					'verwendet keine Analyse-, Statistik- oder Messwerkzeuge;',
					'enthält keine Kontaktformulare, Anmeldungen oder Eingabefelder;',
					'lädt keine Schriften, Bilder, Skripte oder Inhalte von Drittanbietern;',
					'verwendet keine Tracking-Pixel, Werbewerkzeuge oder Profilbildung.',
				],
			},
			{
				kind: 'p',
				text: 'Deshalb finden Sie kein Consent-Banner: Es gibt nichts einzuwilligen.',
			},
			{ kind: 'h2', text: '3. Vom Hosting-Anbieter bearbeitete Daten' },
			{
				kind: 'p',
				text: 'Wie jeder Webserver protokolliert die Infrastruktur, die diese Seiten ausliefert, bei jeder Anfrage automatisch einige technische Angaben:',
			},
			{
				kind: 'ul',
				items: [
					'IP-Adresse des anfragenden Geräts;',
					'Datum und Uhrzeit der Anfrage;',
					'aufgerufene Seite oder Datei;',
					'Typ und Version von Browser und Betriebssystem (User Agent);',
					'allfällige verweisende Seite (Referrer).',
				],
			},
			{
				kind: 'p',
				text: 'Diese Daten sind nötig, um die Seiten auszuliefern, die Infrastruktur zu schützen und Missbrauch zu verhindern. Wir verwenden sie nicht für Auswertungen, verknüpfen sie nicht mit anderen Informationen, und sie erlauben keinen Rückschluss auf Ihre Identität.',
			},
			{ kind: 'h3', text: 'Anbieter und Standort' },
			{
				kind: 'p',
				text: 'Die Website wird über GitHub Pages betrieben, einen Dienst von GitHub, Inc. (USA). Die genannten technischen Logs werden vom Anbieter gemäss dessen eigener Datenschutzerklärung bearbeitet; damit kann eine Übermittlung ins Ausland verbunden sein, die durch die vertraglichen Garantien und Übermittlungsmechanismen des Anbieters abgedeckt ist.',
			},
			{
				kind: 'note',
				text: 'Zwei Dinge nicht verwechseln: Die in der Anwendung Coverly hochgeladenen Versicherungsdokumente liegen auf Infrastruktur in der Schweiz. Dieser Abschnitt betrifft ausschliesslich die technischen Logs dieser Website.',
			},
			{ kind: 'h2', text: '4. Rechtsgrundlage und Zweck' },
			{
				kind: 'p',
				text: 'Die Bearbeitung der technischen Logs stützt sich auf das berechtigte Interesse, die Website funktionsfähig und sicher bereitzustellen, im Sinne des schweizerischen Datenschutzgesetzes (DSG) und, soweit anwendbar, der europäischen Datenschutz-Grundverordnung (DSGVO). Eine Bearbeitung zu Marketingzwecken findet nicht statt.',
			},
			{ kind: 'h2', text: '5. Aufbewahrung' },
			{
				kind: 'p',
				text: 'Die technischen Logs werden vom Hosting-Anbieter so lange aufbewahrt, wie es für Sicherheit und Diagnose nötig ist, gemäss dessen Aufbewahrungsrichtlinien. Wir bewahren keine Kopien auf und erstellen daraus keine Statistiken.',
			},
			{ kind: 'h2', text: '6. Weitergabe an Dritte' },
			{
				kind: 'p',
				text: 'Wir geben über diese Website erhobene Daten weder weiter noch verkaufen wir sie. Beteiligt ist einzig der Hosting-Anbieter, im unter Ziffer 3 beschriebenen technischen Umfang.',
			},
			{ kind: 'h2', text: '7. Ihre Rechte' },
			{
				kind: 'p',
				text: 'Das Gesetz gibt Ihnen das Recht, Auskunft über die Sie betreffenden Daten zu verlangen, sie berichtigen oder löschen zu lassen, der Bearbeitung zu widersprechen und in den vorgesehenen Fällen ihre Herausgabe zu verlangen.',
			},
			{
				kind: 'p',
				text: 'Da diese Website keine Daten erhebt, die Sie identifizieren, gibt es aus dem blossen Besuch praktisch keine Daten bei uns, an denen sich diese Rechte ausüben liessen. Wenn Sie ein Coverly-Konto haben, können Sie Ihre Rechte über den Supportbereich in der Anwendung ausüben.',
			},
			{
				kind: 'p',
				text: 'Zudem können Sie sich an den Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) wenden oder, wenn Sie sich in der Europäischen Union befinden, an die Aufsichtsbehörde Ihres Landes.',
			},
			{ kind: 'h2', text: '8. Externe Verweise' },
			{
				kind: 'p',
				text: 'Die Seiten verweisen auf die Anwendung Coverly unter einer eigenen Domain. Ab diesem Moment gelten die dort veröffentlichten Bedingungen und Datenschutzhinweise, die auch die Anmeldung und die hochgeladenen Dokumente umfassen.',
			},
			{ kind: 'h2', text: '9. Änderungen' },
			{
				kind: 'p',
				text: 'Diese Erklärung kann angepasst werden, wenn sich die Funktionsweise der Website ändert. Das Datum der letzten Aktualisierung steht oben auf der Seite. Sollten wir eines Tages Werkzeuge einführen, die Daten erheben, wird diese Seite es sagen, bevor es geschieht.',
			},
		],
	},

	cookies: {
		meta: {
			title: 'Cookies',
			description:
				'Die Website www.wearecoverly.com verwendet keine Cookies, verfolgt keine Besuche und verlangt keine Einwilligung. Die vollständige Erklärung.',
			heading: 'Cookies',
			intro: 'Die kurze Fassung: Diese Website verwendet keine Cookies. Hier die lange.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: 'Was ein Cookie ist' },
			{
				kind: 'p',
				text: 'Ein Cookie ist eine kleine Datei, die eine Website in Ihrem Browser speichert, um Sie beim nächsten Besuch wiederzuerkennen. Verwendet wird sie, um eine Sitzung offen zu halten, Einstellungen zu merken oder, weit häufiger, um das Verhalten der Besuchenden zu messen und Profile zu bilden.',
			},
			{ kind: 'h2', text: 'Was diese Website tut' },
			{
				kind: 'p',
				text: 'Nichts davon. Die Website besteht aus statischen Seiten und speichert nichts auf Ihrem Gerät:',
			},
			{
				kind: 'ul',
				items: [
					'keine Cookies, weder technische noch von Dritten;',
					'keine Nutzung des lokalen Browser-Speichers (Local Storage, Session Storage, IndexedDB);',
					'keine Analyse- oder Messwerkzeuge;',
					'keine Pixel, Tags oder Werbeskripte;',
					'keine Inhalte von externen Domains: auch die Schriften werden von hier ausgeliefert.',
				],
			},
			{
				kind: 'p',
				text: 'Die Sprache, die Sie gerade lesen, wird nirgends gespeichert: sie steht in der Adresse der Seite. Beim Sprachwechsel ändert sich die Adresse, und das ist alles.',
			},
			{ kind: 'h2', text: 'Warum es kein Banner gibt' },
			{
				kind: 'p',
				text: 'Ein Consent-Banner holt die Einwilligung für Werkzeuge ein, die Daten erheben. Hier gibt es keine, also gibt es nichts einzuwilligen. Ein überflüssiges Banner wäre bloss eine zusätzliche Störung.',
			},
			{ kind: 'h2', text: 'Server-Logs, die etwas anderes sind' },
			{
				kind: 'p',
				text: 'Cookies sind nicht mit den technischen Protokollen des Servers zu verwechseln. Wie jede Website hält die ausliefernde Infrastruktur die eingegangenen Anfragen fest (IP-Adresse, Datum, angeforderte Seite). Das ist kein Cookie und verlangt keine Einwilligung, aber Sie sollen es wissen: die Datenschutzseite beschreibt es im Detail.',
			},
			{ kind: 'h2', text: 'Und die Anwendung Coverly?' },
			{
				kind: 'p',
				text: 'Die Anwendung ist etwas anderes als diese Website. Um zu funktionieren, muss sie Sie angemeldet halten und verwendet dafür technisch notwendige Mittel. Alles Weitere steht in der Datenschutzerklärung innerhalb der Anwendung.',
			},
			{ kind: 'h2', text: 'Falls sich das eines Tages ändert' },
			{
				kind: 'p',
				text: 'Sollten wir künftig ein Werkzeug einführen, das Daten erhebt, aktualisieren wir diese Seite vor der Aktivierung und holen, wo das Gesetz es verlangt, Ihre Einwilligung ein.',
			},
		],
	},

	terms: {
		meta: {
			title: 'Nutzungsbedingungen der Website',
			description:
				'Bedingungen für die Nutzung der Website www.wearecoverly.com: informative Inhalte, geistiges Eigentum, Gewährleistungsausschluss, schweizerisches Recht.',
			heading: 'Nutzungsbedingungen der Website',
			intro:
				'Diese Bedingungen regeln die Nutzung dieser Website. Die Nutzung der Anwendung Coverly und ein allfälliges Abonnement richten sich nach den allgemeinen Geschäftsbedingungen des Dienstes, die in der Anwendung veröffentlicht sind.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: '1. Geltungsbereich' },
			{
				kind: 'p',
				text: 'Mit dem Besuch von www.wearecoverly.com akzeptieren Sie diese Bedingungen. Wenn Sie damit nicht einverstanden sind, bitten wir Sie, die Website nicht zu nutzen.',
			},
			{
				kind: 'p',
				text: 'Die Website wird betrieben von {{legalName}}, {{street}}, {{postalCode}} {{city}}, {{country}}.',
			},
			{ kind: 'h2', text: '2. Art der Inhalte' },
			{
				kind: 'p',
				text: 'Die veröffentlichten Inhalte beschreiben den Dienst Coverly zu Informationszwecken. Sie stellen kein verbindliches Vertragsangebot dar und keine versicherungs-, finanz-, steuer- oder rechtsbezogene Beratung, ebenso wenig eine Empfehlung zum Erwerb eines Versicherungsprodukts.',
			},
			{
				kind: 'p',
				text: 'Coverly ist keine Versicherungsgesellschaft, kein Versicherungsvermittler und kein Vergleichsportal. Die auf der Website gezeigten Antwortbeispiele sind illustrativ und beschreiben nicht die Deckung eines realen Vertrags.',
			},
			{ kind: 'h2', text: '3. Angegebene Preise' },
			{
				kind: 'p',
				text: 'Die veröffentlichten Preise verstehen sich in Schweizer Franken und beziehen sich auf die zum Zeitpunkt der Veröffentlichung geltenden Bedingungen. Verbindlich sind die Bedingungen, die beim Abschluss in der Anwendung akzeptiert werden.',
			},
			{ kind: 'h2', text: '4. Geistiges Eigentum' },
			{
				kind: 'p',
				text: 'Der Name Coverly, das Logo, die Texte, die Gestaltung, der Aufbau und der Code der Website sind geschützt. Erlaubt sind das Aufrufen der Seiten und das Teilen ihrer Links. Nicht erlaubt sind die Vervielfältigung, Bearbeitung oder kommerzielle Weiterverwendung der Inhalte ohne schriftliche Zustimmung.',
			},
			{ kind: 'h2', text: '5. Verfügbarkeit und Haftung' },
			{
				kind: 'p',
				text: 'Die Website wird zur Verfügung gestellt, wie sie ist. Wir gewährleisten weder ständige Verfügbarkeit noch Fehlerfreiheit oder durchgehende Aktualität. Soweit gesetzlich zulässig, ist jede Haftung für Schäden aus der Nutzung oder Nichtnutzbarkeit der Website ausgeschlossen.',
			},
			{ kind: 'h2', text: '6. Verweise auf andere Websites' },
			{
				kind: 'p',
				text: 'Die Website verweist auf die Anwendung Coverly und kann auf weitere Ressourcen verweisen. Für Inhalte von Websites Dritter und deren Umgang mit Daten übernehmen wir keine Verantwortung.',
			},
			{ kind: 'h2', text: '7. Korrekte Nutzung' },
			{
				kind: 'p',
				text: 'Es ist untersagt, den Betrieb oder die Sicherheit der Website zu beeinträchtigen, sie für rechtswidrige Zwecke zu nutzen oder Inhalte in grossem Umfang zu kommerziellen Zwecken auszulesen.',
			},
			{ kind: 'h2', text: '8. Änderungen' },
			{
				kind: 'p',
				text: 'Diese Bedingungen können geändert werden. Massgebend ist die zum Zeitpunkt des Besuchs auf dieser Seite veröffentlichte Fassung mit dem oben angegebenen Aktualisierungsdatum.',
			},
			{ kind: 'h2', text: '9. Anwendbares Recht und Gerichtsstand' },
			{
				kind: 'p',
				text: 'Es gilt schweizerisches Recht unter Ausschluss der Kollisionsnormen. Gerichtsstand ist der Sitz der Gesellschaft, vorbehalten bleiben zwingende gesetzliche Gerichtsstände.',
			},
		],
	},

	accessibility: {
		meta: {
			title: 'Erklärung zur Barrierefreiheit',
			description:
				'Die Website www.wearecoverly.com ist nach den Richtlinien WCAG 2.2 Stufe AA gestaltet: geprüfte Kontraste, Tastaturbedienung, keine von JavaScript abhängigen Inhalte.',
			heading: 'Erklärung zur Barrierefreiheit',
			intro:
				'Eine Website, die von schwer lesbaren Dokumenten handelt, darf nicht selbst schwer lesbar sein. Diese Seite sagt genau, wo wir stehen.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: 'Verpflichtung' },
			{
				kind: 'p',
				text: 'Wir gestalten diese Website so, dass sie von möglichst vielen Menschen genutzt werden kann, auch von jenen, die nur mit der Tastatur navigieren, einen Screenreader verwenden, die Seite vergrössern oder Animationen reduzieren möchten.',
			},
			{ kind: 'h2', text: 'Referenzstandard' },
			{
				kind: 'p',
				text: 'Die Website wird nach den Web Content Accessibility Guidelines (WCAG) 2.2, Stufe AA, erstellt und geprüft. In der Schweiz gilt die formelle Konformitätspflicht für öffentliche Stellen: für uns ist es eine freiwillige Entscheidung, keine Pflichtübung.',
			},
			{ kind: 'h2', text: 'Was wir umgesetzt haben' },
			{
				kind: 'ul',
				items: [
					'Semantische Struktur: hierarchisch geordnete Überschriften, nur eine Hauptüberschrift pro Seite, klar bezeichnete Seitenbereiche.',
					'Vollständige Tastaturbedienung mit stets sichtbarer, nie entfernter Fokusanzeige.',
					'Sprunglink direkt zum Hauptinhalt.',
					'Geprüfte Farbkontraste: Text erreicht mindestens 4.5:1, Bedienelemente mindestens 3:1, im hellen wie im dunklen Modus.',
					'Keine Information, die allein über Farbe vermittelt wird.',
					'Text bis 200 Prozent vergrösserbar, ohne Inhaltsverlust und ohne horizontales Scrollen.',
					'Nutzbares Layout ab 320 Pixel Breite.',
					'Berücksichtigung der Systemeinstellung für reduzierte Bewegung.',
					'Korrekt deklarierte Seitensprache, in allen vier Sprachfassungen.',
					'Keine Inhalte, die von JavaScript abhängen: die Website funktioniert auch mit deaktivierten Skripten, weil sie keine verwendet.',
				],
			},
			{ kind: 'h2', text: 'Bekannte Einschränkungen' },
			{ kind: 'p', text: 'Wir sind bei zwei Punkten offen:' },
			{
				kind: 'ul',
				items: [
					'die Prüfung erfolgte intern, mit manuellen Kontrollen und automatischen Werkzeugen. Eine unabhängige Begutachtung durch Dritte fand noch nicht statt;',
					'die deutsche, französische und englische Fassung sind Übersetzungen der italienischen und können weniger natürliche Formulierungen enthalten.',
				],
			},
			{ kind: 'h2', text: 'Rückmeldungen' },
			{
				kind: 'p',
				text: 'Wenn Sie auf eine Barriere stossen, möchten wir davon erfahren. Diese Website enthält keine Kontaktformulare: Meldungen erfolgen über den Supportbereich in der Anwendung Coverly, mit Angabe der Seite, des Browsers und der eingesetzten Hilfstechnologie.',
			},
			{ kind: 'h2', text: 'Überprüfung' },
			{
				kind: 'p',
				text: 'Diese Erklärung wird bei jeder wesentlichen Änderung der Website überprüft, mindestens jedoch einmal jährlich.',
			},
		],
	},
};
