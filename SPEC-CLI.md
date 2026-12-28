# SPEC-CLI — Progetto 13 «Pronto a vendere? Check in 6 domande»

Specifica per la CLI Perplexity, scritta da Muse il 28 dicembre 2026.
Studio approvato da Marco il 28 dicembre 2026, nella forma completata
con: i testi riscritti da Marco per le domande 1, 2, 3, 5 e 6; la
domanda 4 corretta con le tre precisazioni di Marco verificate da
Muse su Normattiva (dichiarazione di rispondenza, impianti anteriori
al 1990, adeguamento limitato alle parti nuove o modificate); le due
micro-aggiunte di Muse approvate da Marco (validità e aggiornamento
dell'APE nel rimedio della domanda 3; verifica del titolo non dovuto
per epoca e zona nel rimedio della domanda 5); il giallo rafforzato
per la domanda 5; la tabella degli esiti con l'ordine di decisione
del § 4.2.
Cartella di lavoro: `13-pronto-a-vendere`.
Repository previsto: `Mgiuly/ProntoAVendereVI` (pubblico, nome da
confermare da Marco alla sosta S4, prima della pubblicazione).
File unico previsto: `pronto-a-vendere.html`, pubblicazione via
GitHack con hash completo del commit, solo dopo OK esplicito di
Marco.
Lingua del prodotto: **solo italiano**. Comunicazioni con Marco: in
italiano. Design: DESIGN-COMUNE.md v2 — sfondo #2C3E50, pannello
#0D1F31, risultati su foglio bianco, primario #0F766E, accento
#32D296, Montserrat/Open Sans, contenitore 960px, classe `embedded`
con postMessage `{source:'gb-calcolatore', type:'height', height}`.
Costruzione via CLI Perplexity sul Mac di Marco. Tetto crediti
proposto: 2.500 (PIANO-CREDITI.md da produrre in S1).
Specifica di Marco per tutte le utility: devono essere utili, non
troppo tecniche. Questa pagina ha sei soli input sì/no e risponde in
linguaggio piano; ogni tecnicismo inevitabile è spiegato in una riga.

## 1. Scopo e decisioni chiuse

### 1.1 La domanda

Lo strumento risponde, per un proprietario che sta pensando di
vendere casa a Vicenza e provincia, a una sola domanda: «Sono pronto
a vendere, dal punto di vista dei documenti e della situazione della
casa?». Sei domande sì/no producono un semaforo a tre esiti e, per
ogni risposta negativa, una riga che dice che cosa manca e chi lo
risolve. È lo strumento più semplice della serie: nessun calcolo
numerico, nessun dato personale, nessuna stima di valore.

### 1.2 Decisioni (studio approvato da Marco, non ridiscutere)

1. **Mai «via libera legale».** Il semaforo è un orientamento
   pratico sulle risposte dell'utente. La verifica vera la fanno
   l'agenzia e il notaio sui documenti. Questa frase è in pagina,
   nei limiti del § 6, e nessun testo può attenuarla.
2. **Nel dubbio, «No».** La regola è scritta sopra le domande: se
   l'utente non è sicuro di una risposta, risponde «No». È la
   risposta prudente e produce la riga di rimedio, che è il valore
   dello strumento.
3. **Tre esiti soli, nessun quarto colore.** Verde, giallo e rosso.
   Il giallo rafforzato della domanda 5 (§ 4.3) usa lo stesso giallo
   degli altri casi quasi pronti: lo distinguono il titolo,
   l'ordine dei rimedi e la chiusura, al massimo con un'etichetta di
   priorità sul rimedio della domanda 5.
4. **Il rosso è riservato ai blocchi veri.** Un «No» alla domanda 1
   o alla domanda 2 è rosso a prescindere dal totale, e lo è anche
   un totale di tre o meno «Sì». La domanda 4 da sola non è mai un
   blocco rosso; la domanda 5 da sola non è un blocco, ma alza il
   giallo al livello rafforzato.
5. **Azione finale unica.** In tutti e tre gli esiti la chiusura è
   l'invito alla valutazione riservata con i documenti alla mano,
   mai «gratuita». Nel giallo rafforzato e nel rosso l'invito parte
   dal primo rimedio in elenco.

## 2. Input — sei domande sì/no, nessun altro

