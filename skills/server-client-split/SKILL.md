---
name: server-client-split
description: "Decide which React components run on the server and which in the browser, keep the client bundle small and avoid passing the wrong things across. Use when working with the Next.js App Router or other React Server Components, when \"use client\" is spreading, or when a bundle is too large."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: frontend
---

# Server and client split

`"use client"` marks an entrance, not a single component: everything imported below it ships to the browser. Put it as low in the tree as possible.

## Decide

| Needs | Where |
| --- | --- |
| Data, secrets, large libraries, static markup | server |
| State, effects, event handlers, browser APIs | client |
| Both | server component that passes finished children into a small client one |

## The pattern that fixes most cases

```tsx
// server
export default async function Page() {
  const items = await getItems();
  return <Tabs labels={items.map((i) => i.name)}>{items.map((i) => <Detail key={i.id} item={i} />)}</Tabs>;
}
```
`Tabs` is a client component. `Detail` is rendered on the server and handed over as children, so its code never reaches the browser.

## Steps

1. List files with `"use client"` and their size in the bundle analyser.
2. For each one ask which line needs the browser. Often it is one button. Move that into its own file and return the rest to the server.
3. Look at what crosses the border. Props must be serialisable: no functions except server actions, no class instances. Send the four fields that are used, not the whole database row; everything sent is visible in the page source.
4. Put `import "server-only"` at the top of modules that hold secrets or database access. A wrong import then fails the build instead of leaking.
5. Fetch in parallel. Two `await` lines one after another are a waterfall; use `Promise.all`, or start both and wrap the slow one in `<Suspense>`.

## Traps

- A context provider needs the client, but its children can remain on the server.
- Third-party components without the directive: wrap them in a two-line client file.
- `Date.now()`, `Math.random()` and `localStorage` during render cause hydration mismatches.
- Reading `searchParams` or cookies makes the whole route dynamic. Read them in the smallest component inside `Suspense`.

## Check

First-load JavaScript per route before and after. Search the page source for anything private. Switch JavaScript off: the main content should still be readable.
