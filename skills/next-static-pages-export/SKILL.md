---
name: next-static-pages-export
description: "Publish a Next.js App Router site as plain files under a subfolder such as GitHub Pages, and fix the images, fonts, links and routes that break there. Use when deploying Next.js to GitHub Pages or any static host, or when a site works locally but loses pictures and styles once published."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: frontend
---

# Next.js export to a subfolder

A project site on GitHub Pages lives at `/repo-name/`. Next adds that prefix to links and its own scripts, but not to paths you wrote yourself.

## Steps

1. **Check it can be static.** Every `[slug]` route needs `generateStaticParams`. No server actions, no `cookies()`, no middleware, no route handlers that depend on the request. Reading the query must happen in a client component with `useSearchParams` inside `<Suspense>`.
2. **Configure by environment,** so local work stays unchanged:
```ts
const base = process.env.NEXT_PUBLIC_BASE; // "/repo-name"
export default {
  images: { unoptimized: true },
  ...(base ? { output: "export" as const, basePath: base, trailingSlash: true } : {}),
};
```
3. **Find hand-written paths:** `node scripts/root-paths.mjs app components lib`. It lists `src="/…"`, `fetch("/…")`, `url(/…)`, texture loaders and file paths in data. Share pictures inside `metadata` are fine as they are if `metadataBase` contains the folder.
4. **Fix them.** One helper: `export const base = process.env.NEXT_PUBLIC_BASE ?? "";` then `` `${base}/photos/x.webp` ``. In CSS use a relative path, `url("../public/fonts/x.woff2")`, and the bundler adds the prefix.
5. **Metadata files.** `robots.ts` and `sitemap.ts` need `export const dynamic = "force-static"`. Set `metadataBase` to the full address including the folder.
6. **Add `.nojekyll`** to the output, or GitHub drops the `_next` folder.

## Traps

- With `trailingSlash`, `usePathname()` can return `/shop/`. Compare without the last slash when marking the current menu item.
- `history.pushState` does not add the prefix.
- `robots.txt` in a subfolder is ignored by crawlers; only the domain root counts. To keep a demo out of search, use the `robots` meta tag.
- In Git Bash on Windows, an argument like `/repo` is rewritten into a Windows path. Pass the name without the slash or set `MSYS_NO_PATHCONV=1`.
- Low memory: `experimental: { cpus: 2 }`.

## Check before publishing

Serve the `out` folder under the same subfolder on your machine, not at the root. Then: every local address in every HTML and CSS file exists, no 404 in the network panel on ten different pages, a deep link opens after reload, and an unknown address shows your 404 page with its styles.
