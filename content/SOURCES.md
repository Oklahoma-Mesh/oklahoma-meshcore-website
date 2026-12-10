# Sources

Research for the content drafts, gathered 2026-10-22. Re-check anything marked ⚠ before publishing, and re-check
everything when firmware moves past v1.18.

## Official MeshCore

- Project site: https://meshcore.io
- Firmware repo and README: https://github.com/meshcore-dev/MeshCore
- FAQ (preset, roles, Public key, hop limit, adverts): https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md
- Docs: https://docs.meshcore.io (CLI: https://docs.meshcore.io/cli_commands/ · payloads:
  https://docs.meshcore.io/payloads/ · presets: https://docs.meshcore.io/radio_presets/)
- Flasher: https://flasher.meshcore.io · Repeater/room config: https://config.meshcore.io · Map:
  https://map.meshcore.io · Web app: https://app.meshcore.nz
- v1.18.0 release notes (2026-10-15): https://blog.meshcore.io/2026/10/15/release-1-18-0
- Off-grid "client repeat" mode: https://blog.meshcore.io/2026/02/13/off-grid-client-repeat-mode
- iOS app listing: https://apps.apple.com/app/meshcore/id6742354151

## Why we don't link meshcore.co.uk as official

- Context: the core developers moved to meshcore.io after a trademark dispute over the name, and links on
  meshcore.co.uk point to a separate paid app (MeshOS). LWN, 2026-05-29:
  https://lwn.net/SubscriberLink/1070218/e95f4f2e2c9fe208/ · Team post: https://blog.meshcore.io/2026/07/28/thankyou

## Key facts and where they come from

| Fact | Source |
|---|---|
| US preset: 910.525 MHz, SF7, BW 62.5 kHz, CR5 ("USA/Canada (Recommended)") | Official FAQ |
| Companion = messenger client for the app; Repeater forwards packets; Room Server = simple BBS | Official FAQ |
| Companions don't relay on the public mesh (by default; off-grid client-repeat mode exists) | Repo README; off-grid post |
| First message to a contact floods; later messages follow a learned path; channels always flood | Official FAQ; CLI docs |
| Firmware hop limit 64 with 1-byte path hashes, 32 with 2-byte (our setting), 21 with 3-byte | Official FAQ; CLI docs, `path.hash.mode` |
| Public channel key is published, so treat Public as readable by anyone | Official FAQ |
| Channel messages carry no sender signature | Payload docs |
| DMs: X25519 key agreement + AES-128; a third-party review calls it obfuscation with authentication rather than high-assurance crypto | Payload docs; Utils.cpp; ⚠ treat as "encrypted, not bulletproof" |
| Adverts carry name, optional position and public key; location can be omitted (`gps advert none`, `set lat/lon`) | FAQ; CLI docs |
| App: free. Remote Management on mobile works without paying, after a wait of about 10 seconds; paying removes the wait ($7.99 on iOS ⚠ price may change) | Tyler, 2026-11-20; App Store listing |
| Flasher needs Chrome, Edge or Firefox (Web Serial) | FAQ; https://mesh.dod.ngo/meshcore/flash/. Firefox has Web Serial from version 151 (2026-05-19), on computers only: https://developer.mozilla.org/en-US/Firefox/Releases/151. Tyler tried flasher.meshcore.io and observer.gessaman.com in Firefox, 2026-12-08 |
| Heltec V3 Bluetooth range is very short; ESP32 boards draw several times more power than nRF52 | FAQ; https://eastmesh.au/blog/1.html |
| Repeater power: nRF52 board roughly 2–3 Wh/day at modest traffic; example solar 3–10 W panel | https://eastmesh.au/blog/1.html; https://austinmesh.org/devices/ |
| Part 15 rules for 902–928 MHz: 1 W conducted with ≤6 dBi antenna; "minimum 6 dB bandwidth shall be at least 500 kHz" | 47 CFR 15.247: https://www.law.cornell.edu/cfr/text/47/15.247 |
| ⚠ Open dispute over whether the 62.5 kHz preset meets 15.247(a)(2); no official MeshCore response yet | https://github.com/meshcore-dev/MeshCore/issues/945; https://hackaday.com/2026/09/17/fcc-ism-rules-may-shatter-lora-mesh-communities/ |
| Amateur rules prohibit messages "encoded for the purpose of obscuring their meaning", so a ham licence is no route to higher power for encrypted MeshCore traffic | 47 CFR 97.113: https://www.law.cornell.edu/cfr/text/47/97.113 |
| RF exposure exemption formula (300–1500 MHz) | 47 CFR 1.1307: https://www.law.cornell.edu/cfr/text/47/1.1307 ⚠ our ~30 cm estimate is our own arithmetic, not a source |
| Property-owner experience (size, mounting, visits, removal, liability) | https://austinmesh.org/about/property-owner-faq-hosting-a-node/ |
| Found-node etiquette; Austin Water removed an unauthorised repeater (Sept 2026) | https://austinmesh.org/about/found-node/ |
| MeshCore vs Meshtastic framing (note: Austin Mesh is MeshCore-focused) | https://austinmesh.org/about/meshcore-vs-meshtastic/ |

