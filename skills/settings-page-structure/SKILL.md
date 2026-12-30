---
name: settings-page-structure
description: "Organise settings so people find the one they need, understand what it does and trust that it was saved. Use when a settings page has become a long mixed list, when adding preferences to an app, or when support explains the same setting repeatedly."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: pages
---

# Settings page structure

Every setting is a decision the team did not make. Before adding one, ask whether a good default would do.

## Organise

1. List every setting with how many people changed it. Those changed by fewer than 1 in 100 go to "Advanced" or away.
2. Group by what people are trying to do: Profile, Notifications, Privacy, Payment, Team. Not by which database table it lives in.
3. Put settings where the thing is. Sort order belongs on the list, not three levels away. The settings page then holds only what is global.
4. More than about 30: add search that also matches synonyms ("dark", "theme", "night").

## Each row

- Name says what is on: "Send me a receipt by email". Never "Disable no-reply mode"; double negatives cause wrong choices.
- One line of consequence below when it is not obvious: "People with the link can still see it".
- Current value visible without opening anything.
- Control fits the data: switch for on and off that takes effect at once, radio buttons for two to five options, select for more.

## Saving

Choose one behaviour for the whole page and keep it:

| Style | When | Must have |
| --- | --- | --- |
| Saves immediately | independent switches | a small "Saved" next to the control, and return to the old value with a message on failure |
| Save button | fields that belong together | a sticky bar "You have changes" with Save and Discard, and a warning when leaving |

Mixing the two on one page makes people doubt both.

## Dangerous area

Last on the page, visually separate. Deleting an account: say exactly what goes, what stays for legal reasons, how long it can be undone, and offer a data export first. Ask to type the name only for things that cannot be undone.

## Notifications

A table of events against channels (phone, email, app) with sensible defaults, and one switch to pause everything for a while. Security messages cannot be switched off; explain why.

## Check

Give someone five tasks ("stop the weekly email") and time them. Then reload the page and confirm that every value is still there.
