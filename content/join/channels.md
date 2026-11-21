---
title: Channels
description: The well-known channels on %NETWORK_NAME%, what each one is for, and how to add them to your radio.
section: join
order: 4
draft: true
---

A **channel** is a group chat. Everyone who has the same channel on their radio sees what's posted there.

Channel messages are passed along by every repeater that hears them, so each one uses airtime the whole network
shares. That's why it matters which channel you use for what.

## Well-known channels

| Channel | What it's for | How you get it |
|---|---|---|
| **Public** | Conversation. Say hello, ask a question, chat. | Already on your radio. |
| **#test** | Test messages and signal checks: "can anyone hear me?" Use this one freely while you're setting up or trying a new spot. | Add it by name (see below). |

**Testing goes in #test, not Public.** A string of "test, test" messages is exactly what #test is for, and it keeps
Public readable for everyone else.

**Anyone can read these channels.** Public's key is published, and a channel whose name starts with `#` can be
joined by anyone who knows the name. Don't post anything in them you wouldn't put on a noticeboard.

## More channels

These are the other open channels people on the network use. Add any that interest you; you don't need them all.

| Channel | What it's for |
|---|---|
| `#tulwx` | Weather forecast broadcasts for the Tulsa area. |
| `#tulnet` | Used with chatterback.net's net tracking, for our on-air check-ins ("nets"). |
| `#weather` | Weather forecast broadcasts. Each weather channel covers a different area or kind of forecast. |
| `#wx` | Weather forecast broadcasts, with a different scope from `#weather` and `#tulwx`. |
| `#bot` | Talking to the network's bots. Send `/help` to see what they can do. [TODO: confirm] |
| `#testing` | Also used for test messages. Either works, but we suggest `#test`, so everyone testing is in one place. |
| `#meshmarket` | Classifieds on the mesh: things for sale, wanted or to swap. |
| `#gardens` | Gardening chat. |
| `#chickens` | Chicken-keeping chat. |
| `#nightowls` | Late-night chat. |

## Add a channel by name

Channels whose names start with `#`, such as `#test`, are open channels. There's no key to get from anyone: every
radio that adds the same name ends up in the same channel.

1. In the MeshCore app, tap the **three-dot menu**.
2. Choose **Add channel**.
3. Choose **Join a hashtag channel**.
4. Enter the name, such as `test`. The app puts the `#` in for you.

**Names are case-sensitive.** `#Test` and `#test` are two different channels, and you'd be alone in the wrong
one. All of our channels are in lowercase.

## Send a test message

1. Open **#test** and post something short, such as `Test from Owasso`.
2. If you see **"Heard X repeats"**, a repeater picked your message up and passed it along.
3. If someone's listening they may reply, but don't count on it. "Heard repeats" is the real answer.

No repeats? See the troubleshooting table in [Companion setup](/join/setup/#troubleshooting).

## Private channels

A group can make its own channel with a secret key, shared only with the people it trusts. A private channel is only
as private as its key: anyone who gets the key can read everything in it.

Keys for any private channels the community runs are shared on [Discord](%DISCORD_URL%), not here. Never pass a
private channel's key on without the group's agreement. See our [community guidelines](/join/guidelines/).
