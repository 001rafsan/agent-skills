---
name: card-to-page-zoom
description: "Make a card grow into its detail page and shrink back again, using View Transitions or a manual FLIP technique, with correct Back behaviour. Use when moving from a grid to a detail page feels abrupt, or when building shared-element transitions."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: motion-3d
---

# Card to page zoom

The zoom answers "where did I go?" and, on return, "where was I?". The way back matters more than the way in.

## Choose

| Situation | Technique |
| --- | --- |
| Separate pages, same origin | cross-document View Transitions: `@view-transition { navigation: auto; }` |
| Single-page app | `document.startViewTransition(() => update())` |
| Needs interruption, a gesture or a custom path | FLIP by hand |

View Transitions fall back to a plain page change where unsupported, which is acceptable.

## With View Transitions

1. Give the same `view-transition-name` to the picture in the card and in the page. Names must be unique on screen: set it on the clicked card just before the change, and remove it afterwards.
2. Name only the picture and perhaps the title. The rest cross-fades.
3. Different proportions: `::view-transition-old(hero), ::view-transition-new(hero) { height: 100%; object-fit: cover; }`, so it crops rather than stretches.
4. 300 to 450 ms, strong ease-out.

## By hand (FLIP)

1. **First**: `card.getBoundingClientRect()`.
2. **Last**: render the detail page and measure the picture's final place.
3. **Invert**: transform the final picture back over the card.
4. **Play**: animate to none.

Scale distorts rounded corners and text, so animate `clip-path: inset(… round …)` for corners and fade text separately. Put the moving copy in a fixed layer above everything.

## The way back

- Remember the list's scroll position before leaving, and restore it before measuring the card.
- If the card is no longer there (filtered, off screen), fade; do not fly to an empty place.
- Pressing Back in the middle reverses from the current position. It must not wait or restart.
- After closing, focus returns to the card.

## Speed

Have the next page's data ready: load on hover or touch start. If it is late, zoom anyway and show the picture you already have; it was on the card.

## Check

Open and close ten times quickly, use the browser's Back button, a swipe back on a phone, a deep link with no card to return to, and reduced motion (cross-fade only).
