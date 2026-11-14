---
title: Run an observer
description: An observer listens to the mesh and reports what it hears, which is what puts repeaters on the %NETWORK_NAME% live map. Here's how to set one up.
section: get-involved
order: 2
draft: true
---

An **observer** is a radio that listens to the mesh and reports what it hears over the internet. Those reports are
what fill in the [live map and stats](/network/). A repeater that no observer can hear doesn't show up at all, so
every new observer makes the picture more complete, especially outside Tulsa.

If you have a spare radio, Wi-Fi and a few minutes, this is one of the most useful things you can do.

## What you need

- **A radio that has Wi-Fi.** [TODO: which boards our members use as observers, and whether a board without PSRAM
  can report here. The firmware limits those boards to two brokers.]
- **Wi-Fi where the radio will live**, and power. An observer needs the internet, so it usually sits at home, not on
  a hilltop.
- **A computer or Android phone with Chrome or Edge** for the first setup. Safari can't do it.

The better your observer hears the mesh, the more it adds. A window or attic spot beats a desk drawer.

## What an observer shares

Be sure you're comfortable with this before you start.

- **Every packet it hears on the air**, along with how strongly it heard it. Direct messages stay encrypted. Messages
  on the *Public* channel can be read by anyone, on the air or on the map.
- **Its own name and public key**, and your nearest airport code, which sorts observers by region.
- [TODO: confirm whether the observer's position is published, and how to leave it out.]

By default the firmware below also reports to public MeshCore analyzer sites, not only to ours.

## Set it up

There are a few ways to run an observer. This is the one most of our members use. If you'd like to do it another way,
ask on [Discord](%DISCORD_URL%) first.

1. **Flash the observer firmware.** Open [observer.gessaman.com](https://observer.gessaman.com/) in Chrome or Edge,
   plug the radio in over USB, choose your board, and pick **Repeater**. Leave the version on the normal release.
   If the radio already runs MeshCore and you want to keep its identity, leave **Erase device** unticked.
2. **Match our radio settings.** They are the same as for every radio on the network: see
   [Settings and channels](/join/settings/).
3. **Give it your Wi-Fi.** In the flasher's console:

   ```
   set wifi.ssid YourWiFiNetwork
   set wifi.pwd YourWiFiPassword
   ```

4. **Point it at %NETWORK_NAME%.** Use the three-letter code of your nearest airport, such as `TUL`, `OKC`, `LAW` or
   `SWO`:

   ```
   set mqtt.iata TUL
   set mqtt3.preset custom
   set mqtt3.server wss://mqtt.oklahomamesh.org:443/mqtt
   set mqtt3.audience mqtt.oklahomamesh.org
   reboot
   ```

There's no account or password. The radio proves who it is with its own MeshCore key.

A freshly flashed radio can also be set up without a cable: it starts a Wi-Fi hotspot called `MeshCore-Setup-XXXX`,
with a setup page at `http://192.168.4.1`.

## Check that it worked

Open [CoreScope](%CORESCOPE_URL%) and look for your radio's name in the list of observers. [TODO: how long it takes
to appear, and where exactly to look.] If it doesn't show up, ask on [Discord](%DISCORD_URL%). Someone has almost
certainly hit the same snag.

## Good to know

- **An observer is still a repeater.** With the Repeater role it passes messages along like any other repeater, so
  give it a name that follows our [naming guide](/join/settings/). [TODO: confirm, and say whether a home observer
  should have repeating turned off.]
- **It needs to stay on.** An observer only reports while it has power and Wi-Fi.
