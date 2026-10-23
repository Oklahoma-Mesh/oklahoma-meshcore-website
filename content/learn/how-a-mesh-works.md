---
title: How a mesh works
description: Companions, repeaters, room servers and hops. How a message gets from your pocket to someone across town.
section: learn
order: 2
draft: true
---

<!-- Phase 2: this page should be illustrated. Each numbered step below is a frame in a simple diagram. -->

## The three kinds of radio

| Role | Where it lives | What it does |
|---|---|---|
| **Companion** | In your pocket or bag, paired with your phone | Sends and receives *your* messages. By default it does **not** pass along other people's. |
| **Repeater** | On a roof, tower or hill, usually on solar power | Listens for messages and forwards them. This is the network's backbone. |
| **Room server** | Usually at a fixed site, sometimes alongside a repeater | Hosts a shared message board and holds posts for people who were offline. |

The same hardware can run any of these roles. Which one it plays depends on the firmware you install.

## Following one message

1. **You hit send.** Your phone hands the message to your companion radio over Bluetooth.
2. **Your radio transmits.** Any repeater in range hears it.
3. **Repeaters pass it on.** Each repeater that hears it re-sends it, so the message spreads hop by hop. This is
   called *flooding*.
4. **It arrives.** Your friend's companion hears it and shows it in their app.
5. **The path is remembered.** A delivery receipt comes back carrying the route the message took. Your next messages
   to that person follow that route instead of flooding the whole network, which keeps the airwaves quiet.

If a remembered route stops working, say a repeater went offline, the app retries and then floods again to find a new
one.

**Channels work differently.** A channel message is meant for everyone in the channel, so it always floods.

## Why height matters so much

LoRa radio needs a fairly clear line between the two radios. Buildings, hills and trees block it, and the curve of the
Earth gets in the way over long distances. Raise a radio and it sees much further. That's why repeaters go on
rooftops, towers and hills, and why the community saying is: **height beats antenna, and antenna beats power.**

## Why only repeaters relay

In MeshCore, only repeaters pass along other people's messages. That's a deliberate design choice. It keeps radio
traffic concentrated on well-placed, always-on sites, rather than every handheld rebroadcasting everything it hears.
The tradeoff: the network depends on people building repeaters. That's why we're always looking for
[high places to host one](/get-involved/host-a-repeater/).

## How far can a message go?

There's no single answer. It depends on height, terrain, antennas and how many repeaters are along the way. A message
can make up to 64 hops, but in practice coverage comes down to where the repeaters are. The best way to find out is
the [live network map](/network/) and the [coverage map](/network/#coverage), which is built from members driving
around and testing.
