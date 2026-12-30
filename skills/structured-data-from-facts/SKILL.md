---
name: structured-data-from-facts
description: "Add schema.org JSON-LD that describes only what is visible and true on a page, choose the right types and validate it. Use when adding rich results to product, article, business, event or breadcrumb pages, or when Search Console reports structured data problems."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: content-seo
---

# Structured data from facts

Structured data repeats the page for machines. It does not add claims. Everything in it must be visible to a visitor on the same page.

## Choose by page

| Page | Types |
| --- | --- |
| Home page | `Organization` or `LocalBusiness`, `WebSite` |
| Product | `Product` with `Offer`; `AggregateRating` only with real reviews on the page |
| Article | `Article` with author, dates, picture |
| Listing | `BreadcrumbList`, `ItemList` |
| Event | `Event` with place, start time including zone, status |
| Person or portfolio | `ProfilePage` with `Person` |
| Software | `SoftwareApplication` |

Pick the narrowest type that is true (`Pharmacy` rather than `LocalBusiness`). FAQ markup hardly ever produces a rich result any more; write FAQs for people.

## Build

1. Collect facts from the same source that fills the page, never typed by hand a second time.
2. One `@graph` with `@id`s, so parts refer to each other instead of repeating:
```json
{ "@context": "https://schema.org", "@graph": [
  { "@type": "Organization", "@id": "https://shop.example/#org", "name": "Shop", "url": "https://shop.example/" },
  { "@type": "Product", "name": "Lamp", "image": ["https://shop.example/lamp.jpg"], "brand": { "@type": "Brand", "name": "Alo" },
    "offers": { "@type": "Offer", "price": "1240.00", "priceCurrency": "BDT", "availability": "https://schema.org/InStock", "url": "https://shop.example/lamp" } } ] }
```
3. Put it in the HTML from the server. Escape `<` as `\u003c` so that a product name cannot end the script.
4. Leave out what you do not know. An empty or invented field is worse than a missing one.

## Never

Ratings you made up or copied from elsewhere, reviews of your own business marked up on your own site, prices that differ from the visible one, hidden text, a demo or sample shop marked as a real business. This leads to manual penalties, and it deceives people.

## Check

Rich Results Test for Google's rules, validator.schema.org for general grammar. Then compare five pages by eye: price, availability, name, date. Test again automatically after template changes, because broken JSON fails silently.
