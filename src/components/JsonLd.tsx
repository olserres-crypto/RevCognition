import {getTranslations} from "next-intl/server";
import {routing} from "@/i18n/routing";
import {PACKS} from "@/lib/packs";
import {buildAlternates} from "@/i18n/metadata";

// Datos estructurados (schema.org). Solo campos que constan en la web: razón social,
// NIF y domicilio salen de /legal; precios, de la sección de precios. Sin valoraciones,
// sin reseñas y sin `sameAs` (no hay perfiles externos publicados).
const BASE = "https://revcognition.com";
const ORG_ID = `${BASE}/#organization`;


const PACK_NAME: Record<string, (n: string) => string> = {
  es: (n) => `Pack de ${n} créditos`,
  en: (n) => `${n}-credit pack`,
  fr: (n) => `Pack de ${n} crédits`,
};

function JsonLdScript({data}: {data: object}) {
  // `<` escapado: el JSON va dentro de <script> y no puede cerrarlo un texto.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: json}} />;
}

function localeUrl(locale: string, path = "") {
  return `${BASE}${locale === routing.defaultLocale ? "" : `/${locale}`}${path}`;
}

/** Organization + WebSite + SoftwareApplication (3 packs). Va en el layout: todas las páginas. */
export async function SiteJsonLd({locale}: {locale: string}) {
  const t = await getTranslations({locale, namespace: "metadata"});
  const nf = new Intl.NumberFormat(locale, {useGrouping: "always"});
  const packName = PACK_NAME[locale] ?? PACK_NAME.es;
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": ORG_ID,
            name: "RevCognition",
            legalName: "REVCOGNITION LABS, S.L.",
            url: BASE,
            logo: `${BASE}/logos/logo-square-lg.png`,
            email: "privacy@revcognition.com",
            taxID: "B05885462",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Travessera de Gràcia, 372, planta 4, puerta 1",
              postalCode: "08025",
              addressLocality: "Barcelona",
              addressCountry: "ES",
            },
            founder: {"@type": "Person", name: "Olivier Serres"},
          },
          {
            "@type": "WebSite",
            "@id": `${BASE}/#website`,
            name: "RevCognition",
            url: BASE,
            inLanguage: routing.locales,
            publisher: {"@id": ORG_ID},
          },
          {
            "@type": "SoftwareApplication",
            "@id": `${BASE}/#app`,
            name: "RevCognition",
            description: t("description"),
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url: localeUrl(locale),
            publisher: {"@id": ORG_ID},
            offers: PACKS.map(({prospects: credits, price: amount}) => ({
              "@type": "Offer",
              name: packName(nf.format(credits)),
              price: String(amount),
              priceCurrency: "EUR",
              // B-2969: cada oferta apunta a la pagina de precios de su idioma.
              url: buildAlternates(locale, "/precios").canonical,
              priceSpecification: {
                "@type": "PriceSpecification",
                price: String(amount),
                priceCurrency: "EUR",
                valueAddedTaxIncluded: false,
              },
            })),
          },
        ],
      }}
    />
  );
}

/** FAQPage con las preguntas que /producto muestra de verdad (mismo texto, misma fuente). */
export async function FaqJsonLd({locale}: {locale: string}) {
  const t = await getTranslations({locale, namespace: "producto.faq"});
  return <FaqPageJsonLd url={localeUrl(locale, "/producto")} items={t.raw("items") as {q: string; a: string}[]} />;
}

/** FAQPage de una pagina cualquiera: `items` tiene que ser el mismo texto que la pagina muestra. */
export function FaqPageJsonLd({url, items}: {url: string; items: {q: string; a: string}[]}) {
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        url,
        mainEntity: items.map(({q, a}) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: {"@type": "Answer", text: a},
        })),
      }}
    />
  );
}
