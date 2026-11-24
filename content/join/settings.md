---
title: Our settings
description: The radio settings everyone on %NETWORK_NAME% uses, and a few things worth knowing about names and location.
section: join
order: 6
draft: true
---

These are the settings radios on %NETWORK_NAME% share. Radios can only hear each other if they're set the same way,
so this is the page to match.

## Radio settings

We all use MeshCore's **USA/Canada (Recommended)** preset:

| Setting | Value |
|---|---|
| Frequency | **910.525 MHz** |
| Bandwidth | **62.5 kHz** |
| Spreading factor | **7** |
| Coding rate | **5** |

The frequency is where on the dial we talk. The other three set the trade-off between how fast a message is sent
and how far it carries. A radio with the frequency, bandwidth or spreading factor set differently can't hear the
rest of us, which is why we all use the same preset.

You never need to type them. In the app, tap the settings cog, then **Radio Settings**, and pick the preset by name.
The four values follow. On a repeater you set them with one command: see [Repeater setup](/join/repeater-setup/).

## Path hash size

Every message carries a list of the repeaters it passed through, each written as a short ID. We use the longer,
**2-byte** ID on companions and repeaters alike, so two repeaters are unlikely to be mixed up.

The longer ID has a small cost: a message can make up to 32 hops, where the shorter ID allows 64.

- **Companions:** settings cog, then **Network Settings**, then **Default path hash size**. See
  [Companion setup](/join/setup/).
- **Repeaters:** `set path.hash.mode 1`. Repeaters have a few more settings of their own, all listed in
  [Repeater setup](/join/repeater-setup/).

2-byte IDs need MeshCore firmware v1.14 or newer, on your radio and on the repeaters along the way. Older
repeaters drop these messages.

## If the settings change

If we ever change these, it only works if most of us switch around the same time. Otherwise the network splits in
two. So we'd talk it over on [Discord](%DISCORD_URL%) first, give plenty of notice, and update this page.

## Naming your radio

Call your radio whatever you like. Two things are worth knowing. **Shorter is better:** your name is sent along
with each message you send, so the longer your name, the less room is left for the message. And **your name is
public:** anyone listening can see it.

## Location sharing

A radio that shares its location broadcasts it to anyone listening, and it shows up on our public
[live map](/network/).

- **Companions:** leave location sharing **off** unless you want people to see where you are.
- **Repeaters:** a location helps people understand coverage. A repeater broadcasts whatever location it's given,
  exactly, so give it an **approximate** one if you or the property owner prefer.