## Claims we deliberately do not make

- "Secure", "private" or "end-to-end encrypted" without qualification.
- "Fully FCC compliant" (the US preset is under dispute).
- Any specific handheld range in miles.
- How often a repeater transmits, in numbers (no measured source).
- That the app is entirely free.
- That hosts need no permits and carry no liability (Austin's statement is a community view, not legal advice).
- Anything negative about Meshtastic beyond the honest tradeoffs.

## Repeater configuration (gathered 2026-11-20)

- Model for `join/repeater-setup.md`, and the source of every setting name, command, reference value
  and "why" on it: OKI Mesh, "Repeater Configuration" (revision 20):
  https://docs.okimesh.org/books/meshcore-I9o/page/repeater-configuration. Our wording is our own.
- Checked against the official CLI docs (https://docs.meshcore.io/cli_commands/, 2026-11-20): `set name` (names
  are cut to 23 bytes when a position is advertised, 31 otherwise); `flood.advert.interval` is in hours, range
  3 to 168, default 47; `advert.interval` 0 means off; `loop.detect` takes `off`, `minimal`, `moderate` or
  `strict` (there is no "medium"); power saving is `powersaving on`, with no `set`; `radio.rxgain` defaults to on;
  `multi.acks` is 0 or 1; repeater defaults `txdelay 0.5`, `direct.txdelay 0.3`, `rxdelay 0`; `path.hash.mode 1`
  is a 2-byte hash (mode 2 is 3 bytes); `agc.reset.interval` is in seconds, 0 to 1020, default 0.
- Confirmed by Tyler, 2026-11-20: a freshly flashed repeater starts on European settings, so it's off our
  frequency until the preset is set; a blank guest password is right for a repeater; repeaters can't be reached
  over Bluetooth.
- Decided by Tyler, 2026-12-08: every repeater gets a position, even an approximate one, and guest access stays
  open, meaning a blank guest password. From the CLI docs, read the same day: `get lat`, `get lon` and
  `get guest.password` exist; latitude and longitude default to `0`; the guest password defaults to blank.
- Decided by Tyler, 2026-12-09: repeaters do get regions after all (this replaces "no regions for now" below).
  The page explains what a region is and sends people to the wiki guide, "Set your repeater's regions", which
  holds the steps and its own sources. `region def` needs firmware v1.16 or newer; `region` lists a repeater's
  regions (both from that guide).
- ⚠ From the OKI page only: every repeater retransmits each flood packet once and the delay settings only change
  timing; why an AGC reset helps; when to use `powersaving`, `radio.rxgain off` and `multi.acks`.
- Decided by Tyler, 2026-11-20: 2-byte path hashes on repeaters and companions alike, so `path.hash.mode 1` (OKI uses mode 2, 3 bytes); flood advert every 35 hours; zero-hop advert off; loop
  detection at the middle level (`moderate`); no regions for now; OKI's reasons for the optional settings accepted;
  profiles and delays match OKI's three tiers plus mobile: backbone 0.4 / 0.4 / 3, regional 0.8 / 0.6 / 3, local 1.2 / 0.8 / 3, mobile 2 / 1 / 5 (`txdelay` / `direct.txdelay` / `rxdelay`). `agc.reset.interval 500`, as OKI.

## Companion setup (2026-11-20)

- A radio's name is sent along with each message, so a longer name leaves less room for the message (Tyler,
  2026-11-20). The payload docs show the name in channel messages only, not direct messages; Tyler chose to
  keep the simpler wording (2026-11-23).
