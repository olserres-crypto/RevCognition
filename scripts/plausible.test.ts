// B-2968: pruebas del interruptor de Plausible. `node --test scripts/plausible.test.ts` (Node >= 22.18).
import {test} from "node:test";
import assert from "node:assert/strict";
import {
  plausibleDomain, plausibleScriptProps, plausibleCspSources, eventFromClick, eventFromToggle, track,
} from "../src/lib/plausible.ts";
import {buildCsp} from "../src/lib/security-headers.ts";

test("apagado: variable ausente, vacia o con forma rara", () => {
  for (const v of [undefined, "", "   ", "a b", "x.com;script-src *", "https://x.com", "-x.com"]) {
    assert.equal(plausibleDomain(v), "", String(v));
  }
  assert.equal(plausibleScriptProps(plausibleDomain(undefined)), null);
  assert.deepEqual(plausibleCspSources(""), []);
});

test("apagado: el CSP no cambia ni nombra Plausible", () => {
  const off = buildCsp([]);
  assert.equal(off, buildCsp(plausibleCspSources("")));
  assert.ok(!/plausible/i.test(off));
  assert.ok(off.includes("https://static.cloudflareinsights.com"));
});

test("encendido: script con el dominio y CSP solo en script-src y connect-src", () => {
  const d = plausibleDomain(" revcognition.com ");
  assert.equal(d, "revcognition.com");
  assert.deepEqual(plausibleScriptProps(d), {defer: true, "data-domain": "revcognition.com", src: "https://plausible.io/js/script.js"});
  const on = buildCsp(plausibleCspSources(d)).split("; ");
  const hit = on.filter((x) => x.includes("plausible.io")).map((x) => x.split(" ")[0]);
  assert.deepEqual(hit, ["script-src", "connect-src"]);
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
