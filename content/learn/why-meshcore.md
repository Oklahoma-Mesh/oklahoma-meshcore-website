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

**The two don't talk to each other.** Most radios can run either one. It depends on which software you install. To
join us, install MeshCore. A radio running Meshtastic won't see our network.

## The short version

| | MeshCore | Meshtastic |
|---|---|---|
| **Who relays messages** | Only repeaters, by default | Every radio, by default |
| **Designed around** | Fixed repeaters, placed on purpose | Every radio helping out, so a group can bring radios and it just works |
| **Needs** | People to build and place repeaters | Little to no infrastructure to get started |
| **Most hops a message can make** | Up to 32 hops on our settings | 3 hops by default, 7 at most |
| **Extras such as sensors and location tracking** | Growing | Richer today |

## Why we chose MeshCore

We want a network that can link towns across Oklahoma. Two things about MeshCore suit that.

Companions don't rebroadcast, so adding users doesn't add relays. And a message can cross more repeaters before it
stops: up to 32 hops on our settings, where Meshtastic allows 7 at most. That matters when the next town is several
repeaters away.

The tradeoff is real: MeshCore works best when people **build and place repeaters on purpose**. That's the work
we've signed up for.

## If you already run Meshtastic

You're welcome here. Plenty of people run both on separate radios. There are active Meshtastic networks in
Oklahoma too, and we'd rather be good neighbours than rivals.

Ready to try it? Start with [Companion radios](/join/hardware/).

<!-- Sources: austinmesh.org/about/meshcore-vs-meshtastic (MeshCore-focused, so we keep the comparison balanced);
     MeshCore CLI docs (hop limit by path hash mode); Meshtastic LoRa docs (hop limit). See SOURCES.md. -->
