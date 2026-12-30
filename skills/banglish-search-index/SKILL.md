---
name: banglish-search-index
description: "Make search understand Bangla typed in Latin letters, such as \"jor\", \"jhor\" or \"joor\" for জ্বর, by building phonetic keys. Use when Bangladeshi users search a shop, map or catalogue in mixed scripts, or when Banglish queries return nothing."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: content-seo
---

# Banglish search index

There is no standard spelling for Banglish. Do not try to list the variants; reduce every spelling to the same key.

## Idea

Turn both the Bangla word and the Latin query into a rough sound key. Sounds that people write differently fall together:

| Written as | Key |
| --- | --- |
| s, sh, ch, শ, ষ, স, চ, ছ | s |
| j, z, jh, জ, ঝ, য | j |
| f, ph, ফ | f |
| b, v, bh, ব, ভ | b |
| k, kh, q, c, ক, খ | k |
| t, th, ত, থ, ট, ঠ | t |
| d, dh, দ, ধ, ড, ঢ | d |
| ng, ং, ঙ, ঙ্গ | n |
| any vowel | a at the start of a word, dropped elsewhere |

Doubled letters become one. "jor", "jhor", "joor" and জ্বর all become `jr`.

## Steps

1. `node scripts/banglish.mjs jor জ্বর osudh ওষুধ` prints the keys, so you can see what matches. `--in names.txt jor` tries a search in a list. The logic is in `scripts/key.mjs`; copy that file into the project, it needs nothing else.
2. When building the catalogue, store for each item: normal text, key of the Bangla name, key of the English name, keys of synonyms.
3. When searching, look in this order: exact text, start of a word, key identical, key starts with, one difference in the key.
4. Short keys match too much. With fewer than three letters in the key, accept only identical keys, no near ones.
5. **Add a list by hand** for words that are not a matter of sound: "pet betha" → gastric, "pressure" → রক্তচাপ, "sugar" → diabetes, "podda" → পদ্মা.

## Pay attention

- ব as a second letter in a cluster is silent: জ্বর, বিশ্ব, স্বামী. The script handles it.
- ক্ষ sounds like "kkh", জ্ঞ like "gg", হ্য like "jjh", and য after another consonant is usually silent: ব্যথা.
- Show which word was understood: "Results for জ্বর (jor)", with a link to the literal search.
- Keys are for finding, never for display.

## Measure

Collect 100 real queries, note the right first result for each, and run them after every change. Watch especially for wrong hits: for medicine a similar sound can be a different drug, so never open a product directly from a key match; always show the choice.

## Check

The ten most frequent queries in all three spellings, a query with Bangla and Latin mixed, and an English word that happens to share a key.
