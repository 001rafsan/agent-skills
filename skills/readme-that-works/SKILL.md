---
name: readme-that-works
description: "Write a README that lets a stranger understand, run and trust a project within a few minutes. Use when publishing a repository, handing over code, or when people keep asking how to start a project."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: content-seo
---

# README that works

Readers arrive with four questions, in this order: What is it? Does it do what I need? How do I run it? Can I rely on it?

## Structure

1. **Name and one sentence** saying what it does and for whom. No history.
2. **A picture or short clip,** or for a library the smallest useful example with its output.
3. **Live link,** if there is one.
4. **Start:** exact commands from an empty folder to the first result, in one block. Name the required versions.
```bash
git clone … && cd project
npm install
npm run dev        # http://localhost:3000
```
5. **How to do the three most frequent things.**
6. **Settings:** table with name, meaning, default, required or not.
7. **Where things are:** 5 to 10 lines on the most important folders. More goes stale.
8. **State and limits:** what works, what does not, what is only a demo.
9. **Licence and credits.**

Everything else, such as architecture, contributing and long guides, goes into `docs/`.

## Write

- Test the commands in a fresh clone or container. That is the only way to discover missing steps.
- Commands without `$`, so they can be copied.
- Pictures under 500 KB, inside the repository, with `alt`.
- Badges only if somebody acts on them. Three at most.
- Date statements that go out of date: "As of January 2027".

## Honest

Say if it is an experiment, a study of another product, or a fork, and link to the original. Do not write "production ready" if it runs in no production. List what you took from others and under which licence; permissive licences also ask for this.

## Check

Somebody who does not know the project follows it on their own computer while you watch silently. Every question becomes a line. Time from clone to first result: under five minutes.
