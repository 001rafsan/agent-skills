---
name: data-table-that-works
description: "Build tables people can actually read, compare and act on, including sorting, selection, long lists and phones. Use when showing records in an admin panel or report, when a table overflows on mobile, or when a table has become slow."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-components
---

# Data table that works

## First question

What does someone do with this table: find one row, compare rows, or act on many? Finding needs search and a strong first column. Comparing needs aligned numbers. Acting needs selection and bulk buttons. Few tables need all three.

## Reading

- Text left, numbers right with `font-variant-numeric: tabular-nums`, same number of decimals. Headers align like their column.
- Put the unit in the header, "Price (৳)", not in every cell.
- First column identifies the row and stays put when scrolling sideways (`position: sticky; left: 0`).
- Light horizontal lines or nothing. Vertical lines only in dense financial tables.
- Row height 40 px for daily tools, 52 px for occasional use. Offer both only if someone asks.
- Shorten long text with an ellipsis and show the full text on focus and on tap, not only on hover.

## Markup

Real `<table>`, `<th scope="col">`, `<th scope="row">`, and a `<caption>` that may be visually hidden. Sort control: a `<button>` inside the header cell, with `aria-sort` on the `<th>`.

## Selection

- Checkbox column with "select page". After it, offer "select all 1,284 that match" as a separate step.
- The bulk bar shows the count and replaces the filters, so the table does not jump.
- Selection survives sorting and paging, and is cleared by changing the filter; say so when it happens.

## Size

| Rows | Approach |
| --- | --- |
| up to 200 | render them all |
| 200 to 5,000 | windowing, or `content-visibility: auto` on groups of rows |
| more | page, sort and filter on the server |

Prefer pages with a stable URL over endless scrolling when people need to return to a place.

## Phones

Decide by the first question. Finding: turn each row into a small card with the three most useful values. Comparing: keep the table, freeze the first column, let it scroll sideways with a visible cut-off edge. Never shrink the text.

## Check

Empty, one row, a 60-letter name, a negative number, a missing value (show an en dash or "none", not a blank), and 10,000 rows.
