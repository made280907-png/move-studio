export function GET({ site }) {
  return new Response("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"><url><loc>SITE/</loc></url>\n<url><loc>SITE/clases/</loc></url>\n<url><loc>SITE/comunidad/</loc></url>\n<url><loc>SITE/primera-clase/</loc></url></urlset>".replaceAll("SITE", site.origin));
}
