// B-2966 (1344A, trampa C3): ninguna frase publicada puede decir que se quita la
// aprobacion sin la condicion «cuando hayas aprobado a mano los primeros». El FAQPage
// (JSON-LD de /producto) copia esas frases tal cual: un texto que la pierda la llevaria
// a Google y a las IA. Recorre TODOS los textos de messages/*.json, no solo el FAQ.
import {readFileSync} from "node:fs";

const QUITAR = {
  es: /quitar la aprobaci|desactivar la aprobaci|sin aprobaci[oó]n previa/i,
  fr: /supprimer la validation|d[ée]sactiver la validation|sans validation pr[ée]alable/i,
  en: /remove approval|turn off approval|disable approval|without prior approval/i,
};
const CONDICION = {es: /a mano/i, fr: /[àa] la main/i, en: /by hand/i};

function* textos(obj, ruta = "") {
  if (typeof obj === "string") yield [ruta, obj];
  else if (obj && typeof obj === "object")
    for (const [k, v] of Object.entries(obj)) yield* textos(v, ruta ? `${ruta}.${k}` : k);
}

let fallos = 0;
for (const l of Object.keys(QUITAR)) {
  const m = JSON.parse(readFileSync(`messages/${l}.json`, "utf8"));
  for (const [ruta, s] of textos(m)) {
    if (QUITAR[l].test(s) && !CONDICION[l].test(s)) {
      console.error(`FALLO ${l}:${ruta} dice que se quita la aprobacion sin la condicion (1344A)`);
      fallos++;
    }
  }
}
if (fallos) process.exit(1);
console.log("FAQ/condicion 1344A OK en es, fr, en");
