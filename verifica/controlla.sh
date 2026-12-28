#!/bin/bash
# Compila, prova, controlla in Chrome (64 combinazioni, axe, larghezze, iframe, tastiera, stampa).
cd "$(dirname "$0")/.." || exit 1
node build.mjs && node --test test/ | grep -E "✖|ℹ (pass|fail)"
node verifica/cdp.mjs > /dev/null || echo "ERRORE nel controllo Chrome"
node -e 'const r=JSON.parse(require("fs").readFileSync("verifica/s3/rapporto.json"));console.log("64 casi",r.casi64.ok,"ko",r.casi64.ko.length,"axe stati",Object.keys(r.axe).length,"axe puliti",Object.values(r.axe).every(x=>!x.violazioni.length&&!x.incomplete.length),"tagli",Object.values(r.larghezze).flat().length,"pagine",JSON.stringify(r.pagineStampa))'
