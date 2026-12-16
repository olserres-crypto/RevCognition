// B-2982: comprobacion de la web publica DESPUES de publicar (paso final de deploy.yml).
//
// El 14-dic un despliegue acabo en verde y la portada y 6 rutas dieron 404 casi 14 h
// sin que nadie lo viera. Este paso pide la portada y varias rutas y sale con 1 si
// alguna no da 200 CON su contenido (un 200 en blanco tambien es caida).
//
// Uso: node scripts/check-live.mjs [base]   (por defecto https://revcognition.com)
// Variables: CHECK_LIVE_EXTRA="/ruta|marca,..." anade rutas (para probar que falla);
//            CHECK_LIVE_INTENTOS y CHECK_LIVE_ESPERA_MS (reintentos: el alias de
//            Cloudflare tarda unos segundos en apuntar al despliegue nuevo).
//
// Las mismas rutas mira cada hora el cron del VPS (app: scripts/web_publica_monitor.py).
// Si cambias una lista, cambia la otra.

const BASE = (process.argv[2] || "https://revcognition.com").replace(/\/$/, "");
const canonical = (ruta) =>
  `<link rel="canonical" href="https://revcognition.com${ruta === "/" ? "" : ruta}"`;

const RUTAS = [
  ["/", canonical("/")],
  ["/fr", canonical("/fr")],
  ["/producto", canonical("/producto")],
  ["/pricing.md", "# RevCognition"],
  ["/fr/tarifs", canonical("/fr/tarifs")], // B-2969
  ["/legal", canonical("/legal")],
  ["/llms.txt", "# RevCognition"],
];
for (const extra of (process.env.CHECK_LIVE_EXTRA || "").split(",").filter(Boolean)) {
  const [ruta, marca = ""] = extra.split("|");
  RUTAS.push([ruta, marca]);
}

const INTENTOS = Number(process.env.CHECK_LIVE_INTENTOS || 6);
const ESPERA_MS = Number(process.env.CHECK_LIVE_ESPERA_MS || 20000);
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

async function mirar(ruta, marca) {
  try {
    const res = await fetch(BASE + ruta, {
      redirect: "manual",
      headers: {"User-Agent": "revcognition-deploy-check/1", "Cache-Control": "no-cache"},
      signal: AbortSignal.timeout(20000),
    });
    if (res.status !== 200) return `HTTP ${res.status}`;
    const cuerpo = await res.text();
    if (marca && !cuerpo.includes(marca)) return "200 sin su contenido";
    return null;
  } catch (e) {
    return `sin respuesta (${e.name})`;
  }
}

let pendientes = RUTAS;
let fallos = [];
for (let i = 1; i <= INTENTOS; i++) {
  fallos = [];
  for (const [ruta, marca] of pendientes) {
    const motivo = await mirar(ruta, marca);
    if (motivo) fallos.push([ruta, marca, motivo]);
    else console.log(`OK   ${BASE}${ruta}`);
  }
  if (!fallos.length) break;
  pendientes = fallos.map(([ruta, marca]) => [ruta, marca]);
  if (i < INTENTOS) {
    console.log(`Intento ${i}/${INTENTOS}: ${fallos.length} ruta(s) sin responder; reintento en ${ESPERA_MS / 1000}s`);
    await dormir(ESPERA_MS);
  }
}

if (fallos.length) {
  for (const [ruta, , motivo] of fallos) {
    console.log(`::error::Web publica caida tras publicar: ${BASE}${ruta} -> ${motivo}`);
  }
  process.exit(1);
}
console.log(`Web publica OK: ${RUTAS.length} rutas con su contenido.`);
