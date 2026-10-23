# Oklahoma MeshCore network website

The public website for Oklahoma's community MeshCore network. The network is still choosing its name, so the site
uses the placeholder "Network Name" for now. It's an [Astro](https://astro.build) static site served by nginx.

Preview: https://oklahoma.tulsa-mesh.com · Plan and decisions: [PLAN.md](PLAN.md)

## Working on it

Needs Node.js 24.

```sh
npm install
npm run dev      # http://localhost:4321, with live CoreScope numbers proxied in
npm run check    # type-check
npm run build    # static site into dist/
```

## Where things live

| What | Where |
|---|---|
| **Name, domain, links, staging flag, analytics** | `src/site.config.ts`, the only place they're written |
| **Page text** | `content/**/*.md`. Conventions in [content/README.md](content/README.md); facts in `content/SOURCES.md` |
| **Regions** (homepage map, Network page coverage maps) | `src/data/regions/*.yaml`, one file per region; `status` (active/forming) is set by hand |
| **Map repeater dots** | Built-in snapshot `src/data/repeaters.json` (`npm run update-map`). In the cluster, a companion container in each pod runs `scripts/update-repeaters.mjs` every 12 hours and the map redraws from `/data/repeaters.json`. Repeaters only, rounded to ~1 km. |
| Layout, header, footer | `src/layouts/Base.astro`, `src/components/` |
| Colours, fonts, dark mode | `src/styles/global.css` (theme variables) |
| Homepage, Network page | `src/pages/index.astro`, `src/pages/network/index.astro` |
| nginx (`/api/stats` proxy, security headers) | `nginx/default.conf.template` |

Content files never type the network's name or links. They use `%NETWORK_NAME%`, `%DISCORD_URL%`,
`%CORESCOPE_URL%` and `%WIKI_URL%`, filled in from `src/site.config.ts` at build time.

While `staging` is `true` in the settings file, the site shows a preview banner, tells search engines not to index it,
and includes draft pages.

## Branches and environments

| Branch | Site | Notes |
|---|---|---|
| `dev` | https://dev-oklahoma.tulsa-mesh.com | Every change lands here first. Always shows the "development site" banner. |
| `main` | https://oklahoma.tulsa-mesh.com | Production. Only takes merges from `dev`, after checking the dev site. |

So the flow is: open a pull request into `dev` → review and merge → check the dev site → open a pull request from
`dev` into `main` → merge. CI fails any pull request into `main` that doesn't come from `dev`.

The build reads `SITE_ENV` (`dev` or `prod`, set by CI from the branch). Until `launched` is set to `true` in
`src/site.config.ts`, production is still a preview: banner, no search indexing, drafts shown.

## How it's deployed

1. A push to `dev` or `main` on Forgejo (`tyler/oklahoma-meshcore-website`) runs `.forgejo/workflows/build.yml`.
   CI type-checks, builds the image, and pushes
   `git.witgaming.net/tyler/oklahoma-meshcore-website:<branch>-<sha>-<time>`.
2. Flux image automation in the `kubes` repo picks up the newest tag for each branch and rolls it out
   (`apps/tulsa-mesh/website.yaml`; reference copy in `deploy/kubes/website.yaml`).
3. Caddy → Traefik → the `website` or `website-dev` Service. The Caddy blocks are in `deploy/caddy.txt`.

## Contributing

Pull requests are welcome, and every one is reviewed by a maintainer before merging. AI-assisted contributions are
fine, but a human must understand and stand behind every change. Facts about radios, settings and regulations need a
source in `content/SOURCES.md`.

## Licence

To be decided (proposed: MIT for code, CC BY-SA 4.0 for content, with the name and logo reserved). See PLAN.md.
