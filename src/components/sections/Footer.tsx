"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/ui/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

// `updated`: la linea «Actualizado el …» de la pagina (B-2966), la pinta <UpdatedOn> en servidor.
export function Footer({ updated }: { updated?: ReactNode } = {}) {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-[var(--color-border)] py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[var(--color-slate)]">
        <span className="flex items-baseline gap-1.5">
          {/* B-2966: sin opacity-70; al 70 % el logotipo daba 3,0:1 y Lighthouse lo marcaba. */}
          <Logo size="nav" />
          <span>{t("copyright")}</span>
          {updated && <span className="text-xs">· {updated}</span>}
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
