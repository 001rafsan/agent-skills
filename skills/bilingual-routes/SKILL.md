---
name: bilingual-routes
description: "Add a second language to a website with clean addresses, complete translations, correct hreflang and a switch that stays on the same page. Use when making a site available in two or more languages, or when a language toggle loses the visitor's place."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: frontend
---

# Bilingual routes

## Addresses

Main language without a prefix, second one under its code: `/places`, `/bn/places`. Every language gets its own address, or search engines and shared links only know one. Do not redirect by IP or browser setting; suggest the other language with a small bar and remember the choice.

## Structure in a component framework

- One route folder with a language parameter, for example `app/[lang]/…`, and a rewrite so the main language needs no prefix.
- Interface words in one dictionary per language, keyed by the source sentence or a short id. Content (articles, products) carries its translations next to the original.
- A `t()` that reports missing entries in development and falls back to the main language in production.

## Translate everything a visitor meets

Buttons and errors are the easy part. Also: page titles and descriptions, `alt` texts, `aria-label`, form validation from the browser, date and number formats, share pictures, emails, 404 page, and search synonyms.

Keep a script that extracts every visible string and lists what has no translation. Run it before each release.

## Text behaves differently

- Bangla needs more height, German is often a third longer, Chinese is shorter. Never fix the height of a button or a card.
- Load the second script's font only on those pages, using `unicode-range` or per-language CSS.
- Do not build sentences from pieces. Word order differs: `t("{n} nights in {place}")`, not `n + " nights in " + place`.
- Plurals through `Intl.PluralRules`; numbers through `Intl.NumberFormat("bn-BD")` if you want ১২৩.

## Tell machines

- `<html lang="bn">`, and `lang` on any phrase in the other language.
- In the head of every page, in both versions: `hreflang="en"`, `hreflang="bn"` and `hreflang="x-default"`, full addresses, pointing at each other. Each version's canonical is itself.

## The switch

Written in its own language, "বাংলা" and "English", no flags. It opens the same page with the same query and scroll position.

## Check

Go through every page type in both languages at 360 px, look for leftover words, and confirm that A points to B **and** B points back to A.
