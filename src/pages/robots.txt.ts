import type { APIContext } from "astro";
import { SITE } from "../site.config";

export function GET(context: APIContext) {
  const site = context.site ?? new URL(SITE.url);
  const sitemapUrl = new URL("/sitemap-index.xml", site);

  return new Response(`User-agent: *\nAllow: /\nSitemap: ${sitemapUrl}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
