import type { LegalContent } from '../types';
import { LEGAL_UPDATED } from '../../data/site';

/**
 * Italian legal pages. Italian is the binding version, the other three carry a note saying so.
 *
 * Two rules were applied while writing these:
 *   1. never state something the site does not actually do. The site sets no cookies, runs no
 *      analytics and has no form, so the documents say exactly that and nothing more;
 *   2. never hide what it does do. The site is served by a hosting provider that writes the
 *      visitor's IP address into its own server logs, and the privacy page says so.
 *
 * Company identity is templated from src/data/site.ts. Everything still marked as a
 * placeholder there shows up here as a placeholder (docs/09-legal.md).
 *
 * These are standard, honest texts, not legal advice. Have them reviewed by a Swiss lawyer
 * before the site goes public.
 */
export const legal: LegalContent = {
	legalNotice: {
		meta: {
			title: 'Note legali',
			description:
				'Identificazione della società che gestisce Coverly e il sito www.wearecoverly.com.',
			heading: 'Note legali',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{
				kind: 'note',
				text: 'La società è in corso di costituzione. I dati societari indicati di seguito sono provvisori e verranno completati con l’iscrizione al registro di commercio.',
			},
			{ kind: 'h2', text: 'Responsabile del sito' },
			{
				kind: 'dl',
				items: [
					{ term: 'Denominazione', value: '{{legalName}}' },
					{ term: 'Indirizzo', value: '{{street}}, {{postalCode}} {{city}}, {{country}}' },
					{ term: 'Numero d’identificazione (IDI)', value: '{{uid}}' },
					{ term: 'Registro di commercio', value: '{{registerEntry}}' },
					{ term: 'IVA', value: '{{vat}}' },
				],
			},
			{ kind: 'h2', text: 'Contatti' },
			{
				kind: 'p',
				text: 'Questo sito non contiene moduli di contatto, indirizzi di posta elettronica o numeri di telefono: è una scelta, non una dimenticanza. Le richieste degli utenti passano dalla sezione di supporto all’interno dell’applicazione Coverly, dove l’utente è già identificato e la richiesta può essere gestita in modo tracciabile.',
			},
			{
				kind: 'note',
				text: 'Segnaposto: l’indirizzo di contatto formale della società verrà pubblicato in questa sezione al momento della costituzione.',
			},
			{ kind: 'h2', text: 'Attività' },
			{
				kind: 'p',
				text: 'Coverly è un servizio informatico per la gestione documentale di polizze assicurative e per la consultazione dei propri documenti tramite un assistente automatico.',
			},
			{
				kind: 'p',
				text: 'Coverly non è una compagnia assicurativa, non è un intermediario assicurativo, non è un comparatore e non fornisce consulenza assicurativa. Non intermedia contratti, non incassa premi e non instrada offerte.',
			},
			{ kind: 'h2', text: 'Proprietà intellettuale' },
			{
				kind: 'p',
				text: 'Il nome Coverly, il logo, i testi, la grafica e il codice di questo sito sono protetti dal diritto d’autore e dal diritto dei marchi. Ogni riproduzione, totale o parziale, richiede un’autorizzazione scritta, salvo le eccezioni previste dalla legge.',
			},
			{ kind: 'h2', text: 'Responsabilità' },
			{
				kind: 'p',
				text: 'I contenuti di questo sito hanno finalità informativa e descrivono il servizio in modo generale. Non costituiscono un’offerta contrattuale né una consulenza di alcun tipo. Pur curando l’accuratezza delle informazioni, non è possibile garantirne la completezza o l’attualità permanente.',
			},
			{
				kind: 'p',
				text: 'Questo sito rimanda all’applicazione Coverly, ospitata su un dominio distinto. Le condizioni e l’informativa applicabili all’uso dell’applicazione sono quelle pubblicate al suo interno.',
			},
			{ kind: 'h2', text: 'Diritto applicabile' },
			{
				kind: 'p',
				text: 'L’uso di questo sito è regolato dal diritto svizzero. Il foro competente è quello della sede della società, fatto salvo un foro imperativo previsto dalla legge.',
			},
		],
	},

	privacy: {
		meta: {
			title: 'Informativa sulla privacy del sito',
			description:
				'Come tratta i dati il sito www.wearecoverly.com: nessun cookie, nessuno strumento di analisi, nessun modulo. Cosa registra il fornitore di hosting e quali diritti hai.',
			heading: 'Informativa sulla privacy',
			intro:
				'Questa informativa riguarda il sito vetrina www.wearecoverly.com. L’applicazione Coverly, che si trova su un indirizzo distinto, ha una propria informativa: il trattamento dei documenti assicurativi è descritto lì.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: '1. Titolare del trattamento' },
			{
				kind: 'dl',
				items: [
					{ term: 'Titolare', value: '{{legalName}}' },
					{ term: 'Indirizzo', value: '{{street}}, {{postalCode}} {{city}}, {{country}}' },
				],
			},
			{
				kind: 'note',
				text: 'Segnaposto: i dati del titolare verranno completati con la costituzione della società. Il canale per esercitare i propri diritti è indicato al punto 7.',
			},
			{ kind: 'h2', text: '2. Che cosa questo sito non fa' },
			{
				kind: 'p',
				text: 'Per capire il resto dell’informativa conviene partire da qui. Questo sito è composto da pagine statiche e:',
			},
			{
				kind: 'ul',
				items: [
					'non utilizza cookie e non scrive nulla nella memoria del tuo browser;',
					'non utilizza strumenti di analisi, statistiche o misurazione del traffico;',
					'non contiene moduli di contatto, iscrizioni o campi di alcun tipo;',
					'non carica caratteri, immagini, script o contenuti da servizi di terze parti;',
					'non utilizza pixel di tracciamento, strumenti pubblicitari o profilazione.',
				],
			},
			{
				kind: 'p',
				text: 'Per questa ragione non trovi un banner di consenso: non c’è nulla da consentire.',
			},
			{ kind: 'h2', text: '3. Dati trattati dal fornitore di hosting' },
			{
				kind: 'p',
				text: 'Come ogni server web, l’infrastruttura che consegna queste pagine registra automaticamente alcune informazioni tecniche a ogni richiesta. Si tratta di:',
			},
			{
				kind: 'ul',
				items: [
					'indirizzo IP del dispositivo che effettua la richiesta;',
					'data e ora della richiesta;',
					'pagina o file richiesto;',
					'tipo e versione del browser e del sistema operativo (user agent);',
					'eventuale pagina di provenienza (referrer).',
				],
			},
			{
				kind: 'p',
				text: 'Questi dati sono necessari per consegnare le pagine, garantire la sicurezza dell’infrastruttura e prevenire abusi. Non vengono da noi utilizzati per analisi, non vengono incrociati con altre informazioni e non permettono di risalire alla tua identità.',
			},
			{ kind: 'h3', text: 'Fornitore e localizzazione' },
			{
				kind: 'p',
				text: 'Il sito è ospitato su GitHub Pages, servizio di GitHub, Inc. (Stati Uniti). I log tecnici sopra descritti sono trattati dal fornitore secondo la propria informativa e possono comportare un trasferimento all’estero, coperto dalle garanzie contrattuali e dai meccanismi di trasferimento previsti dal fornitore stesso.',
			},
			{
				kind: 'note',
				text: 'Attenzione a non confondere due cose diverse: i documenti assicurativi caricati nell’applicazione Coverly sono ospitati su infrastruttura in Svizzera. Questa sezione riguarda esclusivamente i log tecnici del sito vetrina.',
			},
			{ kind: 'h2', text: '4. Base legale e finalità' },
			{
				kind: 'p',
				text: 'Il trattamento dei log tecnici si fonda sull’interesse legittimo a erogare il sito in modo funzionante e sicuro, ai sensi della Legge federale svizzera sulla protezione dei dati (LPD) e, quando applicabile, del Regolamento europeo (GDPR). Non viene effettuato alcun trattamento per finalità di marketing.',
			},
			{ kind: 'h2', text: '5. Conservazione' },
			{
				kind: 'p',
				text: 'I log tecnici sono conservati dal fornitore di hosting per il tempo necessario alle finalità di sicurezza e diagnostica, secondo le sue politiche di conservazione. Noi non ne conserviamo copie e non ne estraiamo statistiche.',
			},
			{ kind: 'h2', text: '6. Comunicazione a terzi' },
			{
				kind: 'p',
				text: 'Non comunichiamo, vendiamo o cediamo dati raccolti tramite questo sito. L’unico soggetto coinvolto è il fornitore di hosting, nella misura tecnica descritta al punto 3.',
			},
			{ kind: 'h2', text: '7. I tuoi diritti' },
			{
				kind: 'p',
				text: 'La legge ti riconosce il diritto di accedere ai dati che ti riguardano, di farli rettificare o cancellare, di opporti al trattamento e, nei casi previsti, di ottenerne la portabilità.',
			},
			{
				kind: 'p',
				text: 'Poiché questo sito non raccoglie dati che permettano di identificarti, in pratica non esistono dati nostri su cui esercitare tali diritti a partire dalla sola visita. Se hai un account Coverly, puoi esercitare i tuoi diritti dalla sezione di supporto all’interno dell’applicazione.',
			},
			{
				kind: 'p',
				text: 'Hai inoltre il diritto di rivolgerti all’Incaricato federale della protezione dei dati e della trasparenza (IFPDT) o, se ti trovi nell’Unione europea, all’autorità di controllo del tuo Paese.',
			},
			{ kind: 'h2', text: '8. Collegamenti esterni' },
			{
				kind: 'p',
				text: 'Le pagine contengono collegamenti all’applicazione Coverly, ospitata su un dominio distinto. Da quel momento si applicano l’informativa e le condizioni pubblicate nell’applicazione, che comprendono la gestione dell’autenticazione e dei documenti caricati.',
			},
			{ kind: 'h2', text: '9. Modifiche' },
			{
				kind: 'p',
				text: 'Questa informativa può essere aggiornata quando cambia il funzionamento del sito. La data dell’ultimo aggiornamento è indicata in cima alla pagina. Se un giorno introdurremo strumenti che raccolgono dati, questa pagina lo dirà prima che accada.',
			},
		],
	},

	cookies: {
		meta: {
			title: 'Cookie',
			description:
				'Il sito www.wearecoverly.com non utilizza cookie, non traccia le visite e non richiede alcun consenso. Spiegazione completa.',
			heading: 'Cookie',
			intro: 'La versione breve: questo sito non usa cookie. Ecco la versione lunga.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: 'Che cos’è un cookie' },
			{
				kind: 'p',
				text: 'Un cookie è un piccolo file che un sito salva nel tuo browser per riconoscerti alla visita successiva. Viene usato per tenere una sessione aperta, ricordare preferenze oppure, molto più spesso, per misurare e profilare il comportamento di chi naviga.',
			},
			{ kind: 'h2', text: 'Che cosa fa questo sito' },
			{
				kind: 'p',
				text: 'Niente di tutto questo. Il sito è composto da pagine statiche e non salva nulla sul tuo dispositivo:',
			},
			{
				kind: 'ul',
				items: [
					'nessun cookie, né tecnico né di terze parti;',
					'nessun uso di archiviazione locale del browser (local storage, session storage, IndexedDB);',
					'nessuno strumento di analisi o di misurazione del traffico;',
					'nessun pixel, tag o script pubblicitario;',
					'nessun contenuto caricato da domini esterni: anche i caratteri tipografici sono serviti da qui.',
				],
			},
			{
				kind: 'p',
				text: 'La lingua che stai leggendo non è memorizzata da nessuna parte: è contenuta nell’indirizzo della pagina. Cambiando lingua cambi indirizzo, e questo è tutto.',
			},
			{ kind: 'h2', text: 'Perché non c’è un banner' },
			{
				kind: 'p',
				text: 'Il banner di consenso serve a raccogliere un’autorizzazione per strumenti che raccolgono dati. Qui non ce ne sono, quindi non c’è nulla da autorizzare. Aggiungere un banner inutile sarebbe solo un fastidio in più.',
			},
			{ kind: 'h2', text: 'Log del server, che sono un’altra cosa' },
			{
				kind: 'p',
				text: 'I cookie non vanno confusi con i registri tecnici del server. Come ogni sito, l’infrastruttura che consegna queste pagine annota le richieste ricevute (indirizzo IP, data, pagina richiesta). Non è un cookie e non richiede consenso, ma è giusto saperlo: la pagina sulla privacy lo descrive in dettaglio.',
			},
			{ kind: 'h2', text: 'E l’applicazione Coverly?' },
			{
				kind: 'p',
				text: 'L’applicazione è un’altra cosa rispetto a questo sito. Per funzionare deve tenerti autenticato, quindi utilizza strumenti tecnici necessari a mantenere la sessione. Trovi tutto descritto nell’informativa pubblicata all’interno dell’applicazione.',
			},
			{ kind: 'h2', text: 'Se un giorno cambierà' },
			{
				kind: 'p',
				text: 'Se in futuro introdurremo uno strumento che raccoglie dati, aggiorneremo questa pagina prima di attivarlo e, dove la legge lo richiede, chiederemo il tuo consenso.',
			},
		],
	},

	terms: {
		meta: {
			title: 'Condizioni di utilizzo del sito',
			description:
				'Condizioni che regolano l’uso del sito www.wearecoverly.com: contenuti informativi, proprietà intellettuale, esclusione di garanzia, diritto svizzero.',
			heading: 'Condizioni di utilizzo del sito',
			intro:
				'Queste condizioni regolano l’uso di questo sito vetrina. L’uso dell’applicazione Coverly e l’eventuale abbonamento sono regolati dalle condizioni generali del servizio, pubblicate nell’applicazione.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: '1. Ambito' },
			{
				kind: 'p',
				text: 'Navigando su www.wearecoverly.com accetti queste condizioni. Se non le condividi, ti invitiamo a non utilizzare il sito.',
			},
			{
				kind: 'p',
				text: 'Il sito è gestito da {{legalName}}, {{street}}, {{postalCode}} {{city}}, {{country}}.',
			},
			{ kind: 'h2', text: '2. Natura dei contenuti' },
			{
				kind: 'p',
				text: 'I contenuti pubblicati descrivono il servizio Coverly a scopo informativo. Non costituiscono un’offerta contrattuale vincolante, una consulenza assicurativa, finanziaria, fiscale o legale, né una raccomandazione all’acquisto di un prodotto assicurativo.',
			},
			{
				kind: 'p',
				text: 'Coverly non è una compagnia assicurativa, non è un intermediario assicurativo e non è un comparatore. Gli esempi di risposta mostrati sul sito sono illustrativi e non descrivono la copertura di un contratto reale.',
			},
			{ kind: 'h2', text: '3. Prezzi indicati' },
			{
				kind: 'p',
				text: 'I prezzi pubblicati sono espressi in franchi svizzeri e si riferiscono alle condizioni in vigore al momento della pubblicazione. Le condizioni economiche vincolanti sono quelle accettate nell’applicazione al momento della sottoscrizione.',
			},
			{ kind: 'h2', text: '4. Proprietà intellettuale' },
			{
				kind: 'p',
				text: 'Il nome Coverly, il logo, i testi, la grafica, la struttura e il codice del sito sono protetti. È consentito consultare le pagine e condividerne il collegamento. Non è consentito riprodurre, adattare o riutilizzare i contenuti per finalità commerciali senza autorizzazione scritta.',
			},
			{ kind: 'h2', text: '5. Disponibilità e responsabilità' },
			{
				kind: 'p',
				text: 'Il sito è messo a disposizione così com’è. Non garantiamo che sia sempre disponibile, privo di errori o aggiornato in ogni sua parte. Nei limiti consentiti dalla legge, è esclusa ogni responsabilità per danni derivanti dall’uso o dall’impossibilità di usare il sito.',
			},
			{ kind: 'h2', text: '6. Collegamenti verso altri siti' },
			{
				kind: 'p',
				text: 'Il sito rimanda all’applicazione Coverly e può rimandare ad altre risorse. Non rispondiamo dei contenuti di siti di terzi né delle loro pratiche in materia di dati.',
			},
			{ kind: 'h2', text: '7. Uso corretto' },
			{
				kind: 'p',
				text: 'Non è consentito tentare di compromettere il funzionamento o la sicurezza del sito, né utilizzarlo per finalità illecite o per estrarne contenuti in modo massivo a fini commerciali.',
			},
			{ kind: 'h2', text: '8. Modifiche' },
			{
				kind: 'p',
				text: 'Queste condizioni possono essere modificate. La versione applicabile è quella pubblicata su questa pagina al momento della visita, con la data di aggiornamento indicata in alto.',
			},
			{ kind: 'h2', text: '9. Diritto applicabile e foro' },
			{
				kind: 'p',
				text: 'Si applica il diritto svizzero, con esclusione delle norme di conflitto. Il foro competente è quello della sede della società, salvo foro imperativo previsto dalla legge.',
			},
		],
	},

	accessibility: {
		meta: {
			title: 'Dichiarazione di accessibilità',
			description:
				'Il sito www.wearecoverly.com è progettato secondo le linee guida WCAG 2.2 livello AA: contrasto verificato, navigazione da tastiera, nessun contenuto dipendente da JavaScript.',
			heading: 'Dichiarazione di accessibilità',
			intro:
				'Un sito che parla di documenti difficili da leggere non può essere a sua volta difficile da leggere. Questa pagina dice a che punto siamo, con precisione.',
		},
		updated: LEGAL_UPDATED,
		blocks: [
			{ kind: 'h2', text: 'Impegno' },
			{
				kind: 'p',
				text: 'Progettiamo questo sito perché sia utilizzabile dal maggior numero possibile di persone, comprese quelle che navigano solo da tastiera, che usano uno screen reader, che ingrandiscono la pagina o che preferiscono ridurre le animazioni.',
			},
			{ kind: 'h2', text: 'Standard di riferimento' },
			{
				kind: 'p',
				text: 'Il sito è realizzato e verificato secondo le Web Content Accessibility Guidelines (WCAG) 2.2, livello AA. In Svizzera l’obbligo formale di conformità riguarda gli enti pubblici: per noi si tratta di una scelta volontaria, non di un adempimento.',
			},
			{ kind: 'h2', text: 'Che cosa abbiamo fatto' },
			{
				kind: 'ul',
				items: [
					'Struttura semantica: intestazioni in ordine gerarchico, un solo titolo di primo livello per pagina, regioni di pagina identificate.',
					'Navigazione completa da tastiera, con indicatore di focus sempre visibile e mai rimosso.',
					'Collegamento per saltare direttamente al contenuto principale.',
					'Contrasto dei colori verificato: il testo raggiunge almeno 4.5:1 e gli elementi di interfaccia almeno 3:1, in modalità chiara e scura.',
					'Nessuna informazione affidata al solo colore.',
					'Testo ridimensionabile fino al 200 per cento senza perdita di contenuto e senza scorrimento orizzontale.',
					'Layout utilizzabile a partire da 320 pixel di larghezza.',
					'Rispetto della preferenza di sistema per la riduzione delle animazioni.',
					'Lingua della pagina dichiarata correttamente, per ognuna delle quattro versioni linguistiche.',
					'Nessun contenuto che dipende da JavaScript: il sito funziona anche con gli script disattivati, perché non ne usa.',
				],
			},
			{ kind: 'h2', text: 'Limiti noti' },
			{
				kind: 'p',
				text: 'Siamo onesti su due punti:',
			},
			{
				kind: 'ul',
				items: [
					'la verifica è stata condotta internamente, con controlli manuali e strumenti automatici. Non è ancora stata svolta una valutazione indipendente da parte di terzi;',
					'le versioni in tedesco, francese e inglese sono traduzioni della versione italiana: possono contenere formulazioni meno naturali della lingua originale.',
				],
			},
			{ kind: 'h2', text: 'Segnalazioni' },
			{
				kind: 'p',
				text: 'Se incontri una barriera, vogliamo saperlo. Questo sito non contiene moduli di contatto: le segnalazioni si inviano dalla sezione di supporto all’interno dell’applicazione Coverly, indicando la pagina, il browser e la tecnologia assistiva utilizzata.',
			},
			{ kind: 'h2', text: 'Riesame' },
			{
				kind: 'p',
				text: 'Questa dichiarazione viene rivista a ogni modifica rilevante del sito, e comunque almeno una volta all’anno.',
			},
		],
	},
};
