// B-2969 (1449A; parada hasta la decision 1462): la tabla «todo incluido frente a creditos» y la lista «lo que pagarias
// aparte» son publicidad comparativa: LEGAL las repasa antes de publicar (buzon BZ-087).
// Apagadas por defecto: la pagina de precios sale entera sin ellas. Para verlas en una
// vista previa: NEXT_PUBLIC_TABLA_COMPARATIVA=1 al construir. Con el «si» de LEGAL, se
// cambia a `true` aqui (un commit, una linea).
export const TABLA_COMPARATIVA = process.env.NEXT_PUBLIC_TABLA_COMPARATIVA === "1";

// Calculadora (1427A) y frase del pack de 1.300 (1428A), P1352: presentacion, sin cambiar
// ninguna cifra. ENCENDIDAS por defecto y separables: si el arquitecto no las aprueba al dar
// su «si» al lote, se cambia a `false` aqui (un commit, una linea) y la pagina sale sin ellas
// (comprobado: 200 y sin su texto en el HTML). Vista previa sin ellas:
// NEXT_PUBLIC_PROPUESTA_PRECIOS=0 al construir.
export const PROPUESTA_PRECIOS = process.env.NEXT_PUBLIC_PROPUESTA_PRECIOS !== "0";
