import type {MetadataRoute} from "next";
import {PAGE_DATES} from "@/lib/page-dates";
import {buildAlternates} from "@/i18n/metadata";
import {localesFor, routing} from "@/i18n/routing";

// Rutas sin prefijo de locale (la raiz canonica ES) con la fecha REAL del ultimo
// cambio de contenido (src/lib/page-dates.ts, la misma que la linea visible
// «Actualizado el», B-2966; desde P1388 solo en el JSON-LD). Antes era `new Date()` (hora de build en todas) y Google
// acaba ignorando un lastmod que cambia sin que cambie la pagina.
const PAGES = Object.entries(PAGE_DATES).map(([path, lastModified]) => ({path, lastModified}));
// Cada idioma lleva su propio <url> (Google lo pide así para hreflang en sitemap);
// ES es la raíz sin prefijo y hace de x-default, igual que el hreflang del HTML. El juego
// de URLs sale de buildAlternates (src/i18n/metadata.ts): con `pathnames` (B-2969) cada
// idioma tiene su nombre de ruta (/precios, /en/pricing, /fr/tarifs) y aqui no se repite.
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({path, lastModified}) => {
    const {languages} = buildAlternates(routing.defaultLocale, path);
    return localesFor(path).map((locale) => ({
      url: buildAlternates(locale, path).canonical,
      lastModified,
      alternates: {languages},
    }));
  });
}
