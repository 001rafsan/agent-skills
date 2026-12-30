---
name: title-and-meta-check
description: "Check and write page titles, descriptions and share previews across a whole site, finding missing, duplicate, cut-off or misleading ones. Use before launch, when search results show the wrong text, or when shared links look bad in chat apps."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: content-seo
---

# Title and description check

## Measure

`node scripts/meta.mjs out` reads every HTML file in a built site and lists: title missing, duplicate or too long; description missing or duplicate; more or fewer than one `h1`; missing canonical, language or share image; pages set to `noindex`.

For a live site, save the pages first or run it on the build.

## Titles

- Specific first, brand last: "Napa 500 mg tablet: price and use | Shop".
- 50 to 60 characters are usually visible. Cutting happens by width, so put what matters at the start.
- Each page has its own. If two pages deserve the same title, one of the pages is probably unnecessary.
- It matches the `h1` in meaning. If it does not, search engines replace it with text of their own.
- No lists of keywords, no "Home".

## Descriptions

Not a ranking factor, but often the reason to click. 120 to 155 characters: what is here, for whom, and one concrete detail (price, number, place, time). Leave it out on pages where you have nothing particular to say; an automatic excerpt is better than the same sentence on 500 pages.

## Templates for many pages

`{name} in {area}: {number} rooms from ৳{price}`. Check the extremes: longest name, number 0 and 1, missing price. Never let "undefined" or "from ৳0" through.

## Share preview

`og:title`, `og:description`, `og:image` with full address, 1200 x 630, under 300 KB, main subject in the middle, since some apps cut a square. `twitter:card` = `summary_large_image`. After a change, chat apps show the old picture for days; add a version to the file name.

## One address per page

`canonical` with a full address, pointing to itself on normal pages and to the main version for filters and tracking parameters. Never point every page to the home page; this mistake removes a site from search.

## Check

Run the script again: zero duplicates. Send three links to yourself in the chat app your customers use. Search for `site:yourdomain` after a week and compare.
