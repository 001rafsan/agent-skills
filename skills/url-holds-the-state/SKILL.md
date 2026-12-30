---
name: url-holds-the-state
description: "Keep filters, tabs, search, selected items and open dialogs in the address so reload, Back, sharing and bookmarks work. Use when a list forgets its filters, when Back leaves the app unexpectedly, or when deciding where a piece of state belongs."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: frontend
---

# URL holds the state

Test: if someone copies the address and sends it to a colleague, what should that person see? That is the state that belongs in the URL.

## Where state belongs

| State | Place |
| --- | --- |
| Page, tab, filters, sort, search text, selected record, map position | URL |
| Open menu, hover, half-typed text | component |
| Theme, density, last used tab | local storage |
| Bag, drafts | local storage, then account |
| Data from the server | query cache, never copied into state |

Path for *what* it is (`/orders/204`), query for *how* it is shown (`?tab=notes&sort=newest`).

## push or replace?

- **push** when the person would expect Back to undo it: opening a record, a tab, a dialog on a phone.
- **replace** for continuous changes: typing, dragging a slider, moving a map. Update after 250 ms of quiet.

## Reading safely

The query is user input. Parse it in one place, with defaults and limits:

```ts
const sorts = ["newest", "cheapest"] as const;
export function read(q: URLSearchParams) {
  const page = Math.max(1, Math.min(500, Number(q.get("page")) || 1));
  const sort = sorts.find((s) => s === q.get("sort")) ?? "newest";
  return { page, sort, colours: (q.get("colour") ?? "").split(",").filter(Boolean).slice(0, 10) };
}
```
Write in the same place, leave out defaults, and keep a fixed order of keys, so the same view always has the same address.

## Details

- Changing a filter resets the page number.
- Unknown keys (`utm_source`) are kept, not wiped.
- Never put tokens, phone numbers or emails in an address; it ends up in logs and in the Referer header.
- Old addresses keep working. If a parameter is renamed, read both.
- Restore scroll on Back, but not on a new visit.

## Check

Set three filters, open a record, press Back: same list, same position. Reload: same. Open the link in a private window: same. Change `page=2` to `page=abc`: page 1, no crash.
