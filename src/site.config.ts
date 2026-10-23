// Everything that changes when the network gets its name or moves domain lives here.
// Pages and components read from this file; nothing else should type the name or a URL.

/** Which build this is. CI sets SITE_ENV=prod for the main branch and dev for everything else. */
const env: 'dev' | 'prod' = process.env.SITE_ENV === 'prod' ? 'prod' : 'dev';

/** Flip to true at launch. Until then prod is a preview too. */
const launched = false;

const urls = {
  prod: 'https://oklahoma.tulsa-mesh.com',
  dev: 'https://dev-oklahoma.tulsa-mesh.com',
};

export const site = {
  /** Placeholder until the community picks a name. */
  name: 'Network Name',
  tagline: 'A community MeshCore network for Oklahoma',
  description:
    'A volunteer-built, off-grid text-messaging network across Oklahoma, using MeshCore radios.',

  env,
  /** Public URL of this build (used for canonical links). */
  url: urls[env],

  /** True while the site is a preview: adds a banner, keeps search engines out, shows draft pages. */
  staging: env === 'dev' || !launched,

  links: {
    discord: 'https://discord.com/invite/NxNzcfeES',
    coreScope: 'https://corescope.tulsa-mesh.com',
    /** Empty until the wiki exists; pages then link to /wiki/ (a "coming soon" page). */
    wiki: '',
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
