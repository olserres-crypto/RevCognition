import {defineRouting} from 'next-intl/routing';

// B-2970: direccion publica de la pagina francesa de RGPD. UNICO sitio donde se escribe (decision
// 1627, sin contestar): pie, /fr/producto, sitemap, canonical y middleware salen de aqui. La clave
// interna ('/rgpd-francia', la carpeta) no se ve y no cambia.
export const RGPD_FR_PATH = '/rgpd-prospection-b2b';

// B-2969: `pathnames` por idioma. La clave es la ruta interna (la carpeta de src/app/[locale]);
// el valor, la URL publica de cada idioma. Las paginas que no cambian de nombre van igual en
// los tres para que los <Link> sigan tipados. Pagina nueva = fila nueva aqui ANTES de crearla.
export const routing = defineRouting({
  locales: ['es', 'en', 'fr'],
  defaultLocale: 'es',
  localePrefix: 'as-needed',
  pathnames: {
    '/': '/',
    '/producto': '/producto',
    '/precios': {es: '/precios', en: '/pricing', fr: '/tarifs'},
    '/privacy': '/privacy',
    '/legal': '/legal',
    '/cookies': '/cookies',
    '/opt-out': '/opt-out',
    '/gracias': '/gracias',
    '/rgpd-francia': RGPD_FR_PATH,
    // B-2973: «alternativa a una agencia», solo es (agencias de Espana) y en (Reino Unido). El valor de fr no se usa (ONLY_IN).
    '/alternativa-agencia': {es: '/alternativa-agencia-prospeccion', en: '/prospecting-agency-alternative', fr: '/alternativa-agencia-prospeccion'}
  }
});

// Paginas que existen solo en algunos idiomas: en los demas dan 404 y no se anuncian (hreflang, sitemap).
const ONLY_IN: Record<string, readonly string[]> = {'/rgpd-francia': ['fr'], '/alternativa-agencia': ['es', 'en']};

/** Idiomas en los que existe una ruta interna. */
export function localesFor(path: string): readonly string[] {
  return ONLY_IN[path] ?? routing.locales;
}

/** URL publica (sin prefijo de idioma) de una ruta interna en un idioma. "" = portada. */
export function localizedPath(locale: string, path: string): string {
  if (!path) return path;
  const entry = (routing.pathnames as Record<string, string | Record<string, string>>)[path];
  if (!entry) return path;
  return typeof entry === 'string' ? entry : entry[locale] ?? path;
}
