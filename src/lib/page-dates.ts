// Fecha REAL del ultimo cambio de contenido de cada pagina (ruta sin prefijo de idioma).
// La leen el sitemap (`lastmod`) y el JSON-LD `WebPage.dateModified` (B-2966; desde P1388 ya no
// se ve en la pagina): una sola
// fuente para que no digan cosas distintas. Al cambiar el texto de una pagina, cambia
// aqui su fecha. Legales: la fecha de su linea «Ultima actualizacion» (messages `version`).
export const PAGE_DATES: Record<string, string> = {
  "": "2026-12-16",
  "/producto": "2026-12-16",
  "/precios": "2026-12-16",
  "/privacy": "2026-12-04",
  "/legal": "2026-12-11",
  "/cookies": "2026-10-03",
  "/opt-out": "2026-10-13",
};
