---
title: Recommended hardware
navTitle: Hardware
description: Which radios to buy to get on %NETWORK_NAME%, and the common mistakes to avoid.
section: join
order: 1
draft: true
---

<!-- TODO: the community should agree on 2–3 companion picks and 1–2 repeater builds that members here have
     actually used, with typical prices. The candidates below are what other MeshCore networks recommend. -->

## The one rule: buy the 915 MHz version

Many of these radios come in several versions for different countries. **In the US you need the 915 MHz (US915)
version.** An 868 MHz or 433 MHz radio won't work on our network.

## Your first radio (a companion)

Start with a **companion**: a small radio that pairs with your phone. Look for one that's supported by the
[official MeshCore flasher](https://flasher.meshcore.io).

| Radio | Why people like it | Good to know |
|---|---|---|
| **Seeed SenseCAP T1000-E** | Credit-card size, rugged case, long battery life | Not much to tinker with; small built-in antenna |
| **Elecrow ThinkNode M1** | Ready to use, with a case and screen | [TODO: local experience] |
| **Heltec V4** | Inexpensive and popular with tinkerers | A bare board: you'll want a case and a better antenna. Uses more power than the nRF52 radios. |
| **Heltec T114** | Low power, good for DIY | A bare board; some assembly expected |

[TODO: our picks and typical prices]

**Want a radio that works without a phone?** Devices like the LilyGO T-Deck Plus have their own keyboard and screen.
They cost more and some features need extra firmware, so ask on Discord first.

## Building a repeater

Repeaters are what make the network work. Before you buy, please **talk to us on Discord**. A repeater in the right
place is worth ten in the wrong one, and we can help you pick a site and settings.

Common starting points other networks use:

- **A ready-made solar repeater**, such as the SenseCAP Solar Node P1 Pro or an Atlavox Beacon
- **A DIY build** around a RAK WisBlock (RAK4631) board, a small solar panel, a battery and a weatherproof box

[TODO: our recommended repeater build(s), parts list and wiki link: %WIKI_URL%]

## Things to avoid

- **Wrong frequency.** See the one rule above.
- **Heltec V3 as your everyday companion.** Its Bluetooth range is very short, which causes frustrating disconnects.
- **High-power boards, unless you know what you're doing.** Some radios can transmit well above what the FCC allows in
  this band, and wrong settings can damage the hardware. Check with us first.
- **Little rubber antennas outdoors.** For anything on a roof or mast, use a proper outdoor (fibreglass) antenna.
- **GPS on a fixed repeater.** It doesn't move, so GPS just drains the battery.
