---
name: contrast-audit
description: "Check every text and background pair in an interface against WCAG 2.2 contrast ratios and repair the failures without changing the hue. Use when text looks faint, before a launch, after a palette change, or when someone asks whether colours are accessible."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-foundations
---

# Contrast audit

## Which ratio applies

| Element | Needs |
| --- | --- |
| Text under 24 px, or under 18.7 px when bold | 4.5 : 1 |
| Larger text | 3 : 1 |
| Icons that carry meaning, input borders, focus rings, chart marks | 3 : 1 |
| Placeholder text | 4.5 : 1, it is text |
| Disabled controls, pure decoration, logos | exempt |

## Steps

1. **Collect pairs, not colours.** A grey is fine on white and fails on a tinted card. List text on: page, card, hover state, selected row, coloured button, photo, and each of those in the dark theme.
2. **Measure.** `node scripts/contrast.mjs "#767676/#ffffff" "#9ca3af/#f8fafc"`. For each failing pair it suggests the closest colour that passes, changing lightness only.
3. **Text on photos and gradients.** Measure against the worst spot: the lightest pixel under white text, the darkest under black text. If that spot fails, add a scrim (`linear-gradient(transparent, rgb(0 0 0 / .65))`) under the text rather than a text shadow.
4. **Text with opacity.** Work out the blended colour first. `white / 60%` on navy is a different colour from `white / 60%` on teal.
5. **Fix the token, not the instance.** If `--muted` fails, change `--muted` once and re-run every pair that uses it.

## Watch for

- Links inside a paragraph told apart only by colour: underline them, or give 3 : 1 against the surrounding text as well.
- A focus ring that passes on white and disappears on the brand button. Use a two-colour ring: `outline: 2px solid #fff; box-shadow: 0 0 0 4px #000`.
- Passing by a hair (4.51) with a thin font. Below weight 400 aim for 6 : 1.

## Report

Table of pair, where it is used, ratio now, ratio needed, new value. State what was not measured, such as text on user photos.
