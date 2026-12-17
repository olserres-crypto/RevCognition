// Packs de creditos: UNA sola fuente para la seccion de precios, la calculadora y el JSON-LD.
// Cifras de P1378 y P1388 (17-dic: el pack alto pasa de 1.300 a 1.600 creditos por 800 EUR):
// si cambian, cambian aqui y en public/pricing.md y llms.txt.
// perUnit con 2 decimales: 400/600 = 0,667 se muestra 0,67; 800/1600 = 0,50 exacto.
// discountPercent frente a 0,80 (el pack de 100): 16,7 se redondea a 17; 37,5 se muestra tal cual.
export const PACKS = [
  {prospects: 100, price: 80, perUnit: 0.8, discountPercent: null, plan: "pack_100"},
  {prospects: 600, price: 400, perUnit: 0.67, discountPercent: 17, plan: "pack_600"},
  {prospects: 1600, price: 800, perUnit: 0.5, discountPercent: 37.5, plan: "pack_1600"},
] as const;

/** El pack alto: la pagina de precios le anade su duracion (`pricing.packDuration`). */
export const PACK_ALTO = PACKS[PACKS.length - 1].prospects;
