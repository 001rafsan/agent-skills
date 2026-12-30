---
name: command-palette-build
description: "Add a Ctrl+K command palette with good ranking, sensible defaults and full keyboard and screen reader support. Use when an app has many pages or actions, when power users ask for shortcuts, or when improving an existing palette."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-components
---

# Command palette

A palette is worth building once there are more than about 20 places or actions. It is a shortcut, not the only route: everything in it must also exist in the interface.

## Contents

1. **Before typing:** the last 3 to 5 things used, then actions for the current page ("Archive this order").
2. **While typing:** pages, actions, then records. Group them, at most five per group, best group first.
3. **Actions start with a verb** and carry their shortcut at the right edge.

Store entries as `{ id, title, words, group, run, when }`. `words` holds synonyms ("dark, night, theme"); `when` hides entries that make no sense now.

## Ranking

Score by the first that applies: title starts with the query, a word starts with it, initials match ("no" finds New Order), letters appear in order. Add a small bonus for how often and how recently it was used, never large enough to beat an exact match. The same query must give the same first result each time; muscle memory depends on it.

## Behaviour

- Opens in one frame. Load records after opening, not before.
- Ctrl+K and Cmd+K, plus a visible button showing the shortcut. Do not take over `/` or Ctrl+K inside a rich text editor.
- Enter runs, Ctrl+Enter opens in a new tab, Backspace on an empty input returns from a sub-list, Escape closes.
- Two-step actions ("Move to…") replace the list and show the chosen action as a chip in the input.
- Destructive actions still go through their normal confirmation or undo.

## Markup

`<dialog>` with an input `role="combobox"`, a `role="listbox"`, options with `role="option"`, and `aria-activedescendant` following the arrow keys. Announce the number of results politely after typing stops.

## Measure

How often it opens, how often it closes without running anything, and what was typed then. That last list tells you which synonyms and features are missing.
