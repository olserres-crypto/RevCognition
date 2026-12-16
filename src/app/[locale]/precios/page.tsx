import { Nav } from "@/components/sections/Nav";
import { Pricing } from "@/components/sections/Pricing";
import { Calculadora } from "@/components/sections/Calculadora";
import { TablaComparativa } from "@/components/sections/TablaComparativa";
import { CtaFinal } from "@/components/sections/CtaFinal";
import { Footer } from "@/components/sections/Footer";
import {UpdatedOn} from "@/components/UpdatedOn";
import {Button} from "@/components/ui/Button";
import {appUrl} from "@/lib/app-url";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {buildAlternates, buildSocial} from "@/i18n/metadata";
import {PROPUESTA_PRECIOS, tablaVisible} from "@/lib/flags";

// B-2969: pagina de precios propia (/precios, /en/pricing, /fr/tarifs por `pathnames`).
// Mismo patron que /producto: generateMetadata con getTranslations => dinamica => Edge
// (lo exige @cloudflare/next-on-pages).
export const runtime = "edge";

export async function generateMetadata({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: "tarifas"});
  const title = t("metaTitle");
  const description = t("metaDescription");
  return {
    title,
    description,
    // Version Markdown de los precios (public/pricing.md), para lectores automaticos.
    alternates: {...buildAlternates(locale, "/precios"), types: {"text/markdown": "/pricing.md"}},
    ...buildSocial(locale, "/precios", title, description, t("ogAlt")),
  };
}

export default async function PreciosPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations("tarifas");
  const tc = await getTranslations("ctaFinal");
  return (
    <>
      <Nav />
      <main id="main">
        <header className="pt-28 sm:pt-32 pb-8">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h1 className="text-4xl sm:text-5xl text-[var(--color-ink)] mb-4">{t("h1")}</h1>
            <p className="text-[var(--color-slate)] text-lg max-w-2xl mb-3">{t("intro")}</p>
            <p className="text-sm text-[var(--color-slate)]"><UpdatedOn path="/precios" /></p>
          </div>
        </header>
        {/* 1480A (B2): la prueba gratis, justo bajo el titulo y con el boton de alta (texto ya existente). */}
        <section id="prueba" className="pb-12 sm:pb-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl text-[var(--color-ink)] mb-4">{t("trialHeading")}</h2>
            <p className="text-[var(--color-slate)] text-base max-w-2xl mb-6">{t("trialBody")}</p>
            <Button href={appUrl("/", "pricing")} target="_blank" rel="noopener noreferrer" className="text-base px-8 py-4">
              {tc("ctaButton")}
            </Button>
          </div>
        </section>
        <Pricing detailed />
        {PROPUESTA_PRECIOS && <Calculadora />}
        {tablaVisible(locale) && <TablaComparativa />}
      </main>
      <CtaFinal />
      <Footer updated={<UpdatedOn path="/precios" />} />
    </>
  );
}
