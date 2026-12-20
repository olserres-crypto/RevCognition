import { Nav } from "@/components/sections/Nav";
import { Producto } from "@/components/sections/Producto";
import { CtaFinal } from "@/components/sections/CtaFinal";
import { Footer } from "@/components/sections/Footer";
import {PageDateJsonLd} from "@/components/UpdatedOn";
import {NextIntlClientProvider} from "next-intl";
import {getMessages, getTranslations, setRequestLocale} from "next-intl/server";
import {buildAlternates, buildSocial} from "@/i18n/metadata";
import {FaqJsonLd} from "@/components/JsonLd";

// This route has a page-level generateMetadata (getTranslations) so Next renders
// it dynamically; @cloudflare/next-on-pages requires non-static routes to run on
// the Edge runtime.
export const runtime = "edge";

export async function generateMetadata({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: "producto"});
  const title = t("metaTitle");
  const description = t("metaDescription");
  return {
    title,
    description,
    alternates: buildAlternates(locale, "/producto"),
    ...buildSocial(locale, "/producto", title, description, t("ogAlt")),
  };
}

export default async function ProductoPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  setRequestLocale(locale);
  // B-2966: el layout no manda `producto` al cliente; aqui va lo que usa <Producto>, y nada mas.
  const {producto, pricing} = await getMessages();
  return (
    <>
      <FaqJsonLd locale={locale} />
      <Nav />
      <main id="main">
        <NextIntlClientProvider messages={{producto, pricing: {seeAll: (pricing as {seeAll: string}).seeAll}}}>
          <Producto />
        </NextIntlClientProvider>
      </main>
      <CtaFinal />
      <Footer />
      <PageDateJsonLd locale={locale} path="/producto" />
    </>
  );
}
