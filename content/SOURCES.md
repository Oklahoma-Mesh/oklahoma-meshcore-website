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
| App: free, with paid Remote Management on mobile ($7.99 on iOS) ⚠ price may change | App Store listing |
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
- ⚠ From that page only, not checked against the firmware or the official CLI docs: a freshly flashed repeater is
  off our frequency until the preset is set (OKI says it defaults to the UK preset); a blank guest password gives
  read-only access; default `txdelay` is 0.5; every repeater retransmits each flood packet once and the delay
  settings only change timing; what `rxdelay`, `agc.reset.interval`, `loop.detect`, `powersaving`, `radio.rxgain`
  and `multi.acks` do.
- ⚠ `set name` is on our page but not on OKI's. Check it against https://docs.meshcore.io/cli_commands/.
- Decided by Tyler, 2026-11-20: `path.hash.mode 2`; two fixed profiles (backbone, local) plus mobile, not OKI's
  three; all other tuning values left as TODO for Tyler to tune.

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
