// Everything that changes when the network gets its name or moves domain lives here.
// Pages and components read from this file; nothing else should type the name or a URL.
export const site = {
  /** Placeholder until the community picks a name. */
  name: 'Network Name',
  tagline: 'A community MeshCore network for Oklahoma',
  description:
    'A volunteer-built, off-grid text-messaging network across Oklahoma, using MeshCore radios.',

  /** Public URL of this site (used for canonical links and the sitemap). */
  url: 'https://oklahoma.tulsa-mesh.com',

  /** True while the site is a preview: adds a banner, keeps search engines out, shows draft pages. */
  staging: true,

  links: {
    discord: 'https://discord.com/invite/NxNzcfeES',
    coreScope: 'https://corescope.tulsa-mesh.com',
    /** Empty until the wiki exists; pages then link to /wiki/ (a "coming soon" page). */
    wiki: '',
    github: '',
    email: '',
  },

  /** The CoreScope view shown on the Network page (CoreScope uses hash routes). */
  coreScopeEmbedPath: '/#/map',

  /** Self-hosted Umami. Leave both empty to load no analytics at all. */
  analytics: {
    umamiScript: '',
    websiteId: '',
  },
} as const;

export const wikiHref = site.links.wiki || '/wiki/';