Ogni domanda ha due soli controlli, «Sì» e «No», nessuno
preselezionato. Il risultato compare solo quando tutte e sei le
domande hanno una risposta; prima, al posto del risultato, la
pagina mostra in linguaggio piano che mancano ancora delle
risposte, senza indicare un esito parziale. Cambiare una risposta
ricalcola subito l'esito e l'elenco dei rimedi. Nessun altro input
e nessun dato personale: il controllo è interamente nel browser.

Testo sopra le domande, fisso:

> Rispondi pensando ai documenti che hai davvero in mano. Se non
> sei sicuro di una risposta, rispondi «No»: è la risposta prudente,
> e il risultato ti dice che cosa manca e chi lo può risolvere.

Le sei domande e i rimedi sono i testi fissi del § 5: non si
modificano senza OK di Marco.

## 3. Fonti e punti da verificare in S1

Le regole dei testi sono già state verificate da Muse sulle fonti
primarie il 28 dicembre 2026, come registrato qui sotto. In S1 la
CLI le ricopia in FONTI.md con i riferimenti e verifica solo i
punti aperti del § 3.2: se una fonte primaria smentisce un testo
approvato, la CLI si ferma e segnala il punto in testa alla
consegna S1, senza costruire la logica su una base contestata.

### 3.1 Già verificato (non ridiscutere senza fonte più recente)

- **Conformità catastale al rogito.** Art. 19, comma 14, DL
  78/2010, che inserisce il comma 1-bis nell'art. 29 della
  L. 52/1985: gli atti di trasferimento devono contenere, a pena
  di nullità, il riferimento alle planimetrie depositate in catasto
  e la dichiarazione degli intestatari della conformità allo stato
  di fatto dei dati catastali e delle planimetrie, sostituibile con
  l'attestazione di conformità di un tecnico abilitato.
- **APE.** D.Lgs. 192/2005, art. 6: comma 5, validità temporale
  massima di dieci anni dal rilascio, con aggiornamento a ogni
  intervento di ristrutturazione o riqualificazione che modifichi
  la classe energetica, e validità subordinata al rispetto dei
  controlli di efficienza energetica; comma 8, gli annunci di
  vendita riportano gli indici di prestazione energetica
  dell'involucro e globale e la classe energetica corrispondente.
- **Dichiarazione di rispondenza.** DM 37/2008, art. 7, comma 6
  (testo su Normattiva): la dichiarazione di conformità non prodotta
  o non più reperibile è sostituita, per gli impianti eseguiti prima
  dell'entrata in vigore del decreto (27 marzo 2008), da una
  dichiarazione di rispondenza resa, in esito a sopralluogo ed
  accertamenti e sotto personale responsabilità, da un professionista
  iscritto all'albo per le specifiche competenze, con almeno cinque
  anni di esercizio nel settore impiantistico interessato, ovvero,
  per gli impianti non ricadenti nell'art. 5, comma 2, da un soggetto
  che ricopre da almeno cinque anni il ruolo di responsabile tecnico
  di un'impresa abilitata operante in quel settore.
- **Impianti anteriori al 1990.** DM 37/2008, art. 6, comma 3 (testo
  su Normattiva): gli impianti elettrici nelle unità abitative
  realizzati prima del 13 marzo 1990 si considerano adeguati se
  dotati di sezionamento e protezione contro le sovracorrenti posti
  all'origine dell'impianto, di protezione contro i contatti diretti,
  di protezione contro i contatti indiretti o di protezione con
  interruttore differenziale con corrente differenziale nominale non
  superiore a 30 mA. Le fonti secondarie divergono sulla dichiarazione
  di rispondenza per questi impianti: per questo i testi del § 5 non
  la promettono per il periodo anteriore al 1990 e prescrivono la
  verifica di un tecnico.
