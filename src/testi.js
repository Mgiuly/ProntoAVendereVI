// Testi fissi — SPEC-CLI §§ 2, 4.1, 4.3, 5, 6, 8. Non modificare senza OK di Marco:
// test/testi.test.mjs verifica che ogni testo compaia parola per parola nella SPEC.
export const TESTI = {
  titolo: 'Pronto a vendere? Check in 6 domande',
  sottotitolo: 'Sei risposte sì o no sui documenti e sulla situazione della casa, e sai subito che cosa manca, che cosa è a posto e chi risolve il resto',
  regola: 'Rispondi pensando ai documenti che hai davvero in mano. Se non sei sicuro di una risposta, rispondi «No»: è la risposta prudente, e il risultato ti dice che cosa manca e chi lo può risolvere.',
  domande: [
    { n: 1, nome: 'Atto di provenienza',
      domanda: "Hai l'atto di provenienza della casa (il rogito oppure, se l'hai ereditata, la successione con l'accettazione dell'eredità)?",
      rimedio: "Recupera il rogito dal notaio che lo ha stipulato o dall'archivio notarile. Se la casa arriva da un'eredità, servono la dichiarazione di successione registrata e la verifica, con il notaio, dell'accettazione dell'eredità e della sua trascrizione. Lo risolve il notaio, con l'aiuto dell'agenzia nella ricerca." },
    { n: 2, nome: 'Planimetria catastale',
      domanda: "La planimetria catastale corrisponde a com'è fatta la casa oggi (stanze, pareti, aperture)?",
      rimedio: 'Serve un tecnico abilitato che confronti planimetria e stato reale e, se la differenza è sistemabile, aggiorni il catasto. Al rogito il venditore dichiara la conformità dei dati catastali, quindi conviene chiarire la situazione prima. Se la differenza deriva da lavori fatti, va verificata anche la parte edilizia (domanda 5). Lo risolve un geometra o un tecnico abilitato.' },
    { n: 3, nome: 'APE',
      domanda: 'Hai un APE in corso di validità?',
      rimedio: "L'APE va fatto da un certificatore energetico abilitato, e i suoi indici vanno indicati già nell'annuncio di vendita. Vale al massimo dieci anni e va aggiornato se lavori successivi hanno cambiato la classe energetica. Di solito servono un sopralluogo breve e pochi giorni per il rilascio. Lo risolve il certificatore, che l'agenzia ti può indicare." },
    { n: 4, nome: 'Impianti',
      domanda: 'Per gli impianti hai le dichiarazioni di conformità, quando sono dovute per l\'epoca in cui gli impianti sono stati fatti o rifatti?',
      rimedio: "Cerca prima le dichiarazioni presso chi ha eseguito i lavori. Se non si trovano, un tecnico abilitato verifica l'impianto rispetto alle norme della sua epoca e ti dice quale strada è possibile nel tuo caso, senza dare per scontato né un adeguamento completo né un documento sostitutivo. Lo risolve il tecnico o l'impresa abilitata, con il notaio per la parte che va dichiarata in atto." },
    { n: 5, nome: 'Titoli edilizi',
      domanda: 'La casa e i lavori fatti nel tempo hanno i loro titoli edilizi (licenza o permesso di costruire, CILA, SCIA), oppure le sanatorie sono chiuse?',
      rimedio: "Serve un tecnico che controlli in Comune le pratiche della casa e verifichi se quanto è stato fatto è regolare o regolarizzabile, e anche se, per l'epoca e la zona di costruzione, un titolo non era dovuto. È un controllo da fare prima delle promesse di vendita, non dopo. Lo risolve un geometra o un tecnico abilitato, con l'agenzia." },
    { n: 6, nome: 'Ipoteche e inquilini',
      domanda: "Oltre al mutuo, la casa è libera da ipoteche, pignoramenti e inquilini, oppure hai i documenti che chiariscono la situazione (contratto di locazione, piano di cancellazione dell'ipoteca)?",
      rimedio: 'Serve una visura aggiornata e una verifica con il notaio su ipoteche, pignoramenti, vincoli e contratti in corso. Se c\'è un inquilino, vanno chiariti contratto, scadenza e condizioni prima di proporre la casa. Lo risolvono l\'agenzia e il notaio.' },
  ],
  schedaImpianti: "Gli impianti si valutano rispetto alle norme dell'epoca in cui sono stati realizzati o modificati. Per quelli realizzati o modificati dopo il 13 marzo 1990 serve la dichiarazione di conformità riferita ai lavori eseguiti. Se manca e l'impianto è stato eseguito prima del 27 marzo 2008, è possibile, dopo sopralluogo e accertamenti, la dichiarazione di rispondenza; per gli impianti più vecchi, anteriori al 1990, serve invece la verifica di un tecnico sui requisiti minimi di adeguatezza. Per gli impianti successivi al 27 marzo 2008 la dichiarazione di rispondenza non è ammessa. La mancanza delle dichiarazioni non blocca da sola la vendita: se esistono vanno consegnate all'acquirente, e la situazione va dichiarata e regolata in atto con il notaio. Eventuali adeguamenti alla norma attuale riguardano le parti nuove o modificate, oppure i casi di rischio specifico.",
  esiti: {
    verde: "Per quanto risulta dalle tue risposte, i punti essenziali sono a posto. Puoi passare alla valutazione con i documenti alla mano: la verifica sui documenti la fanno comunque l'agenzia e il notaio.",
    giallo: "Manca poco. Sotto trovi, per ogni punto aperto, che cosa serve e chi lo risolve: sono cose che si sistemano prima della vendita o insieme alla valutazione.",
    rosso: "Prima di proporre la casa vanno chiusi i punti sotto. Non è un giudizio sulla casa: è l'elenco, in ordine, delle cose da mettere a posto, con chi le risolve.",
  },
  priorita5: 'I titoli edilizi sono il punto che più spesso rallenta una vendita: il notaio e la banca dell\'acquirente li controllano. Chiudi questo controllo prima di promettere la casa o firmare proposte.',
  limiti: "Questo controllo è un orientamento pratico basato sulle tue risposte: non è una verifica legale e non sostituisce il controllo dei documenti. La verifica vera la fanno l'agenzia e il notaio sui documenti della tua casa, e un tecnico abilitato per la parte catastale, edilizia e degli impianti. Alcune situazioni particolari — donazioni, più proprietari, quote di proprietà, vincoli specifici — non entrano in queste sei domande e vanno viste sul caso concreto.",
  fonti: 'Le regole richiamate in questa pagina sono state verificate sulle norme vigenti alla data indicata nel file di progetto e vengono ricontrollate prima di ogni pubblicazione.',
};

// Testi di servizio scritti in S3 (non presenti nella SPEC): da approvare al riscontro.
export const SERVIZIO = {
  mancano: (k) => k === 6 ? 'Rispondi alle sei domande: il risultato compare quando hai risposto a tutte.'
    : (k === 1 ? 'Manca ancora una risposta' : 'Mancano ancora ' + k + ' risposte') + ': il risultato compare quando hai risposto a tutte e sei le domande.',
  etichettaPriorita: 'Da chiudere per primo',
  invito: {
    verde: 'Il passo successivo è la valutazione riservata: porta con te i documenti.',
    giallo: 'Il passo successivo è la valutazione riservata: porta con te i documenti, anche quelli dei punti ancora aperti.',
    'giallo-rafforzato': 'Parti dal controllo in Comune, prima degli altri punti, e porta i documenti alla valutazione riservata.',
    rosso: "Parti dal primo punto dell'elenco e porta i documenti alla valutazione riservata.",
  },
  bottone: 'Chiedi una valutazione riservata',
  whatsapp: 'Scrivici su WhatsApp',
  stampa: 'Stampa o salva il riepilogo',
};