- Companions set their path size to 2 bytes (Tyler, 2026-11-20). The ID counts (256 for 1 byte, 65,536 for 2)
  are from the CLI docs' `path.hash.mode` entry. In the app it's the settings cog, Network Settings, "Default path hash size" (Tyler, 2026-11-20).
- No naming convention is agreed, and the site doesn't suggest one for now (Tyler, 2026-11-20).

## Channels (2026-11-20)

- Test messages go in `#test`, and the site links a page of well-known channels (Tyler, 2026-11-20).
- A `#` channel's key is derived from its name, so the same word and casing gives everyone the same key, and
  anyone who knows the name can read everything (Tyler, 2026-11-20; not in the official docs).
- #bot is simply a channel for bots; how to call a bot isn't standardised, so the site doesn't say. There are no
  community private channels, and the site doesn't mention any (Tyler, 2026-11-20).
- Adding a channel: three-dot menu, Add channel, Join a hashtag channel, enter the name. Names are case-sensitive
  and ours are all lowercase; the app fills in the `#`; `#test` and `#testing` are both in use and we steer people to `#test` (Tyler, 2026-11-20).
- Our other open channels: #tulwx, #gardens, #tulnet, #meshmarket, #chickens, #nightowls, #testing, #bot,
  #weather, #wx (Tyler's channel list, 2026-11-20). From Tyler, 2026-11-20: #tulnet works with chatterback.net's net tracking; the weather channels carry forecast broadcasts with different scopes; #meshmarket is a classifieds. ⚠ #gardens, #chickens and #nightowls are our reading of the names.
- `#tultest` is a well-known channel too: a bot monitors it and replies automatically (Tyler, 2026-12-09). What
  the bot says in its reply isn't recorded here, so the page doesn't describe it.
- `#okiemetar` carries METAR data provided by a bot (Tyler, 2026-12-09). "The weather reports that airports
  publish" is our plain-words gloss of METAR.
- Public's key is published, and channel messages always flood: official FAQ.

## Observers (gathered 2026-11-14)

- Observer firmware flasher (roles, browser support, Wi-Fi and MQTT commands, default analyzer presets, hotspot
  setup, two-broker limit without PSRAM): https://observer.gessaman.com/ ⚠ its full guide didn't load when
  checked, so the `mqtt3.*` commands come from our own CoreScope instructions, not from that site.
- Broker (login by MeshCore key, the "audience" check, topics by airport code and public key):
  https://github.com/michaelhart/meshcore-mqtt-broker
- From our own observers (Tyler, 2026-11-14): an observer reports its position if one is set; a new observer
  appears in CoreScope within about a minute; observers run with repeat off unless mounted as a repeater.
- `set repeat off` makes a node listen-only (confirmed by Tyler, 2026-11-14).
- Admin password (2026-12-01): the default is `password` (CLI docs, `password` entry; observer.gessaman.com/webconfig:
  "the factory default. On a real node you replace it during setup"). The command is `password <new>`, and the reply
  echoes it back; there is no `set password` (CommonCLI.cpp in meshcore-dev/MeshCore, and the CLI docs). Repeater
  setup said `set password` until this date, which was wrong. The hotspot setup wizard has a "new admin password"
  step, and the hotspot itself is open: observer.gessaman.com/webconfig. ⚠ observer.gessaman.com/docs still doesn't
  load for us, so we haven't seen that guide's own wording on passwords.
- Region code (Tyler, 2026-12-03): observers use `TUL` or `OKC`, matching their MeshMapper region, not the code of
  their nearest airport. "Whichever is closer" for radios outside both regions is our wording.
- ⚠ Not yet confirmed: using `mqtt2.*` in place of `mqtt3.*` on two-broker boards such as the Heltec V3.

## Draft-page review (2026-11-23)

Three reviewers (newcomer, fact-checker, editor) went through the draft pages. What changed, and where it came from:

