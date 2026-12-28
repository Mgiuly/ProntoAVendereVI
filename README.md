# Progetto 13 — Pronto a vendere? Check in 6 domande

Controllo in sei domande sì/no per chi pensa di vendere casa: semaforo a tre esiti e, per ogni «No», che cosa manca e chi lo risolve. Solo italiano, nessun dato personale, tutto nel browser.

- `SPEC-CLI.md` specifica di Muse; `FONTI.md` verifiche normative (S1); `CASI-S2.md` casi e 64 combinazioni (S2); `PIANO-CREDITI.md`.
- `src/logica.js` regole del § 4; `src/testi.js` testi fissi; `src/ui.js`, `src/pagina.html`, `src/stile*.css` interfaccia.
- `node build.mjs` genera il file unico `pronto-a-vendere.html`.
- `node --test test/` prove Node; `node test/genera-casi.mjs` rigenera CASI-S2.md.
- `verifica/controlla.sh` compila, prova e controlla in Chrome (64 combinazioni, axe, larghezze, iframe, tastiera, stampa); checklist in `verifica/CHECKLIST-S3.md`.

Pubblicazione (S4) solo dopo OK esplicito di Marco.
