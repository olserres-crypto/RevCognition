// Fecha REAL del ultimo cambio de contenido de cada pagina (ruta sin prefijo de idioma).
// La leen el sitemap (`lastmod`) y el JSON-LD `WebPage.dateModified` (B-2966; desde P1388 ya no
// se ve en la pagina): una sola
// fuente para que no digan cosas distintas. Al cambiar el texto de una pagina, cambia
// aqui su fecha. Legales: la fecha de su linea «Ultima actualizacion» (messages `version`).
export const PAGE_DATES: Record<string, string> = {
  // P1388: fecha PROVISIONAL del dia D (18-dic); si se publica otro dia, se cambia en D8.
  "": "2026-12-18",
  "/producto": "2026-12-18",
  "/precios": "2026-12-18",
  "/privacy": "2026-12-18",
  "/legal": "2026-12-11",
  // carril-139-PLAUSIBLE-LEGAL: FECHA PROVISIONAL (18-dic, dia en que se preparo). Cookies 1.1 lleva la
  // frase de Plausible (doc 07 §7.2) y sale JUNTO a la activacion (`carril-139-PLAUSIBLE`). El dia que se
  // publique, cambia ESTA fecha y la de `cookies.version` en messages/{es,fr,en}.json (mismo dia).
  // 140-WEB (B-3009): 1.2 con el interruptor de Plausible. FECHA PROVISIONAL (20-dic), misma regla.
  "/cookies": "2026-12-20",
  "/opt-out": "2026-10-13",
  // B-2970: FECHA PROVISIONAL (20-dic). Es la unica: la linea «Dernière mise à jour» sale de aqui.
  "/rgpd-francia": "2026-12-20",
  // B-2973: FECHA PROVISIONAL (22-dic, dia de la vista previa). Se cambia el dia que se publique.
  "/alternativa-agencia": "2026-12-22",
};
