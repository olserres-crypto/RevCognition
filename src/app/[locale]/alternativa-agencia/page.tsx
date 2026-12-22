import {notFound} from "next/navigation";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {Link} from "@/i18n/navigation";
import {buildAlternates, buildSocial} from "@/i18n/metadata";
import {localesFor} from "@/i18n/routing";
import {AGENCY_DOCS, type Block} from "@/lib/alternativa-agencia";
import {appUrl} from "@/lib/app-url";
import {Nav} from "@/components/sections/Nav";
import {Footer} from "@/components/sections/Footer";
import {Button} from "@/components/ui/Button";
import {FaqPageJsonLd} from "@/components/JsonLd";
import {PageDateJsonLd} from "@/components/UpdatedOn";

// B-2973: «alternativa a una agencia de prospeccion». UNA ruta interna (la carpeta), dos paginas: es
// (agencias de Espana, /alternativa-agencia-prospeccion) y en (agencias del Reino Unido,
// /en/prospecting-agency-alternative); en fr da 404 (localesFor). No es traduccion: cada una sale de
// las agencias de su mercado. Textos en src/lib/alternativa-agencia.ts, con los cambios de LEGAL.
export const runtime = "edge";

const PATH = "/alternativa-agencia";

type Props = {params: Promise<{locale: string}>};

export async function generateMetadata({params}: Props) {
  const {locale} = await params;
  if (!localesFor(PATH).includes(locale)) notFound();
  const doc = AGENCY_DOCS[locale];
  return {
    title: doc.title,
    description: doc.description,
    alternates: buildAlternates(locale, PATH),
    ...buildSocial(locale, PATH, doc.title, doc.description),
  };
}

const linkClass =
  "underline underline-offset-4 decoration-[var(--color-slate-light)] hover:text-[var(--color-ink)] transition-colors";
const B = ({children}: {children: string}) => (
  <strong className="font-semibold text-[var(--color-ink)]">{children}</strong>
);

function Table({head, rows, note}: {head: string[]; rows: string[][]; note?: string}) {
  return (
    <div className="my-4">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={i} scope="col" className="border-b border-[var(--color-border)] py-2 pr-4 font-semibold text-[var(--color-ink)] align-bottom">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) =>
                  j === 0 ? (
                    <th key={j} scope="row" className="border-b border-[var(--color-border)] py-2 pr-4 font-semibold text-[var(--color-ink)] align-top">
                      {c}
                    </th>
                  ) : (
                    <td key={j} className="border-b border-[var(--color-border)] py-2 pr-4 align-top">
                      {c}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="text-sm italic mt-3">{note}</p>}
    </div>
  );
}

export default async function AgencyAlternativePage({params}: Props) {
  const {locale} = await params;
  if (!localesFor(PATH).includes(locale)) notFound();
  setRequestLocale(locale);
  const doc = AGENCY_DOCS[locale];
  const t = await getTranslations("cookies"); // solo `backLink`, texto ya publicado

  const render = (b: Block, i: number) => {
    switch (b.t) {
      case "h2":
        return (
          <h2 key={i} className="text-xl text-[var(--color-ink)] mt-10 mb-3">
            {b.text}
          </h2>
        );
      case "p":
        return (
          <p key={i} className="mt-3">
            {b.lead && <B>{b.lead}</B>} {b.text}
          </p>
        );
      case "table":
        return <Table key={i} head={b.head} rows={b.rows} note={b.note} />;
      case "ul":
        return (
          <div key={i}>
            <ul className="space-y-2 list-disc pl-5 mt-3">
              {b.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            {b.after && <p className="mt-3">{b.after}</p>}
          </div>
        );
      case "pricing":
        return (
          <p key={i} className="mt-3">
            {doc.pricingLink.before}
            <Link href="/precios" className={linkClass}>
              {doc.pricingLink.label}
            </Link>
            {doc.pricingLink.after}
          </p>
        );
      case "trial":
        return (
          <section key={i}>
            <h2 className="text-xl text-[var(--color-ink)] mt-10 mb-3">{doc.trial.h2}</h2>
            <p className="mb-5">{doc.trial.text}</p>
            <Button href={appUrl("/sign-up", "agencia")} target="_blank" rel="noopener noreferrer">
              {doc.trial.button}
            </Button>
          </section>
        );
    }
  };

  return (
    <>
      <FaqPageJsonLd url={buildAlternates(locale, PATH).canonical} items={doc.faq} />
      <Nav />
      <main id="main" className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 pb-24 sm:pt-24">
        <Link
          href="/"
          className="text-sm text-[var(--color-slate)] hover:text-[var(--color-ink)] transition-colors mb-8 inline-block px-1 py-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2"
        >
          {t("backLink")}
        </Link>
        <article className="max-w-3xl text-[var(--color-slate)] leading-relaxed">
          <h1 className="text-3xl sm:text-4xl text-[var(--color-ink)] mb-8">{doc.h1}</h1>
          <div className="rounded-xl bg-[var(--color-surface)] p-5 sm:p-6 mb-4">
            <p>
              <B>{doc.summary.lead}</B> {doc.summary.text}
            </p>
          </div>
          {doc.blocks.map(render)}
          <section>
            <h2 className="text-xl text-[var(--color-ink)] mt-10 mb-3">{doc.faqTitle}</h2>
            <div className="space-y-5">
              {doc.faq.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold text-[var(--color-ink)] mb-1">{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>
      <Footer />
      <PageDateJsonLd locale={locale} path={PATH} />
    </>
  );
}
