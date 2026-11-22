---
title: Our settings
description: The radio settings everyone on %NETWORK_NAME% uses, and a few things worth knowing about names and location.
section: join
order: 5
draft: true
---

## Radio settings

Every radio on the network has to use the same radio settings, or they can't hear each other. We use MeshCore's
**USA/Canada (Recommended)** preset:

| Setting | Value |
|---|---|
| Frequency | **910.525 MHz** |
| Bandwidth | **62.5 kHz** |
| Spreading factor | **7** |
| Coding rate | **5** |

Pick the preset by name in the app rather than typing the values in.

## Path hash size

We use **2-byte** path hashes, on companions and repeaters alike. Every message carries a list of the repeaters it
passed through, and 2 bytes gives each repeater an ID long enough that two of them are unlikely to be mixed up.

- **Companions:** settings cog, then **Network Settings**, then **Default path hash size**. See
  [Companion setup](/join/setup/).
- **Repeaters:** `set path.hash.mode 1`. Repeaters have a few more settings of their own, all listed in
  [Repeater setup](/join/repeater-setup/).

## If the settings change

If the network's settings ever change, everyone has to switch together, or the network splits in two. Any change will
be announced on [Discord](%DISCORD_URL%) well in advance, and this page updated.

## Channels

Everyone has the **Public** channel, and **#test** is a good place for test messages. See
[Channels](/join/channels/) for the full list and how to add them.

## Naming your radio

Call your radio whatever you like. The one thing worth knowing is that **shorter is better**: your name is sent
along with each message you send, so the longer your name, the less room is left for the message.

## Location sharing

- **Companions:** leave location sharing **off** unless you want people to see where you are.
- **Repeaters:** a location helps people understand coverage, but use an **approximate** position if the host
  prefers. A repeater broadcasts whatever location it's given, exactly.
