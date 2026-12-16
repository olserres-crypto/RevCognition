// Packs de creditos: UNA sola fuente para la seccion de precios, la calculadora y el JSON-LD.
// Cifras de 1345A (no se tocan): si cambian, cambian aqui y en public/pricing.md y llms.txt.
export const PACKS = [
  {prospects: 100, price: 100, perUnit: 1, discountPercent: null, plan: "pack_100"},
  {prospects: 600, price: 500, perUnit: 0.83, discountPercent: 17, plan: "pack_600"},
  {prospects: 1300, price: 1000, perUnit: 0.77, discountPercent: 23, plan: "pack_1300"},
] as const;
