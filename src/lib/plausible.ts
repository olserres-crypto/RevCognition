// B-2968: Plausible preparado y APAGADO. Un unico interruptor: NEXT_PUBLIC_PLAUSIBLE_SCRIPT_SRC,
// la URL del script PROPIO del sitio que da la cuenta (`https://plausible.io/js/pa-<id>.js`, P1400
// punto 8; ya no `script.js` + `data-domain`). En el build sale de la variable de repositorio
// PLAUSIBLE_SCRIPT_SRC (.github/workflows/deploy.yml). Vacia, ausente o con otra forma = apagado:
// ni script, ni CSP, ni peticion. El valor (P1401) va en la nota de activacion, no en el codigo.
// Plan Starter: eventos sin propiedades, asi que cada pregunta o pack es un OBJETIVO distinto
// (`faq_opened_pregunta-3`, `pack_clicked_pack_600`). Sin datos personales en ningun nombre.
// Fichero sin dependencias: lo ejecuta tambien `node --test` (scripts/plausible.test.ts).

export const PLAUSIBLE_ORIGIN = "https://plausible.io";

const SCRIPT_RE = /^https:\/\/plausible\.io\/js\/pa-[A-Za-z0-9_-]{1,64}\.js$/;
const TRACK_RE = /^[a-z0-9_-]{1,100}$/;
const FAQ_ID_RE = /^pregunta-\d{1,3}$/;

/** URL valida del script del sitio, o "" (apagado). Otra forma cuenta como apagado: nunca llega al CSP. */
export function plausibleScriptSrc(raw: string | undefined = process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_SRC): string {
  const v = (raw ?? "").trim();
  return SCRIPT_RE.test(v) ? v : "";
}

/** Atributos del <script> del sitio, o null si esta apagado. */
export function plausibleScriptProps(src: string = plausibleScriptSrc()) {
  if (!src) return null;
  return {async: true as const, src};
}

// B-3037 (BZ-117): ningun identificador de persona sale hacia Plausible. Un correo puede enlazar
// con `?rc_ref_id=...`; `transformRequest` (opcion oficial de `plausible.init`, docs
// plausible.io/docs/custom-locations) reescribe la direccion (`u`) y la de procedencia (`r`) ANTES
// de enviar: de la query solo quedan estos tres nombres de campana (en minusculas, exactos); todo
// lo demas (rc_ref_id, ref, source, email, gclid, ...) y el `#` se borran. Sus VALORES no se
// filtran: quien construya un enlace no debe poner en ellos un dato de persona. `r` importa: tras la primera pagina, la
// procedencia de la siguiente es nuestra propia URL, con su query.
export const PLAUSIBLE_KEEP_PARAMS = ["utm_source", "utm_medium", "utm_campaign"] as const;

// JS inline (ES5, sin dependencias): es lo que corre en el navegador y lo que prueba el test.
export const PLAUSIBLE_TRANSFORM =
  "function(p){var k=" + JSON.stringify(PLAUSIBLE_KEEP_PARAMS) + ";" +
  "function c(s){try{var u=new URL(s),q=new URLSearchParams();" +
  "u.searchParams.forEach(function(v,n){if(k.indexOf(n)>=0)q.append(n,v)});" +
  "u.search=q.toString();u.hash=\"\";return u.href}catch(e){return null}}" +
  "p.u=c(p.u)||String(p.u).split(/[?#]/)[0];if(p.r)p.r=c(p.r);return p}";

// Fragmento de la cuenta (P1401): cola hasta que carga el script e `init()`, ahora con
// `transformRequest` (B-3037). Va inline: el CSP de la web ya lleva 'unsafe-inline' en script-src
// (paginas estaticas sin nonce). El `||` lo hace valido en cualquier orden respecto al script asincrono.
export const PLAUSIBLE_INIT =
  "window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)}," +
  "plausible.init=plausible.init||function(i){plausible.o=i||{}}; plausible.init({transformRequest:" +
  PLAUSIBLE_TRANSFORM + "})";

/** Origenes que el CSP debe admitir: [] si esta apagado (el CSP no cambia). */
export function plausibleCspSources(src: string = plausibleScriptSrc()): string[] {
  return src ? [PLAUSIBLE_ORIGIN] : [];
}

type ElLike = {
  tagName?: string;
  id?: string;
  open?: boolean;
  closest?: (sel: string) => ElLike | null;
  getAttribute?: (n: string) => string | null;
};

/** Nombre del objetivo de un clic: el `data-track` del elemento o de su ancestro. */
export function eventFromClick(target: ElLike | null): string | null {
  const el = target?.closest?.("[data-track]");
  const v = el?.getAttribute?.("data-track") ?? "";
  return TRACK_RE.test(v) ? v : null;
}

/** Objetivo de abrir una pregunta (`<details id="pregunta-N">`); null si se cierra o no es una pregunta. */
export function eventFromToggle(target: ElLike | null): string | null {
  if (!target || target.tagName?.toUpperCase() !== "DETAILS" || !target.open) return null;
  return FAQ_ID_RE.test(target.id ?? "") ? `faq_opened_${target.id}` : null;
}

/** Dispara un objetivo; no hace nada si Plausible no esta cargado (apagado o bloqueado). */
export function track(name: string): void {
  const w = globalThis as {plausible?: (n: string) => void};
  if (typeof w.plausible === "function") w.plausible(name);
}
