---
name: keyboard-only-pass
description: "Test and repair an interface so everything works without a mouse, with visible focus, logical order and correct key behaviour. Use before launch, after adding custom widgets, or when someone reports they cannot reach or see where they are."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: quality
---

# Keyboard-only pass

Unplug the mouse. Do the three main tasks. Note every moment you are lost, stuck or cannot see where you are.

## Go through

1. **First Tab** shows a "Skip to content" link, and it works.
2. **Every press** has a clearly visible focus mark, at least 2 px thick and 3 : 1 against its surroundings. Search the CSS for `outline: none`.
3. **Order** follows reading order. A jump usually means that CSS moved something, or a positive `tabindex` exists; remove it.
4. **Nothing hidden takes focus:** closed menus, off-screen slides. Use `inert` or `hidden`.
5. **No trap** except inside an open dialog.
6. **Focus is not covered** by a sticky header: `scroll-padding-top`.

## Expected keys

| Widget | Keys |
| --- | --- |
| Button | Enter and Space |
| Link | Enter |
| Menu | arrows, Home, End, letters, Escape closes and returns focus |
| Tabs | one Tab stop, arrows move between tabs |
| Dialog | Tab stays inside, Escape closes |
| Slider | arrows by step, Page keys by a larger step |
| Drag and drop | another way: "Move up", "Move to…" |

## Repair

- Clickable `<div>`: replace with `<button>`. Adding `role`, `tabindex` and key handlers by hand takes ten lines and is usually incomplete.
- Looks: `:focus-visible` shows the ring for keyboards without bothering mouse users.
- Groups of many items (toolbar, grid): one Tab stop, arrows inside. The current one has `tabindex="0"`, the others `-1`.
- After deleting an item, move focus to the next one, or to the heading if the list is empty. Focus must never fall back to the top of the page.
- After a page change in a single-page app, focus the new heading (`tabindex="-1"`).

## Shortcuts

Single-letter shortcuts need a way to turn them off, and must not fire while typing. Do not take over browser keys.

## Report

List by task: what you tried, where it failed, how bad it is (blocked, confusing, ugly), and the element. "Cannot choose a delivery time" is useful; "tabindex issue on line 240" alone is not.