- 2-byte path hashes need firmware 1.14 or newer ("This feature was added in firmware 1.14"): CLI docs, "v1.13.0 firmware and older will drop packets with
  multibyte path ID/hashes".
- Meshtastic hop limit: 3 by default, 7 at most (meshtastic.org/docs/configuration/radio/lora/). Meshtastic has
  followed a known next hop for direct messages since 2.6 (meshtastic.org/blog/meshtastic-2-6-preview/), so the site
  no longer presents route-following as a MeshCore difference.
- The FAQ no longer asks "Is this legal?". It answers "Do I need a licence?" only (Tyler, 2026-11-23). The open
  question about the 62.5 kHz preset stays under "Claims we deliberately do not make".
- Ham licence: 47 CFR 97.113(a)(4) bars messages encoded to obscure their meaning.
- Hardware is split into Companion radios and Repeater hardware (Tyler, 2026-11-23). Repeater options are ordered by
  price and effort, not called tiers, so they aren't confused with the repeater profiles; a cheaper repeater that is
  better placed can outperform a dearer one (Tyler).
- Prices are rough ranges. A second pass on 2026-11-23 checked the makers' stores: T1000-E $39.90 (Seeed), ThinkNode M1
  $53.90 (Elecrow), Heltec T114 $17.90 to $33.70 and V4 $21.90 to $29.50 (heltec.org), Beacon preconfigured for
  MeshCore $259.77 and sold out (atlavox.com), P1-Pro for MeshCore $93.90 (Seeed; the plain P1 at $72.90 has no
  batteries or GPS). First-pass figures, from a web search:
  Atlavox Beacon $236 to $260 (nodakmesh.org, ameridroid.com, atlavox.com; Tyler gave $240); SenseCAP Solar Node
  P1-Pro $90 to $120 (launch price $89.90 per hackster.io; muzi.works $119); T1000-E $40 to $60, ThinkNode M1 $50 to
  $60, Heltec V4 $20 to $35, Heltec T114 $30 to $45 (nodakmesh.org/meshcore/devices and others).
- The People's Repeater: a design by Black Flag built from a $10 solar garden light, about $35 in all
  (printables.com/model/1768397). ⚠ The $35 is the designer's own figure; no parts list was seen, and the page
  refuses automated fetches. Whether anyone here has built one is not recorded.
- Heltec V4 comes in a 28 dBm high-power version (heltec.org/project/wifi-lora-32-v4/). MeshCore's V4 build defaults
  to about 22 dBm (variants/heltec_v4/platformio.ini in meshcore-dev/MeshCore). 28 dBm is still under the 1 W limit,
  so the V4 is not an example of a board over the limit.
