---
name: font-loading-no-jump
description: "Load web fonts fast, avoid invisible text and layout shift, and handle scripts such as Bangla properly. Use when text flashes or moves while loading, when fonts weigh too much, or when setting up typography for a new site."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: frontend
---

# Font loading without jumps

## Decide the least you need

Two families at most. One variable file replaces four or more static weights. Set body text in a system font if the brand allows; it is free and instant.

## Steps

1. **Host the files yourself.** Separate connections to a font service cost time, and shared caching between sites no longer exists.
2. **Subset.** WOFF2 only, Latin and Bangla as separate files with `unicode-range`, so a page without Bangla never downloads it:
```css
@font-face { font-family: "Text"; src: url("bangla.woff2") format("woff2"); unicode-range: U+0951-0952, U+0964-0965, U+0980-09FE, U+200C-200D, U+25CC; font-display: swap; }
```
Do not cut single letters out of Bangla fonts; joined forms depend on tables that a careless subset removes.
3. **Preload one file,** the one used in the first screen: `<link rel="preload" as="font" type="font/woff2" crossorigin>`. `crossorigin` is needed even on your own domain. Preloading three fonts delays everything else.
4. **Match the fallback,** so nothing moves on swap:
```css
@font-face { font-family: "Text Fallback"; src: local("Arial"); size-adjust: 104%; ascent-override: 92%; descent-override: 24%; line-gap-override: 0%; }
body { font-family: "Text", "Text Fallback", sans-serif; }
```
Take the numbers from the font's own metrics, by a tool or by overlaying both until line breaks agree.
5. **Choose `font-display`:** `swap` for headings and brand type, `optional` for body text if it must never move.
6. **Cache forever:** hashed name and `Cache-Control: public, max-age=31536000, immutable`.

## Also check

- Bold and italic exist, or the browser fakes them (`font-synthesis: none` shows where).
- Numbers in tables: `tabular-nums` is supported by the font.
- Currency signs such as ৳ and ₹ are included, otherwise they appear in another font.
- Canvas and WebGL text must wait for `document.fonts.load("600 40px Text")`.

## Check

Slow 3G with an empty cache and a filmstrip: text visible at the first paint, no line breaks change on swap, layout shift under 0.02, fonts below 100 KB in total.
