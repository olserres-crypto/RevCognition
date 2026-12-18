// B-2968: prueba de que, con NEXT_PUBLIC_PLAUSIBLE_SCRIPT_SRC vacia, la web construida no carga ni
// nombra Plausible. Se ejecuta DESPUES de `npm run build` SIN la variable:
//   node scripts/check-plausible-off.mjs        -> exige 0 apariciones (apagado)
//   node scripts/check-plausible-off.mjs --on   -> control positivo (build con la variable): exige >0
import {readdirSync, readFileSync, statSync} from "node:fs";
import {join} from "node:path";

const ROOT = ".next";
const NEEDLES = ["plausible.io", "plausible.init"];
const on = process.argv.includes("--on");

function* walk(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    const st = statSync(p);
    if (st.isDirectory()) yield* walk(p);
    else if (/\.(html|js|json|rsc|txt|meta|body)$/.test(n) && st.size < 20_000_000) yield p;
  }
}

// Solo lo que se SIRVE: HTML/RSC prerenderizado y los chunks del navegador. El JS del servidor
// (`.next/server/**/*.js`, middleware) contiene el literal en una rama muerta; no sale a la red.
// El CSP apagado se prueba en scripts/plausible.test.ts.
const served = (f) => f.startsWith(join(ROOT, "static")) || /\.(html|rsc|body)$/.test(f);

const hits = [];
let scanned = 0;
for (const f of walk(ROOT)) {
  if (f.includes(join(ROOT, "cache")) || !served(f)) continue;
  scanned++;
  const s = readFileSync(f, "utf8");
  for (const n of NEEDLES) if (s.includes(n)) hits.push(`${f} (${n})`);
}
if (scanned < 20) { console.error(`solo ${scanned} ficheros en ${ROOT}: ejecuta antes npm run build`); process.exit(2); }
if (on ? hits.length === 0 : hits.length > 0) {
  console.error(on ? "control positivo: con la variable NO aparece Plausible" : `APAGADO pero aparece Plausible:\n${hits.slice(0, 10).join("\n")}`);
  process.exit(1);
}
console.log(`OK ${on ? "encendido" : "apagado"}: ${scanned} ficheros, ${hits.length} apariciones`);
