import type {MetadataRoute} from "next";

// Sin robots.txt propio, Cloudflare servia uno de solo comentarios, sin `Sitemap:`.
// 1411A (B-2966): las IA pueden buscar y citar la web; no se bloquea ninguna. Los robots
// de IA van con nombre y `allow: /` para que la decision se lea en el propio robots.txt
// (un `*` solo no dice si se penso en ellos). /gracias no se bloquea aqui: lleva
// noindex, y bloqueada Google no podria leerlo.
const IA = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", // OpenAI
  "PerplexityBot", "Perplexity-User", // Perplexity
  "ClaudeBot", "Claude-SearchBot", "Claude-User", // Anthropic
  "Google-Extended", "Applebot-Extended", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {userAgent: "*", allow: "/", disallow: "/cdn-cgi/"},
      {userAgent: IA, allow: "/", disallow: "/cdn-cgi/"},
    ],
    sitemap: "https://revcognition.com/sitemap.xml",
  };
}