- **Nessun obbligo di allegazione al rogito e nessun adeguamento
  generale.** L'art. 13 del DM 37/2008, che imponeva la consegna
  della documentazione impiantistica in caso di trasferimento, è
  stato abrogato dall'art. 35, comma 2, del DL 112/2008, convertito
  dalla L. 133/2008: la mancanza delle dichiarazioni non è una
  condizione di validità dell'atto, ma se le dichiarazioni esistono
  il venditore le consegna all'acquirente. Il DM 37/2008 non impone
  un adeguamento retroattivo generale degli impianti esistenti;
  l'adeguamento alla norma attuale riguarda le parti nuove o
  modificate (per i rifacimenti parziali la dichiarazione si riferisce
  alla sola parte oggetto dell'opera, tenendo conto della sicurezza
  e della funzionalità dell'intero impianto: art. 7, comma 3).
- **Prima del 13 marzo 1990** (entrata in vigore della L. 46/1990)
  non esisteva un obbligo generale di dichiarazione di conformità
  per gli impianti.

### 3.2 Punti aperti, solo verifica in S1

1. Modifiche normative successive alla L. 133/2008 che tocchino i
   punti del § 3.1, alla data di costruzione.
2. Eventuali norme regionali del Veneto o regole specifiche per gli
   impianti a gas che cambino quanto dichiarato nei testi del § 5.
3. Testo vigente del D.Lgs. 192/2005 alla data di costruzione, per
   la parte APE del § 3.1.
4. Casi in cui un titolo edilizio originale non era dovuto per
   l'epoca e la zona di costruzione, a conferma che il rimedio della
   domanda 5 li copre con la verifica del tecnico senza trattarli
   come irregolarità.
5. Accettazione dell'eredità e sua trascrizione, a conferma del
   rimedio della domanda 1.

## 4. Logica del semaforo — regole vincolanti

Notazione: `Q1`…`Q6` sono le risposte («Sì» o «No») alle domande
del § 5, nell'ordine; `N` è il numero di risposte «Sì».

### 4.1 Esiti e testi di esito

- **Verde — «Pronto».** Testo: «Per quanto risulta dalle tue
  risposte, i punti essenziali sono a posto. Puoi passare alla
  valutazione con i documenti alla mano: la verifica sui documenti
  la fanno comunque l'agenzia e il notaio.» Nessun rimedio.
- **Giallo normale — «Quasi pronto».** Testo: «Manca poco. Sotto
  trovi, per ogni punto aperto, che cosa serve e chi lo risolve:
  sono cose che si sistemano prima della vendita o insieme alla
  valutazione.» Rimedi delle risposte «No», in ordine di domanda.
- **Giallo rafforzato — «Quasi pronto, ma c'è un punto da chiudere
  prima di tutto».** Testo: come il giallo normale, preceduto dalla
  riga di priorità della domanda 5 del § 4.3. Rimedi con la
  domanda 5 per prima (§ 4.3), gli altri in ordine di domanda.
- **Rosso — «Da sistemare prima».** Testo: «Prima di proporre la
  casa vanno chiusi i punti sotto. Non è un giudizio sulla casa: è
  l'elenco, in ordine, delle cose da mettere a posto, con chi le
  risolve.» Rimedi secondo l'ordine del § 4.3.

### 4.2 Tabella degli esiti e ordine di decisione

La tabella si applica **in questo ordine di decisione**, dall'alto
in basso: la prima riga che corrisponde alle risposte decide
l'esito. L'ordine serve perché un caso può corrispondere a più
righe (per esempio «No» alla domanda 5 e alla domanda 1 insieme).

| Ordine | Condizione | Esito |
|---|---|---|
| 1 | Almeno una risposta mancante | Nessun esito: invito a completare |
| 2 | 6 «Sì» | Verde |
| 3 | «No» alla domanda 1 o alla domanda 2 | Rosso |
| 4 | 3 o meno «Sì» | Rosso |
| 5 | «No» alla domanda 5 (con 4 o 5 «Sì» e «Sì» a 1 e 2) | Giallo rafforzato |
| 6 | 4 o 5 «Sì», nessun «No» a 1, 2 e 5 | Giallo normale |

### 4.3 Ordine dei rimedi e giallo rafforzato

- **Regola generale:** i rimedi delle risposte «No» compaiono in
  ordine di domanda.
- **Priorità della domanda 5:** se l'esito è il giallo rafforzato,
  oppure se l'esito è rosso e insieme alla domanda 5 c'è un «No»
  alla domanda 1 o alla domanda 2, il rimedio della domanda 5
  compare per primo, con la riga di priorità qui sotto; gli altri
  rimedi seguono in ordine di domanda, senza ripetere la domanda 5.
- **Riga di priorità della domanda 5 (testo fisso):** «I titoli
  edilizi sono il punto che più spesso rallenta una vendita: il
  notaio e la banca dell'acquirente li controllano. Chiudi questo
  controllo prima di promettere la casa o firmare proposte.»
- **Chiusura nel giallo rafforzato:** l'invito alla valutazione
  riservata resta, con il testo del § 6 adattato in un punto solo:
  dice di partire dal controllo in Comune, prima degli altri punti.

## 5. Testi fissi — domande e rimedi, non modificare senza OK di Marco

### Domanda 1 — Atto di provenienza

Domanda: «Hai l'atto di provenienza della casa (il rogito oppure,
se l'hai ereditata, la successione con l'accettazione
dell'eredità)?»

Rimedio se «No»: «Recupera il rogito dal notaio che lo ha stipulato
o dall'archivio notarile. Se la casa arriva da un'eredità, servono
la dichiarazione di successione registrata e la verifica, con il
notaio, dell'accettazione dell'eredità e della sua trascrizione.
Lo risolve il notaio, con l'aiuto dell'agenzia nella ricerca.»

### Domanda 2 — Planimetria catastale

Domanda: «La planimetria catastale corrisponde a com'è fatta la
casa oggi (stanze, pareti, aperture)?»

Rimedio se «No»: «Serve un tecnico abilitato che confronti
planimetria e stato reale e, se la differenza è sistemabile,
aggiorni il catasto. Al rogito il venditore dichiara la conformità
dei dati catastali, quindi conviene chiarire la situazione prima.
Se la differenza deriva da lavori fatti, va verificata anche la
parte edilizia (domanda 5). Lo risolve un geometra o un tecnico
abilitato.»

### Domanda 3 — APE

Domanda: «Hai un APE in corso di validità?»

Rimedio se «No»: «L'APE va fatto da un certificatore energetico
abilitato, e i suoi indici vanno indicati già nell'annuncio di
vendita. Vale al massimo dieci anni e va aggiornato se lavori
successivi hanno cambiato la classe energetica. Di solito servono
un sopralluogo breve e pochi giorni per il rilascio. Lo risolve il
certificatore, che l'agenzia ti può indicare.»

### Domanda 4 — Impianti

Domanda: «Per gli impianti hai le dichiarazioni di conformità,
quando sono dovute per l'epoca in cui gli impianti sono stati fatti
o rifatti?»

Rimedio se «No»: «Cerca prima le dichiarazioni presso chi ha
eseguito i lavori. Se non si trovano, un tecnico abilitato verifica
l'impianto rispetto alle norme della sua epoca e ti dice quale
strada è possibile nel tuo caso, senza dare per scontato né un
adeguamento completo né un documento sostitutivo. Lo risolve il
tecnico o l'impresa abilitata, con il notaio per la parte che va
dichiarata in atto.»

Scheda breve sugli impianti (testo fisso, sotto il rimedio o nei
limiti tecnici della pagina, non come settima domanda): «Gli
impianti si valutano rispetto alle norme dell'epoca in cui sono
stati realizzati o modificati. Per quelli realizzati o modificati
dopo il 13 marzo 1990 serve la dichiarazione di conformità riferita
ai lavori eseguiti. Se manca e l'impianto è stato eseguito prima
del 27 marzo 2008, è possibile, dopo sopralluogo e accertamenti, la
dichiarazione di rispondenza; per gli impianti più vecchi,
anteriori al 1990, serve invece la verifica di un tecnico sui
requisiti minimi di adeguatezza. Per gli impianti successivi al
27 marzo 2008 la dichiarazione di rispondenza non è ammessa. La
mancanza delle dichiarazioni non blocca da sola la vendita: se
esistono vanno consegnate all'acquirente, e la situazione va
dichiarata e regolata in atto con il notaio. Eventuali adeguamenti
alla norma attuale riguardano le parti nuove o modificate, oppure
i casi di rischio specifico.»

### Domanda 5 — Titoli edilizi

Domanda: «La casa e i lavori fatti nel tempo hanno i loro titoli
edilizi (licenza o permesso di costruire, CILA, SCIA), oppure le
sanatorie sono chiuse?»

Rimedio se «No»: «Serve un tecnico che controlli in Comune le
pratiche della casa e verifichi se quanto è stato fatto è regolare
o regolarizzabile, e anche se, per l'epoca e la zona di
costruzione, un titolo non era dovuto. È un controllo da fare prima
delle promesse di vendita, non dopo. Lo risolve un geometra o un
tecnico abilitato, con l'agenzia.»

### Domanda 6 — Ipoteche e inquilini

Domanda: «Oltre al mutuo, la casa è libera da ipoteche,
pignoramenti e inquilini, oppure hai i documenti che chiariscono la
situazione (contratto di locazione, piano di cancellazione
dell'ipoteca)?»

Rimedio se «No»: «Serve una visura aggiornata e una verifica con
il notaio su ipoteche, pignoramenti, vincoli e contratti in corso.
Se c'è un inquilino, vanno chiariti contratto, scadenza e
condizioni prima di proporre la casa. Lo risolvono l'agenzia e il
notaio.»

## 6. Limiti, fonti in pagina e azione finale — testi fissi

Limiti, per intero sopra l'azione finale:

> Questo controllo è un orientamento pratico basato sulle tue
> risposte: non è una verifica legale e non sostituisce il controllo
> dei documenti. La verifica vera la fanno l'agenzia e il notaio sui
> documenti della tua casa, e un tecnico abilitato per la parte
> catastale, edilizia e degli impianti. Alcune situazioni particolari
> — donazioni, più proprietari, quote di proprietà, vincoli
> specifici — non entrano in queste sei domande e vanno viste sul
> caso concreto.

Fonti, in forma breve sotto i limiti:

> Le regole richiamate in questa pagina sono state verificate sulle
> norme vigenti alla data indicata nel file di progetto e vengono
> ricontrollate prima di ogni pubblicazione.

Azione finale, una sola, in tutti gli esiti: invito alla
valutazione riservata con i documenti alla mano. Nel giallo
rafforzato l'invito dice di partire dal controllo in Comune; nel
rosso dice di partire dal primo punto dell'elenco. Mai «gratuita».
Divieti di tono: mai urgenza, mai superlativi, mai presentare
l'esito come una garanzia o come un giudizio sulla casa o sul suo
valore.

## 7. Casi di prova per la S2 — esiti attesi di Muse

Notazione: le risposte sono elencate nell'ordine Q1…Q6; «S» = «Sì»,
«N» = «No». I rimedi sono indicati con il numero della domanda, già
nell'ordine di visualizzazione atteso.

- **A) Tutto a posto.** SSSSSS. N = 6. Esito: **Verde**. Rimedi:
  nessuno.
- **B) Solo la domanda 5 aperta.** SSSSNS. N = 5. Esito: **Giallo
  rafforzato**. Rimedi: [5], con la riga di priorità.
