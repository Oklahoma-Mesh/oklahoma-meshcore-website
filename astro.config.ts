import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import { site } from './src/site.config';
import remarkTokens from './src/lib/remark-tokens';

export default defineConfig({
  site: site.url,
  // Links use trailing slashes, but 'always' would make the dev server reject /api/stats before
  // the proxy below sees it. nginx serves /page and /page/ alike, so nothing is lost.
  trailingSlash: 'ignore',
  markdown: {
    // The remark processor (not Astro 7's default) so the %TOKEN% plugin can run.
    processor: unified({ remarkPlugins: [remarkTokens] }),
  },
  vite: {
    server: {
      // In production nginx proxies /api/stats to CoreScope (see nginx/default.conf.template).
      // In `npm run dev`, do the same against the public CoreScope.
      proxy: {
        '/api/stats': { target: site.links.coreScope, changeOrigin: true },
      },
    },
  },
});
