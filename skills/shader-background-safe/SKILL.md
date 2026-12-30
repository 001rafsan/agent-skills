---
name: shader-background-safe
description: "Create an animated shader background such as aurora, mesh gradient or grain that stays readable, light on battery and safe on weak devices. Use when a hero or section needs a living background, or when an existing one makes laptops hot."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: motion-3d
---

# Safe shader background

A background is a supporting actor. If someone mentions it first, it is too strong.

## Build

1. **One full-screen triangle**, not a quad, with a small fragment shader. No library is needed for this.
2. **Render small.** Soft gradients survive at a third of the resolution: set canvas width to `clientWidth / 3` and let CSS scale it. That is one ninth of the work.
3. **Slow.** A full cycle of 20 to 40 seconds. At this speed 30 fps looks the same as 60; skip every other frame.
4. **Few octaves.** Two or three layers of noise. Each one costs the same again.
5. **Dither.** Dark gradients show bands. Add noise of one colour step:
```glsl
color += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
```
6. **Precision.** `precision highp float;` for anything using time, or movement turns blocky on phones after a few minutes. Wrap time: `mod(t, 1000.0)`.

## Colour

Mix in a perceptual space or choose three stops of similar lightness. Mixing blue and yellow in sRGB passes through grey. Take the colours from the design tokens so they change with the theme.

## Text on top

Measure contrast at the brightest moment of the cycle, not on a lucky screenshot. Limit the shader's lightness range where text sits, or place a soft scrim under it.

## Be polite

- Pause when off screen, when the tab is hidden and in reduced motion (draw one good frame).
- If the first 30 frames average over 20 ms, halve the resolution once; if that fails, replace it with a still.
- Behind everything: `position: absolute; inset: 0; z-index: -1; pointer-events: none` and `aria-hidden="true"`.
- Handle `webglcontextlost`: call `preventDefault()` and show the still.

## Often better

A CSS version with three blurred radial gradients moved by `transform` costs almost nothing and is enough for most pages. Or a six-second looping video under 300 KB.

## Check

GPU time in the performance panel under 2 ms on an integrated graphics chip, and the laptop fan stays quiet after five minutes.
