# CASI-S2 — Progetto 13

Generato da `test/genera-casi.mjs` a partire da `src/logica.js`: la tabella è l'uscita reale della logica, non una trascrizione. Notazione: Q1…Q6 nell'ordine, «S» = «Sì», «N» = «No», «?» = senza risposta; N = numero di «Sì»; i rimedi sono nell'ordine di visualizzazione.

## Casi A–M svolti per intero

### A) Tutto a posto — SSSSSS

- Risposte: Q1 S, Q2 S, Q3 S, Q4 S, Q5 S, Q6 S.
- N = 6.
- Riga decisiva del § 4.2: ordine 2 (6 «Sì»).
- Esito: Verde — «Pronto».
- Rimedi: []. nessun rimedio.
- Riga di priorità della domanda 5: no.
- Atteso da Muse (§ 7): Verde []. Ottenuto: Verde []. **Coincide.**

### B) Solo la domanda 5 aperta — SSSSNS

- Risposte: Q1 S, Q2 S, Q3 S, Q4 S, Q5 N, Q6 S.
- N = 5.
- Riga decisiva del § 4.2: ordine 5 («No» alla domanda 5 con 5 «Sì» e «Sì» a 1 e 2); le righe precedenti non corrispondono.
- Esito: Giallo rafforzato — «Quasi pronto, ma c'è un punto da chiudere prima di tutto».
- Rimedi: [5]. giallo rafforzato: domanda 5 per prima con la riga di priorità, poi le altre in ordine di domanda.
- Riga di priorità della domanda 5: sì.
- Atteso da Muse (§ 7): Giallo rafforzato [5]. Ottenuto: Giallo rafforzato [5]. **Coincide.**

### C) Domande 5 e 3 aperte — SSNSNS

- Risposte: Q1 S, Q2 S, Q3 N, Q4 S, Q5 N, Q6 S.
- N = 4.
- Riga decisiva del § 4.2: ordine 5 («No» alla domanda 5 con 4 «Sì» e «Sì» a 1 e 2); le righe precedenti non corrispondono.
- Esito: Giallo rafforzato — «Quasi pronto, ma c'è un punto da chiudere prima di tutto».
- Rimedi: [5, 3]. giallo rafforzato: domanda 5 per prima con la riga di priorità, poi le altre in ordine di domanda.
- Riga di priorità della domanda 5: sì.
- Atteso da Muse (§ 7): Giallo rafforzato [5, 3]. Ottenuto: Giallo rafforzato [5, 3]. **Coincide.**

### D) Solo la domanda 3 aperta — SSNSSS

- Risposte: Q1 S, Q2 S, Q3 N, Q4 S, Q5 S, Q6 S.
- N = 5.
- Riga decisiva del § 4.2: ordine 6 (5 «Sì», nessun «No» a 1, 2 e 5); le righe precedenti non corrispondono.
- Esito: Giallo normale — «Quasi pronto».
- Rimedi: [3]. regola generale: ordine di domanda.
- Riga di priorità della domanda 5: no.
- Atteso da Muse (§ 7): Giallo normale [3]. Ottenuto: Giallo normale [3]. **Coincide.**

### E) Domande 3 e 4 aperte — SSNNSS

- Risposte: Q1 S, Q2 S, Q3 N, Q4 N, Q5 S, Q6 S.
- N = 4.
- Riga decisiva del § 4.2: ordine 6 (4 «Sì», nessun «No» a 1, 2 e 5); le righe precedenti non corrispondono.
- Esito: Giallo normale — «Quasi pronto».
- Rimedi: [3, 4]. regola generale: ordine di domanda.
- Riga di priorità della domanda 5: no.
- Atteso da Muse (§ 7): Giallo normale [3, 4]. Ottenuto: Giallo normale [3, 4]. **Coincide.**

### F) Solo la domanda 1 aperta — NSSSSS

