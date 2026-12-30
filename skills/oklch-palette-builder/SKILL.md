---
name: oklch-palette-builder
description: "Turn one brand colour into a full set of ramps, neutrals and semantic colours using OKLCH, with contrast built in. Use when starting a colour system, when hand-picked shades look uneven, or when someone has a logo colour and needs a palette for a whole interface."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-foundations
---

# OKLCH palette builder

OKLCH separates lightness, chroma and hue the way eyes do, so equal steps look equal. In HSL a "50% lightness" yellow and blue are nowhere near each other.

## Steps

1. **Anchor.** Convert the brand colour. Note its lightness: that decides which step it lands on. Do not force it to be step 500.
2. **Generate.** `node scripts/palette.mjs "#6d28d9" --name brand` prints an 11-step ramp (50 to 950), each with its contrast against white and against near-black.
3. **Taper chroma at both ends.** Full chroma at 95% lightness turns pastel into neon, and at 20% it falls outside sRGB. The script does this and clamps to the gamut.
4. **Tint the neutrals.** Take the brand hue with chroma 0.005 to 0.015. Pure grey beside a strong brand colour looks dirty.
5. **Add only the semantic colours you will use.** Success near hue 150, warning near 75, danger near 25, information near 240. Match their lightness to the brand step they sit beside, so no badge shouts louder than another.
6. **Name by job.** `--surface`, `--ink`, `--ink-muted`, `--line`, `--action`, `--action-ink`. Components read these, never `brand-600`.

## Choosing steps

| Job | Step that usually works |
| --- | --- |
| Page tint | 50 |
| Hover on a light surface | 100 |
| Border | 200 |
| Button behind white text | the first step at 4.5 : 1 or better |
| Coloured text on white | the same step or one darker |
| Dark section background | 900 or 950 |

## Limits

- One brand hue, one accent, one neutral. A third accent needs a reason written down.
- Around 60% neutral, 30% tint or surface, 10% strong colour. If everything is purple, nothing is.
- Check pairs with a colour-blindness simulator. Red and green of equal lightness merge, so give them different lightness as well as different hue.
