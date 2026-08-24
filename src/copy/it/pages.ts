import type { FaqContent, PricingContent, SecurityContent } from '../types';

/** Italian pricing page. Figures come from src/data/site.ts, never retyped in the copy. */
export const pricing: PricingContent = {
	meta: {
		title: 'Prezzi di Coverly, CHF 99 all’anno o gratis con il tuo broker',
		description:
			'Cliente diretto CHF 99 all’anno. Cliente tramite broker: gratuito. Broker: CHF 2 all’anno per cliente gestito, senza quota fissa. Prezzi in franchi, fatturazione annuale.',
		heading: 'Prezzi',
		intro:
			'Tre situazioni, tre prezzi, tutti dichiarati. In franchi svizzeri e con fatturazione annuale.',
	},

	plans: [
		{
			name: 'Con il tuo broker',
			audience: 'Se il tuo broker ti offre Coverly',
			price: '0',
			period: 'per te',
			priceNote: 'Il costo è a carico del broker',
			description:
				'Ricevi l’invito dal tuo broker e accedi a Coverly come parte del servizio che già ti offre.',
			features: [
				'Tutte le funzioni per il cliente',
				'Polizze illimitate, compagnie illimitate',
				'Assistente AI con citazione delle clausole',
				'Avvisi di scadenza',
				'Decidi tu che cosa delegare al broker, e puoi revocare',
			],
			cta: 'Accedi con il tuo invito',
		},
		{
			name: 'Cliente diretto',
			audience: 'Se vuoi usare Coverly per conto tuo',
			price: '99',
			period: 'all’anno',
			priceNote: 'IVA esclusa, se dovuta',
			description:
				'Non hai un broker, o preferisci l’autonomia. Abbonamento annuale, nessun costo di attivazione.',
			features: [
				'Tutte le funzioni per il cliente',
				'Polizze illimitate, compagnie illimitate',
				'Assistente AI con citazione delle clausole',
				'Avvisi di scadenza e termini di disdetta',
				'Guida passo per passo all’annuncio di sinistro',
				'Puoi comunque collegare un broker in seguito',
			],
			cta: 'Inizia ora',
			highlighted: true,
		},
		{
			name: 'Broker',
			audience: 'Se distribuisci Coverly ai tuoi clienti',
			price: '2',
			period: 'per cliente, all’anno',
			priceNote: 'Si conta un cliente per ogni delega attiva',
			description:
				'Nessuna quota fissa e nessun minimo. Il costo cresce solo con i clienti che gestisci davvero.',
			features: [
				'Portale broker con vista di portafoglio',
				'Inviti ai clienti e gestione delle deleghe',
				'Caricamento per conto del cliente, con delega ampia',
				'Avvisi su scadenze e pratiche aperte',
				'I tuoi clienti non pagano nulla',
			],
			cta: 'Accedi al portale broker',
		},
	],

	included: {
		title: 'In tutti i piani',
		lead: 'Non ci sono funzioni di sicurezza riservate ai piani superiori: le garanzie sono le stesse per tutti.',
		items: [
			'Dati e documenti ospitati in Svizzera',
			'Risposte generate solo dai tuoi documenti, con citazione della clausola',
			'Separazione dei dati verificata sul server, polizza per polizza',
			'Registro degli accessi e delle operazioni',
			'Interfaccia in italiano, tedesco, francese e inglese',
			'Caricamento da foto, scansione o PDF',
		],
	},

	notes: {
		title: 'Condizioni economiche',
		items: [
			'Tutti i prezzi sono in franchi svizzeri (CHF).',
			'La fatturazione è annuale, sia per il cliente diretto sia per il broker.',
			'Per il broker si conta un cliente per ogni delega attiva. Il conteggio segue le deleghe realmente in essere.',
			'Un cliente servito tramite broker non ha alcun rapporto di pagamento con Coverly.',
			'I pagamenti sono gestiti da Stripe. Coverly non conserva i dati della tua carta.',
			'L’IVA svizzera viene applicata dove dovuta.',
		],
	},

	faq: {
		title: 'Domande sui prezzi',
		items: [
			{
				question: 'Se arrivo tramite un broker, pago qualcosa?',
				answer: [
					'No. Il cliente servito da un broker non paga nulla a Coverly: il costo è a carico del broker, come parte del servizio che ti offre.',
				],
			},
			{
				question: 'Che cosa succede se il mio broker smette di usare Coverly?',
				answer: [
					'Le tue polizze restano tue. Puoi passare a un abbonamento diretto e continuare a usarle, oppure delegarle a un altro broker.',
				],
			},
			{
				question: 'Come viene contato un cliente gestito?',
				answer: [
					'Un cliente è contato quando ha una delega attiva verso di te. Se la delega viene revocata, quel cliente non è più contato.',
				],
			},
			{
				question: 'Ci sono costi di attivazione o minimi?',
				answer: [
					'No. Non c’è quota fissa per il broker, non c’è costo di attivazione e non c’è un numero minimo di clienti.',
				],
			},
		],
	},

	finalCta: {
		title: 'Pronto a iniziare?',
		lead: 'Basta una polizza per capire se Coverly ti serve.',
		primary: 'Inizia ora',
	},
};

