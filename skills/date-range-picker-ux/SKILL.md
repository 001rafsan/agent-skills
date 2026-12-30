---
name: date-range-picker-ux
description: "Design a date or date-range picker for bookings and reports that is quick on phones, safe across time zones and usable by keyboard. Use when building hotel, flight, appointment or report date selection, or when users pick the wrong dates."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-components
---

# Date range picker

## Pick the lightest thing that works

- A date everyone knows by heart (birthday): three plain fields, never a calendar.
- One date in the near future: native `<input type="date">` is accessible and familiar.
- "Any time soon": chips for Today, Tomorrow, This weekend.
- A stay or a report period: a range calendar, described below.

## Range calendar

1. Two months side by side on desktop, one vertical scroll of months on phones.
2. First tap sets the start, second sets the end. If the second is earlier, treat it as a new start; do not swap them silently.
3. Show the length while choosing: "3 nights".
4. Put useful data in the cells, such as the lowest price, in short form (৳4.2k). Mark sold-out days with a pattern as well as colour.
5. Presets for reports: last 7 days, this month, last month, custom. Most people never open the calendar.
6. Keep the chosen text visible while the calendar is open: "Fri 12 Jan to Mon 15 Jan".

## Store the right thing

- A hotel night is a **calendar date**, not a moment. Store `2027-01-12`, never a timestamp.
- `new Date("2027-01-12")` is midnight UTC, which is still 11 January in New York. Build local dates with `new Date(y, m - 1, d)` or use `Temporal.PlainDate`.
- An appointment is a moment: store UTC plus the place's zone name (`Asia/Dhaka`), and print the zone when the visitor is in a different one.
- Count nights with date arithmetic, not by dividing milliseconds; days are not always 24 hours long.

## Locale

Week start from `Intl.Locale(...).getWeekInfo?.()` with a manual fallback (Saturday or Sunday in much of South Asia and the Middle East). Always write the month as a word. `03/04` means two different days.

## Keyboard and screen reader

Arrows move by day, PageUp and PageDown by month, Home and End by week. One tab stop for the grid. Each cell announces the full date, its price and whether it can be booked.

## Check

A range over New Year, 29 February, a minimum stay, a same-day booking late at night, and a device set to another time zone.
