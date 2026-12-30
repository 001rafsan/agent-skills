---
name: agent-skill-writer
description: "Write a SKILL.md that an AI agent picks at the right moment and follows well, with a sharp description, checkable steps and tested scripts. Use when creating or improving an agent skill, or when a skill never triggers or gives vague results."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: delivery
---

# Agent skill writer

A skill is advice for a capable colleague who does not know your house rules. Leave out what they know anyway. Put in what they would get wrong.

## Is it worth a skill?

Yes, if the same explanation has been given three times, or if results without it are regularly wrong in the same way. First do the task **without** the skill and note the mistakes. They are the table of contents.

## Description

It alone decides whether the skill gets used. Two parts: what it does, and when to reach for it, in the words people really type.

> Find oversized images in a website and set a weight limit per use. Use when a page is slow, when a site has many photos, or before launching anything image-heavy.

Not "Helps with images". Not a list of 30 keywords. Up to 1,024 characters, third person. If two skills could answer the same request, sharpen both.

## Body

1. **Goal** in one or two sentences.
2. **Steps** with decisions: "If X, then Y, otherwise Z". Tables for choices.
3. **Numbers instead of adjectives:** "under 200 KB", not "small".
4. **Reasons** where a rule looks strange. Agents apply a rule sensibly to new cases if they know the reason.
5. **Traps** you have really fallen into.
6. **Check:** how to see that it is finished, with something that can fail.

Under about 500 lines. Move long lists and special cases to `references/` and say when to read them. Repeated calculations go into `scripts/`.

## Scripts

No installation if possible, `--help`, clear errors, relative paths, nothing destructive without a flag. Test them on Windows as well.

## Own work

Write in your own words. If you take over text or code from elsewhere, check the licence, keep the notice and name the source. No keys, no customer names, no private paths.

## Test

- Five requests that should trigger it and five similar ones that should not.
- The original task again, in a fresh session: are the mistakes gone? What does it do unnecessarily?
- `python scripts/check.py <folder>` checks the form: name, description, length, links, private paths.

Remove every sentence whose absence changes nothing.
