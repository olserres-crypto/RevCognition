"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { MockupShell, MockupRow } from "@/components/ui/MockupShell";

/* ---------- Mockups (datos ficticios .example) ---------- */

function MockupWizard() {
  const t = useTranslations("producto.mockups.wizard");
  const remitentes = t.raw("senders") as { name: string; role: string }[];
  return (
    <MockupShell icon="✦" title={t("title")} meta={{ text: t("metaText") }}>
      <div className="p-4 flex flex-col gap-3">
        <MockupRow label={t("domainLabel")} value={t("domainValue")} />
        <div>
          <div className="text-[10px] font-medium text-[var(--color-slate)] uppercase tracking-wider mb-1.5">
            {t("sendersHeading")}
          </div>
          <div className="flex flex-col gap-1.5">
            {remitentes.map((r) => (
              <div
                key={r.name}
                className="flex items-center justify-between h-8 px-3 rounded-lg border border-[var(--color-border)]"
              >
                <span className="text-[11px] font-medium text-[var(--color-ink)]">{r.name}</span>
                <span className="text-[10px] text-[var(--color-slate)]">{r.role}</span>
              </div>
            ))}
            <div className="text-[10px] text-[var(--color-slate-light)] pl-1">{t("moreSenders")}</div>
          </div>
        </div>
      </div>
    </MockupShell>
  );
}

function MockupAprobacion() {
  const t = useTranslations("producto.mockups.aprobacion");
  return (
    <MockupShell icon="✦" title={t("title")} meta={{ text: t("metaText") }}>
      <div className="p-4 flex flex-col gap-3">
        <div className="text-[10px] text-[var(--color-slate)]">
          <span className="font-semibold">{t("toLabel")}</span> {t("toValue")}
        </div>
        <div className="text-[10px] text-[var(--color-slate)]">
          <span className="font-semibold">{t("subjectLabel")}</span> {t("subjectValue")}
        </div>
        <div className="text-[11px] text-[var(--color-slate)] leading-relaxed border-t border-[var(--color-border)] pt-2.5">
          {t("body")}
        </div>
        <div className="flex items-center gap-2 pt-1">
          <span className="flex-1 h-8 rounded-lg bg-[var(--color-warm)] text-white text-[11px] font-semibold flex items-center justify-center">
            {t("approve")}
          </span>
          <span className="flex-1 h-8 rounded-lg border border-[var(--color-border)] text-[var(--color-slate)] text-[11px] font-semibold flex items-center justify-center">
            {t("discard")}
          </span>
        </div>
      </div>
    </MockupShell>
  );
}

