import {defineRouting} from 'next-intl/routing';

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
    '/gracias': '/gracias'
  }
});

/** URL publica (sin prefijo de idioma) de una ruta interna en un idioma. "" = portada. */
export function localizedPath(locale: string, path: string): string {
  if (!path) return path;
  const entry = (routing.pathnames as Record<string, string | Record<string, string>>)[path];
  if (!entry) return path;
  return typeof entry === 'string' ? entry : entry[locale] ?? path;
}