- Risposte: Q1 N, Q2 S, Q3 S, Q4 S, Q5 S, Q6 S.
- N = 5.
- Riga decisiva del § 4.2: ordine 3 («No» alla domanda 1); le righe precedenti non corrispondono.
- Esito: Rosso — «Da sistemare prima».
- Rimedi: [1]. regola generale: ordine di domanda.
- Riga di priorità della domanda 5: no.
- Atteso da Muse (§ 7): Rosso [1]. Ottenuto: Rosso [1]. **Coincide.**

### G) Solo la domanda 2 aperta — SNSSSS

- Risposte: Q1 S, Q2 N, Q3 S, Q4 S, Q5 S, Q6 S.
- N = 5.
- Riga decisiva del § 4.2: ordine 3 («No» alla domanda 2); le righe precedenti non corrispondono.
- Esito: Rosso — «Da sistemare prima».
- Rimedi: [2]. regola generale: ordine di domanda.
- Riga di priorità della domanda 5: no.
- Atteso da Muse (§ 7): Rosso [2]. Ottenuto: Rosso [2]. **Coincide.**

### H) Domande 1 e 5 aperte — NSSSNS

- Risposte: Q1 N, Q2 S, Q3 S, Q4 S, Q5 N, Q6 S.
- N = 4.
- Riga decisiva del § 4.2: ordine 3 («No» alla domanda 1); le righe precedenti non corrispondono.
- Esito: Rosso — «Da sistemare prima».
- Rimedi: [5, 1]. rosso con «No» alla 5 insieme a «No» alla 1 o alla 2: domanda 5 per prima con la riga di priorità, poi le altre in ordine di domanda.
- Riga di priorità della domanda 5: sì.
- Atteso da Muse (§ 7): Rosso [5, 1]. Ottenuto: Rosso [5, 1]. **Coincide.**

### I) Domande 3, 4 e 5 aperte, senza blocchi — SSNNNS

- Risposte: Q1 S, Q2 S, Q3 N, Q4 N, Q5 N, Q6 S.
- N = 3.
- Riga decisiva del § 4.2: ordine 4 (3 «Sì», cioè 3 o meno); le righe precedenti non corrispondono.
- Esito: Rosso — «Da sistemare prima».
- Rimedi: [3, 4, 5]. rosso senza «No» alle domande 1 o 2: la priorità del § 4.3 non scatta, ordine di domanda.
- Riga di priorità della domanda 5: no.
- Atteso da Muse (§ 7): Rosso [3, 4, 5]. Ottenuto: Rosso [3, 4, 5]. **Coincide.**

### J) Quattro punti aperti — SSNNNN

- Risposte: Q1 S, Q2 S, Q3 N, Q4 N, Q5 N, Q6 N.
- N = 2.
- Riga decisiva del § 4.2: ordine 4 (2 «Sì», cioè 3 o meno); le righe precedenti non corrispondono.
- Esito: Rosso — «Da sistemare prima».
- Rimedi: [3, 4, 5, 6]. rosso senza «No» alle domande 1 o 2: la priorità del § 4.3 non scatta, ordine di domanda.
- Riga di priorità della domanda 5: no.
- Atteso da Muse (§ 7): Rosso [3, 4, 5, 6]. Ottenuto: Rosso [3, 4, 5, 6]. **Coincide.**

### K) Tutto aperto — NNNNNN

- Risposte: Q1 N, Q2 N, Q3 N, Q4 N, Q5 N, Q6 N.
- N = 0.
- Riga decisiva del § 4.2: ordine 3 («No» alla domanda 1 e 2); le righe precedenti non corrispondono.
- Esito: Rosso — «Da sistemare prima».
- Rimedi: [5, 1, 2, 3, 4, 6]. rosso con «No» alla 5 insieme a «No» alla 1 o alla 2: domanda 5 per prima con la riga di priorità, poi le altre in ordine di domanda.
- Riga di priorità della domanda 5: sì.
- Atteso da Muse (§ 7): Rosso [5, 1, 2, 3, 4, 6]. Ottenuto: Rosso [5, 1, 2, 3, 4, 6]. **Coincide.**

