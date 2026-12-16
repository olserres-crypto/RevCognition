import {getLocale, getTranslations} from "next-intl/server";
import {PAGE_DATES} from "@/lib/page-dates";

/** B-2966: «Actualizado el …» visible, con la misma fecha que el sitemap (PAGE_DATES). */
export async function UpdatedOn({path}: {path: string}) {
  const iso = PAGE_DATES[path];
  if (!iso) return null;
  const locale = await getLocale();
  const t = await getTranslations("footer");
  const date = new Intl.DateTimeFormat(locale, {dateStyle: "long", timeZone: "UTC"}).format(
    new Date(`${iso}T00:00:00Z`),
  );
  return <time dateTime={iso}>{t("updatedOn", {date})}</time>;
}
