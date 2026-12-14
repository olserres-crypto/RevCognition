import type {MetadataRoute} from "next";

const BASE = "https://revcognition.com";
// Rutas sin prefijo de locale (la raíz canónica ES) con la fecha REAL del último
// cambio de contenido. Antes era `new Date()` (hora de build en todas) y Google
// acaba ignorando un lastmod que cambia sin que cambie la página.
// Al cambiar el texto de una página, actualiza aquí su fecha.
// Legales: la fecha de su línea «Última actualización» (messages/*.json `version`).
const PAGES: {path: string; lastModified: string}[] = [
  {path: "", lastModified: "2026-12-14"},
  {path: "/producto", lastModified: "2026-12-14"},
  {path: "/privacy", lastModified: "2026-12-04"},
  {path: "/legal", lastModified: "2026-12-11"},
  {path: "/cookies", lastModified: "2026-10-03"},
  {path: "/opt-out", lastModified: "2026-10-13"},
];
// Cada idioma lleva su propio <url> (Google lo pide así para hreflang en sitemap);
// ES es la raíz sin prefijo y hace de x-default, igual que el hreflang del HTML
// (src/i18n/metadata.ts).
const PREFIX = {es: "", en: "/en", fr: "/fr"} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({path, lastModified}) => {
    const languages = {
      ...Object.fromEntries(
        Object.entries(PREFIX).map(([lang, pre]) => [lang, `${BASE}${pre}${path}`]),
      ),
      "x-default": `${BASE}${path}`,
    };
    return Object.values(PREFIX).map((pre) => ({
      url: `${BASE}${pre}${path}`,
      lastModified,
      alternates: {languages},
    }));
  });
}
