import {getTranslations, setRequestLocale} from "next-intl/server";
import {buildAlternates, buildSocial} from "@/i18n/metadata";
import {LegalDoc} from "@/components/sections/LegalDoc";

// This route has a page-level generateMetadata (getTranslations) so Next renders
// it dynamically; @cloudflare/next-on-pages requires non-static routes to run on
// the Edge runtime.
export const runtime = "edge";

export async function generateMetadata({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: "privacy"});
  const title = t("metaTitle");
  const description = t("metaDescription");
  return {
    title,
    description,
    alternates: buildAlternates(locale, "/privacy"),
    ...buildSocial(locale, "/privacy", title, description),
  };
}

export default async function PrivacyPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  setRequestLocale(locale);
  return <LegalDoc namespace="privacy" />;
}
