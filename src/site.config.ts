// Everything that changes if the network's name or domain changes lives here.
// Pages and components read from this file; nothing else should type the name or a URL.

/** Which build this is. CI sets SITE_ENV=prod for the main branch and dev for everything else. */
const env: 'dev' | 'prod' = process.env.SITE_ENV === 'prod' ? 'prod' : 'dev';

/** True once the site is launched (2026-11). While false, prod is a preview too. The dev site is always a preview. */
const launched = true;

const urls = {
  prod: 'https://oklahomamesh.org',
  dev: 'https://dev.oklahomamesh.org',
};

export const site = {
  /** Chosen by community vote, 2026-11. */
  name: 'Oklahoma Mesh',
  tagline: 'A community MeshCore network for Oklahoma',
  description:
    'A volunteer-built, off-grid text-messaging network across Oklahoma, using MeshCore radios.',

  env,
  /** Public URL of this build (used for canonical links). */
  url: urls[env],

  /** True while the site is a preview: adds a banner, keeps search engines out, shows draft pages. */
  staging: env === 'dev' || !launched,

  links: {
    /** Our short link; it redirects to the current Discord invite, so a new invite needs no change here. */
    discord: 'https://okme.sh/discord',
    coreScope: 'https://corescope.oklahomamesh.org',
    /** The community wiki (GitHub Oklahoma-Mesh/wiki). If emptied, pages link to /wiki/, a "coming soon" page. */
    wiki: 'https://wiki.oklahomamesh.org',
    github: '',
    email: '',
  },

  /** Next meetup for the homepage card, or null to point people at Discord instead. */
  nextMeetup: null as null | { name: string; when: string; where: string; url?: string },

  /** The CoreScope view shown on the Network page (CoreScope uses hash routes). */
  coreScopeEmbedPath: '/#/map',

  /** Self-hosted Umami. Leave both empty to load no analytics at all. */
  analytics: {
    umamiScript: '',
    websiteId: '',
  },
} as const;

export const wikiHref = site.links.wiki || '/wiki/';
