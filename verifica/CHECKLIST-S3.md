# Sosta S3 — controlli dell'interfaccia (28/12/2026)

File: `src/pagina.html`, `src/ui.js`, `src/stile.css`, `src/testi.js`, `src/stile-comune.css` (copia invariata dai Progetti 11 e 12), `src/logica.js` (invariata dalla S2); compilati da `build.mjs` in `pronto-a-vendere.html` (file unico, circa 33 KB; in rete solo i font Google). Ripetere tutto: `verifica/controlla.sh`. Esiti in `verifica/s3/rapporto.json`, schermate e PDF in `verifica/s3/`.

## Testi e logica
- [x] 21 prove Node superate su 21 (18 della logica S2 e 3 sui testi).
- [x] Ogni testo fisso dei §§ 2, 4.1, 4.3, 5, 6 e 8 (titolo, sottotitolo, regola sopra le domande, sei domande, sei rimedi, scheda impianti, tre testi di esito, riga di priorità, limiti, fonti in pagina) compare parola per parola nella SPEC: prova automatica su `src/testi.js`.
- [x] Lessico: «valutazione riservata», mai «gratuita», mai «via libera»; la compilazione rifiuta la pagina se compaiono.
- [x] Tutte le 64 combinazioni sulla pagina: titolo, semaforo testuale, ordine dei rimedi, etichetta di priorità, riga di priorità (in testa nel giallo rafforzato, sul rimedio 5 nel rosso) e scheda impianti mostrata una sola volta coincidono con `src/logica.js`: 64 su 64.
- [x] Risposte incomplete (4 combinazioni): nessun esito, nessun rimedio, nessun bottone di stampa; solo l'invito a completare.
- [x] Cambio di una risposta («Sì» → «No» → «Sì» alla domanda 3): Pronto → Quasi pronto [3] → Pronto, senza ricaricare la pagina.
- [x] Azione finale unica in tutti gli esiti; nel giallo rafforzato parte dal controllo in Comune, nel rosso dal primo punto dell'elenco.

## Design e larghezze
- [x] DESIGN-COMUNE v2: sfondo #2C3E50, pannello #0D1F31, risultati su foglio bianco, primario #0F766E, accento #32D296 solo sul pannello scuro, Montserrat e Open Sans, contenitore 960 px, icone SVG in linea.
- [x] Semaforo sempre con etichetta testuale («Semaforo: Verde/Giallo/Rosso»), titolo di esito e icona di forma diversa; il giallo rafforzato usa lo stesso giallo.
- [x] 375, 768, 1024 e 1440 px (e 320), casi A, B, K: 0 tagli, 0 elementi fuori pagina.
- [x] Cursore `pointer` su ogni comando: 0 eccezioni.

## Accessibilità
- [x] axe-core, WCAG 2.0, 2.1 e 2.2 A/AA e best practice: 0 violazioni e 0 controlli incompleti in 8 stati (vuoto, casi A, B, D, H, K, K a 375 e a 768).
- [x] Ogni domanda è un `fieldset` con `legend` e testo collegato con `aria-describedby`; ogni «Sì» e «No» è un vero `input radio` con `label` associata (0 eccezioni su 12).
- [x] Tastiera: Tab in ordine di lettura (sei domande, scheda, contatto), Spazio e frecce nei gruppi, fuoco sempre visibile; tutte le risposte date da tastiera producono l'esito corretto.
- [x] Esito annunciato in una regione di stato.
- [x] `prefers-reduced-motion`: solo dissolvenza, transizioni a 0.
- [x] Nessun cookie, nessuna memoria locale, nessun invio.

## Iframe e stampa
- [x] In iframe: classe `embedded`, eyebrow e H1 nascosti, messaggi `{source:'gb-calcolatore', type:'height', height}` a ogni variazione (2143 → 3734 px dopo il caso K), nessuno scorrimento interno; i due bottoni finali escono con `target="_top"`, nessun incorporamento: «Scrivici su WhatsApp» porta a https://wa.me/390444525447 con testo precompilato generico (nessuna risposta né esito); «Chiedi una valutazione riservata» porta a https://cal.com/marco-giuliato-rhqsn0/valutazione-riservata (pagina di prenotazione Cal.com verificata il 28/12/2026) e apre con `target="_top"`.
- [x] Stampa A4: caso A 1 pagina, caso K 2 pagine; data, sei risposte, esito, rimedi nell'ordine mostrato, scheda impianti per intero, limiti per intero, fonti, invito e contatti dell'agenzia.
