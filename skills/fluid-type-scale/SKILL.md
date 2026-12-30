---
name: fluid-type-scale
description: "Build a type scale that grows smoothly from phone to desktop with CSS clamp(), including line height, letter spacing and line length per step. Use when headings look huge on phones, when font sizes are scattered through a project, or when someone asks for a type scale or responsive typography."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-foundations
---

# Fluid type scale

Goal: 6 to 8 text sizes, each one a single `clamp()`, and no font-size media queries.

## Steps

1. **Count what exists.** `grep -rhoE "font-size: ?[^;]+|text-\[[^]]+\]" src | sort | uniq -c | sort -rn`. More than about nine different sizes means the scale is missing, not that the design is rich.
2. **Pick two ratios.** 1.2 for a 360 px screen, 1.25 to 1.333 for a 1280 px screen. The larger ratio gives big screens drama without breaking phones.
3. **Generate the steps.** `node scripts/scale.mjs --min 16 --max 18 --ratio-min 1.2 --ratio-max 1.3 --up 5 --down 1` prints ready CSS variables.
4. **Pair every step with leading and tracking.** Size alone is half a scale:

| Step | Use | Line height | Letter spacing |
| --- | --- | --- | --- |
| -1 | captions, labels | 1.45 | 0 |
| 0 | body | 1.6 | 0 |
| 1 | intro text | 1.5 | -0.005em |
| 2, 3 | small headings | 1.25 | -0.012em |
| 4 | section heading | 1.1 | -0.02em |
| 5 | page heading | 1.0 to 1.05 | -0.03em |

5. **Set the line length.** Body `max-width: 65ch`, headings 12 to 22ch with `text-wrap: balance`.
6. **Replace the scattered sizes** with the nearest step. If a size falls between two steps, the nearest one is right; do not add a step for it.

## Rules

- The middle value of `clamp()` must contain a `rem` part. Text sized in pure `vw` ignores browser zoom, which fails WCAG 1.4.4.
- Keep the maximum under 2.5 times the minimum so 200% zoom still enlarges the text.
- Buttons, inputs and table cells stay at a fixed 14 to 16 px. Inputs under 16 px make iOS Safari zoom the page on focus.
- Bangla, Hindi and Arabic need 0.1 to 0.2 more line height, and never negative letter spacing: it breaks joined letters apart.

## Done when

At 320, 768 and 1440 px, and at 200% zoom, nothing overflows, no heading ends in a single stranded word, and the count from step 1 has dropped to the number of steps.
