---
title: Companion setup
description: From a radio in a box to your first message on %NETWORK_NAME%, step by step.
section: join
order: 2
draft: true
---

This guide sets up a **companion** radio, the kind you pair with your phone. Allow about 30 minutes.

Setting up a repeater instead? See [Repeater setup](/join/repeater-setup/).

## What you need

- A supported **915 MHz** radio (see [recommended hardware](/join/hardware/))
- A **USB cable that carries data**. Some cheap cables only charge, and they're the #1 cause of "it won't connect".
- A computer with **Chrome or Edge**. The flasher uses a browser feature (Web Serial) that Firefox and Safari don't
  have.
- The **MeshCore app** on your phone: search "MeshCore" by Liam Cottle in the App Store or Google Play

## 1. Install the firmware

1. Plug the radio into your computer.
2. Open the official flasher: **[flasher.meshcore.io](https://flasher.meshcore.io)**.
3. Choose your device, then choose **Companion** with **Bluetooth** (BLE).
4. Click flash and wait for it to finish.

**Updating later?** Don't choose a full erase when updating. It wipes your radio's identity and contacts.

**Radio not showing up?** Try another cable first. Some radios (e.g. the T1000-E) need a quick **double-press of the
reset button** to get ready for flashing.

## 2. Pair it with the app

1. Open the MeshCore app and tap to connect a device.
2. Pick your radio from the Bluetooth list and pair it.
3. **Set your name.** This is what everyone on the mesh sees. A first name or handle plus your town works well,
   e.g. `Sam - Broken Arrow`. [TODO: agree a naming convention.]

## 3. Set the radio settings

In the app's radio settings, choose the preset **USA/Canada (Recommended)**. That sets:

| Setting | Value |
|---|---|
| Frequency | 910.525 MHz |
| Bandwidth | 62.5 kHz |
| Spreading factor | 7 |
| Coding rate | 5 |

Don't change individual values on a companion unless the community has agreed a change. Every radio on the network
has to match. See [our settings](/join/settings/) for why, and for news of any changes.

## 4. Say hello

1. **Send an advert** (a "flood advert") so the network learns you exist.
2. Open the **Public** channel and post something like `Hello from Owasso!`
3. If you see **"Heard X repeats"**, a repeater picked you up and you're on the mesh.

Don't worry if your contact list starts empty. It fills in as other radios and repeaters announce themselves, which
can take a day or two.

## 5. Come meet everyone

Join us on **[Discord](%DISCORD_URL%)**. Tell us where you are and what you heard. We'll help you test coverage,
improve your setup, and find the right channels.

## Troubleshooting

| Problem | Try this |
|---|---|
| Flasher can't find the radio | Different (data) USB cable; Chrome or Edge; double-press reset on nRF52 radios |
| App keeps disconnecting | Keep the phone close; some boards (e.g. Heltec V3) have very short Bluetooth range |
| No "heard repeats" | Move up and near a window, or go outside; check the [coverage map](/network/#coverage); confirm the preset |
| Sent a message, no reply | The other person may be out of range. Direct messages retry automatically. |