### L) Risposta mancante (esempio) — SSS?SS

- Risposte: Q1 S, Q2 S, Q3 S, Q4 ?, Q5 S, Q6 S.
- N = —.
- Riga decisiva del § 4.2: ordine 1 (almeno una risposta mancante).
- Esito: Nessun esito: invito a completare.
- Rimedi: []. nessun rimedio.
- Riga di priorità della domanda 5: no.
- Atteso da Muse (§ 7): Nessun esito []. Ottenuto: Nessun esito []. **Coincide.**

### M) Domande 5 e 6 aperte — SSSSNN

- Risposte: Q1 S, Q2 S, Q3 S, Q4 S, Q5 N, Q6 N.
- N = 4.
- Riga decisiva del § 4.2: ordine 5 («No» alla domanda 5 con 4 «Sì» e «Sì» a 1 e 2); le righe precedenti non corrispondono.
- Esito: Giallo rafforzato — «Quasi pronto, ma c'è un punto da chiudere prima di tutto».
- Rimedi: [5, 6]. giallo rafforzato: domanda 5 per prima con la riga di priorità, poi le altre in ordine di domanda.
- Riga di priorità della domanda 5: sì.
- Atteso da Muse (§ 7): Giallo rafforzato [5, 6]. Ottenuto: Giallo rafforzato [5, 6]. **Coincide.**

## Tabella compatta delle 64 combinazioni complete