- **C) Domande 5 e 3 aperte.** SSNSNS. N = 4. Esito: **Giallo
  rafforzato**. Rimedi: [5, 3], con la riga di priorità sulla 5.
- **D) Solo la domanda 3 aperta.** SSNSSS. N = 5.
  Esito: **Giallo normale**. Rimedi: [3].
- **E) Domande 3 e 4 aperte.** SSNNSS. N = 4. Esito: **Giallo
  normale**. Rimedi: [3, 4].
- **F) Solo la domanda 1 aperta.** NSSSSS. N = 5. Esito: **Rosso**.
  Rimedi: [1].
- **G) Solo la domanda 2 aperta.** SNSSSS. N = 5. Esito: **Rosso**.
  Rimedi: [2].
- **H) Domande 1 e 5 aperte.** NSSSNS. N = 4. Esito:
  **Rosso**. Rimedi: [5, 1], con la riga di priorità sulla 5,
  perché alla domanda 5 si accompagna un «No» alla domanda 1.
- **I) Domande 3, 4 e 5 aperte, senza blocchi.** SSNNNS. N = 3.
  Esito: **Rosso** per il totale. Rimedi: [3, 4, 5], in ordine di
  domanda, perché non c'è un «No» alle domande 1 o 2 e la priorità
  del § 4.3 non scatta.
