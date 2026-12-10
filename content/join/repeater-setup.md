---
title: Repeater setup
description: The settings every %NETWORK_NAME% repeater should use, with the commands to set them and the reason for each.
section: join
order: 6
---

This page is for people **setting up a repeater**. If you're setting up a radio to pair with your phone, you want
[Companion setup](/join/setup/). If you own a building or tower and someone has asked to put a repeater on it, see
[Host a repeater](/get-involved/host-a-repeater/). Still choosing what to buy or build? See
[Repeater hardware](/join/repeater-hardware/).

A repeater passes messages along for everyone, so one badly set repeater can slow the network down for a whole town.
Using the same settings as everyone else is what keeps the mesh quick and reliable.

**Putting a repeater somewhere high or far-reaching?** Tell us on [Discord](%DISCORD_URL%) first. We'll help you pick
the right profile and make sure it works well with the repeaters around it.

**A repeater doesn't talk over Bluetooth.** You can't pair your phone with it the way you would a companion, or a Meshtastic
node. You set it up over a USB cable, and after that you reach it over the mesh itself, from a companion radio.

## Before you start

1. **Flash the repeater firmware.** Open [flasher.meshcore.io](https://flasher.meshcore.io) in Chrome, Edge or
   Firefox, choose your board, and choose **Repeater**.
2. **Set the radio preset straight away, while it's still plugged in.** Choose **USA/Canada (Recommended)**. A
   freshly flashed repeater starts on European settings, not ours. Until you change it, nobody here can reach it
   over the air, and you'd have to fetch it back down to fix it.

## Where to change settings

There are three ways in. Use whichever suits you:

- **The web config tool** at [config.meshcore.io](https://config.meshcore.io), over a USB cable. Best for first
  setup.
- **The MeshCore app**, once the repeater is up. Your phone talks to your companion radio, and the companion reaches
  the repeater over the mesh. Log in to the repeater with its admin password.
- **Typed commands** (the "CLI"), from either of the above. A few settings can only be changed this way, so the
  command for every setting is listed below.

## Settings for every repeater

| Setting | Value | Command | Why |
|---|---|---|---|
| Radio preset | **USA/Canada (Recommended)** | `set radio 910.525,62.5,7,5` | Radios can only hear each other if these match. If we ever change them, we'd talk it over on Discord first and give plenty of notice. |
| Name | Short | `set name YourRepeaterName` | This is what everyone on the mesh sees. Shorter is better, and a name longer than 23 characters gets cut off when the repeater shares its position. |
| Owner info | Your email, callsign or Discord name | `set owner.info YourContactInfo` | So someone can reach you if the repeater needs attention. |
| Position | Always set one, even a rough one | `set lat 36.15` and `set lon -95.99` | A repeater with no position can't be placed on the [live map](/network/), which makes coverage planning and troubleshooting harder for everyone. It doesn't need to be exact: a spot a few blocks away is fine if the host prefers. |
| Admin password | A strong one, not used anywhere else | `password YourPassword` | A new repeater's admin password is `password`, and everybody knows it. Anyone with the admin password can change the repeater's settings over the mesh, so change it before the repeater goes up. |
| Guest password | Blank, so guest access stays open | `set guest.password` | A blank guest password lets anyone look at the repeater's status, owner info and neighbour list, but not change anything. That's how other people help work out why a message didn't get through. A new repeater's guest password is already blank. If one was set earlier, `set guest.password` with nothing after it clears it. |
| Path hash mode | **1** (2-byte IDs) | `set path.hash.mode 1` | Gives each repeater a longer ID in the routes messages take, so two repeaters are far less likely to be mistaken for each other. Mode 1 means 2 bytes, the same as companions use. Needs firmware v1.14 or newer. See [Multibyte paths](%WIKI_URL%/guides/multibyte-paths/) on the wiki. |
| Flood advert interval | **35** (hours) | `set flood.advert.interval 35` | How often the repeater announces itself across the whole mesh. Announcements use airtime that messages need, so they should be rare. |
| Zero-hop advert interval | **0** (off) | `set advert.interval 0` | This is a second announcement that only reaches radios in direct range. The flood advert already covers them, so it isn't needed. |
| AGC reset interval | **500** (seconds) | `set agc.reset.interval 500` | Resets the receiver every so often, so it doesn't gradually go "deaf". |
| Loop detection | **moderate** | `set loop.detect moderate` | Stops a message from circling between repeaters. The choices are `off`, `minimal`, `moderate` and `strict`. |

## Set its regions

A **region** is a named area, such as Tulsa or all of Oklahoma. A message can be sent to a region, and a repeater
only passes that message along if it has been told about the region. Every repeater should know the regions for
where it sits.

The regions depend on the repeater's location, so there isn't one command to copy from this page. A tool on our
CoreScope works out the three commands for your spot, and you paste them into the repeater. It takes about ten
minutes, and needs firmware v1.16 or newer.

[Set your repeater's regions](%WIKI_URL%/guides/repeater-regions/) on the wiki walks through it step by step.

## Optional settings

These depend on the site. Leave them alone unless one of them describes your repeater.

| Setting | Command | When to use it |
|---|---|---|
| Power saving | `powersaving on` | Solar or battery repeaters on power-hungry boards such as the Heltec V3, especially in winter. The radio sleeps between transmissions. |
| Receive gain boost | `set radio.rxgain off` | Repeaters with an added amplifier (LNA), or at sites with a lot of radio noise. It's on by default, and these may hear better with it off. |
| Extra acknowledgements | `set multi.acks 0` or `1` | Use `0` in towns, to cut congestion. Use `1` in rural areas, so delivery receipts are more likely to get through. |

## Pick a profile

On top of the settings above, each repeater gets one of four profiles. A profile only changes **timing**: how long a
repeater waits before passing a message along. The best-placed repeaters go first, so a message crosses the state in
fewer, longer hops.

Every repeater still passes along each message it hears, exactly once. The profile only decides who goes first.

### Backbone (Tier 1)

A repeater on a tower, tall building or hilltop that links towns together. There are only a few of these.
**Please talk to us on [Discord](%DISCORD_URL%) before setting a repeater up as backbone.**

```
set txdelay 0.4
set direct.txdelay 0.4
set rxdelay 3
```

### Regional (Tier 2)

A well-placed repeater that covers a whole town or a wide area, but isn't one of the backbone links. Think of a
water tower, a tall mast or a good rooftop.

```
set txdelay 0.8
set direct.txdelay 0.6
set rxdelay 3
```

### Local (Tier 3)

Everything else: a repeater on a house, garage or small mast that fills in coverage for a neighbourhood. If you're
not sure, this is the one.

```
set txdelay 1.2
set direct.txdelay 0.8
set rxdelay 3
```

### Mobile (Tier 4)

A repeater in a vehicle, or one you carry to an event. It waits the longest, so it never talks over a fixed repeater.
**Please don't run a mobile repeater where there's already good coverage.** There it only adds radio chatter.

```
set txdelay 2
set direct.txdelay 1
set rxdelay 5
```

These are the same values our neighbours at OKI Mesh use for their own four profiles. For
comparison, a freshly flashed repeater starts at `txdelay 0.5`, `direct.txdelay 0.3` and `rxdelay 0` (off).

### What the timing settings do

When a repeater hears a message meant for the whole mesh, it doesn't pass it along straight away. It waits a short,
random time first, so that several repeaters hearing the same message don't all transmit at once and drown each
other out.

- **`txdelay`** sets how long that wait can be for messages spreading across the whole mesh. A lower number means a
  shorter wait, so that repeater usually goes first.
- **`direct.txdelay`** does the same for messages following a known route to one person.
- **`rxdelay`** makes a repeater hold back a little longer on messages it heard only faintly. A repeater that heard
  the message clearly is probably better placed, and gets to go first.

## Check your work

Three things are easy to miss, so look at them before the repeater goes up:

- **It has a position.** `get lat` and `get lon` should show your numbers, not `0`.
- **Guest access is open.** `get guest.password` should come back empty.
- **It has its regions.** `region` should list them, ending in the code for your part of the state, such as `tul`.

Log in to the repeater from the MeshCore app and look at its settings. Then, from a companion radio nearby, send
a message in the **#test** channel and look for **"Heard X repeats"**. [Channels](/join/channels/) explains how to add
#test. You can also ask on [Discord](%DISCORD_URL%) and someone will check that it's being heard. If an [observer](/get-involved/run-an-observer/) can hear it, it will
also show up on the [live map](/network/).

## Thanks and references

- This page is modelled on the [OKI Mesh repeater configuration guide](https://docs.okimesh.org/books/meshcore-I9o/page/repeater-configuration),
  with thanks to our neighbours for sharing their work.
- Every command is explained in the official [MeshCore command reference](https://docs.meshcore.io/cli_commands/).
