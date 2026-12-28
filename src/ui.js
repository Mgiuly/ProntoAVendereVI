// Interfaccia — Progetto 13. Logica in logica.js, testi in testi.js.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var T = TESTI, S = SERVIZIO;
  var NOMI = { verde: 'Verde', giallo: 'Giallo', rosso: 'Rosso' };
  var ICONE = {
    verde: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    giallo: '<path d="M12 7v6"/><path d="M12 16.5v.5"/>',
    rosso: '<path d="M7 7l10 10"/><path d="M17 7L7 17"/>'
  };

  $('titolo').textContent = T.titolo;
  $('sottotitolo').textContent = T.sottotitolo;
  $('regola').innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.5v.5"/></svg><span>' + esc(T.regola) + '</span>';
  $('limiti').textContent = T.limiti;
  $('fonti').textContent = T.fonti;
  document.querySelector('#scheda-limiti .scheda-testo').textContent = T.schedaImpianti;
  $('btn-print').textContent = S.stampa;
  $('btn-contatto').textContent = S.bottone;
  $('btn-whatsapp').textContent = S.whatsapp;

  $('domande').innerHTML = T.domande.map(function (d) {
    var id = 'q' + d.n;
    return '<li class="domanda"><fieldset aria-describedby="' + id + '-t">' +
      '<legend><span class="n" aria-hidden="true">' + d.n + '</span><span class="nome">' + esc(d.nome) + '</span></legend>' +
      '<p class="testo-domanda" id="' + id + '-t">' + esc(d.domanda) + '</p>' +
      '<div class="sn">' +
      '<label class="choice" for="' + id + '-si"><input type="radio" name="' + id + '" id="' + id + '-si" value="si"><span>Sì</span></label>' +
      '<label class="choice" for="' + id + '-no"><input type="radio" name="' + id + '" id="' + id + '-no" value="no"><span>No</span></label>' +
      '</div></fieldset></li>';
  }).join('');

  var risposte = function () {
    return T.domande.map(function (d) {
      var c = document.querySelector('input[name=q' + d.n + ']:checked');
      return c ? c.value === 'si' : null;
    });
  };

  function rimedioHtml(n, v) {
    var d = T.domande[n - 1], prio = v.priorita5 && n === 5;
    var h = '<li class="rimedio' + (prio ? ' prio' : '') + '">' +
      '<h3>' + (prio ? '<span class="etichetta">' + esc(S.etichettaPriorita) + '</span>' : '') + 'Domanda ' + d.n + ' — ' + esc(d.nome) + '</h3>';
    if (prio && v.esito === 'rosso') h += '<p class="riga-prio">' + esc(T.priorita5) + '</p>';
    h += '<p>' + esc(d.rimedio) + '</p>';
    if (n === 4) h += '<details class="scheda"><summary>Scheda breve sugli impianti</summary><p class="scheda-testo">' + esc(T.schedaImpianti) + '</p></details>';
    return h + '</li>';
  }

  function oggi() {
    return new Date().toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  var ultimo = null, prima = true;
  function render() {
    var r = risposte(), v = valuta(r), html, annuncio;
    if (!v.completo) {
      var k = r.filter(function (x) { return x === null; }).length;
      html = '<p class="invito">' + esc(S.mancano(k)) + '</p>';
      annuncio = S.mancano(k);
      $('invito').textContent = ''; $('invito').hidden = true;
      $('btn-print').hidden = true; prima = true; $('res').classList.remove('reveal');
    } else {
      var col = colore(v.esito);
      var testo = v.esito === 'rosso' ? T.esiti.rosso : v.esito === 'verde' ? T.esiti.verde : T.esiti.giallo;
      html = '<div class="esito ' + col + '">' +
        '<svg class="icona" aria-hidden="true" viewBox="0 0 24 24">' + ICONE[col] + '</svg>' +
        '<div><p class="kicker">Semaforo: ' + NOMI[col] + '</p>' +
        '<p class="big" id="r-titolo">' + esc(TITOLI[v.esito]) + '</p></div></div>';
      if (v.esito === 'giallo-rafforzato') html += '<p class="riga-prio top">' + esc(T.priorita5) + '</p>';
      html += '<p class="testo-esito">' + esc(testo) + '</p>';
      if (v.rimedi.length) html += '<h2>Che cosa manca e chi lo risolve</h2><ol class="rimedi" id="r-rimedi">' + v.rimedi.map(function (n) { return rimedioHtml(n, v); }).join('') + '</ol>';
      html = '<div class="print-only riepilogo"><strong>Riepilogo del ' + esc(oggi()) + '.</strong> Le tue risposte: ' +
        T.domande.map(function (d, i) { return d.n + '. ' + esc(d.nome) + ': ' + (r[i] ? 'Sì' : 'No'); }).join(' · ') + '.</div>' + html;
      $('invito').textContent = S.invito[v.esito]; $('invito').hidden = false;
      $('btn-print').hidden = false;
      annuncio = 'Semaforo ' + NOMI[col] + ': ' + TITOLI[v.esito] + '. ' + (v.rimedi.length ? 'Punti da sistemare: ' + v.rimedi.length + '.' : 'Nessun punto da sistemare.');
    }
    // scheda impianti: sotto il rimedio 4 se compare, altrimenti nei limiti (mai due volte)
    $('scheda-limiti').hidden = v.completo && r[3] === false;
    if (html === ultimo) return;
    var primoAvvio = ultimo === null;
    ultimo = html; $('res').innerHTML = html;
    if (v.completo && prima) { $('res').classList.add('reveal'); prima = false; }
    if (!primoAvvio) { $('stato').textContent = ''; setTimeout(function () { $('stato').textContent = annuncio; }, 60); }
  }

  $('f').addEventListener('change', render);
  $('f').addEventListener('submit', function (e) { e.preventDefault(); });
  $('btn-print').addEventListener('click', function () { window.print(); });
  // in stampa la scheda impianti va per intero: apre i <details> chiusi e li richiude dopo
  var aperti = [];
  window.addEventListener('beforeprint', function () { aperti = [].filter.call(document.querySelectorAll('details.scheda'), function (d) { return !d.open; }); aperti.forEach(function (d) { d.open = true; }); });
  window.addEventListener('afterprint', function () { aperti.forEach(function (d) { d.open = false; }); aperti = []; });
  render();

  // Altezza dinamica nell'iframe — stesso protocollo delle utility pubblicate
  (function () {
    if (window.parent === window) return;
    var last = 0;
    var send = function () {
      var height = Math.ceil(document.body.getBoundingClientRect().height);
      if (height && height !== last) { last = height; window.parent.postMessage({ source: 'gb-calcolatore', type: 'height', height: height }, '*'); }
    };
    if ('ResizeObserver' in window) new ResizeObserver(send).observe(document.body);
    window.addEventListener('load', send); send();
  })();
})();
