"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/ui/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { RGPD_FR } from "@/lib/rgpd-fr";

// B-2973: texto del enlace; solo en es y en, como la pagina (no va en messages/*.json: parity exige los 3 idiomas).
const AGENCY_LINK = { es: "Alternativa a una agencia", en: "Agency alternative" } as const;

// P1388: sin la linea «Actualizado el …» (B-2966), que rompia el pie; la fecha va en el
// sitemap y en el JSON-LD de cada pagina (<PageDateJsonLd>).
export function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();

  return (
    <footer className="border-t border-[var(--color-border)] py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[var(--color-slate)]">
        <span className="flex items-baseline gap-1.5 shrink-0">
          {/* B-2966: sin opacity-70; al 70 % el logotipo daba 3,0:1 y Lighthouse lo marcaba. */}
          <Logo size="nav" />
          <span className="whitespace-nowrap">{t("copyright")}</span>
        </span>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <Link
            href="/precios"
            className="px-2 py-2 rounded-md hover:text-[var(--color-ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2"
          >
            {t("pricing")}
          </Link>
          <Link
            href="/privacy"
            className="px-2 py-2 rounded-md hover:text-[var(--color-ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2"
          >
            {t("privacy")}
          </Link>
          {/* B-2970: la pagina solo existe en frances. */}
          {locale === "fr" && (
            <Link
              href="/rgpd-francia"
              className="px-2 py-2 rounded-md hover:text-[var(--color-ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2"
            >
              {RGPD_FR.footer}
            </Link>
          )}
          {/* B-2973: la pagina de agencias solo existe en español (agencias de España) e inglés (Reino Unido). */}
          {(locale === "es" || locale === "en") && (
            <Link
              href="/alternativa-agencia"
              className="px-2 py-2 rounded-md hover:text-[var(--color-ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2"
            >
              {AGENCY_LINK[locale]}
            </Link>
          )}
          <Link
            href="/legal"
            className="px-2 py-2 rounded-md hover:text-[var(--color-ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2"
          >
            {t("legal")}
          </Link>
          <Link
            href="/cookies"
            className="px-2 py-2 rounded-md hover:text-[var(--color-ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2"
          >
            {t("cookies")}
          </Link>
          {/* B-2307: el formulario publico de baja sustituye al mailto personal. */}
          <Link
            href="/opt-out"
            className="px-2 py-2 rounded-md hover:text-[var(--color-ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2"
          >
            {t("unsubscribe")}
          </Link>
          <a
            href="mailto:privacy@revcognition.com"
            className="px-2 py-2 rounded-md hover:text-[var(--color-ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2"
          >
            privacy@revcognition.com
          </a>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  );
}
