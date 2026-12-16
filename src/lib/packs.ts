// Packs de creditos: UNA sola fuente para la seccion de precios, la calculadora y el JSON-LD.
// Cifras de P1378 (antes 1345A): si cambian, cambian aqui y en public/pricing.md y llms.txt.
// perUnit con 2 decimales: 400/600 = 0,667 y 800/1300 = 0,615 se muestran 0,67 y 0,62.
export const PACKS = [
  {prospects: 100, price: 80, perUnit: 0.8, discountPercent: null, plan: "pack_100"},
  {prospects: 600, price: 400, perUnit: 0.67, discountPercent: 17, plan: "pack_600"},
  {prospects: 1300, price: 800, perUnit: 0.62, discountPercent: 23, plan: "pack_1300"},
] as const;
