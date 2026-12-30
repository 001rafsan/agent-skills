---
name: small-screen-navigation
description: "Plan and build navigation for phones, choosing between a bottom bar, menu sheet or tabs, with reachable targets and a clear sense of place. Use when a site's mobile menu hides everything, when an app has too many sections, or when designing mobile first."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-components
---

# Small-screen navigation

## Choose by number of real destinations

| Destinations used weekly | Pattern |
| --- | --- |
| 2 to 5 | bottom bar with labels |
| 5 to 10 with clear groups | bottom bar of 4 plus "More" |
| mostly reading, few visits | top bar with a menu sheet, and the main action left visible |
| one deep catalogue | search first, categories second |

A menu button hides everything equally. Whatever earns money or gets used daily stays outside it.

## Bottom bar

- Three to five items, icon and word. Icons alone lose people.
- Height 56 px plus `env(safe-area-inset-bottom)`. Targets fill the full height and an equal share of the width.
- Current item: filled icon and stronger text, not colour alone. Mark it with `aria-current="page"`.
- Tapping the current item scrolls to the top, then goes to the root of that section.
- Each section remembers its scroll position and depth.
- Hide it while the keyboard is open and inside focused flows such as checkout.

## Menu sheet

1. Full height, large text, at most eight first-level links in the order of real use.
2. Sub-levels slide in with a back button, or open in place. Do not nest deeper than two.
3. Put contact, language and account at the bottom, near the thumb.
4. Lock the page behind, focus the first link, close on Back.

## Header

Shrink on scroll down, return on scroll up, and only after 8 px of movement so it does not flicker. Keep the page heading from hiding beneath it: `scroll-margin-top` on every anchor target.

## Sense of place

The page title matches the words of the link that led there. Two levels deep, show a back link that names the parent, "‹ Hotels", rather than a full breadcrumb.

## Check

Reach every main item with one thumb on a large phone. Open it with the text size at 130%. Turn the phone sideways: the bar must not eat a third of the height.
