---
name: licence-and-credits-check
description: "Check code, fonts, photos, icons, 3D models and data in a project for licences and required credits before publishing or selling it. Use before making a repository public, launching a site with stock media, or shipping an app with open-source parts."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: delivery
---

# Licence and credits check

"Free to download" is not a licence. Without a stated licence, all rights stay with the maker.

This is practical guidance, not legal advice. Ask a lawyer when money or a dispute is involved.

## 1. Make the list

`node scripts/licences.mjs .` reads installed npm packages and groups them by licence, with those that need attention first. Then add by hand what no tool sees: photos, icons, fonts, sounds, 3D models, copied code snippets, templates, data sets, texts.

For each: file, maker, source address, licence, changed or not, date.

## 2. What the common ones ask for

| Licence | Commercial | You must |
| --- | --- | --- |
| MIT, BSD, ISC | yes | keep copyright and licence text |
| Apache 2.0 | yes | the same, plus NOTICE, and mark changes |
| MPL 2.0 | yes | publish changes to those files |
| LGPL | yes | allow the library to be replaced |
| GPL, AGPL | yes | publish your own code under it; AGPL even when only used over the network |
| CC0 | yes | nothing |
| CC BY | yes | name, licence, link, changes |
| CC BY-SA | yes | the same, and share adaptations alike |
| CC BY-NC | no | |
| SIL OFL (fonts) | yes | include the licence, do not sell the font by itself |
| "Personal use", "source available" | read it | often not allowed to redistribute |

Publishing on the web counts as distribution for front-end code. Bundlers can collect licence comments into one file; switch that on.

## 3. Copied or strongly based on something

Changing names and wording does not make it yours. Either keep the licence and name the source, or build it new from your own understanding without the original beside you. Ideas and methods are free; text, code and pictures are not.

## 4. Also look at

Recognisable people and private places in photos, brand names and logos, characters from films and games, maps ("© OpenStreetMap contributors"), and the terms of AI tools for generated pictures.

## 5. Put it right

- `LICENSE` for your own part, `THIRD_PARTY.md` or a credits page for the rest.
- Credits where people can find them, linked from the footer.
- Unclear source: replace it. That is cheaper than searching for proof later.

## Check

Pick ten files at random from `public/`. For each, can you say in one minute who made it and why you may use it?
