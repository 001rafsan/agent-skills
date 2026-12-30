---
name: forgiving-forms
description: "Design and build forms that accept what people naturally type, explain problems kindly and never lose their work. Use when building sign-up, checkout, booking or contact forms, or when a form has a high drop-off rate."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: ui-components
---

# Forgiving forms

## Before drawing anything

For each field write down who uses the answer and for what. No name, no field. Then ask whether it can be worked out: city from postcode, card type from number, country from phone code.

## Build

1. **One column.** Side-by-side only for parts of one answer (day, month, year).
2. **Label above the field, always visible.** A placeholder is an example, not a label; it disappears the moment help is needed.
3. **Tell the device what you want.**

| Field | Attributes |
| --- | --- |
| Phone | `type="tel" autocomplete="tel"` |
| One-time code | `inputmode="numeric" autocomplete="one-time-code"` |
| Email | `type="email" autocomplete="email"` |
| Amount | `inputmode="decimal"`, not `type="number"` (scrolling changes the value) |
| New password | `autocomplete="new-password"` and a show button |

4. **Accept every reasonable format.** `+880 1712-345678`, `01712 345678` and `8801712345678` are one number. Strip and normalise in code; never print "no spaces allowed".
5. **Validate at the right moment.** Not while typing the first time. Check on leaving the field; once it has shown an error, re-check on each keystroke so the error clears as soon as it is fixed.
6. **Write errors as instructions.** "Enter 11 digits, starting with 01", not "Invalid phone".
7. **On submit with errors,** move focus to the first bad field, and connect message and field with `aria-describedby` and `aria-invalid`.
8. **Never lose work.** Save a draft on each change. Restore after reload, sign-in or a failed request. Leave out passwords and card data.

## The button

- Say the outcome: "Send request", "Pay ৳1,240".
- Do not disable it because the form is incomplete; people cannot tell why. Let them press and show what is missing.
- Disable it only while sending, keep its width, and make the server ignore repeats using a request key.

## Test

Fill it with the keyboard only, with browser autofill, with a pasted number that has spaces, on a phone in one hand, and with the connection cut at the moment of sending.
