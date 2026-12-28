import { test } from 'node:test';
import assert from 'node:assert/strict';
import { valuta, colore, ESITI } from '../src/logica.js';

const parse = s => [...s].map(c => c === 'S' ? true : c === 'N' ? false : null);

const CASI = {
  A: ['SSSSSS', 'verde', [], false],
  B: ['SSSSNS', 'giallo-rafforzato', [5], true],
  C: ['SSNSNS', 'giallo-rafforzato', [5, 3], true],
  D: ['SSNSSS', 'giallo', [3], false],
  E: ['SSNNSS', 'giallo', [3, 4], false],
  F: ['NSSSSS', 'rosso', [1], false],
  G: ['SNSSSS', 'rosso', [2], false],
  H: ['NSSSNS', 'rosso', [5, 1], true],
  I: ['SSNNNS', 'rosso', [3, 4, 5], false],
  J: ['SSNNNN', 'rosso', [3, 4, 5, 6], false],
  K: ['NNNNNN', 'rosso', [5, 1, 2, 3, 4, 6], true],
  M: ['SSSSNN', 'giallo-rafforzato', [5, 6], true],
};

for (const [k, [s, esito, rimedi, p]] of Object.entries(CASI)) {
  test(`Caso ${k} ${s}`, () => {
    const r = valuta(parse(s));
    assert.equal(r.esito, esito);
    assert.deepEqual(r.rimedi, rimedi);
    assert.equal(r.priorita5, p);
  });
}

test('Caso L: risposta mancante → nessun esito, nessun rimedio', () => {
  for (const s of ['?SSSSS', 'SSSSS?', 'NNNNN?', '??????', 'S?N?S?']) {
    const r = valuta(parse(s));
    assert.equal(r.completo, false);
    assert.equal(r.esito, null);
    assert.deepEqual(r.rimedi, []);
    assert.equal(r.priorita5, false);
  }
});

const tutte = () => Array.from({ length: 64 }, (_, i) =>
  Array.from({ length: 6 }, (_, b) => ((i >> (5 - b)) & 1) === 0));

test('64 combinazioni: un solo esito valido, rimedi coerenti col § 4.3', () => {
  const conteggi = {};
  for (const r of tutte()) {
    const v = valuta(r);
    const no = [1,2,3,4,5,6].filter(q => !r[q-1]);
    const N = 6 - no.length;
    // tabella § 4.2, valutata in modo indipendente
    const atteso = N === 6 ? 'verde'
      : (!r[0] || !r[1] || N <= 3) ? 'rosso'
      : !r[4] ? 'giallo-rafforzato' : 'giallo';
    assert.equal(v.esito, atteso);
    assert.deepEqual([...v.rimedi].sort(), no);            // ogni «No» una volta sola
    assert.equal(new Set(v.rimedi).size, v.rimedi.length);
    const rest = v.priorita5 ? v.rimedi.slice(1) : v.rimedi;
    if (v.priorita5) assert.equal(v.rimedi[0], 5);
    assert.deepEqual(rest, [...rest].sort((a, b) => a - b));
    if (v.esito === 'verde') assert.deepEqual(v.rimedi, []);
    conteggi[v.esito] = (conteggi[v.esito] || 0) + 1;
  }
  assert.equal(Object.values(conteggi).reduce((a, b) => a + b), 64);
});

test('Domanda 4 da sola non è mai rosso; domanda 5 da sola è giallo rafforzato', () => {
  assert.equal(valuta(parse('SSSNSS')).esito, 'giallo');
  assert.equal(valuta(parse('SSSSNS')).esito, 'giallo-rafforzato');
});

test('Cambio di una risposta: ricalcolo coerente in entrambi i sensi', () => {
  for (const r of tutte()) for (let i = 0; i < 6; i++) {
    const f = [...r]; f[i] = !f[i];
    const g = [...f]; g[i] = !g[i];
    assert.deepEqual(valuta(g), valuta(r));
  }
});

test('Il giallo rafforzato non introduce un quarto colore', () => {
  assert.equal(colore(ESITI.GIALLO_RAFFORZATO), 'giallo');
  const colori = new Set(tutte().map(r => colore(valuta(r).esito)));
  assert.deepEqual([...colori].sort(), ['giallo', 'rosso', 'verde']);
});

test('Input non valido: lunghezza diversa da 6', () => {
  assert.throws(() => valuta([true]), TypeError);
});
