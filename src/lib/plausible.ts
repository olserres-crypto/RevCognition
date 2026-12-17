// B-2968: Plausible preparado y APAGADO. Un unico interruptor: NEXT_PUBLIC_PLAUSIBLE_DOMAIN
// (el dominio del sitio en Plausible). Vacia o ausente = apagado: ni script, ni CSP, ni peticion.
// Plan Starter: eventos sin propiedades, asi que cada pregunta o pack es un OBJETIVO distinto
// (`faq_opened_pregunta-3`, `pack_clicked_pack_600`). Sin datos personales en ningun nombre.
// Fichero sin dependencias: lo ejecuta tambien `node --test` (scripts/plausible.test.ts).

export const PLAUSIBLE_ORIGIN = "https://plausible.io";
export const PLAUSIBLE_SCRIPT_SRC = `${PLAUSIBLE_ORIGIN}/js/script.js`;

const DOMAIN_RE = /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/i;
const TRACK_RE = /^[a-z0-9_-]{1,100}$/;
const FAQ_ID_RE = /^pregunta-\d{1,3}$/;

/** Dominio valido o "" (apagado). Un valor con forma rara cuenta como apagado, nunca se cuela en el CSP. */
export function plausibleDomain(raw: string | undefined = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN): string {
  const v = (raw ?? "").trim();
  return DOMAIN_RE.test(v) ? v : "";
}

/** Atributos del <script>, o null si esta apagado. */
export function plausibleScriptProps(domain: string = plausibleDomain()) {
  if (!domain) return null;
  return {defer: true as const, "data-domain": domain, src: PLAUSIBLE_SCRIPT_SRC};
}

/** Origenes que el CSP debe admitir: [] si esta apagado (el CSP no cambia). */
export function plausibleCspSources(domain: string = plausibleDomain()): string[] {
  return domain ? [PLAUSIBLE_ORIGIN] : [];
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
