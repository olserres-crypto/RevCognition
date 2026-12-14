import type {MetadataRoute} from "next";

// Sin robots.txt propio, Cloudflare servia uno de solo comentarios, sin `Sitemap:`.
// No se bloquea ningun robot de IA (decision de negocio: que nos puedan citar).
// /gracias no se bloquea aqui: lleva noindex, y bloqueada Google no podria leerlo.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {userAgent: "*", allow: "/", disallow: "/cdn-cgi/"},
    sitemap: "https://revcognition.com/sitemap.xml",
  };
}
