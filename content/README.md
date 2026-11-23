# Site content (drafts)

These are the website's pages as plain Markdown. They are written to drop into the Astro site in phase 2.

## Conventions

- **Frontmatter:** every page has `title`, `description` (one sentence, used for search and link previews), `section`
  and `order`. `draft: true` stays until a human has reviewed the page. Optional `navTitle` is a shorter label for
  the menus and footer when the title is long (`FAQ` for "Frequently asked questions"). A new page appears in the
  menus, the footer and the previous/next links by itself, placed by its `section` and `order`.
- **The network name:** never typed out. Write `%NETWORK_NAME%`, and the build swaps in the name from the site's
  settings file. Use `%DISCORD_URL%`, `%CORESCOPE_URL%` and `%WIKI_URL%` the same way.
- **Placeholders:** anything only the community can fill in is marked `[TODO: …]`. Find them all with
  `grep -rn "TODO" content/`.
- **Internal files:** `README.md` and `SOURCES.md` are notes for editors and are **not published** as pages.
- **Facts:** every claim about radios, firmware, law or safety must trace to [SOURCES.md](SOURCES.md). If you can't
  source it, cut it or soften it.
- **Voice:** plain, friendly and specific. Assume the reader has never heard of LoRa. Don't overpromise range or
  privacy. Short paragraphs; one idea each.
- **Official links:** point to **meshcore.io** and its subdomains (`flasher.`, `docs.`, `config.`, `map.`) and to
  github.com/meshcore-dev. Do **not** link meshcore.co.uk as official (see SOURCES.md).

## Pages

| File | Purpose |
|---|---|
| `learn/what-is-meshcore.md` | The 2-minute explanation |
| `learn/how-a-mesh-works.md` | Roles, hops, flooding vs paths; basis for an illustrated page |
| `learn/why-meshcore.md` | The honest MeshCore vs Meshtastic answer |
| `learn/faq.md` | Cost, licences, privacy, range, legality |
| `join/hardware.md` | A short list of recommended radios, plus what to avoid |
| `join/setup.md` | Companion setup: from box to first message |
| `join/repeater-setup.md` | Repeater setup: settings and commands for repeater operators |
| `join/channels.md` | Well-known channels (Public, #test) and how to add them |
| `join/settings.md` | Our radio settings, path hash size, names and location sharing |
| `join/guidelines.md` | Community guidelines |
| `get-involved/host-a-repeater.md` | FAQ for property owners |
| `get-involved/run-an-observer.md` | How to report what your radio hears to CoreScope |
| `get-involved/found-a-node.md` | What to do if you find a device |
| `about/index.md` | Who we are |
| `about/similar-networks.md` | Neighbours and related projects |
