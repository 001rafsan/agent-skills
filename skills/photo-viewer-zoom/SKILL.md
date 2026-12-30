---
name: photo-viewer-zoom
description: "Build a gallery viewer that opens from the thumbnail, supports pinch, pan and swipe, and closes naturally on phones and desktop. Use when a product, travel or portfolio page needs large photos, or when an existing lightbox feels clumsy."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-components
---

# Photo viewer with zoom

## Behaviour people expect

| Gesture | Result |
| --- | --- |
| Tap thumbnail | the photo grows out of its place |
| Swipe sideways | next or previous, with a hint of resistance at the ends |
| Pinch, or double tap | zoom towards the fingers, not the centre |
| Drag when zoomed | pan, stopping at the edges |
| Drag down when not zoomed | the photo follows, the background fades, release closes |
| Arrow keys, Escape | move, close |

## Opening from the thumbnail

1. Read the thumbnail's rectangle and the target rectangle.
2. Show the large image at the target size, transformed back to the thumbnail's place.
3. Animate the transform to none in 280 to 350 ms with `cubic-bezier(.2,.8,.2,1)`. Animate only `transform` and `opacity`.
4. Use the thumbnail itself as the placeholder until the large file has decoded: `await img.decode()`, then swap.
5. On close, run it backwards to the thumbnail of the photo now shown. If it is off screen, scroll it into view first or simply fade.

## Zoom towards a point

Keep `scale`, `x`, `y`. When the scale changes from `s0` to `s1` around point `p` (measured from the image centre):

```js
x = p.x - (p.x - x) * (s1 / s0);
y = p.y - (p.y - y) * (s1 / s0);
```
Then clamp `x` and `y` so no gap appears at the edges. Limit the scale to the point where one image pixel equals one screen pixel.

## Loading

Load the current photo and one on each side. Give the large image `srcset` so phones do not download the 4K file. Keep width and height in the data, so the frame has its shape before the file arrives.

## Details

- `touch-action: none` on the stage, only while open.
- Use pointer events for mouse, pen and finger alike. Decide between swipe and close after 8 px of movement, then stick with it.
- The viewer is a dialog: focus moves in, returns on close, Back closes it.
- Each photo keeps its `alt`. Announce "Photo 3 of 9" in a polite live region.
