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

// Fragmento de la cuenta (P1401), literal: cola hasta que carga el script y `init()`. Va inline:
// el CSP de la web ya lleva 'unsafe-inline' en script-src (paginas estaticas sin nonce).
// El `||` lo hace valido en cualquier orden respecto al script asincrono.
export const PLAUSIBLE_INIT =
  "window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)}," +
  "plausible.init=plausible.init||function(i){plausible.o=i||{}}; plausible.init()";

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

// B-3009: exclusion voluntaria. El script de Plausible no envia nada si localStorage.plausible_ignore
// es la cadena "true" (leido en el script del sitio el 20-dic). Es por navegador y por dominio: no
// alcanza a app.revcognition.com.
const IGNORE_KEY = "plausible_ignore";
type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

/** localStorage, o null si el navegador no lo da (en algunos, solo leer la propiedad ya lanza). */
export function browserStorage(): StorageLike | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/** true si este navegador esta excluido del contador. */
export function isOptedOut(storage: StorageLike | null): boolean {
  try {
    return storage?.getItem(IGNORE_KEY) === "true";
  } catch {
    return false;
  }
}

/** Pone o quita la marca. Devuelve false si el navegador no la ha guardado. */
export function setOptOut(storage: StorageLike | null, out: boolean): boolean {
  try {
    if (out) storage?.setItem(IGNORE_KEY, "true");
    else storage?.removeItem(IGNORE_KEY);
  } catch {
    return false;
  }
  return storage !== null && isOptedOut(storage) === out;
}