/** Italian security and privacy page. Product level, not the legal privacy notice. */
export const security: SecurityContent = {
	meta: {
		title: 'Sicurezza e privacy di Coverly, dati in Svizzera',
		description:
			'Documenti ospitati in Svizzera, accesso autorizzato polizza per polizza, deleghe revocabili, registro degli accessi. Come Coverly protegge i tuoi documenti assicurativi.',
		heading: 'Sicurezza e privacy',
		intro:
			'Coverly custodisce documenti che raccontano molto di una persona. Questa pagina spiega, senza giri di parole, come sono protetti e chi può vederli.',
	},

	pillars: [
		{
			title: 'Solo i tuoi documenti',
			text: 'L’assistente risponde esclusivamente a partire dai documenti che tu (o un broker che hai autorizzato) avete caricato. Se l’informazione lì non c’è, te lo dice.',
		},
		{
			title: 'Autorizzazione per singola polizza',
			text: 'Ogni richiesta viene valutata sul server chiedendosi se chi la fa ha un diritto attivo su quella specifica polizza. Non su quel cliente: su quella polizza.',
		},
		{
			title: 'Dati in Svizzera',
			text: 'Documenti e dati risiedono su infrastruttura in territorio svizzero, nella regione Switzerland North.',
		},
		{
			title: 'Ogni accesso lascia traccia',
			text: 'Le modifiche e gli accessi ai dati vengono registrati, distinguendo le tue azioni da quelle compiute da un broker per tuo conto.',
		},
	],

	delegation: {
		title: 'Chi può vedere le tue polizze',
		lead: 'La risposta breve: tu, e solo i broker a cui hai dato una delega attiva su quella polizza.',
		items: [
			{
				title: 'La delega la concedi tu',
				text: 'Un broker non ottiene accesso perché è un broker. Lo ottiene perché tu lo autorizzi, con un’azione esplicita, dopo un invito legato alla vostra specifica relazione.',
			},
			{
				title: 'Puoi scegliere il perimetro',
				text: 'Una sola polizza, oppure tutte le tue polizze presenti e future. Puoi lavorare con più broker contemporaneamente, ciascuno con un perimetro diverso.',
			},
			{
				title: 'Puoi revocare quando vuoi',
				text: 'La revoca è immediata e riguarda solo quella delega. Le altre restano valide.',
			},
			{
				title: 'Che cosa succede dopo la revoca',
				text: 'Il broker resta in possesso dei documenti che ha ricevuto mentre la delega era attiva, esattamente come accade oggi con i documenti cartacei che già detiene. Non vede le polizze che aggiungi dopo.',
			},
		],
	},

	data: {
		title: 'Dove stanno i dati',
		lead: 'Nessuna ambiguità sulla localizzazione: è una richiesta ricorrente del mercato svizzero, e la risposta è una sola.',
		items: [
			{
				title: 'Infrastruttura svizzera',
				text: 'I servizi che trattano documenti e dati sono ospitati nella regione svizzera del fornitore cloud (Azure Switzerland North).',
			},
			{
				title: 'Documenti conservati, non dispersi',
				text: 'I file caricati vengono conservati in un archivio dedicato, accessibile solo dai servizi dell’applicazione e solo dopo il controllo di autorizzazione.',
			},
			{
				title: 'Nessuna vendita di dati',
				text: 'I tuoi documenti servono a rispondere a te. Non vengono ceduti, non alimentano profilazioni pubblicitarie e non sono un prodotto.',
			},
		],
	},

	ai: {
		title: 'Come lavora l’assistente',
		lead: 'La parte più delicata: che cosa fa esattamente l’AI quando fai una domanda.',
		items: [
			{
				title: 'Cerca prima nel perimetro autorizzato',
				text: 'La ricerca parte già limitata ai documenti che chi domanda ha il diritto di leggere. Il filtro viene applicato prima, non dopo.',
			},
			{
				title: 'Cita il documento e la clausola',
				text: 'Ogni risposta indica da quale documento arriva e, dove esiste, l’articolo specifico. La citazione riporta il testo come è scritto nella tua polizza.',
			},
			{
				title: 'Dice quando non sa',
				text: 'Se nei tuoi documenti l’informazione non c’è, la risposta lo dichiara. Non viene colmata con conoscenze generali.',
			},
			{
				title: 'Informazione, non consulenza',
				text: 'Ogni risposta porta con sé questo avvertimento. Coverly ti mostra che cosa dicono i tuoi contratti, non che cosa dovresti fare.',
			},
		],
	},

	site: {
		title: 'E questo sito?',
		lead: 'Questa pagina che stai leggendo è un sito statico, e si comporta di conseguenza.',
		items: [
			'Non usa cookie e non scrive nulla sul tuo dispositivo.',
			'Non usa strumenti di analisi e non traccia le visite.',
			'Non carica contenuti da servizi esterni: caratteri, immagini e stili arrivano solo da qui.',
			'Non contiene moduli: non c’è nulla che tu possa inviarci da questa pagina.',
			'Come ogni sito, il fornitore che lo ospita registra le richieste nei propri log tecnici. La pagina sulla privacy spiega esattamente quali dati e perché.',
		],
	},

	finalCta: {
		title: 'Vuoi vedere come funziona?',
		lead: 'Puoi iniziare con una sola polizza e valutare con i tuoi documenti.',
		primary: 'Inizia ora',
	},
};

