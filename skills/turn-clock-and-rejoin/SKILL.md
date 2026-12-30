---
name: turn-clock-and-rejoin
description: "Keep online turn-based games moving when players hesitate, lose connection or leave, using fair clocks, reconnection and bot substitutes. Use when adding online play to a card or board game, or when matches freeze because someone vanished."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: games
---

# Turn clock and rejoin

In a mobile game somebody always enters a lift. Plan for it from the first day.

## The clock

- The host or server decides. It sends the **deadline** (`endsAt` in its own time), not a ticking number.
- Clients measure their offset once by a ping, `offset = serverTime - (sent + received) / 2`, and draw the countdown on their own.
- 20 to 30 s for simple turns, plus a bank of 60 s per game for hard ones. That feels fairer than a single long limit.
- Accept moves up to 1 s after the deadline; the network was slow, not the player.
- Show the time only in the last 10 s, calmly. Constant countdown makes a relaxed game stressful.

## When time runs out

Do the harmless thing: pass, draw, play the lowest legal card. Never something that loses the game. After two in a row, a bot takes over, and everyone sees a small sign beside the name. The player returns with one tap and continues with the same cards.

## Losing the connection

| Away | What happens |
| --- | --- |
| under 5 s | nothing visible |
| 5 to 60 s | "Rafi is reconnecting", the clock runs on |
| longer | bot plays, seat is kept |
| until the end | result counts, seat is released |

## Coming back

1. Store room, seat and a secret seat token on the device when joining.
2. On opening the page, if a running game is stored, offer "Back to your game" before anything else.
3. Send the token, receive the current view and the sequence number of the last event, then continue with new events. If the gap is large, take the state without replaying the animation.
4. A second tab with the same token replaces the first one, with a note there.

## If the host leaves

With a player as host, the state is on that phone. Send every player a sealed copy after each turn, and let the longest-present player continue. Or accept it and say honestly: "The host has left. This game ends here."

## Check

Airplane mode for 3, 30 and 90 seconds, in your own turn and in another's. Lock the phone. Reload. Two tabs. Let all but one leave. The game must always reach an end.
