// B-2969: la tabla «todo incluido frente a creditos» es publicidad comparativa. LEGAL dio su
// texto (BZ-088 §3) y el arquitecto lo aprobo (1462A, P1377): ENCENDIDA por defecto en la rama
// carril-139-M2, sin publicar. Vista previa sin ella: NEXT_PUBLIC_TABLA_COMPARATIVA=0.
// PENDIENTE DEL CAMBIO DE PRECIOS (P1377): la fila 3 (`tarifas.comparison.rows.3.us`, «puesta en
// marcha de 50 €») no se toca aqui; la cambia el censo unico de precios de la directa.
export const TABLA_COMPARATIVA = process.env.NEXT_PUBLIC_TABLA_COMPARATIVA !== "0";

// Lista «en otras herramientas, a menudo se paga por separado» de la calculadora: NO es texto
// de LEGAL (es el ajuste de 139-M2 sobre la de M1); va aparte en el paquete de B-2967 y se
// enciende solo con la tabla. Si no se aprueba: `false` aqui, o NEXT_PUBLIC_LISTA_APARTE=0.
export const LISTA_APARTE = TABLA_COMPARATIVA && process.env.NEXT_PUBLIC_LISTA_APARTE !== "0";

// LEGAL aprobo el texto en espanol y dijo que prepara el frances y el ingles cuando Olivier de
// por bueno el espanol (BZ-088 §3). Hasta entonces, tabla y lista solo en es; fr y en salen sin
// ellas. Cuando LEGAL de sus versiones: anadir "fr" y "en" aqui (un commit, una linea).
export const TABLA_LOCALES: readonly string[] = ["es"];

// Una sola condicion para el layout (que borra los mensajes del cliente), la pagina y la
// calculadora: si divergen, el componente pediria mensajes ya borrados.
export const tablaVisible = (locale: string) => TABLA_COMPARATIVA && TABLA_LOCALES.includes(locale);
export const listaVisible = (locale: string) => LISTA_APARTE && TABLA_LOCALES.includes(locale);

// Calculadora (1427A) y frase del pack de 1.300 (1428A), P1352: presentacion, sin cambiar
// ninguna cifra. ENCENDIDAS por defecto y separables: si el arquitecto no las aprueba al dar
// su «si» al lote, se cambia a `false` aqui (un commit, una linea) y la pagina sale sin ellas
// (comprobado: 200 y sin su texto en el HTML). Vista previa sin ellas:
// NEXT_PUBLIC_PROPUESTA_PRECIOS=0 al construir.
export const PROPUESTA_PRECIOS = process.env.NEXT_PUBLIC_PROPUESTA_PRECIOS !== "0";
