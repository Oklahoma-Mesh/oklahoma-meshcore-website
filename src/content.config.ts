import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { sectionIds } from './lib/sections';

// Site pages are plain Markdown in /content (README.md and SOURCES.md there are editor notes, not pages).
// content/learn/faq.md -> /learn/faq/ ; content/about/index.md -> /about/
const pages = defineCollection({
  loader: glob({
    base: './content',
    pattern: ['**/*.md', '!README.md', '!SOURCES.md'],
    generateId: ({ entry }) => entry.replace(/\.md$/, '').replace(/(^|\/)index$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    /** Shorter label for menus and the footer, when the title is long. */
    navTitle: z.string().optional(),
    description: z.string(),
    section: z.enum(sectionIds),
    order: z.number(),
    draft: z.boolean().default(false),
  }),
});

// One file per region. Adding a region = adding a file; the Network page picks it up.
const regions = defineCollection({
  loader: glob({ base: './src/data/regions', pattern: '*.yaml' }),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    status: z.enum(['active', 'forming']),
    center: z.object({ lat: z.number(), lon: z.number() }),
    /** Where the map label sits relative to the centre, in map units. Default: centred below. */
    labelOffset: z.tuple([z.number(), z.number()]).default([0, 40]),
    meshMapperUrl: z.url().optional(),
    meetup: z.string().optional(),
  }),
});

export const collections = { pages, regions };
