---
name: reduced-motion-pass
description: "Give people who get dizzy or distracted a calm version of an animated interface that loses no information. Use when a site has parallax, zooms, autoplay or page transitions, when testing accessibility, or when someone says a page makes them feel sick."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: motion-3d
---

# Reduced motion pass

"Reduce motion" does not mean "remove all feedback". Replace movement through space with a fade, and keep whatever explains a change.

## Sort every animation

| Kind | In reduced mode |
| --- | --- |
| Parallax, large zooms, spinning, background movement | remove |
| Scroll-driven scenes | show the states as normal content |
| Page and dialog transitions | cross-fade, up to 150 ms |
| Autoplaying video or carousel | paused on a good frame, with a play button |
| Progress and loading | keep, prefer a bar or pulse over spinning |
| Small feedback (press, tick) | keep, without bounce |

## Build

1. Write the calm version as the default and add movement for those who allow it:
```css
@media (prefers-reduced-motion: no-preference) { .card { animation: rise .5s both; } }
```
This way a forgotten animation fails safely.

2. Avoid the global kill switch (`* { animation: none !important }`). It leaves things stuck at `opacity: 0` and breaks code that waits for `animationend`.
3. In JavaScript, ask once and listen for changes:
```js
const calm = matchMedia("(prefers-reduced-motion: reduce)");
calm.addEventListener("change", update);
```
4. Smooth-scroll libraries, WebGL camera moves and cursor followers need their own check; CSS does not reach them.
5. For 3D: keep the scene, stop the automatic rotation, and render only when something changes.

## Also required for everyone

- Anything that moves by itself for more than 5 seconds needs a way to pause it (WCAG 2.2.2).
- Nothing flashes more than three times a second (2.3.1).
- Content that appears on scroll must be visible without JavaScript.

## Check

Switch the system setting on and go through the main tasks. Everything must be visible, nothing jumps abruptly in a confusing way, and no text is missing. In DevTools: Rendering, "Emulate prefers-reduced-motion". Then switch it while the page is open.
