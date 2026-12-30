---
name: browser-storage-safe
description: "Store drafts, carts, settings and offline data in the browser without crashes, corrupted data, broken updates or leaked secrets. Use when working with localStorage or IndexedDB, when a site crashes only for returning visitors, or when planning offline support."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: frontend
---

# Safe browser storage

Stored data is a message from an older version of your own app. Read it with suspicion.

## Which store

| Need | Use |
| --- | --- |
| A few small values, needed before first paint | `localStorage` |
| Only for this tab | `sessionStorage` |
| Lists, files, more than about 1 MB | IndexedDB |
| Files for offline use | Cache Storage through a service worker |
| A sign-in session | an `HttpOnly` cookie, not any of the above |

Any script on the page can read the first four, so no tokens, card data or health notes.

## Wrapper

```ts
export function load<T>(key: string, version: number, fallback: T, check: (v: unknown) => v is T): T {
  try {
    const raw = JSON.parse(localStorage.getItem(key) ?? "null");
    return raw?.v === version && check(raw.d) ? raw.d : fallback;
  } catch { return fallback; }
}
export function save(key: string, version: number, d: unknown) {
  try { localStorage.setItem(key, JSON.stringify({ v: version, d })); return true; } catch { return false; }
}
```
It covers the four common crashes: storage blocked, quota full, broken JSON, and an old shape.

## Changing the shape

Bump the version. For data people would miss (drafts, bag), write a step that converts 1 to 2 and keep it for a year. For the rest, fall back.

## With server rendering

The server has no storage. Render the default, then read in an effect. Show nothing that depends on it until it is ready, for example the number on the bag. For the theme, use a small inline script in the head.

## Several tabs

Listen for `storage` events and merge, so an old tab does not overwrite a new bag. Write on change, not on page close; phones kill pages without warning.

## Limits to know

- Safari deletes script-written data after 7 days without a visit in some conditions. Treat it as a cache, not an archive, and call `navigator.storage.persist()` when it matters.
- Private windows forget everything on closing.
- On shared computers, offer "Clear my data on this device".

## Check

Put `{{{` into the key by hand, fill the quota, block storage in the settings, open the previous version and then the new one in the same profile.
