---
name: visual-diff-check
description: "Catch unintended visual changes by comparing screenshots before and after, with stable captures and sensible thresholds. Use before and after a refactor, CSS cleanup, dependency upgrade or redesign, or when small visual breakages slip into releases."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: quality
---

# Visual diff check

Useful when the code changes and the look should not. For changes meant to be seen, it shows what else moved.

## Capture so that two runs are identical

1. Fixed browser version, viewport, device scale of 1, one operating system. Fonts render differently on Windows and Linux, so capture both sides on the same one.
2. Freeze time: `page.clock.setFixedTime(new Date("2027-01-15T10:00:00"))`.
3. Fixed data. Real data changes every hour.
4. Stop motion: `animations: "disabled"`, pause videos, hide the text cursor.
5. Wait for fonts and images: `await page.evaluate(() => document.fonts.ready)` and every `img.complete`.
6. Scroll through once to trigger lazy content, then go back to the top.
7. Mask what cannot be fixed: maps, ads, live prices.

Then take the same screenshot twice without changes. If those two differ, fix that first; otherwise every later result is noise.

## What to capture

Each page **type** once, not each page: list, detail, form with errors, empty state, dialog open, dark theme. Widths 360, 768 and 1440. About 20 to 40 pictures is a set people actually look at.

## Compare

Playwright: `await expect(page).toHaveScreenshot({ maxDiffPixelRatio: 0.001 })`. A percentage of the page hides a missing icon, so also capture important components alone.

Sort results:

| Kind | Action |
| --- | --- |
| Expected change | approve, mention it in the pull request |
| Same shift everywhere | one cause: line height, font, scrollbar |
| Single spot | probably a real bug |
| Fuzzy edges on text | capture settings, not your code |

## For a refactor

Capture on the old commit, switch branch, capture again. Zero difference is a strong statement about a risky change and worth writing in the description.

## Limits

It does not see hover, keyboard focus, sound, wrong words or slow loading. A page can match exactly and be broken when clicked.

## Check

Change one margin by 2 px on purpose and confirm that it is reported.
