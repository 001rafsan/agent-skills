---
name: filter-and-sort-panel
description: "Design filters for a catalogue or list so people narrow down quickly, never hit zero results by surprise, and can share the filtered view. Use when building shop, hotel, job or directory listings, or when filters are ignored or confusing."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-components
---

# Filter and sort panel

## Which filters

Take the three questions customers ask staff most often. Those are the first filters. Hide any filter that would not split the current list: if everything is in stock, "in stock" is noise.

## Logic

- Within one group, choices widen: red **or** blue. Between groups they narrow: colour **and** size.
- Show the count beside each choice, calculated with the other groups applied but not its own.
- Choices that would give zero stay visible but disabled, so the list does not jump. After applying, move nothing.

## Controls

| Data | Control |
| --- | --- |
| up to 7 choices | visible checkboxes or chips |
| many choices | search inside the group, selected ones pinned on top |
| price | two number fields with a slider as a helper, never a slider alone |
| yes or no | one switch |

## Applying

Desktop: apply at once, update the URL, keep the scroll position. Phone: a full-height sheet with a button that counts live, "Show 34 hotels". Closing the sheet without pressing it changes nothing.

Above the results show removable chips for every active filter, "Clear all", the number of results and the sort order.

## Sort

Name the outcomes: "Cheapest first", "Newest first", not "Price ascending". The default needs an honest name. If paid placement affects the order, say so next to it.

## State in the address

`/shop?colour=red,blue&max=5000&sort=cheap`. Then reload, Back, sharing and bookmarks work with no extra code. Use `replaceState` while a slider moves and one `pushState` when it stops. Search engines should index a few useful combinations and get `noindex` for the rest.

## Zero results

Say which filter caused it and offer to remove exactly that one: "No rooms under ৳3,000 here. Remove price limit (12 rooms)".

## Check

Combine filters, reload, press Back three times, share the link to another device, and use it all by keyboard with the count announced politely after each change.
