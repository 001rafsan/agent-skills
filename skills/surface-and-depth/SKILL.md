---
name: surface-and-depth
description: "Decide when to use shadows, borders, blur and layers so an interface has believable depth without looking muddy. Use when cards blur into the page, when shadows look dirty, when adding glass effects, or when choosing elevation levels."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-foundations
---

# Surface and depth

Depth answers one question: what is on top of what? If an element does not float, it does not need a shadow.

## Pick one tool per surface

| Situation | Tool |
| --- | --- |
| Card resting on a page | a small change of background, or a 1 px border |
| Menu, tooltip, drag preview | shadow |
| Dialog, sheet | shadow and a dimmed page |
| Bar over scrolling content | blur with a tinted, mostly opaque background |

Border and shadow and tint together on one card is noise.

## Shadows that look real

Light comes from one place, so the direction never changes. Use two layers: a tight one for contact, a wide one for distance. Tint them with the page hue instead of black.

```css
:root {
  --lift-1: 0 1px 2px rgb(20 20 50 / .08), 0 2px 6px rgb(20 20 50 / .05);
  --lift-2: 0 2px 4px rgb(20 20 50 / .07), 0 12px 28px -6px rgb(20 20 50 / .16);
  --lift-3: 0 4px 8px rgb(20 20 50 / .08), 0 32px 64px -12px rgb(20 20 50 / .28);
}
```

Three levels are enough. When an element rises on hover, move it 2 to 4 px and step up one level; do both or neither.

## Glass

- Only over something worth seeing through. Blur on a flat colour is wasted work.
- Keep the background at least 65% opaque and test text contrast over the busiest content that can scroll behind it.
- `backdrop-filter` repaints whenever something behind it moves. One or two per screen, never on every card in a list.
- Provide a solid fallback: `@supports not (backdrop-filter: blur(1px)) { … }`, and the same for `prefers-reduced-transparency`.

## Dark themes

Shadows vanish on dark pages. Raise a surface by making it lighter (2 to 4 points of lightness per level) and adding a faint top border, `rgb(255 255 255 / .06)`.

## Check

Desaturate a screenshot. The order from front to back must still be obvious.
