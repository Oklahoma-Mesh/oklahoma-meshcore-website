---
title: Coming from Meshtastic
description: How to move a radio from Meshtastic to MeshCore, as a companion or a repeater, and how to go back.
section: join
order: 7
draft: true
---

<!-- TODO: have a member who has moved a radio both ways check these steps. They come from other networks'
     guides (see SOURCES.md), not from our own testing. -->

If you already have a Meshtastic radio, you probably don't need to buy another one. Most radios can run either
Meshtastic or MeshCore. It depends on which software you put on them.

A radio runs one or the other, never both at once. Plenty of people keep one radio on each.

## Before you switch

- **Check your radio is supported.** Open the [MeshCore flasher](https://flasher.meshcore.io) and look for your
  radio in its list of devices.
- **Check it's a 915 MHz radio.** If it works on Meshtastic in the US, it is.
- **Save your Meshtastic settings.** Putting MeshCore on the radio replaces Meshtastic and everything you set up in
  it. If you might go back, export your configuration from the Meshtastic app first.
- **Save your encryption keys too.** They aren't included in the settings export, so export them separately.

## Put MeshCore on it

You do this from a web page, over a USB cable, in Chrome or Edge.

1. Plug the radio into your computer and open [flasher.meshcore.io](https://flasher.meshcore.io).
2. Choose your radio.
3. Choose what it will be: **Companion** with **Bluetooth** for a radio you carry, or **Repeater** for one that
   stays put.
4. Tick **Erase device**. Moving from Meshtastic is the one time a full erase is the right choice, because it clears
   out the old settings. The erase can take a few minutes and may look as if nothing is happening.
5. Click flash and wait for it to finish.

Some radios, such as the T1000-E, need a quick double-press of the reset button before the flasher can see them.

## Then set it up

On your phone, forget the radio in your Bluetooth settings, because it pairs afresh with MeshCore.

- **A companion:** carry on from step 2 of [Companion setup](/join/setup/). You'll use the MeshCore app, not the
  Meshtastic one.
- **A repeater:** carry on with [Repeater setup](/join/repeater-setup/). Set the radio preset straight away, while
  it's still plugged in.

## What's different

A few things will surprise you if you know Meshtastic.

- **What a radio does is decided by its firmware.** A companion and a repeater run different software. To change a
  radio's job you flash it again; there's no role setting to switch.
- **A companion never relays.** Only repeaters pass along other people's messages.
- **A repeater has no Bluetooth.** You set it up over USB, and after that you reach it over the mesh from your
  companion.
- **Your radio only announces itself when you tell it to.** In MeshCore that's called sending an *advert*, and
  Companion setup shows you how.
- **Everyone uses the same radio settings.** There's one preset to pick, not a choice of several.
- **Channels are joined by name.** See [Channels](/join/channels/).

## Going back

You can go back at any time. Use Meshtastic's own web flasher, choose a full erase again, and set your region
afterwards. If you exported your configuration and your keys, you can load them back in from the Meshtastic app.
