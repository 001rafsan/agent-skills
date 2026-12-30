---
name: dark-theme-pass
description: "Add or repair a dark theme so it is comfortable, readable and free of flashes, rather than an inverted light theme. Use when adding dark mode, when a dark theme looks harsh or muddy, or when the page flashes white on load."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-foundations
---

# Dark theme pass

A dark theme is a second design with the same structure. Inverting colours gives glowing text, invisible shadows and photos that burn.

## Steps

1. **Make components read job names** (`--surface`, `--ink`, `--line`), not colours. Without this the rest is find and replace.
2. **Set the surfaces.** Page about 14 to 18% lightness, card 3 to 4 points lighter, menu lighter again. Avoid pure black: scrolling text smears on OLED and edges look cut out.
3. **Soften the text.** Main text around 90 to 93% lightness, secondary around 70%. Pure white on near-black shimmers for people with astigmatism.
4. **Re-pick the accents.** Lighter and a little less saturated than in the light theme. A button that carried white text may now need dark text; measure it.
5. **Swap shadows for light edges.** `border-top: 1px solid rgb(255 255 255 / .07)`.
6. **Handle images.** Photos at `filter: brightness(.9)`; logos with dark strokes need their own version; transparent PNGs drawn for white pages need a plate behind them.
7. **Tell the browser.** `color-scheme: light dark` fixes scrollbars, date pickers and autofill.

## No flash on load

Set the theme before the first paint, with a tiny inline script in `<head>`:

```html
<script>
  const t = localStorage.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.dataset.theme = t;
</script>
```

In React, add `suppressHydrationWarning` to `<html>`, because the server cannot know this value.

## The switch

Offer three choices: light, dark, same as device. Follow the device live until the user picks one, then remember the pick.

## Places people forget

Empty states, charts, code blocks, embedded maps, email previews, toasts, skeletons, the focus ring, text selection, the favicon, and `<meta name="theme-color">`.
