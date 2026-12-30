---
name: physics-tuning-rapier
description: "Set up and tune a Rapier or similar rigid-body physics game so objects feel right, do not tunnel or jitter, and behave the same on every device. Use when building flick, pool, carrom, bowling or stacking games in the browser."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: games
---

# Rapier physics tuning

## Foundation

1. **Fixed step.** Physics runs at 1/60 s, whatever the screen does:
```js
acc += Math.min(dt, 0.1);
while (acc >= STEP) { prev = snapshot(); world.step(events); acc -= STEP; }
draw(lerp(prev, now, acc / STEP));
```
Without it, the game plays differently on 60 and 120 Hz screens.
2. **Real scale** or an even multiple. The engine is tuned for objects between 0.1 and 10 units. A 3 cm coin at true size jitters, so let one unit be 10 cm and multiply gravity by the same factor.
3. **Simple shapes.** Balls, boxes, capsules, convex hulls. Triangle meshes only for fixed ground.

## Tune in this order

| Step | Value | Test |
| --- | --- | --- |
| Mass | from density, not by hand | a big one pushes a small one |
| Friction | 0.05 ice, 0.3 polished wood, 0.8 rubber | distance until it stops |
| Damping | linear 0.2 to 1.5 for sliding discs | the last few centimetres look natural |
| Bounce | 0.05 clay, 0.5 wood, 0.9 billiard balls | height after the first bounce |
| Input | impulse with an upper limit | full power does not leave the table |

Change one value, make the same shot ten times, write down the distance. Compare with a video of the real thing.

## Known problems

- **Flies through walls:** switch on CCD for fast bodies, make walls thicker than the distance per step.
- **Jitter at rest:** very different masses touching, or objects created inside each other. Enable sleeping.
- **Stops too abruptly:** raise the damping slightly at low speed instead of setting the speed to zero.
- **Sticks to edges:** rounded corners.
- **Stacks sway:** more solver iterations, at least 8.

## The same everywhere

For online play let one side calculate and send results. If both calculate, use the deterministic build of Rapier, the same step count, same order of creation, and send inputs with the step number, never positions.

## Turn end

"Everything still" means: all bodies below 0.02 units per second for 20 steps, with a limit of 12 s. Then freeze.

## Check

The same recorded input gives the same end position on 60 Hz, 120 Hz and with the CPU slowed 4x. 500 random full-power shots: nothing leaves the table through a wall.
