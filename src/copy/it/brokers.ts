import type { BrokersContent } from '../types';

/**
 * Italian broker page, the B2B side of the site.
 *
 * There is no form and no contact address anywhere on this site by decision: a broker who
 * wants to go further creates an account and asks for broker activation from the support
 * section inside the application. The `access` block is the only place that explains it, so
 * it has to be unambiguous.
 */
export const brokers: BrokersContent = {
	meta: {
		title: 'Coverly per i broker, meno domande, più mandato',
		description:
			'Coverly rende i tuoi clienti autonomi sulle domande semplici e ti mostra solo le polizze che ti delegano. CHF 2 all’anno per cliente gestito, nessuna quota fissa.',
		heading: 'Il tuo tempo torna alle conversazioni che contano',
		intro:
			'Coverly è pensato per essere distribuito da broker indipendenti. Lo includi nel tuo mandato, il cliente diventa autonomo sulle domande ordinarie, e tu resti il riferimento per tutto il resto.',
	},

	hero: {
		eyebrow: 'Portale broker',
		title: 'Il tuo tempo torna alle conversazioni che contano',
		lead: 'Ogni settimana se ne vanno ore a rispondere a domande la cui risposta è già scritta nella polizza del cliente. Coverly risponde a quelle, citando il documento, e lascia a te la consulenza vera.',
		ctaPrimary: 'Accedi al portale broker',
		ctaSecondary: 'Vedi i prezzi',
		trust: [
			'CHF 2 all’anno per cliente gestito',
			'Nessuna quota fissa',
			'Accesso solo su delega del cliente',
		],
	},

	problem: {
		eyebrow: 'La situazione',
		title: 'Il costo di servire un cliente piccolo è quasi quello di servirne uno grande',
		lead: 'Il ricavo, invece, è una frazione. È il motivo per cui i portafogli si concentrano sui clienti maggiori, anche quando il resto vale, in aggregato, molto di più.',
		items: [
			{
				title: 'Domande ripetitive, sempre le stesse',
				text: 'Franchigie, scadenze, che cosa è coperto e che cosa no. Sono richieste legittime, ma la risposta sta già nei documenti che il cliente possiede.',
			},
			{
				title: 'Documenti mai aggiornati',
				text: 'La versione che hai tu e quella che ha il cliente divergono nel tempo. Ricostruire la situazione reale richiede telefonate e allegati.',
			},
			{
				title: 'Il mandato va giustificato',
				text: 'Un cliente che non vede il lavoro che fai per lui fatica a percepirne il valore, e a quel punto guarda il prezzo e basta.',
			},
			{
				title: 'Il piccolo cliente non è profittevole',
				text: 'Con i metodi tradizionali il conto non torna. Ridurre il carico operativo su quel segmento è l’unico modo per tenerlo, e per tenerlo bene.',
			},
		],
	},

	economics: {
		eyebrow: 'Il conto',
		title: 'Quanto costa, in concreto',
		lead: 'Si paga per cliente gestito, cioè per cliente con una delega attiva. Nessuna quota di ingresso, nessun minimo, nessun costo per il cliente.',
		rows: [
			{
				label: '50 clienti gestiti',
				value: 'CHF 100 all’anno',
				note: 'meno di CHF 9 al mese',
			},
			{
				label: '200 clienti gestiti',
				value: 'CHF 400 all’anno',
				note: 'circa CHF 33 al mese',
			},
			{
				label: '500 clienti gestiti',
				value: 'CHF 1’000 all’anno',
				note: 'circa CHF 83 al mese',
			},
		],
		footnote:
			'CHF 2.00 all’anno per cliente con delega attiva, fatturazione annuale in franchi svizzeri. Il cliente che ti delega non paga nulla.',
	},

	delegation: {
		eyebrow: 'Come si attiva un cliente',
		title: 'La delega, con il consenso del cliente',
		lead: 'L’accesso di un broker non è un impostazione amministrativa: è un’autorizzazione che il cliente concede e può ritirare.',
		steps: [
			{
				number: '1',
				title: 'Inviti il cliente',
				text: 'Il cliente riceve un invito con un collegamento monouso, a tempo, legato a quella specifica coppia broker e cliente. L’email non contiene dati di polizza.',
			},
			{
				number: '2',
				title: 'Il cliente accetta',
				text: 'Accede e sceglie che cosa delegarti: una singola polizza oppure tutte, presenti e future. L’accettazione completa il consenso.',
			},
			{
				number: '3',
				title: 'Lavori nel perimetro concesso',
				text: 'Vedi le polizze in delega e, se la delega è ampia, puoi caricare documenti per conto del cliente. Ogni operazione resta attribuita a chi l’ha compiuta.',
			},
		],
		note: 'Il cliente può revocare in qualsiasi momento. Dopo la revoca resti in possesso dei documenti caricati durante la delega attiva, come accade già oggi nella pratica, ma non vedi le polizze aggiunte in seguito.',
	},

	portal: {
		eyebrow: 'Nel portale',
		title: 'Che cosa vedi',
		lead: 'Una vista aggregata del tuo portafoglio, limitata rigorosamente alle deleghe attive.',
		items: [
			{
				title: 'Portafoglio in un colpo d’occhio',
				text: 'Clienti gestiti, polizze per categoria di rischio, scadenze in arrivo, sinistri aperti. Da ogni numero si scende al dettaglio, sempre dentro il perimetro della delega.',
			},
			{
				title: 'Chi ha bisogno di te, e chi no',
				text: 'I clienti si separano da soli fra chi si gestisce in autonomia e chi richiede un intervento. Il tuo tempo va dove serve.',
			},
			{
				title: 'Avvisi che anticipano',
				text: 'Scadenze entro novanta giorni, rinnovi senza risposta, pratiche aperte. Arrivano prima che diventino un problema.',
			},
			{
				title: 'Caricamento per conto del cliente',
				text: 'Con delega ampia puoi caricare tu i documenti. Resta registrato che l’operazione l’hai fatta tu, per quel cliente, in quel momento.',
			},
		],
	},

	boundaries: {
		title: 'Quello che Coverly non fa, e non farà',
		lead: 'Il perimetro vale anche verso di te: è la ragione per cui Coverly può stare accanto al tuo lavoro senza entrarci dentro.',
		items: [
			'Non intermedia contratti e non incassa premi.',
			'Non confronta prodotti di mercato e non instrada offerte ai tuoi clienti.',
			'Non dà consulenza al tuo cliente: mostra che cosa dicono i suoi documenti.',
			'Non contatta i tuoi clienti per proprio conto.',
			'Non ti mostra clienti o polizze per cui non hai una delega attiva.',
		],
	},

	access: {
		title: 'Come si ottiene un accesso broker',
		lead: 'Il profilo broker non si attiva da solo: viene abilitato da Coverly, perché apre la possibilità di invitare clienti e di ricevere deleghe.',
		steps: [
			'Crea un account su Coverly con il tuo indirizzo email professionale.',
			'Dalla sezione di supporto dell’applicazione, richiedi l’attivazione del profilo broker.',
			'Una volta abilitato, trovi il portale broker al tuo accesso successivo.',
		],
		note: 'Su questo sito non trovi moduli di contatto: tutto quello che serve si fa dentro l’applicazione, dove sappiamo già chi sei.',
	},

	finalCta: {
		title: 'Guarda il portale broker',
		lead: 'Se hai già un accesso, entra. Se non ce l’hai ancora, crea l’account e richiedi l’attivazione dall’applicazione.',
		primary: 'Accedi al portale broker',
		secondary: 'Vedi i prezzi',
	},
};
