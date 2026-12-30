---
name: hero-five-second-test
description: "Design and check the first screen of a website so a stranger understands what it is and what to do within five seconds. Use when creating a hero section, when bounce rate is high, or when the first screen is beautiful but unclear."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: pages
---

# Hero five-second test

## What must be on the first screen

1. **What it is**, in words a customer would use.
2. **Who or where it is for**, if it is not for everyone.
3. **One action.**
4. **Something real to look at:** the product, the place, the work, the result.

Everything else is optional and has to earn its place.

## Choose the hero by what you have

| You have | Build |
| --- | --- |
| A product people use on screen | the live interface, usable or animated |
| A place, food, a person | one large photo with calm space for the text |
| Something with a search | the search box itself as the hero |
| Many small works | a moving wall of them, headline on top |
| An idea that needs explaining | one drawing that changes as it is explained |

Avoid the default: centred headline, two buttons, a blurred gradient, a tilted dashboard. People have learned to skip it.

## Build

- `min-height: min(100svh, 56rem)`. `svh` stops the jump when a phone's address bar hides, and the limit stops emptiness on tall monitors.
- Let the next section show by 40 to 80 px so people know there is more.
- The largest image or heading is the LCP element. Preload it, set `fetchpriority="high"`, never lazy-load it, and never hide it behind an entrance animation that waits for JavaScript.
- Text over a photo: choose a photo with a quiet area, rather than darkening a busy one.
- Entrance motion under 700 ms in total, once. The headline is readable from the first frame.

## Test

1. Show it for five seconds to three people who do not know the project. Ask: what is it, who is it for, what would you press?
2. Repeat at 360 px wide. Many heroes work on a laptop and become a headline plus empty space on a phone.
3. Load with JavaScript off. The words and the link must still be there.

If they describe the look ("very modern") instead of the thing, the hero failed.
