---
name: product-page-details
description: "Design an online shop's product page that answers buying questions in the right order, with correct variants, stock, delivery and reviews. Use when building or improving e-commerce product pages, or when people view products but do not add them to the bag."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: pages
---

# Product page details

The person cannot touch the thing. The page has to replace the shop assistant.

## Order on a phone

1. Photo that fills the width, swipeable, showing how many there are.
2. Name as people say it, then the one fact that matters most ("Fits a 13-inch laptop").
3. Price, with the unit price where it helps (৳1.20 per tablet).
4. Options, then the button.
5. When it arrives and what it costs, for their area.
6. Three to five facts that decide the purchase.
7. Details, size guide, returns, reviews, alternatives.

On desktop, photos on the left; items 2 to 6 stay in view on the right.

## Photos

Front, back, detail of the material, in use, next to something of known size, and what is in the box. The first photo in a list must look the same as the first photo here.

## Options

- Buttons, not a dropdown, when there are ten or fewer.
- Show sold-out options crossed out, still selectable, with "tell me when it is back".
- Choosing an option updates photo, price, stock and the address, so the link can be shared.
- Do not preselect a size. Do preselect a colour, the one shown.

## The button

Always enabled. If a size is missing, open the size choice instead of showing an error. After adding: change the button text, update the bag, keep the person on the page. On phones, a bar at the bottom appears once the main button scrolls away.

## Truth

- "Only 2 left" only when it is so.
- Old price only if it was really charged recently.
- Reviews: show the spread of stars and the low ones as well; mark verified buyers. Never write reviews yourself.
- Missing information gets said: "Weight not given by the maker".

## Machine-readable

`Product` structured data with price, currency, availability and rating, matching the visible page exactly.

## Check

Ask five people to buy a specific variant for delivery to a specific town. Note every question they say aloud. Each one is a missing line.
