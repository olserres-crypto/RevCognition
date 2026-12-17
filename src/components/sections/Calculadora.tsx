"use client";

import {useId, useState} from "react";
import {useLocale, useTranslations} from "next-intl";
import {PACKS} from "@/lib/packs";
import {listaVisible} from "@/lib/flags";

// B-2969 (1427A): precio por persona contactada segun cuantas personas nuevas al mes.
// Solo cifras propias; la lista de lo que se paga aparte en otras herramientas va SIN
// cifras de terceros; la lista «por separado» sale con LISTA_APARTE (src/lib/flags.ts).
export function Calculadora() {
  const t = useTranslations("tarifas.calc");
  const locale = useLocale();
  const id = useId();
  const [people, setPeople] = useState(300);
  const eur = (v: number, d = 0) =>
    new Intl.NumberFormat(locale, {style: "currency", currency: "EUR", minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: "always"}).format(v);
  const num = (v: number, d = 0) =>
    new Intl.NumberFormat(locale, {minimumFractionDigits: 0, maximumFractionDigits: d, useGrouping: "always"}).format(v);
  const n = Number.isFinite(people) && people > 0 ? Math.round(people) : 0;

  return (
    <section id="calculadora" className="py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl text-[var(--color-ink)] mb-6">{t("heading")}</h2>
        <label htmlFor={id} className="block text-base text-[var(--color-ink)] mb-2">
          {t("label")}
        </label>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={1}
          max={100000}
          step={10}
          value={people || ""}
          onChange={(e) => setPeople(e.target.valueAsNumber)}
          className="w-40 rounded-md border border-[var(--color-border)] bg-[var(--color-paper-deep)] px-3 py-2 text-lg tabular-nums text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)]"
        />
        <ul className="mt-6 space-y-2 text-[var(--color-slate)]" aria-live="polite">
          {PACKS.map((p) => {
            const months = n ? p.prospects / n : 0;
            return (
              <li key={p.plan} className="tabular-nums">
                {t("row", {credits: num(p.prospects), perCredit: eur(p.perUnit, 2), monthly: eur((n * p.price) / p.prospects)})}
                {n > 0 && (
                  <> · {months < 1 ? t("lastsUnderMonth") : t("lasts", {months: Math.round(months * 10) / 10, monthsText: num(months, 1)})}</>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-sm text-[var(--color-slate)] max-w-2xl">{t("note")}</p>
        {listaVisible(locale) && (
          <div className="mt-6 max-w-2xl">
            <p className="text-sm font-semibold text-[var(--color-ink)]">{t("elsewhereHeading")}</p>
            <ul className="mt-2 text-sm text-[var(--color-slate)] list-disc pl-5 space-y-1">
              {(t.raw("elsewhere") as string[]).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {/* 139-WEB2 (P1391): fuente de la linea de las senales de intencion. */}
            <p className="mt-2 text-xs text-[var(--color-slate-light)]">{t("elsewhereSource")}</p>
          </div>
        )}
      </div>
    </section>
  );
}
