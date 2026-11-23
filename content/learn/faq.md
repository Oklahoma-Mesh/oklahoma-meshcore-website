---
title: Frequently asked questions
navTitle: FAQ
description: Cost, licences, privacy, range and the legal questions people ask before joining %NETWORK_NAME%.
section: learn
order: 4
draft: true
---

## Getting started

### How much does it cost?

The software is free. A starter companion radio typically costs [TODO: price range once our hardware list is
final]. There's no subscription and no bill. The MeshCore phone app is free to download. Its *Remote Management*
feature, used to administer repeaters, makes you wait about ten seconds before it opens unless you pay to unlock
it. You don't need it to send messages.

### Do I need a ham radio licence?

No. MeshCore runs in the unlicensed 902–928 MHz band, under the FCC's Part 15 rules, the same general rules that
cover many wireless gadgets. A ham licence doesn't let you run MeshCore at higher power: amateur rules don't allow
messages encrypted to hide their meaning, and MeshCore encrypts its messages.

### Do I need a smartphone?

Usually. Most people pair a companion radio with the MeshCore app on a phone, tablet or computer. There's also a
[web app](https://app.meshcore.nz) and a few standalone devices with their own keyboard and screen.

### Will it work at my house?

Maybe! It depends on whether a repeater can hear you. Check the [coverage map](/network/#coverage) and the
[live map](/network/), and ask on [Discord](%DISCORD_URL%). Members are usually happy to help you test. A radio by a
window or upstairs does much better than one in a basement.

## Privacy and security

### Who can read my messages?

- **Direct messages** are encrypted between you and the other person. Repeaters pass them along without reading them.
- **The Public channel** uses an encryption key that's published openly, so **treat anything you post there as
  public**.
- **Private channels** are only as private as their key. Anyone who has the key can read them, and channel messages
  don't prove who sent them.

MeshCore's encryption is good at keeping casual listeners out. It isn't designed to protect against a determined,
well-equipped adversary. Don't send anything you'd be harmed by someone else reading.

### What does my radio broadcast about me?

When your radio announces itself (an *advert*), it sends its **name**, its **public key**, and, if you've turned it
on, its **location**. Anyone listening can see these. Pick a name you're comfortable being public, and leave location
sharing off unless you want it shared.

### What is CoreScope? Can it see my messages?

[CoreScope](%CORESCOPE_URL%) is our live view of the network. It's built from what our listening stations hear over
the air. It shows radio adverts, how traffic moves, and the Public channel, which anyone can read anyway. It can't
read your direct messages.

## Range and reliability

### How far can I reach?

It depends far more on **height** than anything else. A handheld at ground level might only reach nearby repeaters,
while a repeater on a tall building or hill can reach a long way. Your message can then hop across many repeaters.
We don't quote a number of miles, because it varies so much. Try it and see!

### Is it reliable enough for emergencies?

It's a useful *backup*, not a replacement for emergency services. Messages can be delayed or lost, and coverage is
still growing. In an emergency, call 911 if you can.

## The radio rules

### Is this legal?

MeshCore radios operate in the unlicensed 902–928 MHz band, so no licence is needed. Use the
[recommended hardware](/join/hardware/) and [our standard settings](/join/settings/), and you'll be set up the same way
as the rest of the network.

### Can I use a high-power radio or a big antenna?

Some boards can transmit far more power than the FCC allows in this band, and stacking a high-gain antenna on top can
push you over the limit too. Stick with the [recommended hardware](/join/hardware/) and default power settings. Ask on
Discord before going bigger.

## Getting involved

### How do I help?

Get on the mesh, tell your friends, and if you have access to a high place, [host a repeater](/get-involved/host-a-repeater/).
Builders, writers, mappers and organisers are all welcome on [Discord](%DISCORD_URL%).

### Who runs %NETWORK_NAME%?

Volunteers. See [About](/about/). We're not affiliated with the MeshCore developers. We just use their software.
