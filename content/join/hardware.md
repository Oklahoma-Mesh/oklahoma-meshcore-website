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

We haven't settled on a list of our own yet. These are radios other MeshCore networks suggest, and people here use
several of them. Ask on [Discord](%DISCORD_URL%) what people carry and what they'd buy again.

## Before you buy

- **Check the coverage.** Look at the [coverage map](/network/#coverage). If there's no repeater near you yet, ask on
  [Discord](%DISCORD_URL%). You may be the person who starts coverage in your town.
- **Get the 915 MHz version.** Many of these radios are sold in versions for different countries. In the US you need
  the 915 MHz one (sometimes written US915). An 868 MHz or 433 MHz radio won't work on our network. A few radios,
  like the T1000-E, are a single model that covers both.
- **You'll also need** a USB cable that carries data, and a computer with Chrome or Edge for the first setup.

## Radios to look at

All of these run MeshCore and send and receive the same messages. Paying more gets you a case, a battery and less
assembly. It doesn't get you more range.

| Radio | Roughly | What you get | Good to know |
|---|---|---|---|
| **Seeed SenseCAP T1000-E** | $40 to $60 | The size of a credit card, in a sealed case with the battery built in. Ready to use. | A day or two per charge. Small built-in antenna, and not much to tinker with. |
| **Elecrow ThinkNode M1** | $50 to $60 | Ready to use, with a case and a screen. | |
| **Heltec T114** | $30 to $45 | A bare board that is easy on its battery. | You add the case and battery yourself. |
| **Heltec V4** | $20 to $35 | A bare board, inexpensive and popular with tinkerers. | You add the case, battery and a better antenna. Uses more battery than the others here. It can also transmit at higher power than the rest, so leave the power where the firmware sets it. |

**Want a radio that works without a phone?** Radios like the LilyGO T-Deck Plus have their own keyboard and screen.
They cost more, they run their own MeshCore firmware, and a few features need a paid unlock (about $10). It's worth
asking on [Discord](%DISCORD_URL%) before you buy one.

## One to skip as a companion

The **Heltec V3** is fine as a repeater or an observer, but its Bluetooth only reaches a few feet, which makes it
tiresome as an everyday companion.

## Next

Once your radio arrives, [Companion setup](/join/setup/) takes you from the box to your first message.
