import type { APIRoute } from 'astro';
import { routes } from '../data/site';
import { pages } from '../data/pages';
// Only 'active' routes are listed, and only when the production origin is known.
export const GET: APIRoute = ({ site }) => {
  const urls = site
    ? routes.filter((r) => r.state === 'active' && !pages[r.path]?.noindex).map((r) => `  <url><loc>${new URL(r.path, site).href}</loc></url>`).join('\n')
    : '';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
