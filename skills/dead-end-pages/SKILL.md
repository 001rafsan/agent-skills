---
name: dead-end-pages
description: "Turn 404, 500, offline, expired-link and no-access pages into useful next steps with correct status codes. Use when building error pages, when a site shows the server's default error, or when old links lead nowhere after a redesign."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: pages
---

# Dead-end pages

## One page per cause

| Cause | Status | Say | Offer |
| --- | --- | --- | --- |
| Address does not exist | 404 | "We could not find that page" | search, main sections, closest match |
| Removed on purpose | 410 | "This offer ended in March" | the current equivalent |
| Moved | 301 | nothing, just redirect | |
| Not allowed | 403 | who can open it | ask for access, switch account |
| Link expired | 410 or 200 | "This link worked until Tuesday" | send a new one |
| Our fault | 500, 503 | "Something broke on our side" | try again, status page, contact |
| No connection | from the service worker | "You are offline" | what still works |

## Write

- Say what happened in everyday words first. The number can be small print.
- Never blame: "you entered a wrong address" is rarely true; often the link was ours.
- A joke is fine on a 404 for a game shop, and never on an error during payment.
- On 500, include a short reference the person can quote, and log the same value.

## Build

1. Keep the header and search on 404, so the site is still there to use.
2. The 500 page must be static: no database, no session, inline styles. It runs when everything else has failed.
3. Send the real status code. A pretty page with 200 fills search engines with rubbish, a so-called soft 404.
4. Suggest the closest address by comparing the path with your sitemap. "/hotel/galata" can find "/hotels/galata-terrace".
5. On static hosting, put `404.html` at the root and load its files with absolute paths, since it is served from any depth.

## Learn from it

Log missing addresses with where people came from. Weekly: a link on your own site gets fixed; an outside link with traffic gets a redirect; a flood of random paths is a bot, ignore it.

## Check

`curl -sI` each case for the status, open `/a/b/c/d` for broken styles, stop the database and look at the 500 page, then switch the network off.
