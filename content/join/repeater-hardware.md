---
title: Repeater hardware
description: Three ways to get a repeater for %NETWORK_NAME%, from a ready-made solar unit to a build that costs about $35.
section: join
order: 3
draft: true
---

<!-- TODO: add the builds members here have actually put up, a parts list, and the wiki link (%WIKI_URL%).
     Prices are rough ranges looked up 2026-11-23 (see SOURCES.md) and will drift. -->

A **repeater** is a radio that stays in one place, somewhere high, and passes messages along for everyone. This page
is about what to buy or build. For the settings, see [Repeater setup](/join/repeater-setup/).

## Where it sits matters more than what it cost

A $35 home-built repeater on a tall mast with a clear view will do more for the network than a $240 one tucked
behind a hill. All three options below run the same MeshCore software and do the same job. What more money buys is
less assembly: a unit that arrives sealed and ready to mount.

So pick the spot first. It helps to ask on [Discord](%DISCORD_URL%) before you buy, because people there know where
coverage is thin and what has worked.

## Three ways to get one

| | Example | Roughly | What it is |
|---|---|---|---|
| **Ready to mount** | [Atlavox Beacon](https://atlavox.com/products/atlavox-beacon-solar-meshcore-node-preconfigured) | $240 to $260 | A sealed solar repeater built to go on a mast or tower. Order the version that comes set up for MeshCore, or put MeshCore on it yourself. |
| **Ready-made, for less** | Seeed SenseCAP Solar Node P1-Pro | $90 to $120 | A smaller solar unit with the panel and batteries built in. There's a version sold with MeshCore repeater firmware already on it. |
| **Build it yourself** | [The People's Repeater](https://www.printables.com/model/1768397-the-peoples-repeater-affordable-solar-mesh-repeate) | about $35 | A design by Black Flag that turns a $10 solar garden light into a repeater, with a 3D-printed hub and mount. You supply the parts and an afternoon. |

Another common home build uses a RAK WisBlock (RAK4631) board with a small solar panel, a battery and a weatherproof
box.

## Good to know

- **Get the 915 MHz version** of whatever you buy. An 868 MHz or 433 MHz radio won't work on our network.
- **Use an outdoor antenna.** The little rubber antenna that comes with a board isn't made for a roof or a mast. An
  outdoor (fibreglass) antenna does much better there.
- **Skip GPS on a fixed repeater.** It doesn't move, so GPS only drains the battery. You can type its position in.
- **Leave the power where the firmware sets it.** Some boards can transmit more power than the FCC allows in this
  band. If you're thinking of using one, people on [Discord](%DISCORD_URL%) can help you work out the numbers.
- **Ask the property owner first.** See the [Community guidelines](/join/guidelines/).

## Next

[Repeater setup](/join/repeater-setup/) has the settings and the commands to set them.
