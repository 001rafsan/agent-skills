---
name: frame-budget-hunt
description: "Find out why an animation, scroll or game stutters by measuring frames, separating CPU from GPU cost and fixing the largest cause first. Use when something is janky, when a page gets hot, or when performance differs between devices."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: motion-3d
---

# Frame budget hunt

At 60 Hz you have 16.7 ms per frame, of which about 10 are yours. At 120 Hz, half of that.

## 1. Reproduce and measure

Record the exact action in the Performance panel for 5 s, on a mid-range phone or with 4x CPU slowdown. Write down the worst frame and the 95th percentile. The average hides stutter: 59 smooth frames and one of 200 ms still average "fine".

```js
let last = performance.now(), log = [];
requestAnimationFrame(function f(t) { log.push(t - last); last = t; log.length < 600 ? requestAnimationFrame(f) : console.log("p95", log.sort((a, b) => a - b)[570].toFixed(1)); });
```

## 2. CPU or GPU?

| Test | If it gets smooth |
| --- | --- |
| Make the window very small | GPU: too many pixels |
| Lower the pixel ratio to 1 | GPU |
| Freeze the logic, keep rendering | CPU: your code |
| Hide half the objects | too many draw calls |

## 3. Fix by cause

**Layout thrash** (purple bars, "forced reflow"): something reads `offsetHeight` after writing styles. Read everything first, then write.

**Paint** (green): animating `box-shadow`, `filter`, `width`, `top`. Change to `transform` and `opacity`. For a shadow, fade a second shadowed layer.

**Long script** (yellow): look for work on every frame that only needs doing on change. Move heavy work to a worker or split it with `scheduler.yield()`.

**Garbage collection** (sawtooth memory): objects created per frame. Reuse vectors and arrays.

**Layers**: hundreds of `will-change` elements exhaust memory. Add it just before moving and remove it afterwards.

**GPU**: large blurs, stacked transparency, high-resolution shadows, several full-screen passes.

## 4. Spikes at the start

First-use costs: shader compilation, image decoding, font loading. Do them early: `compileAsync`, `img.decode()`, `document.fonts.load()`.

## 5. Prove it

Same recording, same device, before and after in one table. Change one thing at a time. If a fix brings less than 1 ms, undo it; it only adds complexity.

## Check

The interaction stays under 16 ms at p95 for a full minute, after the device has warmed up.
