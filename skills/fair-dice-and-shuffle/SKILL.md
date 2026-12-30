---
name: fair-dice-and-shuffle
description: "Implement random dice, shuffles and draws that are truly fair, can be repeated from a seed and proven to players. Use when building card, dice or loot mechanics, when players accuse a game of cheating, or when testing randomness."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: games
---

# Fair dice and shuffle

## Correct shuffle

```js
export function shuffle(list, rand) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
```
`list.sort(() => Math.random() - 0.5)` is **not** a shuffle. Some orders come up far more often than others.

## Correct die

`1 + Math.floor(rand() * 6)`. Never `Math.round`, which gives the ends half the chance. From random bytes, throw away values of 252 and above before `% 6`, otherwise 1 to 4 are slightly favoured.

## Source of chance

| Need | Source |
| --- | --- |
| Repeatable for tests and replays | small seeded generator, seed stored with the game |
| Nobody may predict it | `crypto.getRandomValues` on the server |
| Nobody trusts anybody | both sides contribute (below) |

A 32-bit seed can only reach about 4 billion of the 8 x 10^67 orders of a card deck. For fun that is fine; for prizes use at least 128 bits.

## Provable fairness without a trusted server

1. Host picks a secret `s`, publishes `sha256(s)`.
2. Each player sends their own random value.
3. Seed = hash of `s` and all values.
4. After the game the host reveals `s`; everyone can recalculate.

## Test it

`node scripts/fairness.mjs` rolls 600,000 times and shuffles 240,000 decks, and calculates the chi-square. It fails on the wrong methods above, and passes on the right ones. Test your own functions before release with `--file my.mjs`, which exports `roll(rand)` and `shuffle(list, rand)`.

One failure in a hundred is normal at the 1% level. Run again with a different seed; two failures in a row are a bug.

## What players believe

Real chance contains streaks. Three sixes in a row happen once in 216 tries, so every evening. Show the statistics of all rolls in the match; it ends most arguments. If you soften the chance (no more than three bad draws in a row), say so in the rules.

## Money

Real stakes or paid random items are regulated in many countries. Get legal advice before building them.
