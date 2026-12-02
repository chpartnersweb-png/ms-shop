import type { APIRoute } from 'astro';
import { home } from '../data/shop';

export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = new URL('sitemap.xml', new URL(home, site));

  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl.href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
