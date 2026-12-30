---
name: image-weight-budget
description: "Find oversized images in a website, set a weight limit per use, and serve the right size and format without layout jumps. Use when a page is slow, when a site has many photos, or before launching anything image-heavy."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: frontend
---

# Image weight budget

Images are often a large part of a page's weight, and much of that is pixels nobody sees.

## Measure

`node scripts/weigh.mjs public --max 200` lists the images over the limit with their dimensions, and totals by folder and format. Then open the page and compare the natural size with the displayed size:

```js
[...document.images].filter((i) => i.naturalWidth > i.clientWidth * devicePixelRatio * 1.5).map((i) => [i.currentSrc, i.naturalWidth, i.clientWidth]);
```

## Budget

| Use | Limit |
| --- | --- |
| Full-width hero, phone | 120 KB |
| Full-width hero, desktop | 250 KB |
| Card picture | 40 KB |
| Small thumbnail | 10 KB |
| All images before scrolling | 400 KB |

## Fix

1. **Resize** to the largest displayed width times 2, no more. Then make sizes at about 480, 960, 1600 and 2400.
2. **Format:** AVIF or WebP for photos, SVG for logos and icons, PNG only for screenshots with sharp text or for transparency that WebP handles badly.
3. **Quality** 75 to 80 for WebP, 50 to 60 for AVIF. Judge on a phone at arm's length, not zoomed in at 300%.
4. **Tell the browser the size in the layout:**
```html
<img src="p-960.webp" srcset="p-480.webp 480w, p-960.webp 960w, p-1600.webp 1600w"
     sizes="(min-width: 900px) 33vw, 100vw" width="960" height="640" alt="…" loading="lazy" decoding="async">
```
A wrong `sizes` is the most common mistake; without it the browser assumes the full screen width.
5. **First screen:** no `loading="lazy"`, `fetchpriority="high"` on the main one.
6. **Placeholder:** the average colour as background costs nothing and is calm. A blurred preview under 300 bytes is the next step.
7. **Animated GIF** becomes a muted looping video, often a tenth of the size.

## Keep it fixed

Run the script in CI with `--fail`. Uploads by editors go through an image service or a resize step, because a budget that depends on people remembering does not hold.

## Check

Reload on a phone profile with the cache off: total image weight, LCP time, and layout shift of zero.
