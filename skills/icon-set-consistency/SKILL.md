---
name: icon-set-consistency
description: "Make every icon in a product look like it came from one hand, with matching stroke, size, alignment and accessible names. Use when icons were mixed from several libraries, when they look heavier or lighter than the text beside them, or when icon-only buttons need labels."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-foundations
---

# Icon set consistency

## Steps

1. **Inventory.** List every icon, its source and where it appears. The same meaning drawn two ways (gear and sliders for "settings") is the first thing to fix.
2. **Choose one library** and take everything from it. For a missing icon, draw it on the same grid; do not borrow one from another set.
3. **Match weight to text.** Stroke should look like the stem of the letters next to it. On a 24 px grid: 1.5 px beside regular text, 1.75 to 2 px beside medium or bold.
4. **Hold the stroke steady across sizes.** A 24 px icon with a 2 px stroke scaled to 16 px has a 1.33 px stroke. Set stroke width per size, or use `vector-effect: non-scaling-stroke`.
5. **Fix the sizes:** 16 in dense rows, 20 in buttons and menus, 24 alone in a toolbar. Nothing in between.
6. **Align by eye.** Triangles, arrows and tick marks have their weight off centre. Move a play triangle about 1/12 of its width to the right.

## Next to text

```css
.with-icon { display: inline-flex; align-items: center; gap: .5em; }
.with-icon svg { width: 1.25em; height: 1.25em; flex: none; }
```
`em` keeps the pair together when the text size changes. `flex: none` stops long labels from squashing the icon.

## Names

- Icon beside a visible label: `aria-hidden="true"`.
- Icon-only button: `aria-label` on the **button**, describing the action ("Delete photo"), not the picture ("Bin").
- Give icon-only buttons a tooltip too, and a touch area of at least 44 px even when the icon is 20 px.
- Only a few icons are understood without words: search, close, play, back, menu. Everything else needs a label.

## Shipping

Import icons one by one so unused ones are dropped from the bundle. For more than about 40 on one page, use a single SVG sprite with `<use>`.
