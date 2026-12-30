---
name: peer-room-multiplayer
description: "Add online rooms to a browser game with a share code, using WebRTC peer connections with one player as host and no game server. Use when a small multiplayer game should run on static hosting, or when choosing between peer-to-peer and a server."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: games
---

# Peer room multiplayer

## Is it the right choice?

Good for 2 to 6 friends, turn-based or slow real-time, no prizes. Not for ranked play, since the host can cheat, large groups, or fast shooters.

Honest limits: some networks block direct connections. Without a TURN relay a part of the players, more on mobile data, cannot connect. Plan a relay or tell them.

## Structure

One host runs the rules. Guests send **wishes** and receive **results**:

```
guest → host   { t: "move", seq: 41, move }
host  → all    { t: "events", seq: 42, events, view }   // each guest gets only their own view
```

- The host checks every move as if a stranger had sent it.
- Numbered messages; a guest who sees a gap asks for the full state.
- A star, not a mesh: guests only connect to the host.

## Room codes

Four to six characters without lookalikes (no 0, O, 1, I, L). Also a link that fills it in, and a QR code. Check that the code is free. The link opens the game directly with only the name to enter.

## Signalling

The browsers need a meeting place to exchange connection data: a public PeerJS server for a start, your own later, or any small database with live updates. It is needed only to connect; afterwards the game runs without it.

## Channels

Ordered and reliable for moves. For positions many times a second: `{ ordered: false, maxRetransmits: 0 }`, and on arrival drop anything older than what you already have.

## What people feel

- Lobby shows who is there and who is ready. The host can start with bots in the empty seats.
- Your own move appears at once and is corrected if the host refuses it.
- A small dot for connection quality. Words only when something is wrong.

## Protect the players

Peer connections reveal IP addresses to the others in the room; mention it, or force the relay. Clean names, limit their length, escape them on display. No free chat with strangers without a way to block and report.

## Check

Two phones on different mobile networks, not two tabs. One on Wi-Fi with a VPN. A guest joining in the middle. The host closing the browser. 200 messages in a burst.
