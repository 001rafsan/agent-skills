---
name: commit-story
description: "Shape commits and messages so that others can review them, find causes and undo single changes. Use before opening a pull request, when history consists of \"fix\" and \"wip\", or when setting commit rules for a team."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: delivery
---

# Commit story

A commit is written once and read during every search for a bug. The code shows **what**. Only the message can say **why**.

## One commit, one reason

Test: does the subject need an "and"? Then there are two. Each one builds and passes the tests, otherwise `git bisect` is useless.

## Message

```
Keep the bag when the language changes

Switching to Bangla reloaded the page before the bag was saved,
so items added in the last second were lost. Save on every change
instead of on leaving.

Fixes #214
```

- Subject up to about 60 characters, an instruction: "Add", "Keep", "Stop". It completes "If applied, this will…".
- Body: what was wrong, why this way, what was considered and rejected, what to watch out for.
- Follow the house style if there is one: `git log -20 --format=%s` shows it.

## Tidy up before review

1. `git add -p` separates changes that got mixed up.
2. Corrections to an earlier commit: `git commit --fixup <hash>`, then `git rebase --autosquash main`.
3. Order: preparation, change, use, clean-up.
4. Read your own diff from start to end as if it came from someone else. Leftover `console.log`, commented-out code, unrelated formatting.

Rewrite only what others are not building on. With a branch that is already shared, use `--force-with-lease`, never `--force`, and tell people.

## Not in a commit

Secrets, build output, personal editor settings, large files. Look at `git diff --cached --stat` before each one. Check the identity as well: `git config user.email`.

## Pull request description

What and why in two sentences, how to try it out, pictures for visible changes, risks, what is deliberately missing. A reviewer should know after 30 seconds where to look first.

## Check

`git log --oneline` of the branch reads like a table of contents. Take one commit at random, undo it with `git revert`, and see whether only that one thing disappears.
