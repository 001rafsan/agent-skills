---
name: scroll-story-scenes
description: "Plan and build scroll-driven sections that tell a story without hijacking the page, using pinning, progress and simple fallbacks. Use when a landing page needs a scroll animation, when a scroll effect feels heavy or confusing, or when combining Lenis and GSAP ScrollTrigger."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: motion-3d
---

# Scroll story scenes

Scrolling is the visitor's own movement. The page may react to it but must never take it over.

## Write the scene before coding

One line per scene: *"As they scroll, X becomes Y, so they understand Z."* If Z is missing, it is decoration; use a simple fade instead. Two or three scenes per page is plenty.

For each scene write a table of progress from 0 to 1:

| Progress | On screen | Text |
| --- | --- | --- |
| 0 | small card in a row | "Six seasons" |
| 0.4 | card fills the screen | none, let it breathe |
| 0.7 | other cards rise over it | names |
| 1 | next section enters | |

## Build

1. **Try CSS first.** `animation-timeline: view()` or `scroll()` covers fades, parallax and progress bars and runs off the main thread. Wrap it in `@supports (animation-timeline: view())`; without support the end state simply shows.
2. **Pin only when content changes in place.** Pin length 1 to 2 screens of scroll. Longer feels stuck.
3. **Drive one number.** Compute progress once, derive everything from it. Then the scene works backwards and can be tested by setting the number.
4. **Smooth the number, not the scroll.** `p += (target - p) * (1 - Math.exp(-dt * 8))` gives softness and leaves the scrollbar honest.
5. **With Lenis and ScrollTrigger** use one clock: `lenis.on("scroll", ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t * 1000))`, `gsap.ticker.lagSmoothing(0)`.
6. Animate `transform`, `opacity` and `clip-path` only.

## Rules

- Text is readable for at least half the scene.
- Links and buttons inside a pinned area must be reachable by Tab; focusing one scrolls the scene to the moment where it is visible.
- Refresh measurements after fonts and images load, otherwise pins start in the wrong place.
- On phones, prefer the unpinned version. Changing address bar height makes pins jump; use `svh`, not `vh`.
- Reduced motion: show each state as a normal section, one under the other.

## Check

Scroll fast to the bottom, jump with End, reload in the middle, press Back into the page, resize during a scene, and drag the scrollbar by hand.
