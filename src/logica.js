// Logica del semaforo — Progetto 13, SPEC-CLI § 4. Nessun testo, nessuna interfaccia.
// Input: array di 6 risposte, ciascuna true («Sì»), false («No») o null (mancante).

export const ESITI = Object.freeze({
  VERDE: 'verde',
  GIALLO: 'giallo',
  GIALLO_RAFFORZATO: 'giallo-rafforzato',
  ROSSO: 'rosso',
});

// Titoli di esito del § 4.1 (testi fissi).
export const TITOLI = Object.freeze({
  verde: 'Pronto',
  giallo: 'Quasi pronto',
  'giallo-rafforzato': "Quasi pronto, ma c'è un punto da chiudere prima di tutto",
  rosso: 'Da sistemare prima',
});

// Colore del semaforo: il giallo rafforzato usa lo stesso giallo (§ 1.2.3).
export function colore(esito) {
  return esito === ESITI.GIALLO_RAFFORZATO ? ESITI.GIALLO : esito;
}

export function valuta(risposte) {
  if (!Array.isArray(risposte) || risposte.length !== 6) {
    throw new TypeError('Servono esattamente 6 risposte');
  }
  // § 4.2, ordine 1: almeno una risposta mancante → nessun esito.
  if (risposte.some(r => r !== true && r !== false)) {
    return { completo: false, esito: null, rimedi: [], priorita5: false, N: null };
  }
  const no = q => risposte[q - 1] === false;
  const N = risposte.filter(r => r === true).length;
  const rimediInOrdine = [1, 2, 3, 4, 5, 6].filter(no);

  let esito;
  if (N === 6) esito = ESITI.VERDE;                       // ordine 2
  else if (no(1) || no(2)) esito = ESITI.ROSSO;           // ordine 3
  else if (N <= 3) esito = ESITI.ROSSO;                   // ordine 4
  else if (no(5)) esito = ESITI.GIALLO_RAFFORZATO;        // ordine 5
  else esito = ESITI.GIALLO;                              // ordine 6

  // § 4.3: priorità della domanda 5.
  const priorita5 =
    esito === ESITI.GIALLO_RAFFORZATO ||
    (esito === ESITI.ROSSO && no(5) && (no(1) || no(2)));

  const rimedi = priorita5
    ? [5, ...rimediInOrdine.filter(q => q !== 5)]
    : rimediInOrdine;

  return { completo: true, esito, rimedi, priorita5, N };
}
