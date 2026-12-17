import { Nav } from "@/components/sections/Nav";
import { Producto } from "@/components/sections/Producto";
import { CtaFinal } from "@/components/sections/CtaFinal";
import { Footer } from "@/components/sections/Footer";
import {PageDateJsonLd} from "@/components/UpdatedOn";
import {getTranslations, setRequestLocale} from "next-intl/server";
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
  return (
    <>
      <FaqJsonLd locale={locale} />
      <Nav />
      <main id="main">
        <Producto />
      </main>
      <CtaFinal />
      <Footer />
      <PageDateJsonLd locale={locale} path="/producto" />
    </>
  );
}
