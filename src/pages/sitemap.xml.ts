import type { APIRoute } from 'astro';
import { home, products } from '../data/shop';

export const GET: APIRoute = ({ site }) => {
  const rootUrl = new URL(home, site);
  const urls = [rootUrl.href, ...products.map(({ slug }) => new URL(`items/${slug}/`, rootUrl).href)];
  const entries = urls.map((url) => `<url><loc>${url}</loc></url>`).join('');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
