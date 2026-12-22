import createMiddleware from 'next-intl/middleware';
import {NextResponse, type NextRequest} from 'next/server';
import {RGPD_FR_PATH, routing} from './i18n/routing';

const AGENCY_PUBLIC_PATHS = ['/alternativa-agencia-prospeccion', '/prospecting-agency-alternative'];
import {SECURITY_HEADERS} from './lib/security-headers';

// localeDetection por defecto = true → detecta Accept-Language en la primera
// visita (D4) y persiste con cookie NEXT_LOCALE. La elección manual del switcher
// fija la misma cookie y prevalece.
const intl = createMiddleware(routing);

// B-2966: /es y /es/... son la misma pagina que la raiz sin prefijo (ES es el idioma
// por defecto). next-intl la redirige con 307 (temporal) y Google no consolida la
// señal; aqui va en 301. La cookie NEXT_LOCALE=es se fija igual que hacia next-intl,
// para que quien llega por /es se quede en español. Las demas redirecciones de
// next-intl (deteccion por Accept-Language o por cookie) siguen en 307: dependen
// del visitante, no son permanentes.
const DEFAULT_PREFIX = `/${routing.defaultLocale}`;

export default function middleware(request: NextRequest) {
  const {pathname} = request.nextUrl;
  let response: NextResponse;
  if (pathname === DEFAULT_PREFIX || pathname.startsWith(`${DEFAULT_PREFIX}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(DEFAULT_PREFIX.length) || '/';
    response = NextResponse.redirect(url, 301);
    response.cookies.set('NEXT_LOCALE', routing.defaultLocale, {path: '/', sameSite: 'lax'});
    // Sin cache en el navegador: si cacheara el 301, la proxima visita a /es no volveria a
    // fijar la cookie (el selector de idioma la fija en cliente, pero un enlace externo no).
    response.headers.set('Cache-Control', 'no-store');
  } else {
    response = intl(request);
    // B-2970: pagina solo en frances. next-intl anuncia los tres idiomas en la cabecera `Link`, y los
    // otros dos dan 404; el hreflang correcto va en el HTML (buildAlternates).
    if (pathname.endsWith(RGPD_FR_PATH)) response.headers.delete('Link');
    // B-2973: la de agencias existe en es y en; en fr da 404, asi que tampoco se anuncia en la cabecera `Link`.
    if (AGENCY_PUBLIC_PATHS.some((p) => pathname.endsWith(p))) response.headers.delete('Link');
  }
  for (const {key, value} of SECURITY_HEADERS) response.headers.set(key, value);
  return response;
}

export const config = {
  // Excluye api, _next, /analisis, /terms y /soluciones/servicios-b2b (redirects en
  // next.config; se excluyen para que next-intl no intercepte antes en el
  // worker de next-on-pages) y cualquier ruta con extensión (og.png, favicon...).
  matcher: ['/((?!api|_next|_vercel|analisis|terms|soluciones/servicios-b2b|.*\\..*).*)']
};
