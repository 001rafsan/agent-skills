---
name: screen-reader-pass
description: "Check a website with a real screen reader and correct names, roles, structure and announcements. Use before launch, when building custom components, or when an automated accessibility scan is green but you want to know if it is really usable."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: quality
---

# Screen reader pass

Automated tools find only part of the problems. The rest shows up when you listen.

## Setup

- Windows: NVDA with Firefox or Chrome. Mac and iPhone: VoiceOver. Android: TalkBack.
- Learn six keys and no more: next heading (H), next landmark (D), next form field (F), next button (B), read on, stop. That is how many people move around.

## Listen for

1. **Page title**, different on every page, specific first: "Checkout | Shop name".
2. **Headings** read as a list make a table of contents. One `h1`, no skipped levels chosen for their size.
3. **Landmarks:** `header`, `nav`, `main`, `footer`; two `nav` elements need different labels.
4. **Links** make sense alone. Ten times "Read more" is useless; add the subject.
5. **Images:** information gets described by its purpose here, decoration gets `alt=""`. "IMG_2041.webp" being read aloud means that the attribute is missing.
6. **Fields** announce label, whether required, format hint, error.
7. **Buttons** announce their state: `aria-expanded`, `aria-pressed`, `aria-current`.
8. **Changes** that happen elsewhere are announced: "3 results", "Added to bag".

## Announcements

```html
<p role="status" class="visually-hidden"></p>
```
It must be in the page before the text arrives. Change the text, do not insert a new element. Wait 100 ms after moving focus, or it is swallowed. One short sentence, not each keystroke.

## Rules for ARIA

- Native element first. `<button>` brings name, role, focus and keys.
- `aria-label` replaces the content for screen readers; it must begin with the visible words, or voice control fails.
- `role="menu"` is for application menus, not site navigation.
- `aria-hidden="true"` never on something that can receive focus.
- Mark phrases in another language with `lang`, or Bangla gets read with English sounds.

## Check

Close your eyes or switch the screen off, and complete the main task. Then have someone who uses a screen reader every day do it, and pay them for their time.
