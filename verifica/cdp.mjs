// verifica/cdp.mjs — controlli S3 con Chrome headless via DevTools Protocol (solo axe.min.js come dipendenza).
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
import { valuta } from '../src/logica.js';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PAGINA = 'file://' + path.resolve('pronto-a-vendere.html'); const OSPITE = 'file://' + path.resolve('verifica/ospite.html');
const OUT = 'verifica/s3'; const AXE = fs.readFileSync('verifica/axe.min.js', 'utf8');
const ch = spawn(CHROME, ['--headless=new', '--remote-debugging-port=9343', '--user-data-dir=' + fs.mkdtempSync('/tmp/cdp-'), '--no-first-run', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
let ws; for (let i = 0; i < 50; i++) { try { const l = await (await fetch('http://127.0.0.1:9343/json/list')).json(); const p = l.find((x) => x.type === 'page'); if (p) { ws = p.webSocketDebuggerUrl; break; } } catch {} await new Promise((r) => setTimeout(r, 200)); }
const sock = new WebSocket(ws); await new Promise((r) => sock.addEventListener('open', r));
let id = 0; const pend = new Map(); sock.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } });
const cmd = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); sock.send(JSON.stringify({ id: i, method, params })); }).then((d) => { if (d.error) throw new Error(method + ': ' + d.error.message); return d.result; });
const ev = async (expr) => { const r = await cmd('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails)); return r.result.value; };
const attesa = (ms) => new Promise((r) => setTimeout(r, ms));
await cmd('Page.enable'); await cmd('Runtime.enable');
const vai = async (url) => { await cmd('Page.navigate', { url }); await attesa(900); await ev('document.fonts.ready.then(()=>1)'); };
const vp = (w, h = 900) => cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
const scatta = async (nome, w) => { const h = await ev('Math.ceil(document.documentElement.scrollHeight)'); await vp(w, h); await attesa(200);
  const { data } = await cmd('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true }); fs.writeFileSync(`${OUT}/${nome}.png`, Buffer.from(data, 'base64')); await vp(w); };
const P = (s) => [...s].map((c) => c === 'S' ? true : c === 'N' ? false : null);
const compila = (s) => `(()=>{document.querySelectorAll('input[type=radio]').forEach(r=>r.checked=false);const s=${JSON.stringify(s)};[...s].forEach((c,i)=>{if(c==='?')return;const r=document.getElementById('q'+(i+1)+(c==='S'?'-si':'-no'));r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}))});document.getElementById('f').dispatchEvent(new Event('change'));return 1})()`;
const LEGGI = `(()=>{const t=document.getElementById('r-titolo');const k=document.querySelector('.esito .kicker');return {titolo:t?t.textContent:null,semaforo:k?k.textContent:null,rimedi:[...document.querySelectorAll('#r-rimedi > li h3')].map(h=>+h.textContent.match(/Domanda (\\d)/)[1]),etichetta:[...document.querySelectorAll('.etichetta')].length,prioTop:!!document.querySelector('.riga-prio.top'),prioRim:!!document.querySelector('.rimedio .riga-prio'),invito:document.getElementById('invito').textContent,stampa:!document.getElementById('btn-print').hidden,schedaVisibili:[...document.querySelectorAll('details.scheda')].filter(d=>d.offsetParent).length,res:document.getElementById('res').textContent.slice(0,120)}})()`;
const TIT = { verde: 'Pronto', giallo: 'Quasi pronto', 'giallo-rafforzato': "Quasi pronto, ma c'è un punto da chiudere prima di tutto", rosso: 'Da sistemare prima' };
const SEM = { verde: 'Semaforo: Verde', giallo: 'Semaforo: Giallo', 'giallo-rafforzato': 'Semaforo: Giallo', rosso: 'Semaforo: Rosso' };
const AXERUN = `axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}}).then(r=>({violazioni:r.violations.map(v=>v.id+': '+v.nodes.map(n=>n.target.join(' ')).join(' | ')),incomplete:r.incomplete.map(v=>v.id+': '+v.nodes.length),superate:r.passes.length}))`;
const R = { casi64: { ok: 0, ko: [] }, axe: {}, larghezze: {} };
await vp(1024); await vai(PAGINA);
R.vuota = await ev(LEGGI); await ev(AXE + ';1'); R.axe.vuota = await ev(AXERUN);
// tutte le 64 combinazioni sulla pagina, confrontate con la logica
for (let i = 0; i < 64; i++) { const s = Array.from({ length: 6 }, (_, b) => ((i >> (5 - b)) & 1) ? 'N' : 'S').join('');
  await ev(compila(s)); const t = await ev(LEGGI); const v = valuta(P(s));
  const ok = t.titolo === TIT[v.esito] && t.semaforo === SEM[v.esito] && JSON.stringify(t.rimedi) === JSON.stringify(v.rimedi) && t.etichetta === (v.priorita5 ? 1 : 0)
    && t.prioTop === (v.esito === 'giallo-rafforzato') && t.prioRim === (v.priorita5 && v.esito === 'rosso') && t.stampa && t.schedaVisibili === 1;
  if (ok) R.casi64.ok++; else R.casi64.ko.push({ s, t, v }); }
R.incompleti = {}; for (const s of ['?SSSSS', 'SSSSS?', 'NNN???', '??????']) { await ev(compila(s)); R.incompleti[s] = await ev(LEGGI); }
for (const [k, s] of Object.entries({ A: 'SSSSSS', B: 'SSSSNS', D: 'SSNSSS', H: 'NSSSNS', K: 'NNNNNN' })) { await ev(compila(s)); await attesa(150); R.axe[k] = await ev(AXERUN);
  R['invito' + k] = await ev(`document.getElementById('invito').textContent`); }
// cambio di una risposta senza ricaricare
await ev(compila('SSSSSS')); const prima = await ev(LEGGI); await ev(`(()=>{const r=document.getElementById('q3-no');r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}));return 1})()`);
const dopo = await ev(LEGGI); await ev(`(()=>{const r=document.getElementById('q3-si');r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}));return 1})()`);
R.cambio = { prima: prima.titolo, dopo: dopo.titolo + ' ' + JSON.stringify(dopo.rimedi), ritorno: (await ev(LEGGI)).titolo, stessoDocumento: await ev('performance.getEntriesByType("navigation").length') };
const TAGLI = `(()=>{const out=[];const W=document.documentElement.clientWidth;if(document.documentElement.scrollWidth>W+1)out.push('pagina più larga: '+document.documentElement.scrollWidth);
document.querySelectorAll('body *').forEach(e=>{const s=getComputedStyle(e);if(s.display==='none'||!e.offsetParent||e.closest('.sr-titolo'))return;const r=e.getBoundingClientRect();if(!r.width)return;
if(r.right>W+1)out.push('fuori a destra: '+e.tagName+'.'+e.className);if(e.scrollWidth>e.clientWidth+1&&e.children.length===0&&s.overflowX==='visible'&&e.clientWidth>0)out.push('tagliato: '+e.textContent.slice(0,30))});return out})()`;
for (const w of [375, 768, 1024, 1440]) for (const s of ['SSSSSS', 'SSSSNS', 'NNNNNN']) { await vp(w); await vai(PAGINA); await ev(compila(s)); await attesa(400); R.larghezze[w + s] = await ev(TAGLI);
  if (s === 'NNNNNN') await scatta(`pagina-${w}-K`, w); if (s === 'SSSSNS' && w === 375) await scatta('pagina-375-B', w);
  if (s === 'NNNNNN' && (w === 375 || w === 768)) { await ev(AXE + ';1'); R.axe['K' + w] = await ev(AXERUN); } }
await vp(320); await vai(PAGINA); await ev(compila('NNNNNN')); await attesa(400); R.larghezze['320K'] = await ev(TAGLI);
await vp(375); await vai(PAGINA); await scatta('vuota-375', 375);
// tastiera
await vp(1024); await vai(PAGINA); await ev(`document.activeElement.blur();window.scrollTo(0,0);1`);
const tasto = async (key, code, k) => { await cmd('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: k }); await cmd('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: k }); };
const fuoco = `(()=>{const a=document.activeElement;const l=a.closest('label');const s=getComputedStyle(a);const sl=l?getComputedStyle(l):null;
  const vis=(s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>0)||s.boxShadow!=='none'||(sl&&sl.outlineStyle!=='none'&&parseFloat(sl.outlineWidth)>0);return (a.id||a.textContent.slice(0,30)||a.tagName)+(vis?'':' [FUOCO NON VISIBILE]')})()`;
R.tab = []; for (let i = 0; i < 8; i++) { await tasto('Tab', 'Tab', 9); R.tab.push(await ev(fuoco)); }
// tastiera: risponde a tutte con Spazio/frecce
await ev(`document.getElementById('q1-si').focus();1`);
for (let q = 1; q <= 6; q++) { await ev(`document.getElementById('q${q}-si').focus();1`); await tasto(' ', 'Space', 32); }
await ev(`document.getElementById('q5-si').focus();1`); await tasto('ArrowRight', 'ArrowRight', 39); await attesa(200);
R.tastiera = await ev(LEGGI); await attesa(300); R.annuncio = await ev(`document.getElementById('stato').textContent`);
R.etichette = await ev(`[...document.querySelectorAll('input[type=radio]')].map(i=>{const l=document.querySelector('label[for='+i.id+']');const fs=i.closest('fieldset');return i.id+':'+(l?l.textContent:'-')+':'+(fs&&fs.querySelector('legend')?'legend':'-')+':'+(fs.getAttribute('aria-describedby')||'')}).filter(x=>x.includes(':-'))`);
await cmd('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }); await vai(PAGINA); await ev(compila('SSSSSS')); await attesa(50);
R.movimentoRidotto = await ev(`[getComputedStyle(document.getElementById('res')).animationName, getComputedStyle(document.querySelector('.sn .choice')).transitionDuration]`);
await cmd('Emulation.setEmulatedMedia', { features: [] });
R.senzaPointer = await ev(`[...document.querySelectorAll('label.choice,button,a,input[type=radio],summary')].filter(e=>getComputedStyle(e).cursor!=='pointer').map(e=>e.tagName+'.'+e.className)`);
R.rete = await ev(`[...new Set(performance.getEntriesByType('resource').map(e=>new URL(e.name).host))]`); R.memoria = await ev(`[document.cookie, (()=>{try{return localStorage.length}catch(e){return 'n/d'}})()]`);
// iframe
await vp(768); await vai(OSPITE); await attesa(800); R.iframe = { apertura: await ev('msgs.slice()') };
await ev(`document.getElementById('i').contentWindow.eval(${JSON.stringify(compila('NNNNNN'))})`); await attesa(900);
R.iframe.dopo = await ev(`(()=>{const f=document.getElementById('i'),d=f.contentDocument;return {ultimo:msgs.slice(-1)[0],altezza:f.style.height,classe:d.documentElement.className,h1:getComputedStyle(d.querySelector('h1')).display,brand:getComputedStyle(d.querySelector('.brand')).display,corpo:Math.ceil(d.body.getBoundingClientRect().height),scorre:d.documentElement.scrollHeight>f.clientHeight+1,target:d.querySelector('.btn-link').target,href:d.querySelector('.btn-link').href,wa:d.getElementById('btn-whatsapp').href,waTarget:d.getElementById('btn-whatsapp').target,waTesto:d.getElementById('btn-whatsapp').textContent,iframeEsterni:d.querySelectorAll('iframe,embed,object').length}})()`);
await scatta('iframe-768', 768);
// stampa
await vp(1024); await vai(PAGINA); R.pagineStampa = {};
for (const [k, s] of [['A', 'SSSSSS'], ['K', 'NNNNNN']]) { await ev(compila(s)); await attesa(350);
  const { data } = await cmd('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, paperWidth: 8.27, paperHeight: 11.69 });
  fs.writeFileSync(`${OUT}/stampa-${k}.pdf`, Buffer.from(data, 'base64')); R.pagineStampa[k] = (Buffer.from(data, 'base64').toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length; }
fs.writeFileSync(`${OUT}/rapporto.json`, JSON.stringify(R, null, 2)); console.log(JSON.stringify(R, null, 1)); ch.kill(); process.exit(0);
