// 1272A (ZAP pasivo, B-2814): cabeceras de seguridad de la web publica.
// Se aplican en DOS sitios: next.config (ficheros estaticos) y el middleware (paginas).
// Medido el 11-dic: en next-on-pages las de next.config no llegan a las rutas que
// pasan por el middleware de next-intl.
// B-2968: Plausible entra al CSP SOLO con NEXT_PUBLIC_PLAUSIBLE_SCRIPT_SRC valida (apagado = CSP identico).
// 'unsafe-inline' en script-src: Next incrusta scripts sin nonce en paginas estaticas.
// Origenes externos: analitica de Cloudflare, Turnstile de /opt-out y su API.
import {plausibleCspSources} from "./plausible.ts";

export function buildCsp(extra: string[] = plausibleCspSources()): string {
  const x = extra.length ? ` ${extra.join(" ")}` : "";
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'"} https://static.cloudflareinsights.com https://challenges.cloudflare.com${x}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src 'self' https://api.revcognition.cc https://cloudflareinsights.com https://static.cloudflareinsights.com${x}`,
    "frame-src https://challenges.cloudflare.com",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join("; ");
}

const CSP = buildCsp();

export const SECURITY_HEADERS = [
  {key: "Content-Security-Policy", value: CSP},
  {key: "X-Frame-Options", value: "DENY"},
  {key: "X-Content-Type-Options", value: "nosniff"},
  {key: "Strict-Transport-Security", value: "max-age=31536000"},
  {key: "Referrer-Policy", value: "strict-origin-when-cross-origin"},
];
