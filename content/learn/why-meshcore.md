---
title: Why MeshCore?
description: Why %NETWORK_NAME% runs MeshCore rather than Meshtastic, and why both are good projects.
section: learn
order: 3
draft: true
---

If you've heard of off-grid mesh radios, you've probably heard of **Meshtastic**. It's another open-source project
that runs on the same kind of LoRa hardware. Both are good. They're built around different ideas, and we chose
MeshCore for what we're building.

**The two don't talk to each other.** A radio runs one or the other, so it helps to know which network you're joining.

## The short version

| | MeshCore | Meshtastic |
|---|---|---|
| **Who relays messages** | Only repeaters | Every radio, by default |
| **Best at** | A planned, fixed network covering a region | Groups on the move (hiking, events), and "bring a radio and it just works" |
| **Needs** | People to build and place repeaters on purpose | Little to no infrastructure to get started |
| **Telemetry, sensors, extras** | Growing | Richer today |

## Why we chose MeshCore

We want a **statewide network that stays usable as it grows**. In MeshCore only repeaters rebroadcast, and once a
route to someone is known, direct messages follow that route instead of flooding the whole network. Both of those
keep the airwaves quieter as more people join. That suits what we're building: a backbone of well-placed repeaters
connecting towns across Oklahoma.

The tradeoff is real: MeshCore works best when the community **plans and builds repeater sites**. That's the work
we've signed up for.

## If you already run Meshtastic

You're welcome here. Plenty of people run both on separate radios. Oklahoma also has an active Meshtastic network,
listed on our [similar networks](/about/similar-networks/) page, and we'd rather be good neighbours than rivals.

<!-- Sources: austinmesh.org/about/meshcore-vs-meshtastic (MeshCore-focused, so we keep the comparison balanced);
     MeshCore FAQ (routing). -->
