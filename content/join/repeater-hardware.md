---
title: Repeater hardware
description: Three ways to get a repeater for %NETWORK_NAME%, from a ready-made solar unit to a build its designer puts at about $35.
section: join
order: 3
draft: true
---

<!-- TODO: add the builds members here have actually put up, a parts list, and the wiki link (%WIKI_URL%).
     Prices are rough ranges looked up 2026-11-23 (see SOURCES.md) and will drift. -->

A **repeater** is a radio that stays in one place, somewhere high, and passes messages along for everyone. This page
is about what to buy or build. For the settings, see [Repeater setup](/join/repeater-setup/).

## Where it sits matters more than what it cost

A $35 home-built repeater with a clear view can do more for the network than a $240 one in a poor spot. All three options below run the same MeshCore software and do the same job. What more money buys is
less assembly: a unit that arrives sealed and ready to mount.

So pick the spot first. It helps to ask on [Discord](%DISCORD_URL%) before you buy, because people there know where
coverage is thin and what has worked.

## Three ways to get one

| | Example | Roughly | What it is |
|---|---|---|---|
| **Sealed, built for a mast** | [Atlavox Beacon](https://atlavox.com/products/atlavox-beacon-solar-meshcore-node-preconfigured) | $240 to $260 | A sealed solar repeater made to go on a mast or tower. Order the version that comes set up for MeshCore, or put MeshCore on it yourself. It's often out of stock, so check before you plan around it. |
| **All-in-one solar unit** | [Seeed SenseCAP Solar Node P1-Pro](https://www.seeedstudio.com/MeshCore-Starter-Kit-Ready-to-Use-Off-Grid-Instant-Reliable-Communication.html) | $90 to $120 | A compact solar unit with the panel and batteries built in. Look for the P1-Pro *for MeshCore*, which comes with repeater firmware on it. The plain P1 comes without batteries. |
| **Build it yourself** | [The People's Repeater](https://www.printables.com/model/1768397-the-peoples-repeater-affordable-solar-mesh-repeate) | about $35, by its designer's count | A design by Black Flag Civilian that turns a $10 solar garden light into a repeater, with a 3D-printed hub and mount. You choose the radio board, gather the parts and need access to a 3D printer. |

Another common home build uses a RAK WisBlock (RAK4631) board with a small solar panel, a battery and a weatherproof
box.

Whichever you choose, it needs our settings before it goes up, even if it was sold with MeshCore on it. Do
[Repeater setup](/join/repeater-setup/) on the bench first.

## Good to know

- **Get the 915 MHz version** of whatever you buy. An 868 MHz or 433 MHz radio won't work on our network.
- **Use an outdoor antenna.** The little rubber antenna that comes with a board isn't made for a roof or a mast. An
  outdoor (fibreglass) antenna does much better there.
- **A fixed repeater doesn't need GPS.** You can type its position in. If yours has GPS, you can turn it off.
- **Thinking about more power or a bigger antenna?** See the
  [FAQ](/learn/faq/#can-i-use-a-high-power-radio-or-a-big-antenna).
- **You'll also need** a companion radio of your own, which is how you reach the repeater once it's up, plus a USB
  data cable and a computer for the first setup.
- **Ask the property owner first.** See the [Community guidelines](/join/guidelines/).

## Next

[Repeater setup](/join/repeater-setup/) has the settings and the commands to set them.
