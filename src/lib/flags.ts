// B-2969: la tabla «todo incluido frente a creditos» es publicidad comparativa. LEGAL dio su
// texto es (BZ-088 §3, aprobado en 1462A, P1377) y el fr/en (BZ-092 §2, aprobado en BZ-093):
// ENCENDIDA por defecto en los tres idiomas (TABLA_LOCALES), sin publicar. Vista previa sin ella: NEXT_PUBLIC_TABLA_COMPARATIVA=0.
// Fila «Dominio de envio y 6 buzones» (desde P1388 es `rows.5`, la tabla tiene 8 filas): ya con el dominio de envio de 20 € al año (P1378, carril 139-P-WEB).
export const TABLA_COMPARATIVA = process.env.NEXT_PUBLIC_TABLA_COMPARATIVA !== "0";

// Lista «en otras herramientas, a menudo se paga por separado» de la calculadora: NO es texto
// de LEGAL (es el ajuste de 139-M2 sobre la de M1); va aparte en el paquete de B-2967 y se
// enciende solo con la tabla. Si no se aprueba: `false` aqui, o NEXT_PUBLIC_LISTA_APARTE=0.
export const LISTA_APARTE = TABLA_COMPARATIVA && process.env.NEXT_PUBLIC_LISTA_APARTE !== "0";

// Tabla: LEGAL dio el frances y el ingles (BZ-092 §2, aprobados en BZ-093): ENCENDIDA en los tres.
export const TABLA_LOCALES: readonly string[] = ["es", "fr", "en"];
// Lista «se paga por separado»: no es texto de LEGAL y no tiene «si» en fr/en; sigue solo en es.
export const LISTA_LOCALES: readonly string[] = ["es"];

// Una sola condicion para el layout (que borra los mensajes del cliente), la pagina y la
// calculadora: si divergen, el componente pediria mensajes ya borrados.
export const tablaVisible = (locale: string) => TABLA_COMPARATIVA && TABLA_LOCALES.includes(locale);
export const listaVisible = (locale: string) => tablaVisible(locale) && LISTA_APARTE && LISTA_LOCALES.includes(locale);

// Calculadora (1427A) y frase del pack alto (1428A; 1.600 desde P1388), P1352: presentacion, sin cambiar
// ninguna cifra. ENCENDIDAS por defecto y separables: si el arquitecto no las aprueba al dar
// su «si» al lote, se cambia a `false` aqui (un commit, una linea) y la pagina sale sin ellas
// (comprobado: 200 y sin su texto en el HTML). Vista previa sin ellas:
// NEXT_PUBLIC_PROPUESTA_PRECIOS=0 al construir.
export const PROPUESTA_PRECIOS = process.env.NEXT_PUBLIC_PROPUESTA_PRECIOS !== "0";
