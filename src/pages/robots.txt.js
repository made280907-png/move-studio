export function GET({ site }) {
  return new Response("User-agent: *\nAllow: /\nSitemap: SITE/sitemap-index.xml\n".replaceAll("SITE", site.origin));
}
