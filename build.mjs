// Genera pronto-a-vendere.html (file unico autonomo) da src/.
import { readFileSync, writeFileSync } from 'node:fs';
const leggi = (f) => readFileSync(new URL(f, import.meta.url), 'utf8');
const js = (f) => leggi(f).replace(/^import .*$/gm, '').replace(/^export /gm, '');
const html = leggi('src/pagina.html')
  .replace('/*STILE_COMUNE*/', () => leggi('src/stile-comune.css'))
  .replace('/*STILE*/', () => leggi('src/stile.css'))
  .replace('/*LOGICA*/', () => js('src/logica.js'))
  .replace('/*TESTI*/', () => js('src/testi.js'))
  .replace('/*UI*/', () => leggi('src/ui.js'));
const AMMESSI = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com', 'https://cal.com/marco-giuliato-rhqsn0/valutazione-riservata', 'https://wa.me/390444525447?text='];
const ext = [...html.matchAll(/(?:src|href)=["'](https?:[^"']+)/g)].map((m) => m[1]).filter((u) => !AMMESSI.some((a) => u.startsWith(a)));
if (ext.length) { console.error('Riferimento esterno non ammesso', ext); process.exit(1); }
for (const v of [/gratuit/i, /via libera/i, /fetch\(|XMLHttpRequest|localStorage|sessionStorage|document\.cookie/]) if (v.test(html)) { console.error('Vietato:', v); process.exit(1); }
writeFileSync(new URL('pronto-a-vendere.html', import.meta.url), html);
console.log('scritto pronto-a-vendere.html', html.length, 'caratteri');
