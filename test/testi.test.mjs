import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TESTI, SERVIZIO } from '../src/testi.js';
const norm = s => s.replace(/^> ?/gm, '').replace(/\s+/g, ' ');
const SPEC = norm(readFileSync(new URL('../SPEC-CLI.md', import.meta.url), 'utf8'));
const tutti = [TESTI.titolo, TESTI.sottotitolo, TESTI.regola, TESTI.schedaImpianti, ...Object.values(TESTI.esiti),
  TESTI.priorita5, TESTI.limiti, TESTI.fonti, ...TESTI.domande.flatMap(d => [d.domanda, d.rimedio, `Domanda ${d.n} — ${d.nome}`])];
test('Ogni testo fisso compare parola per parola nella SPEC', () => {
  for (const t of tutti) assert.ok(SPEC.includes(norm(t)), 'Non trovato nella SPEC: ' + t.slice(0, 60));
});
test('Titoli di esito della logica uguali al § 4.1', async () => {
  const { TITOLI } = await import('../src/logica.js');
  for (const t of Object.values(TITOLI)) assert.ok(SPEC.includes('«' + t + '»'));
});
test('Lessico: mai «gratuita», mai «via libera»', () => {
  const tutto = JSON.stringify(TESTI) + JSON.stringify(SERVIZIO) + Object.values(SERVIZIO.invito).join(' ');
  assert.doesNotMatch(tutto, /gratuit|via libera|garanzi|subito!|urgente|migliore/i);
});
