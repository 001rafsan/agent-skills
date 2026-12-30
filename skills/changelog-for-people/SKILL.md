---
name: changelog-for-people
description: "Write release notes that tell users what changed for them, what they need to do and what was fixed, instead of listing commits. Use when preparing a release, a version update or an app store \"what's new\" text."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: content-seo
---

# Changelog for people

A commit log says what developers did. A changelog says what is different for the reader tomorrow morning.

## Collect

`git log v1.4.0..HEAD --no-merges --format="%s (%h)"`, plus closed issues. Sort every entry by one question: **does a user notice it?** If not, leave it out or collect all of these in one line at the end.

## Write

Order by importance for the reader:

1. **You need to do something** (breaking changes): what, by when, exactly how, with an example of before and after.
2. **New:** what is possible now, and where to find it.
3. **Better:** noticeable changes, with numbers if they were measured.
4. **Fixed:** describe what people saw, not the cause.
5. **Security:** which versions, how serious, what to do. Do not play it down.

| Commit | Entry |
| --- | --- |
| fix null in cart reducer | The bag no longer empties when you switch language. |
| refactor search idx | Search finds medicines spelled in Banglish: "napa ekstra". |
| bump deps | (leave out) |

Present tense or past tense, but the same everywhere. One line each, a second only if needed. A picture for visible changes.

## Version numbers

For libraries: first number for breaking changes, second for new things, third for repairs. For apps, people understand dates better: "January 2027".

## By place

- **Repository:** `CHANGELOG.md`, newest first, with an "Unreleased" part that grows with every pull request. Then nobody has to reconstruct anything on release day.
- **App store:** two or three sentences, the best thing first. "Bug fixes and improvements" wastes the only text regular users read.
- **In the product:** a quiet dot on "What's new", never a window that interrupts work.
- **API customers:** email before breaking changes, with a deadline, and once more shortly before.

## Check

Someone who only uses the product reads it and says which entry affects them. If they cannot, the entries are still commits. Try out every instruction under point 1 once.
