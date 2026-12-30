---
name: sitemap-health
description: "Check that a sitemap lists exactly the pages that should be found, with working addresses, correct canonicals and honest dates. Use when pages are not indexed, after a migration, or before submitting a sitemap to a search engine."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: content-seo
---

# Sitemap health

A sitemap is a promise: "These pages exist, are good and are the main version." Every wrong line weakens the rest.

## Run

`node scripts/sitemap.mjs https://example.com/sitemap.xml --max 200` reads the file (also an index with several files), visits up to 200 addresses, eight at a time, and reports: not 200, redirected, `noindex`, canonical pointing elsewhere, other host, duplicates.

Use it on your own sites, and keep the numbers low for live shops.

## What belongs in it

| Page | In? |
| --- | --- |
| Normal page, 200, points to itself | yes |
| Redirected, 404, 410 | no |
| `noindex`, sign-in, bag, search results | no |
| Filter and sorting versions | no, except those deliberately meant to be found |
| Pages 2, 3 … of a list | may be left out; they must be linked |
| Other languages | yes, with `xhtml:link` pairs |

## Compare three lists

1. In the sitemap. 2. Reachable by links from the home page. 3. Indexed, according to Search Console.

- In 1 but not 2: an orphan. Link it or drop it.
- In 2 but not 1: add it, or ask why it is linked.
- In 1 and 2 but not 3: usually thin or too similar. A sitemap does not help here; better content does.

## Details

- Full addresses, one form only: `https`, with or without `www`, with or without the slash at the end, the same as the canonical.
- `lastmod` only when the content really changed. If all pages carry today's date, search engines ignore the field.
- `priority` and `changefreq` are ignored by Google; leave them out.
- 50,000 addresses or 50 MB per file, then an index.
- Mention it in `robots.txt`: `Sitemap: https://…/sitemap.xml`. This only works in the root of the domain.
- Generate it from the same data as the pages. A hand-kept sitemap is out of date the next day.

## Check

Zero errors in the script, the number matches the number of real pages, and after two weeks the "discovered" and "indexed" numbers are close.
