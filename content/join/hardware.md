---
title: Companion radios
description: Which radio to buy as your first radio on %NETWORK_NAME%, from a ready-to-use card to a bare board.
section: join
order: 1
draft: true
---

<!-- TODO: swap in what members here actually carry. Prices are rough, looked up 2026-11-23 (see SOURCES.md),
     and will drift. No shop links for now (Tyler, 2026-11-23). -->

A **companion** is the radio you carry. It pairs with your phone, and you type your messages in an app. It's where
almost everyone starts. If you want to put up a repeater, see [Repeater hardware](/join/repeater-hardware/).

**Already have a Meshtastic radio?** You may not need to buy anything. See
[Coming from Meshtastic](/join/from-meshtastic/).

## Before you buy

- **Check the coverage.** A companion needs a repeater within range, or it has nobody to talk to. Look at the
  [coverage map](/network/#coverage). If there's none near you, ask on [Discord](%DISCORD_URL%) before you buy. You
  might be the person who starts coverage in your town, but that means putting up a repeater as well.
- **Get the 915 MHz version.** Many of these radios are sold in versions for different countries. In the US you need
  the 915 MHz one (sometimes written US915). An 868 MHz or 433 MHz radio won't work on our network. A few radios,
  like the T1000-E, come as one model that covers both 868 and 915 MHz.
- **You'll also need** a USB cable that carries data, and a computer with Chrome or Edge for the first setup.

## Start here

If you just want something that works, either of these is a good first radio. Both come in a case with a battery,
so there's nothing to assemble.

| Radio | Roughly | What it is |
|---|---|---|
| **Seeed Wio Tracker L1 Pro** | $45 | A small handheld with a screen and an antenna you can unscrew and swap. |
| **Seeed SenseCAP MeshTracker X1** | $55 | A radio the size of a credit card, for a pocket or a bag. |

Some radios are sold in a MeshCore version and a Meshtastic version. Either works, but with the MeshCore one
there's less to do. If yours comes with other software on it, [Companion setup](/join/setup/) shows how to put
MeshCore on.

## Other radios people use

There's no official list. These are radios other MeshCore networks suggest. Ask on [Discord](%DISCORD_URL%) what
people here carry and what they'd buy again.

They all send and receive the same messages. Paying more gets you a case, a battery and less assembly, not more
range. Where you're standing matters far more than which radio you hold.

| Radio | Roughly | What you get | Good to know |
|---|---|---|---|
| **Seeed SenseCAP T1000-E** | $40 to $60 | The size of a credit card, in a sealed case with the battery built in. No assembly. | A day or two per charge. Small built-in antenna, and not much to tinker with. |
| **Elecrow ThinkNode M1** | $50 to $60 | A case, a screen and a battery. No assembly. | Larger than the T1000-E. |
| **Heltec T114** | $18 to $35 | A bare board that is easy on its battery. | See below for what a bare board needs. |
| **Heltec V4** | $20 to $35 | A bare board, inexpensive and popular with tinkerers. | Uses more battery than the others here. |

**Want a radio that works without a phone?** Radios like the LilyGO T-Deck Plus have their own keyboard and screen.
They cost more and run their own MeshCore firmware, with a few to choose from. It's worth asking on
[Discord](%DISCORD_URL%) before you buy one.

## What a bare board needs

A **bare board** is the circuit board on its own, with no case. To use one you need two things:

- **An antenna.** One almost always comes in the bag with the board, and it's enough to get started. A better one
  is a common first upgrade and generally worth it.
- **Power.** A USB port on your computer will do. To carry it around, add a small lithium battery.

A case is up to you. Some people buy one, some print one, and some go without.

## One to skip as a companion

The **Heltec V3** is fine as a repeater or an observer, but its Bluetooth range is very short, which makes it
awkward as an everyday companion.

## Next

Once your radio arrives, [Companion setup](/join/setup/) takes you from the box to your first message.
