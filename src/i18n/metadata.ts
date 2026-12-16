import {localizedPath, routing} from "./routing";

const BASE = "https://revcognition.com";

// path = ruta interna sin idioma, p. ej. "" (portada), "/producto" o "/precios". Devuelve el
// canonical del idioma + el juego de hreflang. B-2969: cada idioma con SU nombre de ruta
// (`pathnames` de routing.ts: /precios, /en/pricing, /fr/tarifs).
export function buildAlternates(locale: string, path: string) {
  const url = (l: string) =>
    `${BASE}${l === routing.defaultLocale ? "" : `/${l}`}${localizedPath(l, path)}`;
  return {
    canonical: url(locale),
    languages: {
      es: url("es"),
      en: url("en"),
      fr: url("fr"),
      "x-default": url(routing.defaultLocale),
    },
  };
}

const OG_LOCALE: Record<string, string> = {es: "es_ES", en: "en_US", fr: "fr_FR"};

// Open Graph y Twitter propios de una página. Si una página no los define, Next
// hereda los del layout (los de la portada: título, descripción y og:url de la
// home). Imagen: la de marca del idioma, como en la portada.
export function buildSocial(locale: string, path: string, title: string, description: string, alt?: string) {
  const image = `/og-${OG_LOCALE[locale] ? locale : routing.defaultLocale}.png`;
  return {
    openGraph: {
      title,
      description,
      url: buildAlternates(locale, path).canonical,
      siteName: "RevCognition",
      locale: OG_LOCALE[locale] ?? OG_LOCALE.es,
      type: "website" as const,
      images: [{url: image, width: 1200, height: 630, ...(alt ? {alt} : {})}],
    },
    twitter: {card: "summary_large_image" as const, title, description, images: [image]},
  };
}
