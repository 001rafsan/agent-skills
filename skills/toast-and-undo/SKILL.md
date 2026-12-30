---
name: toast-and-undo
description: "Replace confirmation pop-ups with instant actions and a reliable undo, and write short messages people have time to read. Use when an app asks \"are you sure?\" too often, when toasts vanish too fast, or when deletes need a safety net."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-components
---

# Toasts and undo

Asking first interrupts everyone to protect the few. Undo protects the few and interrupts nobody.

## Which one

| Action | Do |
| --- | --- |
| Reversible: archive, remove from list, mark as done | act at once, toast with Undo |
| Hard to reverse, only affects them | act after a delay (5 to 10 s) and allow undo during it |
| Permanent or affects other people: delete account, send money | confirm in a dialog that names the thing |

## Making undo real

1. **Hide now, delete later.** Remove it from the screen, set `deletedAt` in the database, clean up after 30 days. Undo clears the field.
2. If the server cannot do that, hold the request until the toast closes, and send it with `navigator.sendBeacon` if the page is being closed.
3. Restore the exact position, selection and scroll, not just the data.
4. Several deletes in a row become one toast: "4 photos deleted. Undo".

## The toast

- One line, past tense, names the thing: "Invoice 204 archived".
- Stay for 5 s, or 1 s per three words, whichever is longer. With a button inside: at least 8 s. Pause on hover, on focus and while the tab is hidden.
- One at a time. New replaces old; merge repeats.
- Bottom centre on phones above the navigation bar, bottom left or right on desktop. Never over the button that triggered it.
- `role="status"` for good news, `role="alert"` for failures. Put the container in the page before the message arrives, or screen readers will miss it.
- Offer the same undo with Ctrl+Z when the list has focus.

## Not a toast

Errors that need action belong next to the problem and stay until solved. Anything the person must read later belongs in a list they can return to.

## Check

Delete, then undo after a page change. Delete two quickly. Undo with the connection off. Reach the Undo button by keyboard before it disappears.
