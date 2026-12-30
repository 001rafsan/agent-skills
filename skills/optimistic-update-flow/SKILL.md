---
name: optimistic-update-flow
description: "Make actions feel instant by updating the screen before the server answers, with safe rollback, ordering and retries. Use when likes, edits, drag and drop or chat feel slow, or when optimistic updates flicker or show wrong data."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: frontend
---

# Optimistic update flow

## When it is right

Use it when the action nearly always succeeds, the result is predictable, and a rollback would not harm anyone. Do not use it for payments, bookings of the last seat, or anything someone acts on immediately after seeing "done".

## The flow

1. **Remember** the current value.
2. **Stop** running refetches of the same data, or an old answer will overwrite your change.
3. **Apply** the change locally, marked as pending.
4. **Send** it with a unique request id.
5. **Success:** replace with the server's version, which may differ (rounded price, trimmed text).
6. **Failure:** restore, say what happened, offer to try again. Keep what the person typed.
7. **Settle:** refetch once when no other change is waiting.

```js
const mutate = async (id, patch) => {
  const before = store.get(id); store.set(id, { ...before, ...patch, pending: true });
  try { store.set(id, await api.patch(id, patch, { key: crypto.randomUUID() })); }
  catch (e) { store.set(id, before); toast(`Could not save "${before.name}".`, { retry: () => mutate(id, patch) }); }
};
```

## Several changes at once

Rolling back to `before` is wrong when a second change was made meanwhile. Keep a list of waiting changes and compute the view as *server data + waiting changes in order*. When one fails, remove it from the list and compute again.

For the same field, send only the latest. For different fields, send patches rather than whole objects.

## New items

Give them an id in the browser (`crypto.randomUUID()`) and let the server accept it. Swapping a temporary id for a real one breaks keys, focus and links.

## Show it honestly

Pending is almost invisible: slightly lighter, no spinner, unless it takes more than about 2 s. Failure is clearly visible and stays.

## The server's part

Accept the request id and return the same answer for a repeat. Without this, a retry after a lost connection creates two comments.

## Check

Slow 3G and tapping quickly twice; server returning 500; connection cut in the middle; two tabs editing the same record; reload while something is pending.
