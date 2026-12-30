---
name: rate-limit-design
description: "Choose limits, keys and algorithms that stop abuse and runaway clients without locking out real users. Use when protecting sign-in, SMS codes, search, uploads or paid APIs, or after a cost spike or bot attack."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: backend-security
---

# Rate limit design

## Start from what costs you

| Endpoint | The danger | Limit by |
| --- | --- | --- |
| Sending SMS codes | money, harassment | phone, address, device, and a total per day |
| Sign-in | password guessing | account **and** address, separately |
| Search, listing | copying the whole catalogue | address or session, slow and steady |
| AI or other paid calls | bills | user and a daily budget |
| Upload | storage | user, by bytes |
| Webhooks you receive | flooding | sender |

Limiting only by address fails twice: whole cities share one behind mobile networks, and attackers have thousands.

## Algorithm

- **Token bucket:** allows short bursts, then a steady rate. Good default. "20 at once, refilled at 1 per second".
- **Sliding window:** exact count over time. Good for "5 codes per hour".
- **Fixed window:** simplest, allows double at the edge. Fine for daily budgets.
- **Concurrency:** at most n at a time. Best for slow, expensive work.

The check and the decrease must be one atomic step, such as a Lua script in Redis or one `insert … on conflict … do update … returning`. Reading first and then writing lets parallel requests through.

## Numbers

Take the 99th percentile of real users from the logs and multiply by 3 to 5. No logs? Run it for a week in "only report" mode. Note who would have been blocked before you block anybody.

## Answer

`429`, with `Retry-After` in seconds and a message a person understands: "Too many codes. Try again in 12 minutes, or call us." Clients wait that long, plus a random bit, or they all return at the same second.

## Fail which way?

If the counter store is down: let search through, stop SMS sending. Decide per endpoint and write it down.

## For sign-in

Slow down rather than lock: 1 s, 2 s, 4 s… A hard lock lets anyone block a stranger's account. After several failures ask for a second factor or a challenge.

## Check

50 parallel requests: exactly the allowed number get through. Two people behind one address both work. The limit is gone after the stated time. An alert fires when a total budget reaches 80%.
