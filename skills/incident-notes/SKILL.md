---
name: incident-notes
description: "Handle an outage calmly with clear roles and messages, then write a review that prevents a repeat without blaming anyone. Use while something is broken in production, or afterwards when writing a post-mortem."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: delivery
---

# Incident notes

## While it burns

**First stop the damage, then look for the cause.**

1. **What do users notice, since when, how many?** One sentence.
2. **What changed last?** Release, setting, certificate, traffic, provider. If a release fits the time, go back first and understand later.
3. **Roles,** even with two people: one repairs, one writes and informs. Whoever repairs should not have to answer questions.
4. **Write along** with times: seen, tried, result. Including what did not help.
5. Before every action: can it make things worse? Keep evidence (logs, a copy of the state) before restarting.

**First message** within 15 minutes, even without a cause: "Since 14:10 orders cannot be paid. Browsing works. We are working on it, next update at 14:45." Keep the promised time, even if there is nothing new.

## Over?

Only when users can work again **and** the backlog is cleared: stuck orders, emails not sent, double charges. Count them.

## The review, within a week

1. **Summary** for someone who was not there: what, how long, how many, how much.
2. **Timeline** with times. Mark: began, noticed, understood, stopped, over. The largest gap is where improvement pays.
3. **Causes, plural.** Not only "wrong setting", but also: why was it possible, why did nobody notice, why did it take so long? Ask each time: "What made this look like the right thing to do?"
4. **What went well,** and where we were simply lucky.
5. **Measures:** at most five, each with an owner and a date. Better a barrier (cannot happen any more) than an alarm, better an alarm than a rule, better a rule than "be more careful".

## Without blame

Write "the command deleted" and "the person on duty", no names. Whoever fears trouble leaves things out, and then the review is worthless. "Human error" is never the end of an analysis, but the start.

## Check

After a month: are the measures done? Trigger the same failure on purpose in the test environment. Is it noticed now, and how fast?
