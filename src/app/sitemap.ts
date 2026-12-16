import type {MetadataRoute} from "next";
import {PAGE_DATES} from "@/lib/page-dates";

const BASE = "https://revcognition.com";
// Rutas sin prefijo de locale (la raiz canonica ES) con la fecha REAL del ultimo
// cambio de contenido (src/lib/page-dates.ts, la misma que la linea visible
// «Actualizado el», B-2966). Antes era `new Date()` (hora de build en todas) y Google
// acaba ignorando un lastmod que cambia sin que cambie la pagina.
const PAGES = Object.entries(PAGE_DATES).map(([path, lastModified]) => ({path, lastModified}));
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
