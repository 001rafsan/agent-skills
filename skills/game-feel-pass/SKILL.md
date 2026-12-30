---
name: game-feel-pass
description: "Make hits, jumps, card plays and wins feel satisfying through timing, sound, movement and restraint. Use when a game works but feels flat, when actions lack weight, or when polishing before release."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: games
---

# Game feel pass

Feel is the answer to a question the finger asks: did that do something, and how much?

## Pick one verb

What does the player do most often: flick, swing, tap a card, jump? Polish that one action until it is fun without goals or points. Only then the next.

## Layers of one action

| Moment | Add |
| --- | --- |
| Before | small wind-up, 60 to 100 ms; the card lifts, the bat goes back |
| Input | visible reaction in the **same frame**, always |
| Contact | freeze for 40 to 80 ms on strong hits, flash or squash for 2 frames |
| After | overshoot and settle, particles that show direction, sound tail |
| World | something nearby reacts: dust, shaking glass, crowd |

Scale everything with strength. If each hit is a big hit, none is.

## Camera

- Shake by rotation and offset from smooth noise, decaying as strength squared, at most 0.3 s. Provide a switch to turn it off.
- Look slightly ahead in the direction of movement. Follow softly, with a dead zone in the middle.

## Sound

Half of the feel, usually done last. Three variants per sound with ±5% pitch. Start with the contact, not with a fade. Low part for weight, high part for sharpness. On phones respect the mute switch and start audio only after the first touch.

## Forgiveness

- Accept a jump up to 100 ms after leaving the edge and up to 100 ms before landing.
- Enlarge what the player wants to hit and shrink what hurts them.
- Remember input during short animations instead of ignoring it.

## Vibration

`navigator.vibrate(12)` for light, up to 40 for strong. Rare, and never on each tap.

## Restraint

After a week, a player has seen the effect a thousand times. Common actions stay under 200 ms and never block the next input. Keep the fireworks for real highlights.

## Check

Turn the sound off: can you still tell a weak from a strong hit? Look away and listen: can you tell again? Then record at 60 fps and look for a frame between input and first reaction. There should be none.
