---
name: dialog-and-sheet
description: "Decide whether something should be a dialog at all, then build it with correct focus, scrolling, closing and back-button behaviour on desktop and phones. Use when adding a modal, drawer, bottom sheet or confirmation, or when one traps users or scrolls badly."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-components
---

# Dialogs and bottom sheets

## Should it exist?

| Need | Better than a dialog |
| --- | --- |
| Confirm a reversible action | do it, then offer undo |
| Show details | expand in place, or a page with its own link |
| A long form | a page |
| News nobody asked for | a quiet banner |

Keep dialogs for short, focused decisions that block the task: choosing, confirming something permanent, a quick edit.

## Build on the platform

```html
<dialog aria-labelledby="t"><h2 id="t">Delete 3 photos?</h2> … </dialog>
```
`showModal()` gives you the top layer, Escape, an inert page behind and focus return for free. Add what is missing:

- **First focus:** the first input. For a destructive question, the safe button.
- **Backdrop click** closes only if nothing has been typed.
- **Scroll:** `overscroll-behavior: contain` on the body of the dialog, `overflow: hidden` on the page, and `scrollbar-gutter: stable` so the page does not jump.
- **Height:** `max-height: min(85dvh, 44rem)`. Title and buttons stay, the middle scrolls. `dvh` follows the phone's address bar.

## Bottom sheet on phones

1. Slides up, rounded top corners, and a handle if it can be dragged.
2. Drag only from the handle or when the content is scrolled to the top; otherwise dragging fights scrolling.
3. Close when released past 40% or flicked faster than about 0.5 px per ms, otherwise spring back.
4. Keep the main button above the keyboard and the home bar: `padding-bottom: max(1rem, env(safe-area-inset-bottom))`.

## Back button

On a phone, Back must close the sheet, not leave the page. Push a history entry on open and close on `popstate`. When it is closed by its own button, go back once so no dead entry remains.

## Wording

Title is the question with the object in it. Buttons repeat the verb: "Delete 3 photos" and "Keep them". Never "Yes" and "No", never "Are you sure?" alone.

## Check

Tab stays inside, Escape works, focus returns to the opener, 200% zoom still shows the buttons, and opening a select inside it does not close it.
