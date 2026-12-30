---
name: sign-in-screens
description: "Design and build sign-in, sign-up, code and recovery screens that are quick for real users and safe against abuse. Use when creating or fixing authentication screens, when people get locked out, or when choosing between passwords, codes, links and passkeys."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: pages
---

# Sign-in screens

## Do you need it now?

Let people browse, fill a bag or try the tool first. Ask when there is something to save, and say what they gain: "Sign in to track this order".

## Choose the method

| Audience | Good default |
| --- | --- |
| Shoppers on phones | phone number and one-time code |
| Work tools | company or Google account, plus email link |
| Returning on their own device | passkey, offered after the first successful sign-in |
| Anything | password only as an option, never with odd composition rules |

One field first (phone or email), then decide what comes next. Do not make people remember whether they "signed up" or "log in"; one screen handles both.

## Details that save people

- `autocomplete="username webauthn"`, `current-password`, `new-password`, `one-time-code`. Password managers and SMS autofill depend on these.
- One input for the code, not six boxes. If the design insists on boxes, draw them over a single input so pasting works.
- Allow paste everywhere. Offer a show-password button.
- Code screen: show where it was sent, a way to correct a typo, "send again" after 30 s, and another way in.
- Return the person to exactly where they were, with the bag intact.
- Minimum length 8, better 12; check new passwords against known leaked lists; no forced rotation.

## Safety without cruelty

- Same reply whether or not the account exists: "If that address has an account, a link is on its way". Keep the response time equal too.
- Limit attempts per account and per address with growing delays, not a permanent lock that lets anyone lock out a stranger.
- Codes: six digits, five minutes, single use, five tries. Links: 15 minutes, single use, and confirm with a button, because mail scanners open links.
- Only allow return addresses inside your own site.
- Tell the owner about a sign-in on a new device, with "this was not me".

## Check

Wrong code three times, expired link, second device, no signal at the code step, a browser that blocks third-party cookies, and full use by keyboard and screen reader.
