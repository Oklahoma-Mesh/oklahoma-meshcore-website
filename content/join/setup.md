---
title: Companion setup
description: From a radio in a box to your first message on %NETWORK_NAME%, step by step.
section: join
order: 2
---

This guide sets up a **companion** radio, the kind you pair with your phone. Allow about 30 minutes.

A companion is your own personal radio. It sends and receives your messages, and the app on your phone is its
screen and keyboard. It doesn't pass other people's messages along; that's the job of repeaters.

Setting up a repeater instead? See [Repeater setup](/join/repeater-setup/).

## What you need

- A supported **915 MHz** radio (see [Companion radios](/join/hardware/))
- A **USB cable that carries data**. Some cheap cables only charge, and they're the #1 cause of "it won't connect".
- A computer with **Chrome, Edge or Firefox**. The flasher uses a browser feature (Web Serial) that Safari doesn't
  have, and Firefox only has from version 151.
- The **MeshCore app** on your phone: search "MeshCore" by Liam Cottle in the App Store or Google Play

## 1. Install the firmware

Firmware is the software that runs on the radio itself. Your radio may arrive with different software on it, or
none at all, so the first job is to put MeshCore on it. You do this once, from a web page, over the USB cable.
If the radio has been running Meshtastic, see [Coming from Meshtastic](/join/from-meshtastic/) first.

1. Plug the radio into your computer.
2. Open the official flasher: **[flasher.meshcore.io](https://flasher.meshcore.io)**.
3. Choose your device, then choose **Companion** with **Bluetooth** (BLE).
4. Click flash and wait for it to finish.

**Updating later?** Don't choose a full erase when updating. It wipes your radio's identity and contacts.

**Radio not showing up?** Try another cable first. Some radios (e.g. the T1000-E) need a quick **double-press of the
reset button** to get ready for flashing.

## 2. Pair it with the app

From here on you don't need the computer. The radio talks to your phone over Bluetooth, and the app is where you
read and write messages.

1. Open the MeshCore app and tap to connect a device.
2. Pick your radio from the Bluetooth list and pair it.
3. **Set your name.** This is what everyone on the mesh sees. Shorter is better: your name is sent along with each
   message, so a long name leaves less room for what you want to say.

## 3. Set two settings

There are two things to set in the app, and both matter.

| Setting | Where to find it | Set it to |
|---|---|---|
| **Radio preset** | Settings cog, then **Radio Settings** | **USA/Canada (Recommended)** |
| **Default path hash size** | Settings cog, then **Network Settings** | **2 bytes** |

### Radio preset

Radios can only hear each other if they're all tuned the same way. MeshCore bundles the settings that matter into a
named **preset**, so you pick one thing and the rest follows. Ours sets the frequency to 910.525 MHz, the bandwidth
to 62.5 kHz, the spreading factor to 7 and the coding rate to 5.

The preset is all you need. Radios with different values can't hear each other, so it's best to leave the individual
numbers as the preset sets them.

If we ever change these settings, it only works if most of us switch around the same time. So we'd talk it over on
[Discord](%DISCORD_URL%) first and give plenty of notice.

### Default path hash size

Every message carries a list of the repeaters it passed through, each one written as a short ID. With the default
1-byte IDs there are only 256 to go round, so two repeaters can end up with the same one and messages can take a
wrong turn. With 2 bytes there are over 65,000.

This needs MeshCore firmware v1.14 or newer. [Multibyte paths](%WIKI_URL%/guides/multibyte-paths/) on the wiki has the full story.

## 4. Say hello

An **advert** is a short announcement your radio sends to say "I'm here". It carries your name and your radio's
public key, which other radios need before they can message you directly. If you've set a position on the radio,
that goes out too. Anyone listening can see it, and it shows up on our public [live map](/network/), so leave
location sharing off unless you want people to see where you are.

1. **Send an advert.** Choose the **flood** advert, which is passed along by repeaters across the whole network. The
   other kind only reaches radios in direct range of you.
2. **Add the #test channel.** It's the place for test messages. [Channels](/join/channels/) shows how to add it.
3. **Send a test message** in #test, such as `Test from Owasso`. If you see **"Heard X repeats"**, a repeater picked
   you up and you're on the mesh.
4. **Say hello** in the **Public** channel, with something like `Hello from Owasso!` Anyone can read Public, so
   treat it like a noticeboard.

Don't worry if your contact list starts empty. It fills in as other radios and repeaters announce themselves, which
can take a day or two.

## 5. Come meet everyone

Join us on **[Discord](%DISCORD_URL%)**. Tell us where you are and what you heard. We'll help you test coverage,
improve your setup, and find the right [Channels](/join/channels/).

## Troubleshooting

| Problem | Try this |
|---|---|
| Flasher can't find the radio | Different (data) USB cable; Chrome, Edge or Firefox; double-press reset on nRF52 radios |
| App keeps disconnecting | Keep the phone close; some boards (e.g. Heltec V3) have very short Bluetooth range |
| No "heard repeats" | Move up and near a window, or go outside, and try again in #test; check the [coverage map](/network/#coverage); confirm the preset |
| Sent a message, no reply | The other person may be out of range. Direct messages retry automatically. |
