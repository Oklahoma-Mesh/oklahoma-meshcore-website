---
title: Companion radios
description: Which radio to buy as your first radio on %NETWORK_NAME%, from a ready-to-use card to a bare board.
section: join
order: 1
draft: true
---

<!-- TODO: these are radios other MeshCore networks suggest. Swap in what members here actually carry.
     Prices are rough ranges looked up 2026-11-23 (see SOURCES.md) and will drift. -->

A **companion** is the radio you carry. It pairs with your phone, and you type your messages in an app. It's where
almost everyone starts. If you want to put up a repeater, see [Repeater hardware](/join/repeater-hardware/).

There's no official list. These are radios other MeshCore networks suggest. Ask on [Discord](%DISCORD_URL%) what
people here carry and what they'd buy again.

## Before you buy

- **Check the coverage.** A companion needs a repeater within range, or it has nobody to talk to. Look at the
  [coverage map](/network/#coverage). If there's none near you, ask on [Discord](%DISCORD_URL%) before you buy. You
  might be the person who starts coverage in your town, but that means putting up a repeater as well.
- **Get the 915 MHz version.** Many of these radios are sold in versions for different countries. In the US you need
  the 915 MHz one (sometimes written US915). An 868 MHz or 433 MHz radio won't work on our network. A few radios,
  like the T1000-E, come as one model that covers both 868 and 915 MHz.
- **You'll also need** a USB cable that carries data, and a computer with Chrome or Edge for the first setup.

## Radios to look at

All of these run MeshCore and send and receive the same messages. Paying more gets you a case, a battery and less
assembly, not more range. Where you're standing matters far more than which radio you hold.

Most of these are sold with other software on them, so you put MeshCore on yourself. [Companion setup](/join/setup/)
shows how.

| Radio | Roughly | What you get | Good to know |
|---|---|---|---|
| **Seeed SenseCAP T1000-E** | $40 to $60 | The size of a credit card, in a sealed case with the battery built in. No assembly. | A day or two per charge. Small built-in antenna, and not much to tinker with. |
| **Elecrow ThinkNode M1** | $50 to $60 | A case, a screen and a battery. No assembly. | Larger than the T1000-E. |
| **Heltec T114** | $18 to $35 | A bare board that is easy on its battery. | You add the case and battery yourself. |
| **Heltec V4** | $20 to $35 | A bare board, inexpensive and popular with tinkerers. | You add the case and battery. Uses more battery than the others here. |

**Want a radio that works without a phone?** Radios like the LilyGO T-Deck Plus have their own keyboard and screen.
They cost more, they run their own MeshCore firmware, and a few features need a paid unlock (about $10). It's worth
asking on [Discord](%DISCORD_URL%) before you buy one.

## One to skip as a companion

The **Heltec V3** is fine as a repeater or an observer, but its Bluetooth range is very short, which makes it
awkward as an everyday companion.

## Next

Once your radio arrives, [Companion setup](/join/setup/) takes you from the box to your first message.