- **J) Quattro punti aperti.** SSNNNN. N = 2. Esito: **Rosso**.
  Rimedi: [3, 4, 5, 6].
- **K) Tutto aperto.** NNNNNN. N = 0. Esito: **Rosso**. Rimedi:
  [5, 1, 2, 3, 4, 6], con la riga di priorità sulla 5, perché alla
  domanda 5 si accompagnano «No» alle domande 1 e 2.
- **L) Risposta mancante.** Qualsiasi combinazione con almeno una
  domanda senza risposta. Esito: **nessun esito**, solo l'invito a
  completare; nessun rimedio mostrato.
- **M) Domande 5 e 6 aperte.** SSSSNN. N = 4. Esito: **Giallo
  rafforzato**. Rimedi: [5, 6], con la riga di priorità sulla 5.

Test aggiuntivi richiesti in S2: tutte le 64 combinazioni di
risposte complete devono produrre esattamente uno degli esiti della
tabella del § 4.2, con l'elenco dei rimedi coerente con il § 4.3;
il test li elenca tutti in CASI-S2.md in forma compatta, con i casi
A–M svolti per intero. Cambiare una sola risposta da «Sì» a «No» e
viceversa deve aggiornare esito e rimedi senza ricaricare la pagina.

## 8. Interfaccia e accessibilità

