---
name: slow-network-pass
description: "Check how a site behaves on slow, unstable or lost connections and make it stay useful. Use when customers are on mobile data, when pages hang on spinners, or before launching in regions with patchy coverage."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: quality
---

# Slow network pass

Slow is not one thing: high delay, low speed and dropped requests break different parts.

## Profiles to test

| Profile | Delay | Down | Finds |
| --- | --- | --- | --- |
| Weak 4G | 150 ms | 1.6 Mb/s | heavy pages |
| Crowded 3G | 400 ms | 400 kb/s | too many round trips |
| Lift | online, then nothing for 20 s | | missing timeouts |
| Flaky | every third request fails | | missing retries |

Set them as custom profiles in DevTools with the cache off, and once more with it on, for a returning visitor.

## Questions

1. **First second:** is there something other than white? Text should show before fonts and pictures.
2. **First tap:** does a button react immediately, even though the answer is not here yet?
3. **Waiting:** is it clear that something is happening, and can it be cancelled?
4. **Failure:** does each request end after a limit (`AbortSignal.timeout(10_000)`), with a sentence and a retry button?
5. **Double tap:** does impatience send two orders?
6. **Return:** after the lift, does the page recover by itself?

## Improve, by effect

- Remove round trips: fewer origins, no redirect chains, data included in the first HTML.
- Critical CSS inline when small, scripts with `defer`.
- Order: text, main action, main picture, the rest.
- Retry reads automatically, with growing pauses and some randomness, at most three times. Retry writes only with a request key the server recognises.
- Keep the last good data and show its age: "Prices from 10:42".
- A service worker that stores the shell and the last visited pages. Give it a way to be replaced; a broken one follows visitors for weeks.
- Respect `navigator.connection?.saveData`: smaller pictures, no autoplay.

## Offline

`navigator.onLine === true` only means that a network cable exists. Judge by whether requests succeed.

## Check

Complete the main journey on "Crowded 3G" and on "Flaky". Write down the time to first text, to the first useful action, and every moment without feedback longer than a second.
