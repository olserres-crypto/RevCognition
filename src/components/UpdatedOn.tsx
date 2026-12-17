import {PAGE_DATES} from "@/lib/page-dates";
import {buildAlternates} from "@/i18n/metadata";

/**
 * B-2966 + P1388: la fecha de la pagina ya NO se ve (la linea «Actualizado el …» rompia el pie).
 * Sigue en el sitemap (`lastmod`) y aqui, en los datos estructurados: un `WebPage` con
 * `dateModified`, misma fuente (PAGE_DATES) para que no digan cosas distintas.
 */
export function PageDateJsonLd({locale, path}: {locale: string; path: string}) {
  const iso = PAGE_DATES[path];
  if (!iso) return null;
  const url = buildAlternates(locale, path).canonical;
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    inLanguage: locale,
    dateModified: iso,
  }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: json}} />;
}
