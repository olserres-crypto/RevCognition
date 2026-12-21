// B-2968: pruebas del interruptor de Plausible. `node --test scripts/plausible.test.ts` (Node >= 22.18).
import {test} from "node:test";
import assert from "node:assert/strict";
import {
  plausibleScriptSrc, plausibleScriptProps, plausibleCspSources, PLAUSIBLE_INIT, PLAUSIBLE_TRANSFORM, eventFromClick, eventFromToggle, track,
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

test("P1401: la URL real de la cuenta enciende; el fragmento es el literal de la cuenta + transformRequest", () => {
  const real = "https://plausible.io/js/pa-uEoTM082B-EVA3nv1RfL_.js";
  assert.equal(plausibleScriptSrc(real), real);
  assert.equal(PLAUSIBLE_INIT,
    "window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}}; plausible.init({transformRequest:" +
    PLAUSIBLE_TRANSFORM + "})");
});

type Payload = {n?: string; u?: string; r?: string | null};
type Opts = {transformRequest: (p: Payload) => Payload};
type G = {plausible?: {(...a: unknown[]): void; q?: unknown[][]; o?: Opts; init?: unknown}};

// El transformRequest que de verdad queda registrado al ejecutar el fragmento inline.
function registeredTransform(): (p: Payload) => Payload {
  const g = globalThis as G;
  delete g.plausible;
  new Function("window", PLAUSIBLE_INIT)(globalThis);
  const fn = g.plausible!.o!.transformRequest;
  delete g.plausible;
  return fn;
}

test("B-3037: rc_ref_id (y todo parametro que no sea de campana) no sale hacia Plausible", () => {
  const tr = registeredTransform();
  const out = tr({n: "pageview", u: "https://revcognition.com/fr/producto?rc_ref_id=8f2c-uuid&utm_source=mail&email=a%40b.com#x", r: null});
  assert.equal(out.u, "https://revcognition.com/fr/producto?utm_source=mail");
  assert.equal(out.r, null);
  assert.equal(out.n, "pageview");
  for (const u of [
    "https://revcognition.com/?rc_ref_id=1",
    "https://revcognition.com/?RC_REF_ID=1",
    "https://revcognition.com/?a=1&rc_ref_id=1&rc_ref_id=2",
    "https://revcognition.com/#rc_ref_id=1",
    "https://revcognition.com/?gclid=x&fbclid=y&utm_content=persona-123&utm_term=z",
  ]) {
    assert.equal(tr({u}).u, "https://revcognition.com/", u);
  }
  const keep = "https://revcognition.com/precios?utm_source=li&utm_medium=social&utm_campaign=dic";
  assert.equal(tr({u: keep}).u, keep);
  // ref y source son texto libre: tambien se borran (revision B-3037).
  assert.equal(tr({u: keep + "&ref=8f2c-uuid&source=x&UTM_SOURCE=y"}).u, keep);
});

test("B-3037: la procedencia (r) tambien se limpia; la que no es URL queda null", () => {
  const tr = registeredTransform();
  assert.equal(tr({u: "https://revcognition.com/precios", r: "https://revcognition.com/fr?rc_ref_id=8f2c"}).r,
    "https://revcognition.com/fr");
  assert.equal(tr({u: "https://revcognition.com/", r: "no es url"}).r, null);
  assert.equal(tr({u: "https://revcognition.com/", r: ""}).r, "");
  // u ilegible: se corta en ? o # y nunca lleva la query.
  assert.equal(tr({u: "/x?rc_ref_id=1"}).u, "/x");
});

test("init: el fragmento crea la cola y llama a plausible.init()", () => {
  const g = globalThis as G;
  delete g.plausible;
  new Function("window", PLAUSIBLE_INIT)(globalThis);
  assert.equal(typeof g.plausible, "function");
  assert.equal(typeof g.plausible!.o!.transformRequest, "function");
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
