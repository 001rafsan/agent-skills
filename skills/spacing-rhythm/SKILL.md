---
name: spacing-rhythm
description: "Replace scattered margins and paddings with one spacing scale and clear rules for what sits close and what sits apart. Use when a layout feels crowded, uneven or \"off\" but nobody can say why, or when cleaning up spacing in an existing project."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-foundations
---

# Spacing rhythm

Most layouts that feel amateur have the right parts at the wrong distances. The rule behind good spacing: **inside is smaller than between, between is smaller than around.**

## The scale

4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px. Early steps are close because small gaps are easy to compare; later ones jump so the difference stays visible.

## Steps

1. **Collect values.** Search for `margin`, `padding`, `gap` and utility classes. Every 13, 18 and 22 is a guess someone made once.
2. **Mark relations on a screenshot.** For each neighbouring pair ask: same thing, same group, or different group? Same thing 4 to 8, same group 12 to 24, different group 32 to 64, different section 64 to 128.
3. **Check label distance first.** A heading must sit nearer to its own text than to the text above. A form label must sit nearer to its own field. This one fix often solves "it feels messy".
4. **Give spacing to the parent.** Use `gap` on the container, not margins on the children. Components should carry no outer margin, so they can be placed anywhere.
5. **Make sections fluid.** `padding-block: clamp(3.5rem, 8vw, 8rem)`. Everything inside a component stays fixed.

## Optical corrections

- Text in a button needs less padding above than below in most fonts, because of the descender space. Nudge by 1 px and look, do not calculate.
- An icon at the start of a button wants 2 to 4 px less padding on its side.
- Large headings carry built-in space on the left. Pull them by about -0.04em so they line up with the paragraph.
- Nested corners: inner radius = outer radius minus the padding between them.

## Done when

The distinct values from step 1 fit the scale, and a blurred screenshot (10 px blur) still shows which parts belong together.
