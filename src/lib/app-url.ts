// Enlaces de la web hacia la app con UTM (convencion de analitica, 14-dic-2026):
// todo en minusculas; utm_content dice que boton fue (hero / nav / pricing / final / trial).
// `trial` (1480A, B2): boton de la prueba bajo el titulo de /precios, aparte de los de los packs.
const APP_URL = "https://app.revcognition.com";

export type CtaPlace = "hero" | "nav" | "pricing" | "final" | "trial" | "agencia";

export function appUrl(path: string, place: CtaPlace, extra: Record<string, string> = {}) {
  const params = new URLSearchParams({
    ...extra,
    utm_source: "web",
    utm_medium: "web",
    utm_campaign: "organico",
    utm_content: place,
  });
  return `${APP_URL}${path}?${params.toString()}`;
}
