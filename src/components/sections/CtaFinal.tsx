"use client";

import {useTranslations} from "next-intl";
import { Button } from "@/components/ui/Button";
import { appUrl } from "@/lib/app-url";

const APP_URL = appUrl("/", "final");
const CAL_URL = "https://cal.com/olivier-serres-js5hdw/15min";

export function CtaFinal() {
  const t = useTranslations("ctaFinal");
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="max-w-xl">
          <h2 className="text-3xl sm:text-4xl text-[var(--color-ink)] mb-4">
            {t("heading")}
          </h2>
          <p className="text-[var(--color-slate)] text-lg mb-8">
            {t("subtitle")}
          </p>
          <Button href={APP_URL} track="cta_signup_clicked" target="_blank" rel="noopener noreferrer" className="text-base px-8 py-4">
            {t("ctaButton")}
          </Button>
          <p className="mt-6 text-sm text-[var(--color-slate)]">
            {t("legalPre")}{" "}
            <a
              href="mailto:olivier.serres@revcognition.com"
              className="underline decoration-[var(--color-slate-light)] underline-offset-4 hover:text-[var(--color-ink)] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2"
            >
              {t("legalMailtoLink")}
            </a>
            {" · "}
            <a
              href={CAL_URL}
              data-track="cal_15min_clicked"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[var(--color-slate-light)] underline-offset-4 hover:text-[var(--color-ink)] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2"
            >
              {t("legalCalLink")}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
