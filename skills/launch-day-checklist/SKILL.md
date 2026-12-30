---
name: launch-day-checklist
description: "Run a final check of content, function, search, privacy, speed, monitoring and rollback before a website or app goes public. Use before a launch or major release, or when taking over a project shortly before its deadline."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: quality
---

# Launch day checklist

Give every line an owner and one of three marks: done, not needed (with a reason), blocking. An unmarked line counts as blocking.

## Stop the launch if one of these fails

- [ ] The main journey works on a real phone, on production, with real services (payment in live mode, then refunded).
- [ ] Forms really arrive. Send one and find it in the inbox, not in spam.
- [ ] HTTPS everywhere, `www` and non-`www` lead to one address.
- [ ] No secrets in the front-end bundle or repository. Test accounts and debug routes removed.
- [ ] A backup exists and has been restored once.
- [ ] You can go back to the previous version in under five minutes, and have tried it.

## Content

- [ ] No filler text, placeholder phone numbers or example addresses. Search for "lorem", "example.com", "000000", "TODO".
- [ ] Prices, names, legal pages and contact details confirmed by the owner in writing.
- [ ] Rights for photos, fonts and icons; credits where the licence asks for them.
- [ ] 404 and 500 pages.

## Search and sharing

- [ ] `noindex` and the crawler block from the test phase are gone. This is forgotten more often than anything else.
- [ ] Unique titles and descriptions, canonical addresses, sitemap, preview picture tested in a chat app.
- [ ] Old addresses redirect to new ones, tested with a list.

## Quality

- [ ] Keyboard and screen reader through the main task, 200% zoom.
- [ ] Largest paint under 2.5 s on a mid-range phone, no layout jumps.
- [ ] Empty states, long names, second language.

## Law and trust

- [ ] Privacy text matches what the site really does. Nothing optional is loaded before consent where that is required.
- [ ] A demo is labelled as a demo.

## After switching on

- [ ] Uptime check from outside and an alert that reaches a person. Trigger it once.
- [ ] Error tracking shows a test error.
- [ ] Someone watches for the first two hours. No launch on a Friday evening.

## Afterwards

List what was postponed, with an owner and a date. Within a week compare the numbers with what was expected.
