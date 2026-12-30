---
name: small-diff-plan
description: "Split a large change into a series of small, safe, reviewable steps that can each be released. Use when a feature or refactor touches many files, when pull requests wait for days, or when long-lived branches cause conflicts."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: delivery
---

# Small diff plan

A change of 200 lines gets a review. One of 2,000 gets a "looks good".

## Slice it

1. **Write the end state** in three sentences.
2. **Look for the seam:** where can old and new exist side by side? A function, a flag, a route, an interface.
3. **Order the steps** so that after each one the software works and could stay that way:

| Step | Kind | Visible? |
| --- | --- | --- |
| 1 | prepare: rename, move, extract, no change in behaviour | no |
| 2 | add the new, unused, with tests | no |
| 3 | use it in one place, behind a flag | for you |
| 4 | move the rest over | bit by bit |
| 5 | delete the old and the flag | no |

4. Never mix moving and changing. A moved file with three changed lines hides those three lines.
5. Each step has its own reason in the description: "First of five: extracts price calculation, so that step 3 can replace it."

## Ways to cut

- **Through all layers, thin:** first only the simplest case from the screen to the database, then the variants.
- **By risk:** try out the uncertain part first, even ugly. If it does not work, you have lost a day and not a month.
- **By data:** read from new, write to both, then switch.

## When it cannot be split

Automatic changes across 300 files (formatting, renaming by tool): a separate pull request, with the command in the description. The reviewer checks the command and random samples.

## Stacked work

Do not wait for step 1 to be merged: branch 2 is based on branch 1. After each merge, rebase the rest. More than three on top of each other becomes tiring.

## Finish

Step 5 belongs to the task. Put a date on the flag. Half-finished migrations are the most expensive kind of old code, because everyone now has to know both ways.

## Check

Can every step be undone on its own? Would the product be fine if the work stopped after any step? Is each explained in two sentences without "and also"?
