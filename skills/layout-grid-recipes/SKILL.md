---
name: layout-grid-recipes
description: "Choose the right CSS layout for a page or component, from auto-fitting cards to full-bleed editorial pages, using grid, subgrid and container queries. Use when building a new layout, when a grid breaks at in-between widths, or when there are too many breakpoints."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-foundations
---

# Layout grid recipes

Start from the content, not from twelve columns. Ask what the items do when space runs out: wrap, shrink, scroll or stack.

## Recipes

**Cards that wrap by themselves**
```css
.cards { display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr)); }
```
`min(100%, …)` stops overflow on narrow phones. `auto-fill` keeps the last row aligned; `auto-fit` stretches it.

**Text column with full-width moments**
```css
.page { display: grid; grid-template-columns: [full-start] minmax(1rem, 1fr) [text-start] minmax(0, 65ch) [text-end] minmax(1rem, 1fr) [full-end]; }
.page > * { grid-column: text; }
.page > .wide { grid-column: full; }
```

**Cards whose titles, text and buttons line up across the row**
```css
.card { display: grid; grid-row: span 3; grid-template-rows: subgrid; }
```

**Sidebar that drops under the content when squeezed**
```css
.split { display: flex; flex-wrap: wrap; gap: 2rem; }
.side { flex: 1 1 16rem; } .main { flex: 999 1 60%; }
```

**A component that adapts to its slot, not the screen**
```css
.slot { container-type: inline-size; }
@container (min-width: 28rem) { .card { grid-template-columns: 8rem 1fr; } }
```

## Rules

- Write `minmax(0, 1fr)` rather than `1fr` when a column holds long words, tables or code. Plain `1fr` refuses to shrink below its content.
- Use container queries for components and media queries for page structure.
- DOM order must match reading order. `order` and grid placement move pixels, not the keyboard or the screen reader.
- An uneven grid needs one clear leader: a cell at least twice the area of the others. Tiles of nearly equal size look like a mistake.

## Check

Drag the window slowly from 320 to 1600 px. Problems hide between the standard widths. Then test with one item, two items, and a title three times longer than the design had.
