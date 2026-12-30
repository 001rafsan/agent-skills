---
name: ui-state-matrix
description: "List and design every state a screen can be in, including empty, loading, partial, error, offline and too much data, before building it. Use when starting a new screen, when a design only shows the perfect case, or when users report blank or stuck screens."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-foundations
---

# UI state matrix

Mockups show the day everything works. Users meet the other days.

## The matrix

Make one row per region of the screen (not per screen) and fill each cell with "what is shown" and "what can the person do next".

| State | Ask |
| --- | --- |
| First use | Nothing here yet. What is this place for, and what is the first action? |
| Empty by choice | They cleared it or a filter hides everything. Offer "clear filters", not a welcome text. |
| Loading, first time | Does the skeleton have the same height as the result? |
| Refreshing | Keep the old data visible with a small sign of activity. Never blank it. |
| Partial | Three of four requests worked. Show three, explain one. |
| One, some, many | 1 item, 7 items, 4,000 items. |
| Extreme content | A 60-letter name, no photo, price of zero, right-to-left text. |
| Error, theirs | What is wrong with the input and how to fix it, next to the field. |
| Error, ours | Say it is our fault, keep their work, offer retry. |
| Offline | What still works? What will be sent later? |
| No permission | Say who can grant it. Do not pretend that the page does not exist. |
| Success | Confirm what happened and what comes next. |

## Steps

1. Fill the matrix with the person who owns the feature. Empty cells become questions now rather than bugs later.
2. Give each state a way to be forced: a URL flag such as `?state=error`, a story, or a mocked response. A state nobody can reach is a state nobody has checked.
3. Set timings. Show nothing for the first 200 ms, a skeleton after that, and "this is taking longer than usual" with a cancel after 10 s.
4. Screenshot every state at phone and desktop width. Put them side by side; missing care is obvious in a row.

## Common failures

- A spinner with no end: every request needs a timeout that leads to the error state.
- An empty state that flashes before the data arrives. "Not loaded" and "loaded, zero items" are different values in the code.
- An error that clears the form.
