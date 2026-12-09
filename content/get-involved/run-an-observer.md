---
title: Run an observer
description: An observer listens to the mesh and reports what it hears, which is what puts repeaters on the %NETWORK_NAME% live map. Here's how to set one up.
section: get-involved
order: 2
---

An **observer** is a radio that listens to the mesh and reports what it hears over the internet. Those reports are
what fill in the [live map and stats](/network/). A repeater that no observer can hear doesn't show up at all, so
every new observer makes the picture more complete, especially outside Tulsa.

If you have a spare radio, Wi-Fi and a few minutes, this is one of the most useful things you can do.

## What you need

- **A radio that has Wi-Fi.** Most of our observers are Heltec V3 boards, which are inexpensive and easy to find.
- **Wi-Fi where the radio will live**, and power. An observer needs the internet, so it usually sits at home, not on
  a hilltop.
- **A computer with Chrome, Edge or Firefox**, or an Android phone with Chrome or Edge, for the first setup. Safari
  can't do it.

The better your observer hears the mesh, the more it adds. A window or attic spot beats a desk drawer.

## What an observer shares

Be sure you're comfortable with this before you start.

- **Every packet it hears on the air**, along with how strongly it heard it. Direct messages stay encrypted. Messages
  on the *Public* channel can be read by anyone, on the air or on the map.
- **Its own name and public key**, and the region code you give it (`TUL` or `OKC`), which sorts observers by
  region.
- **Its position, if you've set one.** If you don't want to share where the radio is, don't set a position on it.

By default the firmware below also reports to the public MeshCore analyzer and map. That's worth keeping: it puts
Oklahoma on the wider MeshCore map as well as ours.

## Set it up

There are a few ways to run an observer. This is the simplest, and the one most of our members use: one radio that
does everything by itself over Wi-Fi.

The other common way is a radio wired to a computer that does the reporting for it. That's a more advanced setup and
isn't covered here. Ask on [Discord](%DISCORD_URL%) if you'd like to go that way.

1. **Flash the observer firmware.** Open [observer.gessaman.com](https://observer.gessaman.com/) in Chrome, Edge or Firefox,
   plug the radio in over USB, choose your board, and pick **Repeater**. Leave the version on the normal release.
   If the radio already runs MeshCore and you want to keep its identity, leave **Erase device** unticked.
2. **Change the admin password. Don't skip this step.** Every radio starts out with the same admin password,
   `password`, and everybody knows it. Until you change it, anyone within radio reach can log in to your observer
   over the mesh and change any setting on it. In the flasher's console:

   ```
   password YourNewPassword
   ```

   The radio answers with the new password, so you can check it took. Pick a strong one that you don't use anywhere
   else, and keep a note of it somewhere safe.
3. **Match our radio settings.** They are the same as for every repeater on the network: see
   [Repeater setup](/join/repeater-setup/).
4. **Give it your Wi-Fi.** In the flasher's console:

   ```
   set wifi.ssid YourWiFiNetwork
   set wifi.pwd YourWiFiPassword
   ```

5. **Point it at %NETWORK_NAME%.** Set the region to `TUL` or `OKC`. Use the one that matches where your radio
   falls on MeshMapper: Tulsa or Oklahoma City. The [coverage maps](/network/#coverage) show both. If you're outside
   both, use whichever is closer.

   ```
   set mqtt.iata TUL
   set mqtt3.preset custom
   set mqtt3.server wss://mqtt.oklahomamesh.org:443/mqtt
   set mqtt3.audience mqtt.oklahomamesh.org
   reboot
   ```

   The firmware has numbered slots, one per place it reports to. The number doesn't matter. Slots 1 and 2 come set
   to the public MeshCore analyzers, so this uses slot 3 and leaves them alone. Some boards, the Heltec V3 among
   them, can only report to two places at once. On those, use slot 2 (`mqtt2` in place of `mqtt3`) so the radio
   still reports to one public analyzer as well as ours.

There's no account to create for reporting to us. The radio proves who it is with its own MeshCore key. That's
separate from the admin password in step 2, which protects the radio itself.

A freshly flashed radio can also be set up without a cable: it starts a Wi-Fi hotspot called `MeshCore-Setup-XXXX`,
with a setup page at `http://192.168.4.1`. The setup page asks for a new admin password along the way. Set one
there too, for the same reason.

## Check that it worked

Open [CoreScope](%CORESCOPE_URL%) and go to its **Observers** page. Your radio should be listed by name, with your
region code (`TUL` or `OKC`) as its region and a status of **Online**. A new observer shows up within about a minute.

If it doesn't show up, ask on [Discord](%DISCORD_URL%). Someone has almost certainly hit the same snag.

## Good to know

- **Check the admin password on an observer you already run.** If you never changed it, it's still `password`. Log
  in to it and send `password YourNewPassword` today.
- **Turn repeating off, unless it's mounted as a repeater.** With the Repeater role, an observer passes messages
  along like any other repeater. That's right for a radio put up high on purpose. Indoors and low down it only adds
  radio chatter, so an observer at home should be a *listener*: it reports what it hears but doesn't repeat.

  ```
  set repeat off
  ```
  If it *is* mounted as a repeater, set it up like one: see
  [Repeater setup](/join/repeater-setup/).
- **Name it clearly.** Most members put "Observer" in the name.
- **It needs to stay on.** An observer only reports while it has power and Wi-Fi.
