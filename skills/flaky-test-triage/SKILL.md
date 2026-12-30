---
name: flaky-test-triage
description: "Find out why tests pass and fail without code changes, fix the cause by type, and stop flakiness from returning. Use when CI is red at random, when people re-run jobs out of habit, or when a test only fails on the build server."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: quality
---

# Flaky test triage

A flaky test teaches the team to ignore red. Treat it as a production bug: sometimes the test is right, and the product really does have a race.

## 1. Measure

Run the suspect 100 times alone, 100 times with its file, and 100 times with the full suite in random order. Note the failure rate of each. Save seed, order and worker number.

| Fails | Points to |
| --- | --- |
| Alone as well | timing or randomness inside the test |
| Only with others | shared state |
| Only on CI | fewer cores, time zone, fonts, missing files |
| At certain times | dates: midnight, month end, summer time |

## 2. Repair by cause

**Timing.** Replace fixed sleeps with waiting for a condition. In unit tests, use a fake clock. Unawaited promises are the most common cause; turn on the lint rule for floating promises.

**Shared state.** Each test creates its own data with unique names and cleans up afterwards. Look for module-level variables, mocks that were not reset, one database for all workers, fixed ports.

**Order.** If B passes only after A, B is missing its setup. Run it alone and complete it.

**Randomness.** Print the seed and accept one from outside, so that a failure can be repeated.

**Unordered results.** A query without `ORDER BY`, keys of a map, files in a folder. Sort before comparing.

**Outside services.** Replace with a local fake. Keep one separate job which talks to the real thing and does not block merging.

**Animation and layout** in browser tests: disable motion, wait for the element to be stable, click by role.

## 3. If it cannot be fixed today

Quarantine: move it to a job that does not block, with an owner and a date. After the date, repair or delete. A deleted test is more honest than one that everyone skips over.

## 4. Prevent

Run new tests 20 times before merging. Show the weekly retry count where the team sees it. Automatic retries are fine only if each one is reported.

## Check

200 runs in a row are green, in random order, with the CPU slowed. Then break the code on purpose and see it fail every time.
