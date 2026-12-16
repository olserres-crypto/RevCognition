// B-2969 (1449A): la tabla «todo incluido frente a creditos» y la lista «lo que pagarias
// aparte» son publicidad comparativa: LEGAL las repasa antes de publicar (buzon BZ-087).
// Apagadas por defecto: la pagina de precios sale entera sin ellas. Para verlas en una
// vista previa: NEXT_PUBLIC_TABLA_COMPARATIVA=1 al construir. Con el «si» de LEGAL, se
// cambia a `true` aqui (un commit, una linea).
export const TABLA_COMPARATIVA = process.env.NEXT_PUBLIC_TABLA_COMPARATIVA === "1";
