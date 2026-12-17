import {getTranslations} from "next-intl/server";

// B-2969 (1426A, P1352; texto retocado por LEGAL en BZ-088 §3, decision 1459): «todo
// incluido frente a creditos», SIN nombrar marcas. Es
// publicidad comparativa: solo se pinta con TABLA_COMPARATIVA (src/lib/flags.ts), encendida
// con el «si» del arquitecto al texto de LEGAL (1462A). La pagina de precios no depende de ella.
// Fila del dominio de envio: 20 € al año (P1378; 1492A). P1388: la fila «Datos y verificacion» se
// separa en busqueda de contactos, enriquecimiento y senales, y pagina de la campana; la columna
// de los demas solo lleva lo contrastado (BZ-088 §3), si no, «Sin dato contrastado».
export async function TablaComparativa() {
  const t = await getTranslations("tarifas.comparison");
  const rows = t.raw("rows") as {label: string; us: string; others: string}[];
  return (
    <section id="todo-incluido" className="py-12 sm:py-16 border-t border-[var(--color-border)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl text-[var(--color-ink)] mb-3">{t("heading")}</h2>
        <p className="text-[var(--color-slate)] text-lg mb-8 max-w-2xl">{t("subtitle")}</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th scope="col" className="py-3 pr-4"><span className="sr-only">—</span></th>
                <th scope="col" className="py-3 pr-4 font-semibold text-[var(--color-ink)]">{t("colUs")}</th>
                <th scope="col" className="py-3 font-semibold text-[var(--color-slate)]">{t("colOthers")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-b border-[var(--color-border)] align-top">
                  <th scope="row" className="py-3 pr-4 font-medium text-[var(--color-ink)]">{r.label}</th>
                  <td className="py-3 pr-4 text-[var(--color-ink)]">{r.us}</td>
                  <td className="py-3 text-[var(--color-slate)]">{r.others}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-[var(--color-slate)] max-w-2xl">{t("note")}</p>
        {/* BZ-088 §3: fuente y fecha al pie (LEGAL). Guardar captura fechada de cada fuente. */}
        <p className="mt-2 text-xs text-[var(--color-slate)] max-w-2xl">{t("source")}</p>
      </div>
    </section>
  );
}
