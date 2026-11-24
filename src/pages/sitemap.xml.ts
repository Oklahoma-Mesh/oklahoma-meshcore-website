import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { sections } from '../lib/sections';

// The list of pages for search engines: the home page, the Network page, each section's landing page and every
// published Markdown page. Left out on purpose: /wiki/ (a placeholder), /moved/ (noindex) and the 404 page.
// robots.txt points here once the site is launched.
export const GET: APIRoute = async () => {
  const pages = await getCollection('pages', (p) => site.staging || !p.data.draft);
  const paths = new Set<string>(['/', '/network/']);
  // A section has a landing page whether it's its own index.md or the automatic list.
  for (const s of sections) {
    if (pages.some((p) => p.data.section === s.id)) paths.add(`/${s.id}/`);
  }
  for (const p of pages) paths.add(`/${p.id}/`);

  const urls = [...paths]
    .sort()
    .map((path) => `  <url><loc>${new URL(path, site.url).href}</loc></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