- LoRa coding rate travels in the packet header, so a mismatched coding rate alone doesn't stop reception
  (reviewer's own knowledge, not sourced); the settings page names only frequency, bandwidth and spreading factor.
- T1000-E battery "up to 2 days" (Seeed, figure given for Meshtastic). T-Deck: runs separate firmware, unlock about
  $10 (MeshCore FAQ).
- Host a repeater: mounting by U-bolts, hose clamps or magnets is from Austin Mesh's property-owner FAQ. "A few
  watt-hours a day" holds for nRF52 boards (about 2.3 Wh); Heltec V3 and V4 draw about 10 (eastmesh.au/blog/1.html).
  The band is shared with smart meters and Z-Wave devices (reviewer's own knowledge, not sourced).
- ⚠ Not checked: whether CoreScope shows `#` channels as well as Public; where the companion location setting is in
  the app and its default.
- Parked in `content/_parked/` (Tyler, 2026-11-23): Similar networks, to return as a similar MeshCore networks page;
  Found a node. Host a repeater stays a draft until its open questions are settled. No contact email yet.

## Later the same day (2026-11-23)

- Tyler's decisions: the "If you already run Meshtastic" section is dropped from Why MeshCore, and no Meshtastic
  network in Oklahoma is named; the comparison table stays as it is; no shop links on the hardware pages yet; Join
  runs companion pages, shared pages, repeater pages, then Coming from Meshtastic; naming advice is one line
  everywhere ("what everyone on the mesh sees; shorter is better"); Host a repeater is a short page pointing at
  Discord, with email to come, and the full FAQ is parked.
- Companion "start here" picks and prices are Tyler's: Seeed Wio Tracker L1 Pro, about $45, detachable antenna;
  Seeed SenseCAP MeshTracker X1, about $55, card-sized. A web search the same day found $39.90 to $47 for the L1 Pro
  (2000 mAh battery, 1.3 inch screen, sold in a MeshCore version with companion firmware, per robotshop.com) and
  $49.90 for the X1 (nodakmesh.org; MeshCore support from firmware 1.17.0 per meshamerica.com). ⚠ Not checked on
  Seeed's own store.
- A bare board needs the antenna that almost always ships with it and a power source: a computer's USB port or a
  lithium battery (Tyler).
- Coming from Meshtastic: ⚠ from other networks' guides, not tested by us. Full erase when moving from Meshtastic,
  and never when only updating MeshCore (d-central.tech/meshcore-guide, loraproject.ie/meshcore-for-mt); the erase
  can take minutes (phillymesh.net/2026/09/02/how-to-flash-meshcore); export the Meshtastic config first
  (phillymesh.net); re-pair Bluetooth afterwards (myembeddedstuff.com); going back is Meshtastic's flasher with a
  full erase and the region set again (d-central.tech). "Erase device" is the checkbox name on observer.gessaman.com;
  ⚠ confirm it reads the same on flasher.meshcore.io. ⚠ Whether the erase fully clears nRF52 boards is unclear
  (one open pull request says it does not). Adverts are sent only when the user asks: MeshCore FAQ 2.4.
- Our settings is parked (Tyler, 2026-11-23): its content already lived in Companion setup and Repeater setup. The
  location-sharing note and the "if the settings change" note moved into those pages.
- Coming from Meshtastic: the encryption keys are not part of Meshtastic's settings export and have to be exported
  separately (Tyler, 2026-11-23).
- Companion radios no longer mentions the T-Deck's paid unlock: there are free firmwares for standalone radios too
  (Tyler, 2026-11-23).
- Bare boards: an antenna upgrade is generally recommended, though one usually ships with the board (Tyler,
  2026-11-23). No particular antenna is named.

## Multibyte paths page (2026-11-26; moved to the wiki 2026-12-07)

The page now lives in the wiki repo (`Oklahoma-Mesh/wiki`, `src/content/docs/guides/multibyte-paths.md`). These notes
stay here because the two setup pages still state the same facts in short form.

- Mode numbers, ID counts and hop limits (0 = 1 byte, 256 IDs, 64 hops; 1 = 2 bytes, 65,536, 32; 2 = 3 bytes,
  16,777,216, 21): CLI docs, `path.hash.mode`. The FAQ (3.9) says 254 usable 1-byte IDs, since 00 and FF are
  reserved; the page uses the CLI figure.
- The sender decides a packet's hash size; a repeater's `path.hash.mode` only sets the size in its own adverts; a
  1.14+ repeater forwards all three sizes whatever its mode: FAQ 3.9.2 and 3.9.4, and the CLI docs.
- Repeaters older than 1.14 silently drop 2- and 3-byte packets: FAQ 3.9.1. (The CLI docs say "v1.13.0 and older".)
- Companion setting needs firmware 1.14 and app 1.41.0: FAQ 3.9.3. The FAQ puts it under Experimental Settings; we
  say Network Settings, "Default path hash size", as Tyler saw it in the app on 2026-11-20.
- The FAQ advises leaving companions on 1 byte because of pre-1.14 repeaters. We don't follow that: our mesh grew up
  after 1.14 (Tyler, 2026-11-23). The page tells travellers to switch back to 1 byte on other networks.
- Path room is 64 bytes, so the path grows by the hash size per hop: packet format docs.
- Loop detection thresholds differ by hash size: CLI docs, `loop.detect`.
- ⚠ Not from the docs: "two repeaters in range with the same ID both transmit a direct message". This is our reading
  of how direct routing works. FAQ 3.6 only says a shared first byte "makes traceroute and path analysis harder".
- ⚠ Not checked: the `ver` command on a repeater, and that the app has a command line once logged in.
