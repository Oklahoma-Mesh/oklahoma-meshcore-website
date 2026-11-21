---
title: Repeater setup
description: The settings every %NETWORK_NAME% repeater should use, with the commands to set them and the reason for each.
section: join
order: 3
draft: true
---

This page is for people **setting up a repeater**. If you're setting up a radio to pair with your phone, you want
[Companion setup](/join/setup/). If you own a building or tower and someone has asked to put a repeater on it, see
[Host a repeater](/get-involved/host-a-repeater/).

A repeater passes messages along for everyone, so one badly set repeater can slow the network down for a whole town.
Using the same settings as everyone else is what keeps the mesh quick and reliable.

**Putting a repeater somewhere high or far-reaching?** Tell us on [Discord](%DISCORD_URL%) first. We'll help you pick
the right profile and make sure it works well with the repeaters around it.

## Before you start

1. **Flash the repeater firmware.** Open [flasher.meshcore.io](https://flasher.meshcore.io) in Chrome or Edge, choose
   your board, and choose **Repeater**.
2. **Set the radio preset straight away, while it's still plugged in.** Choose **USA/Canada (Recommended)**. Until
   you do, the repeater isn't on our frequency, so nobody can reach it over the air, and you'd have to fetch it back
   down to fix it.

## Where to change settings

There are three ways in. Use whichever suits you:

- **The web config tool** at [config.meshcore.io](https://config.meshcore.io), over a USB cable. Best for first
  setup.
- **The MeshCore app**, over the air, once the repeater is up. Log in to the repeater with its admin password. On
  phones, remote management is a paid feature of the app.
- **Typed commands** (the "CLI"), from either of the above. A few settings can only be changed this way, so the
  command for every setting is listed below.

## Settings for every repeater

| Setting | Value | Command | Why |
|---|---|---|---|
| Radio preset | **USA/Canada (Recommended)** | `set radio 910.525,62.5,7,5` | Every radio on the network has to match. See [our settings](/join/settings/). |
| Name | See our [naming guide](/join/settings/#naming-your-radio) | `set name YourRepeaterName` | A clear name tells people where a repeater is and what it does. |
| Owner info | Your email, callsign or Discord name | `set owner.info YourContactInfo` | So someone can reach you if the repeater needs attention. |
| Position | Roughly where it is | `set lat 36.15` and `set lon -95.99` | Helps with coverage planning and troubleshooting. It doesn't need to be exact; use an approximate spot if the host prefers. |
| Admin password | A strong one, not used anywhere else | `set password YourPassword` | Anyone with this password can change the repeater's settings. |
| Guest password | Leave blank | `set guest.password` | A blank guest password lets anyone look at the repeater's status, owner info and neighbour list, but not change anything. |
| Path hash mode | **2** | `set path.hash.mode 2` | Gives each repeater a longer ID in the routes messages take, so two repeaters are far less likely to be mistaken for each other. |
| Flood advert interval | [TODO: tune. OKI Mesh uses 47] | `set flood.advert.interval [TODO]` | How often the repeater announces itself across the whole mesh. Announcements use airtime that messages need, so less often is better. |
| Zero-hop advert interval | [TODO: tune. OKI Mesh uses 0, which is off] | `set advert.interval [TODO]` | How often it announces itself to radios in direct range only. |
| AGC reset interval | [TODO: tune. OKI Mesh uses 500] | `set agc.reset.interval [TODO]` | Resets the receiver every so often, so it doesn't gradually go "deaf". |
| Loop detection | [TODO: tune. OKI Mesh uses `minimal`] | `set loop.detect [TODO]` | Stops a message from circling between repeaters. |
| Regions | [TODO: decide whether we use region scopes, and which] | [TODO] | Limits how far some messages spread, so local chatter stays local. |

## Optional settings

These depend on the site. Leave them alone unless one of them describes your repeater.

| Setting | Command | When to use it |
|---|---|---|
| Power saving | `set powersaving on` | [TODO: confirm. OKI Mesh recommends it for solar or battery repeaters on power-hungry boards such as the Heltec V3, especially in winter.] |
| Receive gain boost | `set radio.rxgain off` | [TODO: confirm. OKI Mesh suggests turning it off on repeaters with an added amplifier (LNA), or at sites with a lot of radio noise.] |
| Extra acknowledgements | `set multi.acks 0` or `1` | [TODO: tune. OKI Mesh uses 0 in towns to cut congestion, and 1 in rural areas so delivery receipts get through.] |

## Pick a profile

On top of the settings above, each repeater gets one of three profiles. A profile only changes **timing**: how long a
repeater waits before passing a message along. The best-placed repeaters go first, so a message crosses the state in
fewer, longer hops.

Every repeater still passes along each message it hears, exactly once. The profile only decides who goes first.

### Backbone

A repeater on a tower, tall building or hilltop that links towns together. There are only a few of these.
**Please talk to us on [Discord](%DISCORD_URL%) before setting a repeater up as backbone.**

```
set txdelay [TODO]
set direct.txdelay [TODO]
set rxdelay [TODO]
```

### Local

Everything else: a repeater on a house, garage or small mast that fills in coverage for a neighbourhood or town. If
you're not sure, this is the one.

```
set txdelay [TODO]
set direct.txdelay [TODO]
set rxdelay [TODO]
```

### Mobile

A repeater in a vehicle, or one you carry to an event. It waits the longest, so it never talks over a fixed repeater.
**Please don't run a mobile repeater where there's already good coverage.** There it only adds radio chatter.

```
set txdelay [TODO]
set direct.txdelay [TODO]
set rxdelay [TODO]
```

[TODO: tune the profile values. For reference, OKI Mesh uses three fixed tiers plus mobile: backbone `txdelay 0.4`,
`direct.txdelay 0.4`; regional `0.8`, `0.6`; local `1.2`, `0.8`; mobile `2`, `1`. Their `rxdelay` is `3` on fixed
repeaters and `5` on mobile ones. The firmware's default `txdelay` is 0.5.]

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

Log in to the repeater from the MeshCore app and look at its settings, or ask on [Discord](%DISCORD_URL%) and
someone will check that it's being heard. If an [observer](/get-involved/run-an-observer/) can hear it, it will
also show up on the [live map](/network/).

## Thanks and references

- This page is modelled on the [OKI Mesh repeater configuration guide](https://docs.okimesh.org/books/meshcore-I9o/page/repeater-configuration),
  with thanks to our neighbours for sharing their work.
- Every command is explained in the official [MeshCore command reference](https://docs.meshcore.io/cli_commands/).
