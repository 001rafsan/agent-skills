---
name: tolerant-search-box
description: "Build a search box that finds things despite typos, other scripts, synonyms and half-remembered names, with fast keyboard-friendly suggestions. Use when adding search to a shop, catalogue or app, or when users search and get \"no results\" for things that exist."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-components
---

# Tolerant search box

## Decide what a match is

Order results by the strongest reason, in this order: exact name, name starts with, word starts with, synonym, one typo away, found in the description. Show the reason when it is not obvious: "Napa, for: fever".

## Steps

1. **Read real queries first.** Even 100 lines of logs change the plan. No logs? Ask five people to type what they would search for.
2. **Normalise both sides the same way.** Lower case, `normalize("NFKD")`, strip marks for Latin, collapse spaces, join split units (`500 mg` and `500mg`). Keep Bangla vowel signs; stripping them destroys words.
3. **Add a synonym list by hand.** Brand to generic, slang to proper, local language to English. Fifty good pairs beat a clever algorithm.
4. **Allow typos by length.** Up to 3 letters: none. 4 to 7: one. 8 or more: two. The first letter should match, or short words match everything.
5. **Search in the browser when you can.** Up to roughly 5,000 short records, a prepared index in memory answers in under 10 ms and works offline.

## Behaviour

- Wait 80 to 120 ms after the last key for remote search. For local search, do not wait.
- Cancel the old request (`AbortController`). Otherwise the slow answer to "sh" can replace the answer to "shoes".
- Show 5 to 8 suggestions. Arrow keys move, Enter opens, Escape closes and keeps the text.
- Use the combobox pattern: `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`. Focus stays in the input.
- Remember the last few searches on the device and let people delete them.

## No results

Never a dead end. Show, in this order: the closest spelling, results with one word dropped, the main categories, a way to ask a person. Log the query; this list is the best product research you will get.

## Test set

Keep a file of 30 queries with the expected first result, including misspellings and both scripts. Run it after every change to the ranking.
