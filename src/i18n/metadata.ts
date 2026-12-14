import {routing} from "./routing";

const BASE = "https://revcognition.com";

// path = locale-agnostic pathname, e.g. "" (home) or "/producto". Returns a self-referencing
// canonical for the given locale + full hreflang language set.
export function buildAlternates(locale: string, path: string) {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return {
    canonical: `${BASE}${prefix}${path}`,
    languages: {
      es: `${BASE}${path}`,
      en: `${BASE}/en${path}`,
      fr: `${BASE}/fr${path}`,
      "x-default": `${BASE}${path}`,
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
