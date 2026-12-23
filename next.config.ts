import type {NextConfig} from "next";
import createNextIntlPlugin from "next-intl/plugin";
import {SECURITY_HEADERS} from "./src/lib/security-headers";

const withNextIntl = createNextIntlPlugin();
const APP_URL = "https://app.revcognition.com";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: SECURITY_HEADERS,
      },
    ];
  },
  async redirects() {
    return [
      // B-2966: 301 (antes permanent:false = 307). El analisis vive en la app para siempre.
      {source: "/analisis", destination: APP_URL, statusCode: 301},
      {source: "/:locale(en|fr)/analisis", destination: APP_URL, statusCode: 301},
      // B-2228: servicios-b2b se fusiono en la home. 301 clasico (permanent:true daria 308).
      {source: "/soluciones/servicios-b2b", destination: "/", statusCode: 301},
      {source: "/es/soluciones/servicios-b2b", destination: "/", statusCode: 301},
      {source: "/:locale(en|fr)/soluciones/servicios-b2b", destination: "/:locale", statusCode: 301},
      // B-2969: la pagina de precios tiene nombre por idioma (/precios, /en/pricing, /fr/tarifs).
      // Quien teclea /pricing o /tarifs sin idioma llega a la suya y no a un 404.
      {source: "/pricing", destination: "/en/pricing", statusCode: 301},
      {source: "/tarifs", destination: "/fr/tarifs", statusCode: 301},
      // Las condiciones de uso viven en la app (/terms, sin prefijo de idioma); la pagina de la web se borro
      // el 2026-10-03 y Search Console la tiene indexada. 301 directo a la app, tambien desde /es/terms.
      {source: "/terms", destination: `${APP_URL}/terms`, statusCode: 301},
      {source: "/:locale(es|en|fr)/terms", destination: `${APP_URL}/terms`, statusCode: 301},
      // Search Console: /$ (simbolo dolar literal, ruido de un enlace mal escrito) da 404. 301 a la portada.
      {source: "/$", destination: "/", statusCode: 301},
      {source: "/%24", destination: "/", statusCode: 301},
    ];
  },
};

export default withNextIntl(nextConfig);
