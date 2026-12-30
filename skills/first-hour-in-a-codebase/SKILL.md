---
name: first-hour-in-a-codebase
description: "Understand an unfamiliar repository quickly by running it, following one request through it and writing a short map. Use when joining a project, taking over code, or before making a first change in a repository you do not know."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: delivery
---

# First hour in a codebase

Do not read from top to bottom. Follow one real thing from the click to the database.

## 0 to 10 minutes: surroundings

- README, the scripts in the package file, CI configuration (it shows how it is **really** built and tested), environment example.
- `git log --since="3 months ago" --name-only --format= | sort | uniq -c | sort -rn | head -20`: files that change often are the heart, or the wound.
- `git shortlog -sn --since="1 year ago"`: whom you can ask.

## 10 to 25: run it

Start it and use the main function. Write down each step that was not documented. If it will not start within 15 minutes, that is your first finding; work with the tests meanwhile.

## 25 to 45: one thread

Choose something visible, such as "save an order". Search for the text on the button. From there: handler, request, route, logic, query, answer. Note file and line at each station. You now know the layers, the naming and how errors are handled.

## 45 to 60: the map

Half a page:

1. What does it do, for whom?
2. Entry points: web, API, jobs, command line.
3. Main folders, one line each.
4. Where state lives: database, cache, files, outside services.
5. Conventions seen: names, errors, tests, styles.
6. Traps: generated files, dead code, things that look alike.
7. Open questions, with whom to ask.

Mark what you have **seen** and what you **suspect**.

## Then change something small

A text, a test, a missing check. It takes you through the whole path of branch, tests, review and release, and shows where that path is broken.

## Hold back

In the first week do not judge out loud. Odd code often has a reason: `git blame` and the linked issue explain more than the code. Write improvements on a list, and look at it again after a month.
