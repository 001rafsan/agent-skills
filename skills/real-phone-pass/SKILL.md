---
name: real-phone-pass
description: "Test a website on actual phones for touch, keyboard, safe areas, address bar, heat and memory problems that desktop emulation hides. Use before launch, when mobile conversion is low, or when users report problems you cannot see in DevTools."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: quality
---

# Real phone pass

Emulation changes the size of the window. It does not change the finger, the sun, the keyboard, the memory or the browser engine.

## Devices

A two-to-four-year-old mid-range Android, an iPhone that is not the newest, and the cheapest phone your customers really use. Check your analytics; do not guess.

Connect: Android through `chrome://inspect`, iPhone through Safari's Develop menu, both with the site on your local network address. Some features need HTTPS, so use a tunnel or a preview deployment.

## Go through

**Touch**
- Targets at least 44 px, 8 px apart. Try with your thumb, one hand, while walking.
- Nothing depends on hover. Styles for hover sit inside `@media (hover: hover)`, or they stick after a tap.
- Sideways carousels do not steal vertical scrolling: `touch-action: pan-y`.

**Keyboard**
- The right one opens for each field. The focused field and the main button stay visible.
- Fixed bars: use `visualViewport` or `interactive-widget=resizes-content`.
- Inputs are 16 px or larger, so iOS does not zoom.

**Screen**
- `100dvh` or `svh` rather than `100vh`. Notch: `viewport-fit=cover` with `env(safe-area-inset-*)`.
- Turn it sideways. Set system text to the largest size. Read it outdoors.

**Behaviour**
- Switch to another app for a minute and return: is the form still filled?
- Autoplay video needs `muted playsinline`, and still fails in low-power mode; show a poster.
- Open the site from inside Facebook or Instagram. Their built-in browsers block downloads, pop-ups and some sign-ins, and much traffic comes from there.

**Endurance**
- Use it for five minutes. Is the phone warm? Does the page reload by itself? That is memory; look at image and WebGL sizes.

## Record

Film the phone, or use its screen recording, with a sentence on what went wrong. A video convinces faster than a description.

## Check

A stranger completes the main task on their own phone, without help, while you say nothing.
