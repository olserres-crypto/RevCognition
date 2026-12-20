import type {Metadata} from "next";
import {Instrument_Sans} from "next/font/google";
import {notFound} from "next/navigation";
import {NextIntlClientProvider, hasLocale} from "next-intl";
import {setRequestLocale, getTranslations, getMessages} from "next-intl/server";
import {PROPUESTA_PRECIOS, listaVisible} from "@/lib/flags";
import {routing} from "@/i18n/routing";
import {buildAlternates} from "@/i18n/metadata";
import {MotionProvider} from "@/components/providers/MotionProvider";
import {SiteJsonLd} from "@/components/JsonLd";
import {PlausibleEvents} from "@/components/analytics/PlausibleEvents";
import {PLAUSIBLE_INIT, plausibleScriptProps} from "@/lib/plausible";
import "../globals.css";

// B-2969 (1449A, 1459B): sin su «si», los textos comparativos y los de la propuesta de precios
// no viajan al navegador. El proveedor del cliente lleva TODOS los mensajes en el HTML (carga de RSC): sin este filtro,
// la tabla apagada seguiria legible para buscadores e IA dentro del propio HTML.
// B-2966 (Lighthouse, 20-dic): la carga de React viaja dentro del HTML, y con todos los mensajes cada
// portada llevaba tambien los textos legales y los de /producto. Estos espacios solo se leen en el
// servidor; `producto` lo recibe su pagina con un proveedor propio. Un componente cliente que use uno
// de ellos necesita quitarlo de aqui.
const SERVER_ONLY = ["metadata", "a11y", "privacy", "legal", "cookies", "gracias", "producto"];

async function clientMessages(locale: string) {
  const messages = await getMessages();
  const tarifas = {...(messages.tarifas as Record<string, unknown>)};
  const calc = {...(tarifas.calc as Record<string, unknown>)};
  const pricing = {...(messages.pricing as Record<string, unknown>)};
  // La tabla la pinta el servidor (TablaComparativa): su texto no hace falta en el cliente, se vea o no.
  delete tarifas.comparison;
  if (!listaVisible(locale)) {
    delete calc.elsewhere;
    delete calc.elsewhereHeading;
  }
  // Calculadora y frase del pack: pendientes de la propuesta de precios (src/lib/flags.ts).
  if (!PROPUESTA_PRECIOS) {
    delete pricing.packDuration;
    delete tarifas.calc;
  } else {
    tarifas.calc = calc;
  }
  const out: Record<string, unknown> = {...messages, tarifas, pricing};
  for (const ns of SERVER_ONLY) delete out[ns];
  return out as typeof messages;
}

const instrumentSans = Instrument_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const OG_LOCALE: Record<string, string> = {es: "es_ES", en: "en_US", fr: "fr_FR"};

// Una imagen por idioma: hasta ahora se servía la española a los tres, así que
// un lector inglés o francés veía el titular en castellano al compartir el
// enlace. /og.png se conserva como copia de la española por si alguna
// referencia externa antigua la sigue pidiendo.
const OG_IMAGE: Record<string, string> = {
  es: "/og-es.png",
  en: "/og-en.png",
  fr: "/og-fr.png",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: "metadata"});
  const base = "https://revcognition.com";
  const path = locale === routing.defaultLocale ? "" : `/${locale}`;
  const ogImage = OG_IMAGE[locale] ?? "/og.png";

  return {
    title: t("title"),
    description: t("description"),
    metadataBase: new URL(base),
    alternates: buildAlternates(locale, ""),
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `${base}${path}`,
      siteName: "RevCognition",
      locale: OG_LOCALE[locale],
      alternateLocale: Object.values(OG_LOCALE).filter((l) => l !== OG_LOCALE[locale]),
      type: "website",
      images: [{url: ogImage, width: 1200, height: 630, alt: t("ogAlt")}],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [ogImage],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({locale, namespace: "a11y"});
  const plausible = plausibleScriptProps();
  const cfAnalyticsToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;

  // La variable de next/font va en <html>, NO en <body>: el @theme de Tailwind v4
  // emite `--font-sans: var(--font-instrument-sans), …` dentro de :root, y si la
  // variable solo existe en <body> la sustitución falla ahí arriba, --font-sans
  // queda inválida, el body la hereda inválida y todo cae al ui-sans-serif del
  // preflight. Instrument Sans no llegaba a aplicarse en ninguna parte.
  return (
    <html lang={locale} className={instrumentSans.variable}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:bg-[var(--color-ink)] focus:text-[var(--color-paper)] focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2"
        >
          {t("skipToContent")}
        </a>
        <SiteJsonLd locale={locale} />
        <NextIntlClientProvider messages={await clientMessages(locale)}>
          <MotionProvider>{children}</MotionProvider>
        </NextIntlClientProvider>
        {plausible ? (
          <>
            <script {...plausible} />
            <script dangerouslySetInnerHTML={{__html: PLAUSIBLE_INIT}} />
            <PlausibleEvents />
          </>
        ) : null}
        {cfAnalyticsToken ? (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({token: cfAnalyticsToken})}
          />
        ) : null}
      </body>
    </html>
  );
}
