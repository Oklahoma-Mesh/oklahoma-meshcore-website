---
title: Frequently asked questions
navTitle: FAQ
description: Cost, licences, privacy, range and the other questions people ask before joining %NETWORK_NAME%.
section: learn
order: 4
draft: true
---

## Getting started

### How much does it cost?

A ready-to-use starter radio costs roughly $40 to $60, once. Bare boards start around $20 if you're happy to add a
case and battery yourself. See [Companion radios](/join/hardware/). The software is free, and there's no
subscription and no bill.

The MeshCore phone app is free too. It has one optional paid unlock, which people who manage repeaters use. You
don't need it to send messages.

### Do I need a licence?

No. These radios use a band that anyone may use at low power (902–928 MHz, under the FCC's Part 15 rules), like
many wireless gadgets.

### Do I need a smartphone?

You need something to run the app: a phone, a tablet or a computer. Most people use the phone app. Unless your
radio comes with MeshCore already on it, you also need a computer with Chrome or Edge for the first-time setup. There are a few standalone radios with their own
keyboard and screen, too.

### Will it work at my house?

Maybe! It depends on whether a repeater can hear you. Check the [coverage map](/network/#coverage) and the
[live map](/network/), and ask on [Discord](%DISCORD_URL%). Members are usually happy to help you test. A radio by a
window or upstairs does much better than one in a basement.

## Privacy and security

### Who can read my messages?

- **Direct messages** are encrypted between you and the other person. Repeaters pass them along without reading them.
- **The Public channel** uses an encryption key that's published openly, so **treat anything you post there as
  public**.
- **Hashtag channels** such as `#test` are open too. Anyone who knows the name can read them.
- **Private channels** are only as private as their key. Anyone who has the key can read them.

In any channel, someone could post under another person's name. Channel messages don't prove who sent them.

MeshCore's encryption is good at keeping casual listeners out. It isn't designed to protect against a determined,
well-equipped adversary. Don't send anything you'd be harmed by someone else reading.

### What does my radio broadcast about me?

When your radio announces itself (an *advert*), it sends its **name**, its **public key** (a long ID that other
radios use to send you private messages), and, if you've turned it on, its **location**. Anyone listening can see
these. Pick a name you're comfortable being public, and leave location sharing off unless you want it shared.

### What is CoreScope? Can it see my messages?

[CoreScope](%CORESCOPE_URL%) is a public website that shows the network live. It's built from what members'
[observers](/get-involved/run-an-observer/) hear over the air. It shows each radio's name, its location if it
shares one, how traffic moves, and what's posted in the Public channel.

It can't read what's in your direct messages. It can see that one was sent.

## Range and reliability

### How far can I reach?

It depends far more on **height** than anything else. A handheld at ground level might only reach nearby repeaters,
while a repeater on a tall building or hill can reach a long way. Your message can then hop across many repeaters.
We don't quote a number of miles, because it varies so much. Try it and see!

### Is it reliable enough for emergencies?

It's a useful *backup*, not a replacement for emergency services. Messages can be delayed or lost, and coverage is
still growing. In an emergency, call 911 if you can.

## Power and antennas

### Can I use a high-power radio or a big antenna?

A few high-power boards and add-on amplifiers can exceed the FCC limit for this band, and a high-gain antenna can
push even an ordinary radio over it. The simple way to stay inside the limit is a stock radio at its default power
with a modest antenna. If you're thinking of going bigger, people on [Discord](%DISCORD_URL%) can help you work out the numbers.

### I have a ham licence. Can I run more power?

Not with MeshCore. Amateur rules don't allow messages encrypted to hide their meaning, and MeshCore encrypts its
messages, so it stays under the same Part 15 rules as everyone else.

## Getting involved

### How do I help?

Get on the mesh and tell your friends. If you have a spare radio and Wi-Fi,
[run an observer](/get-involved/run-an-observer/). If you have a high spot, put up a repeater: see
[Repeater hardware](/join/repeater-hardware/) and [Repeater setup](/join/repeater-setup/). Builders, writers,
mappers and organisers are all welcome on [Discord](%DISCORD_URL%).

### Who runs %NETWORK_NAME%?

Volunteers. It's a group of users who put up radios and share what they learn, not a company or a governing board.
See [About](/about/). We're not affiliated with the MeshCore developers. We just use their software.
