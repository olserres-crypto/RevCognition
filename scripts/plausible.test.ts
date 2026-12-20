// B-2968: pruebas del interruptor de Plausible. `node --test scripts/plausible.test.ts` (Node >= 22.18).
import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {
  plausibleScriptSrc, plausibleScriptProps, plausibleCspSources, PLAUSIBLE_INIT, eventFromClick, eventFromToggle, track, isOptedOut, setOptOut,
} from "../src/lib/plausible.ts";
import {buildCsp} from "../src/lib/security-headers.ts";

// P1400 punto 8: el id real aun no ha llegado; este es de prueba, no el de la cuenta.
const PA = "https://plausible.io/js/pa-PRUEBA_id-123.js";

test("apagado: variable ausente, vacia o con forma rara", () => {
  for (const v of [
    undefined, "", "   ", "revcognition.com", "https://plausible.io/js/script.js",
    "http://plausible.io/js/pa-x.js", "https://plausible.io.evil.com/js/pa-x.js",
    "https://plausible.io/js/pa-x.js;script-src *", "https://plausible.io/js/pa-.js", "https://plausible.io/js/pa-a b.js",
  ]) {
    assert.equal(plausibleScriptSrc(v), "", String(v));
  }
  assert.equal(plausibleScriptProps(plausibleScriptSrc(undefined)), null);
  assert.deepEqual(plausibleCspSources(""), []);
});

test("apagado: el CSP no cambia ni nombra Plausible", () => {
  const off = buildCsp([]);
  assert.equal(off, buildCsp(plausibleCspSources("")));
  assert.ok(!/plausible/i.test(off));
  assert.ok(off.includes("https://static.cloudflareinsights.com"));
});

test("encendido: script propio del sitio, async, y CSP solo en script-src y connect-src", () => {
  const src = plausibleScriptSrc(` ${PA} `);
  assert.equal(src, PA);
  assert.deepEqual(plausibleScriptProps(src), {async: true, src: PA});
  const on = buildCsp(plausibleCspSources(src)).split("; ");
  const hit = on.filter((x) => x.includes("plausible.io")).map((x) => x.split(" ")[0]);
  assert.deepEqual(hit, ["script-src", "connect-src"]);
});

test("P1401: la URL real de la cuenta enciende; el fragmento es el literal de la cuenta", () => {
  const real = "https://plausible.io/js/pa-uEoTM082B-EVA3nv1RfL_.js";
  assert.equal(plausibleScriptSrc(real), real);
  assert.equal(PLAUSIBLE_INIT,
    "window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}}; plausible.init()");
});

test("init: el fragmento crea la cola y llama a plausible.init()", () => {
  const g = globalThis as {plausible?: {(...a: unknown[]): void; q?: unknown[][]; o?: unknown; init?: unknown}};
  delete g.plausible;
  new Function("window", PLAUSIBLE_INIT)(globalThis);
  assert.equal(typeof g.plausible, "function");
  assert.deepEqual(g.plausible!.o, {});
  g.plausible!("cta_signup_clicked");
  assert.equal(g.plausible!.q?.length, 1);
  assert.equal(g.plausible!.q?.[0]?.[0], "cta_signup_clicked");
  delete g.plausible;
});

test("eventos: objetivo por pregunta y por boton, sin propiedades ni datos", () => {
  const el = (attrs: Record<string, string>) => ({getAttribute: (n: string) => attrs[n] ?? null});
  const btn = {closest: () => el({"data-track": "pack_clicked_pack_600"})};
  assert.equal(eventFromClick(btn), "pack_clicked_pack_600");
  assert.equal(eventFromClick({closest: () => el({"data-track": "mal nombre@x.com"})}), null);
  assert.equal(eventFromClick({closest: () => null}), null);
  assert.equal(eventFromClick(null), null);
  assert.equal(eventFromToggle({tagName: "DETAILS", id: "pregunta-3", open: true}), "faq_opened_pregunta-3");
  assert.equal(eventFromToggle({tagName: "DETAILS", id: "pregunta-3", open: false}), null);
  assert.equal(eventFromToggle({tagName: "DETAILS", id: "otra", open: true}), null);
  assert.equal(eventFromToggle({tagName: "DIV", id: "pregunta-3", open: true}), null);
});

test("track sin Plausible cargado no hace nada ni lanza", () => {
  assert.doesNotThrow(() => track("cta_signup_clicked"));
  const calls: string[] = [];
  (globalThis as {plausible?: (n: string) => void}).plausible = (n) => calls.push(n);
  track("cta_signup_clicked");
  delete (globalThis as {plausible?: unknown}).plausible;
  assert.deepEqual(calls, ["cta_signup_clicked"]);
});

// B-3009: interruptor de la politica de cookies.
const memoria = (init: Record<string, string> = {}) => {
  const m = new Map(Object.entries(init));
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  };
};

test("exclusion: activar deja la marca que lee el script de Plausible; desactivar la borra", () => {
  const s = memoria();
  assert.equal(isOptedOut(s), false);
  assert.equal(setOptOut(s, true), true);
  // El script compara con la cadena "true", no con 1 ni con cualquier valor.
  assert.equal(s.getItem("plausible_ignore"), "true");
  assert.equal(isOptedOut(s), true);
  assert.equal(setOptOut(s, false), true);
  assert.equal(s.getItem("plausible_ignore"), null);
  assert.equal(isOptedOut(s), false);
});

test("exclusion: otro valor en la marca cuenta como NO excluido (el script tampoco lo respeta)", () => {
  assert.equal(isOptedOut(memoria({plausible_ignore: "1"})), false);
});

test("exclusion: si el navegador no deja guardar, no lanza y dice que no se guardo", () => {
  const roto = {
    getItem: () => { throw new Error("SecurityError"); },
    setItem: () => { throw new Error("QuotaExceededError"); },
    removeItem: () => { throw new Error("SecurityError"); },
  };
  assert.equal(isOptedOut(roto), false);
  assert.equal(setOptOut(roto, true), false);
  assert.equal(isOptedOut(null), false);
  assert.equal(setOptOut(null, true), false);
});

test("B-3009: los tres idiomas traen el hueco del boton, una sola vez", () => {
  for (const l of ["es", "fr", "en"]) {
    const m = JSON.parse(readFileSync(new URL(`../messages/${l}.json`, import.meta.url), "utf8"));
    const texts = m.cookies.sections.flatMap((x: {optOut?: {text: string}}) => (x.optOut ? [x.optOut.text] : []));
    assert.equal(texts.length, 1, l);
    assert.equal(texts[0].split("[toggle]").length, 2, l);
  }
});
