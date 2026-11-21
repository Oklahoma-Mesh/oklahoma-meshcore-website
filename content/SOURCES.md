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
| Firmware hop limit 64 | Official FAQ |
| Public channel key is published, so treat Public as readable by anyone | Official FAQ |
| Channel messages carry no sender signature | Payload docs |
| DMs: X25519 key agreement + AES-128; a third-party review calls it obfuscation with authentication rather than high-assurance crypto | Payload docs; Utils.cpp; ⚠ treat as "encrypted, not bulletproof" |
| Adverts carry name, optional position and public key; location can be omitted (`gps advert none`, `set lat/lon`) | FAQ; CLI docs |
| App: free. Remote Management on mobile works without paying, after a wait of about 10 seconds; paying removes the wait ($7.99 on iOS ⚠ price may change) | Tyler, 2026-11-20; App Store listing |
| Flasher needs Chrome or Edge (Web Serial) | FAQ; https://mesh.dod.ngo/meshcore/flash/ |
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
- ⚠ From the OKI page only: every repeater retransmits each flood packet once and the delay settings only change
  timing; why an AGC reset helps; when to use `powersaving`, `radio.rxgain off` and `multi.acks`.
- Decided by Tyler, 2026-11-20: 2-byte path hashes on repeaters and companions alike, so `path.hash.mode 1` (OKI uses mode 2, 3 bytes); flood advert every 35 hours; zero-hop advert off; loop
  detection at the middle level (`moderate`); no regions for now; OKI's reasons for the optional settings accepted;
  profiles and delays match OKI's three tiers plus mobile: backbone 0.4 / 0.4 / 3, regional 0.8 / 0.6 / 3, local 1.2 / 0.8 / 3, mobile 2 / 1 / 5 (`txdelay` / `direct.txdelay` / `rxdelay`). `agc.reset.interval 500`, as OKI.

## Companion setup (2026-11-20)

- A radio's name is sent along with each message, so a longer name leaves less room for the message (Tyler,
  2026-11-20). ⚠ Not checked against the payload docs; it may apply to channel messages only.
- Companions set their path size to 2 bytes (Tyler, 2026-11-20). The ID counts (256 for 1 byte, 65,536 for 2)
  are from the CLI docs' `path.hash.mode` entry. In the app it's the settings cog, Network settings, "Default path hash size" (Tyler, 2026-11-20).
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
- ⚠ Not yet confirmed: using `mqtt2.*` in place of `mqtt3.*` on two-broker boards such as the Heltec V3.
