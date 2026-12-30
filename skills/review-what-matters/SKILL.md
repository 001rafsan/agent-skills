---
name: review-what-matters
description: "Review code changes in order of damage, find real bugs instead of style points and give comments people can act on. Use when reviewing a pull request, checking AI-written code, or when reviews are slow, picky or miss bugs."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: delivery
---

# Review what matters

## Order

1. **Understand the purpose.** Read the description. Would you solve this problem at all, and here? If not, say so now, before line comments.
2. **Tests first.** They say what the author believes it does. What is not in them?
3. **The risky places,** in depth. **The rest,** quickly.
4. Try it out if it is visible.

## Where bugs live

| Look at | Ask |
| --- | --- |
| Borders | empty, one, very many, zero, negative, missing |
| Failure | what if this call fails or takes 30 s? Is something half done? |
| Same time | twice in quick succession, two tabs, two servers |
| Permission | may **this** user see **this** record? Checked on the server? |
| Outside input | into SQL, HTML, a shell, a file path? |
| Time and money | zones, month ends, rounding |
| Undoing | old data, old clients, going back a version |
| What is missing | a second place with the same mistake, a cache that is never cleared |

Do not only read the diff. The bug often sits in the unchanged function that is now called differently.

## AI-written code

Looks tidy, so look closer: functions and options that do not exist, tests that only repeat the implementation, caught and swallowed errors, a new helper although one already exists, more code than the task needs.

## Comments

- State the case: "With an empty list, `items[0]` crashes on line 40." Not: "Is this safe?"
- Mark the weight: **must** (wrong, unsafe), **should** (will hurt), **idea** (up to you). Few of the first kind.
- A suggestion or a question, not a verdict. About the code, never the person.
- Leave formatting to tools. If something bothers you repeatedly, make a rule of it.
- Say what is good, precisely.

## Speed

First answer within half a day. Over 400 lines, ask for it to be split. After two rounds in writing, talk.

## Decide

Approve if it makes the code better, even if not perfect. Block only for "must", and name exactly what would unblock it.
