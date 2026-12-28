import { writeFileSync } from 'node:fs';
import { valuta, TITOLI } from '../src/logica.js';
const P = s => [...s].map(c => c === 'S' ? true : c === 'N' ? false : null);
const nomi = { verde: 'Verde', giallo: 'Giallo normale', 'giallo-rafforzato': 'Giallo rafforzato', rosso: 'Rosso' };
function riga(r) {
  const no = q => r[q-1] === false, N = r.filter(x => x === true).length;
  if (r.some(x => x === null)) return [1, 'almeno una risposta mancante'];
  if (N === 6) return [2, '6 «Sì»'];
  if (no(1) || no(2)) return [3, '«No» alla domanda ' + [1,2].filter(no).join(' e ')];
  if (N <= 3) return [4, `${N} «Sì», cioè 3 o meno`];
  if (no(5)) return [5, `«No» alla domanda 5 con ${N} «Sì» e «Sì» a 1 e 2`];
  return [6, `${N} «Sì», nessun «No» a 1, 2 e 5`];
}
function motivoOrdine(r, v) {
  if (!v.completo || !v.rimedi.length) return 'nessun rimedio';
  if (v.esito === 'giallo-rafforzato') return 'giallo rafforzato: domanda 5 per prima con la riga di priorità, poi le altre in ordine di domanda';
  if (v.priorita5) return 'rosso con «No» alla 5 insieme a «No» alla 1 o alla 2: domanda 5 per prima con la riga di priorità, poi le altre in ordine di domanda';
  if (v.esito === 'rosso' && r[4] === false) return 'rosso senza «No» alle domande 1 o 2: la priorità del § 4.3 non scatta, ordine di domanda';
  return 'regola generale: ordine di domanda';
}
const CASI = [['A','Tutto a posto','SSSSSS'],['B','Solo la domanda 5 aperta','SSSSNS'],['C','Domande 5 e 3 aperte','SSNSNS'],['D','Solo la domanda 3 aperta','SSNSSS'],['E','Domande 3 e 4 aperte','SSNNSS'],['F','Solo la domanda 1 aperta','NSSSSS'],['G','Solo la domanda 2 aperta','SNSSSS'],['H','Domande 1 e 5 aperte','NSSSNS'],['I','Domande 3, 4 e 5 aperte, senza blocchi','SSNNNS'],['J','Quattro punti aperti','SSNNNN'],['K','Tutto aperto','NNNNNN'],['L','Risposta mancante (esempio)','SSS?SS'],['M','Domande 5 e 6 aperte','SSSSNN']];
const ATTESI = {A:'Verde []',B:'Giallo rafforzato [5]',C:'Giallo rafforzato [5, 3]',D:'Giallo normale [3]',E:'Giallo normale [3, 4]',F:'Rosso [1]',G:'Rosso [2]',H:'Rosso [5, 1]',I:'Rosso [3, 4, 5]',J:'Rosso [3, 4, 5, 6]',K:'Rosso [5, 1, 2, 3, 4, 6]',L:'Nessun esito []',M:'Giallo rafforzato [5, 6]'};
let o = `# CASI-S2 — Progetto 13

Generato da \`test/genera-casi.mjs\` a partire da \`src/logica.js\`: la tabella è l'uscita reale della logica, non una trascrizione. Notazione: Q1…Q6 nell'ordine, «S» = «Sì», «N» = «No», «?» = senza risposta; N = numero di «Sì»; i rimedi sono nell'ordine di visualizzazione.

## Casi A–M svolti per intero

`;
for (const [k, t, s] of CASI) {
  const r = P(s), v = valuta(r), [n, cond] = riga(r);
  const es = v.completo ? `${nomi[v.esito]} — «${TITOLI[v.esito]}»` : 'Nessun esito: invito a completare';
  const ott = `${v.completo ? nomi[v.esito] : 'Nessun esito'} [${v.rimedi.join(', ')}]`;
  o += `### ${k}) ${t} — ${s}

- Risposte: ${[...s].map((c,i)=>`Q${i+1} ${c}`).join(', ')}.
- N = ${v.N ?? '—'}.
- Riga decisiva del § 4.2: ordine ${n} (${cond})${n > 2 ? '; le righe precedenti non corrispondono' : ''}.
- Esito: ${es}.
- Rimedi: [${v.rimedi.join(', ')}]. ${motivoOrdine(r, v)}.
- Riga di priorità della domanda 5: ${v.priorita5 ? 'sì' : 'no'}.
- Atteso da Muse (§ 7): ${ATTESI[k]}. Ottenuto: ${ott}. **${ATTESI[k] === ott ? 'Coincide' : 'NON COINCIDE'}.**

`;
}
o += `## Tabella compatta delle 64 combinazioni complete

| # | Risposte | N | Riga § 4.2 | Esito | Rimedi | Priorità 5 |
|---|---|---|---|---|---|---|
`;
const cont = {};
for (let i = 0; i < 64; i++) {
  const s = Array.from({length:6},(_,b)=>((i>>(5-b))&1)?'N':'S').join('');
  const r = P(s), v = valuta(r), [n] = riga(r);
  cont[v.esito] = (cont[v.esito]||0)+1;
  o += `| ${i+1} | ${s} | ${v.N} | ${n} | ${nomi[v.esito]} | ${v.rimedi.join(', ') || '—'} | ${v.priorita5 ? 'sì' : '—'} |\n`;
}
o += `\nTotali: ${Object.entries(cont).map(([k,c])=>`${nomi[k]} ${c}`).join(', ')}; somma ${Object.values(cont).reduce((a,b)=>a+b)}.\n`;
writeFileSync(new URL('../CASI-S2.md', import.meta.url), o);