| # | Risposte | N | Riga § 4.2 | Esito | Rimedi | Priorità 5 |
|---|---|---|---|---|---|---|
| 1 | SSSSSS | 6 | 2 | Verde | — | — |
| 2 | SSSSSN | 5 | 6 | Giallo normale | 6 | — |
| 3 | SSSSNS | 5 | 5 | Giallo rafforzato | 5 | sì |
| 4 | SSSSNN | 4 | 5 | Giallo rafforzato | 5, 6 | sì |
| 5 | SSSNSS | 5 | 6 | Giallo normale | 4 | — |
| 6 | SSSNSN | 4 | 6 | Giallo normale | 4, 6 | — |
| 7 | SSSNNS | 4 | 5 | Giallo rafforzato | 5, 4 | sì |
| 8 | SSSNNN | 3 | 4 | Rosso | 4, 5, 6 | — |
| 9 | SSNSSS | 5 | 6 | Giallo normale | 3 | — |
| 10 | SSNSSN | 4 | 6 | Giallo normale | 3, 6 | — |
| 11 | SSNSNS | 4 | 5 | Giallo rafforzato | 5, 3 | sì |
| 12 | SSNSNN | 3 | 4 | Rosso | 3, 5, 6 | — |
| 13 | SSNNSS | 4 | 6 | Giallo normale | 3, 4 | — |
| 14 | SSNNSN | 3 | 4 | Rosso | 3, 4, 6 | — |
| 15 | SSNNNS | 3 | 4 | Rosso | 3, 4, 5 | — |
| 16 | SSNNNN | 2 | 4 | Rosso | 3, 4, 5, 6 | — |
| 17 | SNSSSS | 5 | 3 | Rosso | 2 | — |
| 18 | SNSSSN | 4 | 3 | Rosso | 2, 6 | — |
| 19 | SNSSNS | 4 | 3 | Rosso | 5, 2 | sì |
| 20 | SNSSNN | 3 | 3 | Rosso | 5, 2, 6 | sì |
| 21 | SNSNSS | 4 | 3 | Rosso | 2, 4 | — |
| 22 | SNSNSN | 3 | 3 | Rosso | 2, 4, 6 | — |
| 23 | SNSNNS | 3 | 3 | Rosso | 5, 2, 4 | sì |
| 24 | SNSNNN | 2 | 3 | Rosso | 5, 2, 4, 6 | sì |
| 25 | SNNSSS | 4 | 3 | Rosso | 2, 3 | — |
| 26 | SNNSSN | 3 | 3 | Rosso | 2, 3, 6 | — |
| 27 | SNNSNS | 3 | 3 | Rosso | 5, 2, 3 | sì |
| 28 | SNNSNN | 2 | 3 | Rosso | 5, 2, 3, 6 | sì |
| 29 | SNNNSS | 3 | 3 | Rosso | 2, 3, 4 | — |
| 30 | SNNNSN | 2 | 3 | Rosso | 2, 3, 4, 6 | — |
| 31 | SNNNNS | 2 | 3 | Rosso | 5, 2, 3, 4 | sì |
| 32 | SNNNNN | 1 | 3 | Rosso | 5, 2, 3, 4, 6 | sì |
| 33 | NSSSSS | 5 | 3 | Rosso | 1 | — |
| 34 | NSSSSN | 4 | 3 | Rosso | 1, 6 | — |
| 35 | NSSSNS | 4 | 3 | Rosso | 5, 1 | sì |
| 36 | NSSSNN | 3 | 3 | Rosso | 5, 1, 6 | sì |
| 37 | NSSNSS | 4 | 3 | Rosso | 1, 4 | — |
| 38 | NSSNSN | 3 | 3 | Rosso | 1, 4, 6 | — |
| 39 | NSSNNS | 3 | 3 | Rosso | 5, 1, 4 | sì |
| 40 | NSSNNN | 2 | 3 | Rosso | 5, 1, 4, 6 | sì |
| 41 | NSNSSS | 4 | 3 | Rosso | 1, 3 | — |
| 42 | NSNSSN | 3 | 3 | Rosso | 1, 3, 6 | — |
| 43 | NSNSNS | 3 | 3 | Rosso | 5, 1, 3 | sì |
| 44 | NSNSNN | 2 | 3 | Rosso | 5, 1, 3, 6 | sì |
| 45 | NSNNSS | 3 | 3 | Rosso | 1, 3, 4 | — |
| 46 | NSNNSN | 2 | 3 | Rosso | 1, 3, 4, 6 | — |
| 47 | NSNNNS | 2 | 3 | Rosso | 5, 1, 3, 4 | sì |
| 48 | NSNNNN | 1 | 3 | Rosso | 5, 1, 3, 4, 6 | sì |
| 49 | NNSSSS | 4 | 3 | Rosso | 1, 2 | — |
| 50 | NNSSSN | 3 | 3 | Rosso | 1, 2, 6 | — |
| 51 | NNSSNS | 3 | 3 | Rosso | 5, 1, 2 | sì |
| 52 | NNSSNN | 2 | 3 | Rosso | 5, 1, 2, 6 | sì |
| 53 | NNSNSS | 3 | 3 | Rosso | 1, 2, 4 | — |
| 54 | NNSNSN | 2 | 3 | Rosso | 1, 2, 4, 6 | — |
| 55 | NNSNNS | 2 | 3 | Rosso | 5, 1, 2, 4 | sì |
| 56 | NNSNNN | 1 | 3 | Rosso | 5, 1, 2, 4, 6 | sì |
| 57 | NNNSSS | 3 | 3 | Rosso | 1, 2, 3 | — |
| 58 | NNNSSN | 2 | 3 | Rosso | 1, 2, 3, 6 | — |
| 59 | NNNSNS | 2 | 3 | Rosso | 5, 1, 2, 3 | sì |
| 60 | NNNSNN | 1 | 3 | Rosso | 5, 1, 2, 3, 6 | sì |
| 61 | NNNNSS | 2 | 3 | Rosso | 1, 2, 3, 4 | — |
| 62 | NNNNSN | 1 | 3 | Rosso | 1, 2, 3, 4, 6 | — |
| 63 | NNNNNS | 1 | 3 | Rosso | 5, 1, 2, 3, 4 | sì |
| 64 | NNNNNN | 0 | 3 | Rosso | 5, 1, 2, 3, 4, 6 | sì |

Totali: Verde 1, Giallo normale 6, Giallo rafforzato 4, Rosso 53; somma 64.
