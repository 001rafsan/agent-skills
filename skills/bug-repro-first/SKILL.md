---
name: bug-repro-first
description: "Turn a vague bug report into a reliable reproduction, find the real cause by narrowing down, and fix it with a test that would have caught it. Use when debugging anything unclear, when a fix did not hold, or when a bug \"only happens sometimes\"."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: quality
---

# Reproduce the bug first

A bug you cannot trigger on demand cannot be shown to be fixed.

## 1. Collect

What they did, what they expected, what happened, when it last worked, device, account, exact time. Look in the logs at that time before forming a theory.

## 2. Trigger it

Follow the report literally on the same kind of device. If it does not appear, change one thing at a time: data of that user, slow network, small screen, other time zone, second tab, returning visitor with old storage, long idle time.

For "sometimes" bugs, make sometimes into often: loop the action 200 times, slow the CPU, add random delays around every `await`.

## 3. Narrow

- **In time:** `git bisect` with a script that returns 0 or 1. Ten steps cover a thousand commits.
- **In space:** remove half of the page, the data or the config. Which half still fails?
- **In the chain:** check the value at the middle point between input and output. Right there? The bug is behind it.

Write down each guess and the result. Without notes you will test the same idea twice.

## 4. Name the cause

Finish the sentence: "It fails because ___, which happens when ___, and was not noticed because ___." If you can only fill in the first part, you have found a symptom. Keep going until the explanation covers **every** observation, including the odd one.

## 5. Fix

1. Write the failing test, at the lowest level that shows the problem.
2. Watch it fail for the right reason.
3. Smallest change that makes it pass.
4. Search for the same mistake elsewhere. A wrong pattern rarely occurs once.

Do not add a null check where the null should never have arrived. That moves the bug to a place where it is harder to see.

## 6. Report

Cause, fix, how it was verified, what else was checked, what remains uncertain. If data was damaged by the bug, say how much and how it is repaired; stopping the leak does not mop the floor.
