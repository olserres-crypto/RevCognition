import type {NextConfig} from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();
const APP_URL = "https://app.revcognition.com";

// 1272A (ZAP pasivo, B-2814): cabeceras de seguridad de la web publica.
// 'unsafe-inline' en script-src: Next incrusta scripts sin nonce en paginas estaticas.
// Origenes externos: analitica de Cloudflare, Turnstile de /opt-out y su API.
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'"} https://static.cloudflareinsights.com https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://api.revcognition.cc https://cloudflareinsights.com https://static.cloudflareinsights.com",
  "frame-src https://challenges.cloudflare.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {key: "Content-Security-Policy", value: CSP},
          {key: "X-Frame-Options", value: "DENY"},
          {key: "X-Content-Type-Options", value: "nosniff"},
          {key: "Strict-Transport-Security", value: "max-age=31536000"},
          {key: "Referrer-Policy", value: "strict-origin-when-cross-origin"},
        ],
      },
    ];
  },
  async redirects() {
    return [
      {source: "/analisis", destination: APP_URL, permanent: false},
      {source: "/:locale(en|fr)/analisis", destination: APP_URL, permanent: false},
      // B-2228: servicios-b2b se fusiono en la home. 301 clasico (permanent:true daria 308).
      {source: "/soluciones/servicios-b2b", destination: "/", statusCode: 301},
      {source: "/es/soluciones/servicios-b2b", destination: "/", statusCode: 301},
      {source: "/:locale(en|fr)/soluciones/servicios-b2b", destination: "/:locale", statusCode: 301},
    ];
  },
};

export default withNextIntl(nextConfig);