/** Italian FAQ page. Also the source of the FAQPage structured data (docs/08-seo.md). */
export const faq: FaqContent = {
	meta: {
		title: 'Domande frequenti su Coverly',
		description:
			'Come funziona Coverly, chi vede i tuoi documenti, come si delega un broker, quanto costa, in che lingue risponde l’assistente. Le risposte, in breve.',
		heading: 'Domande frequenti',
		intro:
			'Se una domanda manca, probabilmente è perché non abbiamo ancora una risposta onesta da darti. Le aggiungiamo man mano.',
	},

	groups: [
		{
			title: 'Il prodotto',
			items: [
				{
					question: 'Che cosa fa esattamente Coverly?',
					answer: [
						'Coverly conserva le tue polizze assicurative e le loro condizioni generali, le classifica automaticamente e ti permette di fare domande in linguaggio naturale sulle tue coperture.',
						'La risposta arriva in lingua semplice e indica sempre il documento, e dove possibile la clausola, da cui è stata tratta.',
					],
				},
				{
					question: 'Coverly mi dice quale assicurazione conviene?',
					answer: [
						'No, e non è una limitazione tecnica: è una scelta. Coverly non confronta prodotti di mercato, non instrada offerte e non dà consulenza assicurativa. Ti mostra che cosa prevedono i contratti che hai già.',
					],
				},
				{
					question: 'Che documenti posso caricare?',
					answer: [
						'Polizze e condizioni generali in PDF, oppure una foto o una scansione (JPG, PNG). Se un documento è troppo rovinato per essere letto in modo affidabile, Coverly te lo dice e ti chiede di ricaricarlo, invece di restituirti dati sbagliati.',
					],
				},
				{
					question: 'Devo compilare dei moduli con i dati della polizza?',
					answer: [
						'No. Compagnia, numero di polizza, date di validità, premio e franchigia vengono estratti dal documento. A te resta la conferma.',
					],
				},
				{
					question: 'Serve installare un’applicazione?',
					answer: [
						'No. Coverly funziona nel browser, sul telefono e sul computer, e può essere aggiunto alla schermata iniziale come una normale app. Non c’è un’app da scaricare da uno store.',
					],
				},
			],
		},
		{
			title: 'L’assistente AI',
			items: [
				{
					question: 'Da dove prende le risposte?',
					answer: [
						'Solo dai documenti caricati nel tuo spazio. Non da internet, non da conoscenze generali sul mercato assicurativo, non dai documenti di altri utenti.',
					],
				},
				{
					question: 'E se la risposta nei miei documenti non c’è?',
					answer: [
						'Te lo dice esplicitamente. È il comportamento corretto: una risposta inventata su una copertura assicurativa può costare molto più di un “questa informazione non è nei tuoi documenti”.',
					],
				},
				{
					question: 'L’AI può sbagliare?',
					answer: [
						'Sì, come qualsiasi sistema automatico. Per questo ogni risposta porta con sé la fonte: puoi verificarla in un secondo. E ogni risposta ricorda che si tratta di informazione basata sui tuoi documenti, non di consulenza.',
					],
				},
				{
					question: 'Posso fare una domanda in una lingua diversa da quella della polizza?',
					answer: [
						'Sì. Puoi chiedere in italiano anche se la polizza è in tedesco. La citazione ti viene però mostrata nella lingua originale del documento, perché quello che conta è come è scritta la tua polizza, non una traduzione.',
					],
				},
			],
		},
		{
			title: 'Documenti, privacy, accessi',
			items: [
				{
					question: 'Chi può vedere i miei documenti?',
					answer: [
						'Tu, e i broker a cui hai concesso una delega attiva. Nessun altro utente di Coverly può raggiungere le tue polizze, per nessuna via.',
					],
				},
				{
					question: 'Dove sono conservati i dati?',
					answer: [
						'Su infrastruttura in territorio svizzero, nella regione Switzerland North del fornitore cloud.',
					],
				},
				{
					question: 'Posso cancellare i miei documenti?',
					answer: [
						'Sì, puoi rimuovere le polizze dal tuo spazio. Se un broker aveva una delega attiva quando il documento è stato condiviso, resta valido quanto descritto nella pagina sulla sicurezza a proposito della revoca.',
					],
				},
			],
		},
		{
			title: 'Broker e deleghe',
			items: [
				{
					question: 'Che cos’è una delega?',
					answer: [
						'È l’autorizzazione con cui tu permetti a un broker di accedere alle tue polizze, e in certi casi di caricarne per tuo conto. Può riguardare una sola polizza o tutte, e si revoca quando vuoi.',
					],
				},
				{
					question: 'Posso lavorare con più broker?',
					answer: [
						'Sì. Puoi avere più deleghe attive contemporaneamente, ognuna con un perimetro diverso. Ogni broker vede solo la sua parte.',
					],
				},
				{
					question: 'Che cosa succede se revoco una delega?',
					answer: [
						'Il broker smette di vedere le polizze che aggiungi da quel momento in poi. Resta in possesso dei documenti ricevuti mentre la delega era attiva, come accade già oggi con i documenti che un broker detiene per il suo mandato.',
					],
				},
				{
					question: 'Sono un broker, come ottengo l’accesso al portale?',
					answer: [
						'Crea un account su Coverly con il tuo indirizzo professionale, poi richiedi l’attivazione del profilo broker dalla sezione di supporto dentro l’applicazione. Su questo sito non ci sono moduli di contatto.',
					],
				},
			],
		},
		{
			title: 'Prezzi e account',
			items: [
				{
					question: 'Quanto costa?',
					answer: [
						'Se arrivi tramite il tuo broker, per te è gratuito. Come cliente diretto sono CHF 99 all’anno. Per un broker sono CHF 2 all’anno per cliente gestito, senza quota fissa.',
					],
				},
				{
					question: 'Come si accede?',
					answer: [
						'Con il tuo indirizzo email e un codice monouso che ricevi via posta elettronica. Non c’è una password da ricordare.',
					],
				},
			],
		},
		{
			title: 'Questo sito',
			items: [
				{
					question: 'Perché non c’è un modulo di contatto?',
					answer: [
						'Per scelta. Questo sito non raccoglie dati di nessun tipo: nessun modulo, nessun cookie, nessuno strumento di analisi. Tutto quello che serve si fa dentro l’applicazione, dove sappiamo già chi sei.',
					],
				},
				{
					question: 'Il sito usa cookie?',
					answer: [
						'No. Non usiamo cookie, non usiamo strumenti di analisi e non carichiamo contenuti da servizi esterni. È il motivo per cui non vedi un banner di consenso.',
					],
				},
			],
		},
	],

	finalCta: {
		title: 'Il modo più veloce per capire è provare',
		lead: 'Carica una polizza e fai la prima domanda.',
		primary: 'Inizia ora',
	},
};
