---
name: design-token-extraction
description: "Pull colours, sizes, radii and shadows out of an existing codebase into a small set of named tokens, then migrate to them safely. Use when a project has dozens of near-identical values, before a redesign, or when several apps should share one look."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-foundations
---

# Design token extraction

Tokens are a naming exercise. The values already exist in the code; the work is deciding which ones are the same thing.

## Steps

1. **Measure.** Count distinct values per property. A typical result is 40 greys, 14 radii and 23 font sizes.
2. **Cluster.** Group colours that differ by less than about 2% lightness and 3 degrees of hue. Nobody chose those differences.
3. **Write two layers only.**
   - Raw: `--violet-600: oklch(0.49 0.24 293)`. What it is.
   - Job: `--action: var(--violet-600)`. What it is for.

   Components read job names. Add a third, per-component layer only when two brands truly need different buttons.
4. **Name by purpose, not looks.** `--ink-muted`, not `--grey-text`; `--danger`, not `--red`. A name that would be wrong after a rebrand is a wrong name.
5. **Migrate by property, not by page.** All radii first, then shadows, then colours. Each step is one reviewable change with a before-and-after screenshot of the main screens.
6. **Close the door.** Add a lint rule that rejects raw hex values and arbitrary pixel values outside the token file. Without it the mess returns within a month.

## Where the token lives

| Consumers | Put the source in |
| --- | --- |
| One web app | CSS custom properties |
| Web and native | a JSON file, generated into CSS, Kotlin and Swift |
| Designers and code | the JSON file, synced to the design tool, with code as the owner |

## Judgement calls

- Used once: leave it in place. A token with one use is only indirection.
- Two values that look the same today but change for different reasons (card radius and input radius): keep two names pointing to one raw value.
- 30 to 60 job tokens cover most products. Past 100, people stop looking and hard-code again.
