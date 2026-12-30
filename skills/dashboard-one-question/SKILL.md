---
name: dashboard-one-question
description: "Design a dashboard around the decision it supports, with few numbers, honest comparisons and clear next steps. Use when creating or simplifying an analytics or admin dashboard, or when a dashboard is full of charts nobody uses."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: pages
---

# One-question dashboard

## Start with the sentence

"Every **morning**, **the shop manager** opens this to decide **what to pack first**." If you cannot fill in the three blanks, collect requests for another week instead of drawing charts.

One dashboard, one question. Different questions become separate pages.

## Choose numbers

For each candidate ask what someone would do if it doubled. No answer, no place on the page. Aim for three to five numbers, then one main chart, then a list to act on.

Every number needs four things:

- **A plain name.** "Orders waiting to be packed", not "Pending fulfilment".
- **A comparison that is fair.** Today until 11:00 against last Tuesday until 11:00, not against a full day.
- **A direction.** Is up good? Colour by good and bad, not by up and down.
- **A door.** Clicking opens exactly the rows that were counted.

## Layout

Top left is the answer. Then why. Then what to do. Group with space and alignment before adding boxes. A dashboard where every tile has the same size says that nothing matters more than anything else.

## Charts

| Question | Form |
| --- | --- |
| How is it changing? | line |
| Which is largest? | horizontal bars, sorted |
| What share? | one stacked bar, or simply the number |
| Is it unusual? | line with a shaded normal range |
| Exact values? | a table |

Start bar axes at zero. Label lines at their end rather than in a legend. Never use two different scales on one chart.

## Trust

- "Updated 4 minutes ago", and a visible warning when data is late.
- Show an incomplete day as dashed or lighter.
- Small samples: write "3 of 4", not "75%".
- One definition per number, one click away.

## Check

After a week ask what people did because of it. Remove whatever nobody mentions, and see if anyone notices.
