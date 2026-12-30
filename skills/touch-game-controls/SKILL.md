---
name: touch-game-controls
description: "Design controls for browser and mobile games that feel precise under a thumb, including drag-to-aim, virtual sticks and multi-touch. Use when porting a keyboard game to phones, or when players say the controls are slippery or cover the screen."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: games
---

# Touch game controls

A finger is wide, hides what it touches and gives no feedback. Good controls work around all three.

## Choose by the verb

| Player wants to | Control |
| --- | --- |
| Shoot, flick, throw | drag back and release, with a preview of the path |
| Pick a card or tile | tap to lift, tap again or drag to play |
| Steer, run in lanes | swipe, or tilt as an option |
| Move freely | stick that appears where the thumb lands |
| Time something | tap anywhere |

Buttons are the last choice. Each one covers the picture and has to be found without looking.

## Drag to aim

1. Start from **anywhere**, not only on the object, so the finger does not hide it.
2. Direction from start to finger; power from distance, capped at about 160 px, eased so that half of the way is a third of the power. Fine shots need room.
3. Cancel by returning to the start; show it by the arrow fading.
4. Keep the last aim for 100 ms before release. Lifting a finger always moves it a little.

## Floating stick

Appears under the thumb in the left half. Dead zone 12%, full at 60 px, and the base follows when the thumb goes further. Show it faintly after the first minutes.

## Technique

```js
stage.addEventListener("pointerdown", (e) => { stage.setPointerCapture(e.pointerId); fingers.set(e.pointerId, start(e)); });
```
- `touch-action: none` on the stage, `user-select: none`, `-webkit-touch-callout: none`.
- Follow each `pointerId`. Handle `pointercancel` like a release without a shot; a phone call sends it.
- Read `getCoalescedEvents()` for drawing or fast flicks.
- Calculate flick speed from the last 80 ms, not from start to end.
- Keep 24 px away from the edges: that is where the phone's own back gesture lives.

## Both hands, all people

Mirror for left-handers. No action that needs three fingers. Play in portrait with one thumb if the genre allows it. Offer keyboard and gamepad on the desktop with the same rules behind them.

## Check

Play for ten minutes on a small phone with a screen protector. Count wrong inputs. Hand it over without explanation, and watch the first thirty seconds: whatever they try first should work.
