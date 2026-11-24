import type { APIRoute } from 'astro';
import { site } from '../site.config';

// Keep search engines out while the site is a preview. Once launched, let them in and point them at the sitemap.
export const GET: APIRoute = () =>
  new Response(
    site.staging
      ? 'User-agent: *\nDisallow: /\n'
      : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site.url).href}\n`,
    { headers: { 'Content-Type': 'text/plain' } },
  );