function MockupSecuencia() {
  const t = useTranslations("producto.mockups.secuencia");
  const pasos = t.raw("steps") as { day: string; name: string }[];
  return (
    <MockupShell icon="✦" title={t("title")} meta={{ text: t("metaText") }}>
      <div className="p-4 flex flex-col">
        {pasos.map((p, i) => (
          <div key={p.day} className="flex gap-3">
            <div className="flex flex-col items-center shrink-0">
              <span className="w-2 h-2 rounded-full bg-[var(--color-warm)] mt-1" aria-hidden="true" />
              {i < pasos.length - 1 && (
                <span className="flex-1 w-px bg-[var(--color-border)] my-1" aria-hidden="true" />
              )}
            </div>
            <div className={i < pasos.length - 1 ? "pb-3" : ""}>
              <div className="text-[11px] font-semibold text-[var(--color-ink)]">{p.name}</div>
              <div className="text-[10px] text-[var(--color-slate-light)]">{p.day}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="px-4 pb-4 flex flex-col gap-3 border-t border-[var(--color-border)] pt-3">
        <MockupRow label={t("signalLabel")} value={t("signalValue")} />
        <div className="text-[11px] text-[var(--color-slate)] leading-relaxed">{t("body")}</div>
      </div>
    </MockupShell>
  );
}

function MockupClientes() {
  const t = useTranslations("producto.mockups.clientes");
  return (
    <MockupShell icon="✦" title={t("title")} meta={{ text: t("metaText"), tone: "success" }}>
      <div className="p-4 flex flex-col gap-3">
        <div className="text-[10px] text-[var(--color-slate)]">
          <span className="font-semibold">{t("fromLabel")}</span> {t("fromValue")}
        </div>
        <div className="text-[11px] text-[var(--color-slate)] leading-relaxed border-t border-[var(--color-border)] pt-2.5">
          {t("body")}
        </div>
        <MockupRow label={t("calendarLabel")} value={t("calendarValue")} />
        <span aria-hidden="true" className="h-8 rounded-lg bg-[var(--color-warm)] text-white text-[11px] font-semibold flex items-center justify-center">
          {t("reply")}
        </span>
      </div>
    </MockupShell>
  );
}

function MockupRamp() {
  const t = useTranslations("producto.mockups.ramp");
  const semanas = t.raw("weeks") as { label: string; value: string }[];
  return (
    <MockupShell icon="✦" title={t("title")} meta={{ text: t("metaText"), tone: "success" }}>
      <div className="p-4 flex flex-col gap-3">
        <div className="flex flex-col">
          {semanas.map((w, i) => (
            <div
              key={w.label}
              className={`flex items-center justify-between py-2 ${i < semanas.length - 1 ? "border-b border-[var(--color-border)]" : ""}`}
            >
              <span className="text-[10px] font-medium text-[var(--color-slate)] uppercase tracking-wider">{w.label}</span>
              <span className="text-[11px] font-medium text-[var(--color-ink)] tabular-nums">{w.value}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--color-success-tint)]">
          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" />
          <span className="text-[10px] font-medium text-[var(--color-success)]">
            {t("statusLabel")}
          </span>
        </div>
      </div>
    </MockupShell>
  );
}

/* ---------- Cómo encuentra a tus clientes (B-2228 Q6: venía de la home) ---------- */

function HowEncuentra() {
  const t = useTranslations("producto.motor.howEncuentra");
  const steps = t.raw("steps") as { title: string; description: string }[];
  return (
    <div
      id="como-encuentra"
      className="scroll-mt-20 md:scroll-mt-32 mb-12 pb-12 border-b border-[var(--color-border)]"
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-slate)] mb-3">
        {t("eyebrow")}
      </p>
      <p className="text-[var(--color-ink)] text-base leading-relaxed mb-8 max-w-2xl">
        {t("intro")}
      </p>
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
        {steps.map((step, i) => (
          <Reveal
            as="li"
            key={step.title}
            y={12}
            delay={i * 0.08}
            className="list-none"
          >
            <div className="w-7 h-7 rounded-full border-2 border-[var(--color-warm)] text-[var(--color-warm)] text-xs font-semibold flex items-center justify-center mb-3">
              {i + 1}
            </div>
            <h3 className="text-base text-[var(--color-ink)] mb-1.5">{step.title}</h3>
            <p className="text-[var(--color-slate)] text-sm leading-relaxed">{step.description}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

/* ---------- Bloque temático ---------- */

type Feature = { title: string; body: string };

function ThemeBlock({
  id,
  band,
  eyebrow,
  title,
  intro,
  depth,
  oneLiners,
  mockup,
  lead,
}: {
  id: string;
  band: "paper" | "surface";
  eyebrow: string;
  title: string;
  intro: string;
  depth: Feature[];
  oneLiners: Feature[];
  mockup: React.ReactNode;
  lead?: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 md:scroll-mt-32 py-16 sm:py-24 ${band === "surface" ? "bg-[var(--color-surface)]" : ""}`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-warm)] mb-4">
          {eyebrow}
        </p>
        <h2 className="text-3xl sm:text-4xl text-[var(--color-ink)] mb-4">{title}</h2>
        <p className="text-[var(--color-slate)] text-lg mb-12 max-w-xl">{intro}</p>

        {lead}

        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-12">
          <div className="flex-1 min-w-0">
            <div className="flex flex-col gap-8">
              {depth.map((f) => (
                <Reveal key={f.title} y={16}>
                  <h3 className="text-xl text-[var(--color-ink)] mb-2">{f.title}</h3>
                  <p className="text-[var(--color-slate)] leading-relaxed max-w-xl">{f.body}</p>
                </Reveal>
              ))}
            </div>

            {oneLiners.length > 0 && (
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0">
                {oneLiners.map((f) => (
                  <div key={f.title} className="border-t border-[var(--color-border)] py-4">
                    <p className="font-semibold text-[var(--color-ink)] text-sm mb-1">{f.title}</p>
                    <p className="text-[var(--color-slate)] text-sm leading-relaxed">{f.body}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Reveal
            y={12}
            delay={0.12}
            duration={0.4}
            className="hidden lg:block shrink-0 mt-2"
          >
            {mockup}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

function Faq() {
  const t = useTranslations("producto.faq");
  const tp = useTranslations("pricing");
  const faqs = t.raw("items") as { q: string; a: string }[];
  return (
    <section id="faq" className="scroll-mt-20 md:scroll-mt-32 py-16 sm:py-24 bg-[var(--color-surface)] border-t border-[var(--color-border)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-warm)] mb-4">
          {t("eyebrow")}
        </p>
        <h2 className="text-3xl sm:text-4xl text-[var(--color-ink)] mb-12">
          {t("heading")}
        </h2>
        <div className="max-w-3xl divide-y divide-[var(--color-border)]">
          {faqs.map((f, i) => (
            <Reveal
              key={f.q}
              y={14}
              delay={(i % 2) * 0.05}
              className="py-6"
            >
              <h3 className="text-xl text-[var(--color-ink)] mb-2">{f.q}</h3>
              <p className="text-[var(--color-slate)] leading-relaxed">{f.a}</p>
            </Reveal>
          ))}
        </div>
        {/* 1480A (B4): enlace a la pagina de precios, con el texto que ya existe. */}
        <p className="mt-10 text-sm">
          <Link href="/precios" className="font-semibold text-[var(--color-warm-hover)] underline underline-offset-4 hover:text-[var(--color-ink)]">
            {tp("seeAll")}
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ---------- Página ---------- */

export function Producto() {
  const t = useTranslations("producto");

  const sections = [
    { id: "setup", label: t("nav.sections.setup") },
    { id: "dia-a-dia", label: t("nav.sections.diaADia") },
    { id: "clientes", label: t("nav.sections.clientes") },
    { id: "motor", label: t("nav.sections.motor") },
    { id: "entregabilidad", label: t("nav.sections.entregabilidad") },
    { id: "faq", label: t("nav.sections.faq") },
  ];

  const setup = {
    depth: t.raw("setup.depth") as Feature[],
    oneLiners: t.raw("setup.oneLiners") as Feature[],
  };
  const diaADia = {
    depth: t.raw("diaADia.depth") as Feature[],
    oneLiners: t.raw("diaADia.oneLiners") as Feature[],
  };
  // B-2898: como atiendes a cada interesado (responder, agenda, formulario, landing).
  const clientes = {
    depth: t.raw("clientes.depth") as Feature[],
    oneLiners: t.raw("clientes.oneLiners") as Feature[],
  };
  const motor = {
    depth: t.raw("motor.depth") as Feature[],
    oneLiners: t.raw("motor.oneLiners") as Feature[],
  };
  const entregabilidad = {
    depth: t.raw("entregabilidad.depth") as Feature[],
    oneLiners: t.raw("entregabilidad.oneLiners") as Feature[],
  };

  return (
    <>
      {/* Hero de página */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 pb-10 sm:pt-24 sm:pb-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-warm)] mb-4">
          {t("hero.eyebrow")}
        </p>
        <h1 className="text-4xl sm:text-5xl text-[var(--color-ink)] leading-tight max-w-3xl">
          {t("hero.heading1")}{" "}
          <span className="font-normal">{t("hero.heading2")}</span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-[var(--color-slate)] leading-relaxed max-w-2xl">
          {t("hero.subtitle")}
        </p>

        {/* Nav in-page: plano en móvil */}
        <nav aria-label={t("nav.ariaLabel")} className="mt-8 flex flex-wrap gap-x-5 gap-y-2 md:hidden">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-sm font-medium text-[var(--color-warm)] hover:text-[var(--color-warm-hover)] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </section>

      {/* Nav de píldoras sticky: solo desktop */}
      <div className="hidden md:block sticky top-14 z-40 bg-[var(--color-paper)]/95 backdrop-blur-sm border-y border-[var(--color-border)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <nav aria-label={t("nav.ariaLabel")} className="flex items-center gap-2 h-12 overflow-x-auto">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="whitespace-nowrap px-3 py-1.5 rounded-full text-sm text-[var(--color-slate)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <ThemeBlock
        id="setup"
        band="surface"
        eyebrow={t("setup.eyebrow")}
        title={t("setup.title")}
        intro={t("setup.intro")}
        depth={setup.depth}
        oneLiners={setup.oneLiners}
        mockup={<MockupWizard />}
      />

      <ThemeBlock
        id="dia-a-dia"
        band="paper"
        eyebrow={t("diaADia.eyebrow")}
        title={t("diaADia.title")}
        intro={t("diaADia.intro")}
        depth={diaADia.depth}
        oneLiners={diaADia.oneLiners}
        mockup={<MockupAprobacion />}
      />

      <ThemeBlock
        id="clientes"
        band="surface"
        eyebrow={t("clientes.eyebrow")}
        title={t("clientes.title")}
        intro={t("clientes.intro")}
        depth={clientes.depth}
        oneLiners={clientes.oneLiners}
        mockup={<MockupClientes />}
      />

      <ThemeBlock
        id="motor"
        band="paper"
        eyebrow={t("motor.eyebrow")}
        title={t("motor.title")}
        intro={t("motor.intro")}
        depth={motor.depth}
        oneLiners={motor.oneLiners}
        mockup={<MockupSecuencia />}
        lead={<HowEncuentra />}
      />

      <ThemeBlock
        id="entregabilidad"
        band="surface"
        eyebrow={t("entregabilidad.eyebrow")}
        title={t("entregabilidad.title")}
        intro={t("entregabilidad.intro")}
        depth={entregabilidad.depth}
        oneLiners={entregabilidad.oneLiners}
        mockup={<MockupRamp />}
      />

      <Faq />
    </>
  );
}
