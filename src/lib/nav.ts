// The site's navigation, built from the sections and the pages in /content, so a new page shows up in the header,
// the footer and the previous/next links by itself. Order: the sections in src/lib/sections.ts (Network after
// Join), each with its landing page first and then its pages by `order`.
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { sections } from './sections';
import { fillTokens } from './tokens';

export interface NavLink {
  href: string;
  label: string;
}

export interface NavSection {
  id: string;
  title: string;
  /** The section's landing page. */
  href: string;
  /** Its pages, landing page excluded. */
  items: NavLink[];
}

// The Network page isn't Markdown; its menu points at the page's own sections.
const network: NavSection = {
  id: 'network',
  title: 'Network',
  href: '/network/',
  items: [
    { href: '/network/#live', label: 'Live map' },
    { href: '/network/#coverage', label: 'Coverage' },
    { href: '/network/#infrastructure', label: 'Infrastructure' },
  ],
};

export async function getNav(): Promise<NavSection[]> {
  const pages = (await getCollection('pages', (p) => site.staging || !p.data.draft)).sort(
    (a, b) => a.data.order - b.data.order,
  );
  const built: NavSection[] = sections.map((s) => ({
    id: s.id,
    title: s.title,
    href: `/${s.id}/`,
    items: pages
      .filter((p) => p.data.section === s.id && p.id !== s.id)
      .map((p) => ({ href: `/${p.id}/`, label: fillTokens(p.data.navTitle ?? p.data.title) })),
  }));
  const join = built.findIndex((s) => s.id === 'join');
  built.splice(join + 1, 0, network);
  return built;
}

/** Every Markdown page in reading order (each section's own index.md first), for previous/next links. */
export async function getReadingOrder(): Promise<(NavLink & { section: string })[]> {
  const pages = await getCollection('pages', (p) => site.staging || !p.data.draft);
  return sections.flatMap((s) =>
    pages
      .filter((p) => p.data.section === s.id)
      .sort((a, b) => Number(b.id === s.id) - Number(a.id === s.id) || a.data.order - b.data.order)
      .map((p) => ({ href: `/${p.id}/`, label: fillTokens(p.data.title), section: s.title })),
  );
}
