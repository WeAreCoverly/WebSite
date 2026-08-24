import type { HomeContent } from '../types';

/**
 * Italian home page. Italian is the master language: the other three are translations of
 * this file, and a change here has to be carried across all of them.
 *
 * The sample answer in `proof` is not invented. It reproduces the conflict case verified
 * during the go-live tests in the WebApp repo (docs/go-live-plan.md), where the policy sets a
 * CHF 500 deductible and the general terms set CHF 1'000, and the assistant explains which
 * one applies and cites both documents.
 */
export const home: HomeContent = {
	meta: {
		title: 'Coverly, le tue assicurazioni spiegate dai tuoi documenti',
		description:
			'Carica le tue polizze svizzere e chiedi in parole tue cosa copri. Coverly risponde solo a partire dai tuoi documenti e cita sempre la clausola. Dati ospitati in Svizzera.',
		heading: 'Le tue assicurazioni, finalmente comprensibili',
	},

	hero: {
		eyebrow: 'Assistente assicurativo personale',
		title: 'Le tue assicurazioni, finalmente comprensibili',
		lead: 'Carichi le tue polizze, fai la domanda in parole tue e ricevi la risposta con la clausola esatta del tuo contratto. Senza aspettare che qualcuno abbia tempo di risponderti.',
		ctaPrimary: 'Inizia ora',
		ctaSecondary: 'Sei un broker?',
		trust: [
			'Dati ospitati in Svizzera',
			'Risposte solo dai tuoi documenti',
			'Italiano, tedesco, francese, inglese',
		],
	},

	problem: {
		eyebrow: 'Il problema',
		title: 'Una polizza si legge una volta sola',
		lead: 'Poi finisce in un cassetto o in una cartella di posta, e quando serve davvero nessuno se la ricorda.',
		items: [
			{
				title: 'Quaranta pagine di linguaggio tecnico',
				text: 'La copertura c’è, ma è scritta in un modo che nessuno rilegge volentieri. Le risposte stanno quasi sempre nelle condizioni generali, il documento che si allega di rado e si apre ancora meno.',
			},
			{
				title: 'Documenti sparsi ovunque',
				text: 'Email, portali dei diversi assicuratori, cassetti di casa. Nel momento in cui servono, trovarli richiede più tempo di quanto se ne abbia.',
			},
			{
				title: 'Scadenze scoperte troppo tardi',
				text: 'Rinnovi taciti e termini di disdetta passano in silenzio. Ci si accorge del problema quando non si può più intervenire.',
			},
			{
				title: 'Nel dubbio, si telefona',
				text: 'Per una domanda semplice si finisce per scrivere al broker e aspettare. Anche quando la risposta è già scritta, nero su bianco, nella propria polizza.',
			},
		],
	},

	how: {
		eyebrow: 'Come funziona',
		title: 'Tre passaggi, nessun modulo da compilare',
		lead: 'Il lavoro noioso lo fa Coverly. A te resta la domanda.',
		steps: [
			{
				number: '1',
				title: 'Carichi i documenti',
				text: 'Foto scattata con il telefono, scansione o PDF. Puoi caricare la polizza e, insieme, le sue condizioni generali: sono la parte che contiene le risposte.',
			},
			{
				number: '2',
				title: 'L’AI legge e mette in ordine',
				text: 'Riconosce compagnia, numero di polizza, date di validità, premio e franchigia, e assegna la categoria giusta. Niente campi da riempire a mano, niente cartelle da creare.',
			},
			{
				number: '3',
				title: 'Chiedi quello che vuoi sapere',
				text: 'Scrivi la domanda come la diresti a voce. La risposta arriva in lingua semplice, con il rimando al documento e alla clausola da cui è stata presa.',
			},
		],
	},

	proof: {
		eyebrow: 'La differenza',
		title: 'Ogni risposta cita la tua polizza',
		lead: 'Coverly non ti dice che cosa prevede “di solito” una polizza come la tua. Legge la tua, e ti mostra da dove viene la risposta. Se una cosa nei tuoi documenti non c’è, te lo dice invece di inventarla.',
		question: 'Qual è la mia franchigia?',
		answer: [
			'La franchigia della tua polizza è di CHF 500.00.',
			'Le condizioni generali indicano una franchigia generale di CHF 1’000 per sinistro (art. 18). Prevale l’importo indicato nella tua polizza, quindi CHF 500.00.',
		],
		citations: [
			{ label: 'POLIZZA', reference: 'polizza.pdf' },
			{ label: 'CONDIZIONI GENERALI (CGA)', reference: 'cga.pdf, art. 18' },
		],
		disclaimer:
			'Informazione basata sui tuoi documenti, non consulenza assicurativa.',
		note: 'Esempio illustrativo, costruito su un caso di prova reale in cui polizza e condizioni generali indicano due importi diversi.',
	},

	questions: {
		title: 'Le domande che si fanno tutti',
		lead: 'Sono le stesse che oggi finiscono al telefono. In Coverly hanno una risposta immediata, presa dai tuoi documenti.',
		items: [
			'Sono coperto se mi rubano la bici?',
			'Qual è la mia franchigia sulla cassa malati?',
			'Cosa devo fare se ho un incidente in auto?',
			'La mia mobilia copre i danni d’acqua?',
			'Quando scade la mia RC auto?',
			'Ho una protezione giuridica, e fino a che importo?',
			'Il mio bagaglio è coperto quando viaggio?',
			'Quali danni copre la mia casco parziale?',
		],
	},

	categories: {
		title: 'Riconosce le categorie svizzere',
		lead: 'Ogni documento viene classificato automaticamente, così l’elenco resta ordinato senza che tu debba gestire cartelle.',
		items: [
			'LaMal',
			'LCA',
			'RC privata',
			'Mobilia',
			'RC auto',
			'Casco',
			'3° pilastro',
			'Vita',
			'Protezione giuridica',
			'Viaggio',
		],
		note: 'Nessun limite al numero di compagnie o di polizze.',
	},

	boundaries: {
		eyebrow: 'Trasparenza',
		title: 'Che cosa Coverly fa, e che cosa non fa',
		lead: 'Preferiamo dirlo prima. Il confine è parte del prodotto, non una nota in fondo alla pagina.',
		doesTitle: 'Coverly fa questo',
		does: [
			'Tiene in ordine le tue polizze e le loro condizioni generali, in un unico posto.',
			'Risponde alle tue domande citando il documento e la clausola.',
			'Ti dice esplicitamente quando la risposta nei tuoi documenti non c’è.',
			'Ti avvisa prima delle scadenze e dei termini di disdetta.',
			'Ti accompagna passo per passo quando devi annunciare un sinistro.',
		],
		doesNotTitle: 'Coverly non fa questo',
		doesNot: [
			'Non vende polizze e non incassa premi.',
			'Non confronta i prodotti sul mercato e non ti gira offerte.',
			'Non ti dice quale assicurazione conviene: non è consulenza.',
			'Non risponde con conoscenze generali prese da internet.',
			'Non mostra i tuoi documenti a nessuno che tu non abbia autorizzato.',
		],
	},

	trust: {
		eyebrow: 'Sicurezza',
		title: 'I tuoi documenti restano tuoi',
		lead: 'Le assicurazioni sono una questione di fiducia, e la fiducia si costruisce su regole precise, non su promesse generiche.',
		items: [
			{
				title: 'Il broker vede solo ciò che gli deleghi',
				text: 'L’accesso di un broker si basa su una delega esplicita, che tu concedi e puoi revocare. L’unità di autorizzazione è la singola polizza, non la persona: puoi lavorare con più broker e dare a ciascuno una parte diversa.',
			},
			{
				title: 'Dati ospitati in Svizzera',
				text: 'Documenti e dati risiedono su infrastruttura in territorio svizzero (Azure, regione Switzerland North).',
			},
			{
				title: 'Separazione applicata dal server',
				text: 'La divisione dei dati non è un effetto grafico dell’interfaccia. Ogni richiesta viene verificata sul server, polizza per polizza, prima di restituire qualsiasi cosa.',
			},
			{
				title: 'Ogni accesso lascia traccia',
				text: 'Le operazioni sui documenti e gli accessi vengono registrati, distinguendo quello che fai tu da quello che fa un broker per tuo conto.',
			},
		],
		cta: 'Come proteggiamo i tuoi dati',
	},

	forBrokers: {
		eyebrow: 'Per i broker',
		title: 'Se distribuisci assicurazioni, Coverly lavora per te',
		lead: 'Ogni settimana passano ore a rispondere a domande la cui risposta è già nella polizza del cliente. Coverly rende il cliente autonomo su quelle, e lascia a te le conversazioni che contano davvero.',
		points: [
			'I clienti trovano da soli le risposte semplici, 24 ore su 24.',
			'Tu vedi solo i clienti e le polizze per cui hai una delega attiva.',
			'Il costo scala con i clienti che gestisci davvero.',
		],
		cta: 'Scopri il portale broker',
	},

	pricing: {
		eyebrow: 'Prezzi',
		title: 'Trasparenti, in franchi, senza sorprese',
		lead: 'Se arrivi tramite il tuo broker, per te Coverly è gratuito. Se scegli di usarlo per conto tuo, è un abbonamento annuale.',
		cta: 'Vedi tutti i prezzi',
	},

	faq: {
		title: 'Domande frequenti',
		lead: 'Le risposte brevi. Quelle lunghe sono nella pagina dedicata.',
		items: [
			{
				question: 'Chi può vedere i miei documenti?',
				answer: [
					'Solo tu, e i broker a cui hai concesso una delega attiva. La delega si dà per singola polizza oppure per tutte, e si può revocare in qualsiasi momento.',
				],
			},
			{
				question: 'L’AI può sbagliare?',
				answer: [
					'Può capitare, come per qualsiasi sistema automatico. Per questo ogni risposta indica il documento e la clausola da cui proviene: puoi sempre verificare in un secondo. E quando l’informazione nei tuoi documenti non c’è, Coverly lo dice invece di improvvisare.',
				],
			},
			{
				question: 'Serve installare un’applicazione?',
				answer: [
					'No. Coverly funziona nel browser, sul telefono e sul computer, e si può aggiungere alla schermata iniziale come una normale app.',
				],
			},
			{
				question: 'In che lingue funziona?',
				answer: [
					'L’interfaccia è disponibile in italiano, tedesco, francese e inglese. Puoi fare una domanda in una lingua anche se la polizza è scritta in un’altra.',
				],
			},
		],
		cta: 'Tutte le domande frequenti',
	},

	finalCta: {
		title: 'Inizia con una polizza',
		lead: 'Ne basta una per capire come funziona. Il resto si aggiunge quando vuoi.',
		primary: 'Inizia ora',
		secondary: 'Vedi i prezzi',
	},
};
