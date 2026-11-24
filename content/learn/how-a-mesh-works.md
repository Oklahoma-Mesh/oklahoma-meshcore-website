---
title: How a mesh works
description: Companions, repeaters, room servers and hops. How a message gets from your pocket to someone across town.
section: learn
order: 2
---

## The three kinds of radio

| Role | Where it lives | What it does |
|---|---|---|
| **Companion** | In your pocket or bag, paired with your phone | Sends and receives *your* messages. By default it does **not** pass along other people's. |
| **Repeater** | On a roof, tower or hill, usually on solar power | Listens for messages and forwards them. This is the network's backbone. |
| **Room server** | Usually at a fixed site, sometimes alongside a repeater | Hosts a shared message board and holds posts for people who were offline. |

The same hardware can run any of these roles. Which one it plays depends on the firmware you install.

## Following one message

<figure class="diagram">
<svg viewBox="0 0 600 304" role="img" aria-label="Diagram: your phone hands a message to your companion radio, which sends it to a repeater on a rooftop. That repeater passes it to a repeater on a tower, which delivers it to your friend's radio and phone. A receipt then comes back along the same route.">
<defs>
<marker id="hop-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" class="hop-head"></path></marker>
<marker id="back-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" class="back-head"></path></marker>
</defs>
<path class="ground" d="M10 240 H590"></path>
<g class="thing">
<rect x="28" y="196" width="22" height="40" rx="4"></rect><rect x="58" y="206" width="16" height="30" rx="3"></rect><path d="M66 206 V186"></path>
<path d="M180 200 L220 170 L260 200"></path><rect x="188" y="200" width="64" height="40"></rect><path d="M220 170 V112"></path><rect x="213" y="120" width="14" height="18" rx="2" class="box"></rect>
<path d="M378 240 L395 104 L412 240 M383 200 H407 M387 165 H403 M391 132 H399"></path><rect x="388" y="88" width="14" height="18" rx="2" class="box"></rect><path d="M395 88 V72"></path>
<rect x="526" y="206" width="16" height="30" rx="3"></rect><path d="M534 206 V186"></path><rect x="550" y="196" width="22" height="40" rx="4"></rect>
</g>
<path class="bt" d="M50 220 H58 M542 220 H550"></path>
<g class="hop">
<path d="M68 180 Q141 56 216 108" marker-end="url(#hop-arrow)"></path>
<path d="M226 106 Q308 22 390 68" marker-end="url(#hop-arrow)"></path>
<path d="M400 68 Q476 44 533 180" marker-end="url(#hop-arrow)"></path>
</g>
<path class="back" d="M534 284 H62" marker-end="url(#back-arrow)"></path>
<g class="step">
<circle cx="39" cy="174" r="13"></circle><text x="39" y="179">1</text>
<circle cx="141" cy="100" r="13"></circle><text x="141" y="105">2</text>
<circle cx="308" cy="54" r="13"></circle><text x="308" y="59">3</text>
<circle cx="478" cy="84" r="13"></circle><text x="478" y="89">4</text>
<circle cx="300" cy="284" r="13"></circle><text x="300" y="289">5</text>
</g>
<g class="name">
<text x="50" y="262">You</text><text x="220" y="262">Repeater</text><text x="395" y="262">Repeater</text><text x="548" y="262">Your friend</text>
</g>
</svg>
<figcaption>The numbers match the steps below. The dashed line is the receipt coming back with the route.</figcaption>
</figure>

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
rooftops, towers and hills, and why **height beats antenna, and antenna beats power.**

## Why only repeaters relay

In MeshCore, only repeaters pass along other people's messages. That's a deliberate design choice. It keeps radio
traffic concentrated on well-placed, always-on sites, rather than every handheld rebroadcasting everything it hears.
The tradeoff: the network depends on people building repeaters. That's why we're always looking for
[high places to host one](/get-involved/host-a-repeater/).

## How far can a message go?

There's no single answer. It depends on height, terrain, antennas and how many repeaters are along the way. A message
can make up to 32 hops on our settings, but in practice coverage comes down to where the repeaters are. The best way to find out is
the [live network map](/network/) and the [coverage map](/network/#coverage), which is built from members driving
around and testing.
