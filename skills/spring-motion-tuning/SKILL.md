---
name: spring-motion-tuning
description: "Choose spring stiffness, damping and mass from the feel you want, predict how long a spring takes, and convert it to a CSS linear() easing. Use when animations feel floaty, bouncy or slow, or when moving spring motion from JavaScript into CSS."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: motion-3d
---

# Spring motion tuning

A spring has three numbers, but people notice two things: how fast it arrives and how much it bounces.

- **Damping ratio** `z = damping / (2 * sqrt(stiffness * mass))`. Below 1 it bounces; at 1 it just arrives; above 1 it crawls.
- **Speed** comes from `sqrt(stiffness / mass)`.

Keep mass at 1 and tune the other two.

## Starting points

| Element | Stiffness | Damping | Settles in | Goes past | Feel |
| --- | --- | --- | --- | --- | --- |
| Button press, switch | 900 | 56 | 210 ms | 0% | instant |
| Menu, tooltip | 420 | 36 | 250 ms | 0.3% | quick |
| Sheet, dialog | 300 | 32 | 350 ms | 0.1% | firm |
| Dragged card released | 220 | 22 | 490 ms | 3% | alive |
| Celebration | 180 | 12 | 880 ms | 21% | playful |

Settled means: stays within 0.5% of the goal.

Bounce on something people see fifty times a day becomes irritating. Save it for rare moments and for things the finger has thrown.

## Steps

1. Pick a row. Run `node scripts/spring.mjs 300 32` to see the damping ratio, overshoot, settle time and a ready CSS `linear()`.
2. Aim for a settle time of 150 to 250 ms for small things and 300 to 500 ms for large ones.
3. Change stiffness to change speed. Then restore the damping ratio, because it changes with stiffness.
4. After a drag, pass the release speed into the spring. Without it the element stops dead before moving, and the illusion breaks.
5. Do not spring opacity or colour. Overshoot there means nothing.

## CSS version

```css
.sheet { transition: transform 350ms linear(0, 0.022 3.8%, …, 1); }
```
Good for fixed movements. It cannot be redirected smoothly in the middle the way a live spring can, so keep JavaScript for anything interactive.

## Rules

- Enter slightly slower than exit. Leaving things should get out of the way.
- Items in a list start 20 to 40 ms apart, with 250 ms in total at most.
- With reduced motion, replace movement by a 120 ms fade.

## Check

Record the screen at 60 fps and step through it. Judging motion at full speed hides jumps in the first two frames.