Vale il DESIGN-COMUNE.md v2 senza eccezioni, con le regole dei
Progetti 6, 7, 8, 11 e 12: icone solo SVG inline, `cursor-pointer`,
contrasto almeno 4,5:1 (accento #32D296 come testo solo sul pannello
scuro; sul foglio bianco il colore attivo è il primario #0F766E),
focus visibili, `prefers-reduced-motion`, responsive a 375, 768,
1024 e 1440 pixel, controlli veri da tastiera con etichetta
associata a ciascuna domanda e ai suoi due controlli, axe a zero
violazioni e checklist compilata allegata alla S3.
Il semaforo usa sempre anche un'etichetta testuale e un titolo di
esito, mai il solo colore, in modo che l'esito sia leggibile anche
senza distinzione dei colori. Il giallo rafforzato non introduce
nuovi colori (§ 1.2.3).
Titolo della pagina: «Pronto a vendere? Check in 6 domande».
Sottotitolo: «Sei risposte sì o no sui documenti e sulla situazione
della casa, e sai subito che cosa manca, che cosa è a posto e chi
risolve il resto».
Riepilogo stampabile con data, le sei risposte, l'esito, i rimedi
nell'ordine mostrato, limiti per intero e contatti dell'agenzia:
è la lista che il proprietario porta alla valutazione.

## 9. Struttura e soste

Struttura come negli altri progetti: `FONTI.md`; `src/logica.js`;
`src/pagina.html`; `build.mjs`; test in Node; `README.md`;
`PIANO-CREDITI.md`.

- **S1 Testi e fonti (STOP)**: FONTI.md con le verifiche dei §§ 3.1
  e 3.2 e i testi del § 5 ricopiati senza modifiche; nessuna logica
  e nessuna interfaccia. Stop per il riscontro di Muse. Un punto
  aperto che cambia un testo approvato si segnala in testa alla
  consegna, non in nota.
- **S2 Logica (STOP)**: logica del § 4 e casi A–M più la tabella
  completa delle 64 combinazioni del § 7 in CASI-S2.md, con gli
  esiti e gli ordini dei rimedi in chiaro. Stop per il riscontro
  di Muse.
- **S3 Interfaccia (STOP prima della pubblicazione)**: pagina
  completa secondo i §§ 2, 5, 6 e 8, controlli alle quattro
  larghezze, iframe `embedded`, stampa, checklist e axe a zero.
- **S4 Pubblicazione (solo dopo OK esplicito di Marco)**:
  repository con nome confermato, commit, indirizzo GitHack con
  hash completo verificato da Muse dal vivo, voci nel Registro
  URL e nel Registro di manutenzione (cadenza: ricontrollo dei
  testi a ogni modifica delle norme richiamate nel § 3). La pagina
  del sito con l'iframe segue la procedura sito di Marco e non è
  lavoro della CLI.

## 10. Regole permanenti

- Nessun testo inventato o attenuato: i testi dei §§ 5 e 6 sono
  quelli approvati da Marco il 28 dicembre 2026. Una correzione di
  testo è una modifica approvata e registrata ovunque, mai una
  proposta lasciata in sospeso.
- Lessico: «valutazione riservata», mai «gratuita». Mai «via libera
  legale», mai presentare il semaforo come una verifica.
- Nessun dato personale richiesto, raccolto, salvato o inviato dal
  controllo; la logica è interamente nel browser.
- Nessuna pubblicazione, spesa o invio senza OK di Marco. Le soste
  sono fermate vere: la CLI consegna e aspetta il riscontro di Muse
  e l'OK di Marco.
- A ogni consegna, la CLI dichiara: sosta raggiunta, file prodotti,
  esito dei test, crediti consumati e punti aperti. Un punto aperto
  che cambia la logica o un testo si segnala in testa alla consegna,
  non in nota.
