import type { APIRoute } from 'astro';
import { site } from '../site.config';

// Keep search engines out while the site is a preview.
export const GET: APIRoute = () =>
  new Response(site.staging ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\n', {
    headers: { 'Content-Type': 'text/plain' },
  });
