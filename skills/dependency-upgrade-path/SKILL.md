---
name: dependency-upgrade-path
description: "Upgrade frameworks and libraries step by step with a plan, a safety net and a way back, including major versions. Use when packages are outdated, a security notice arrives, or a big framework migration is due."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: delivery
---

# Dependency upgrade path

## Look first

1. `npm outdated` and `npm audit`. Sort into: security, major version, the rest.
2. For a security notice: is the affected function used, and reachable from outside? A leak in a build tool is not a fire. One in your upload handler is.
3. For every major version read the migration guide and the known issues of the first point releases. Write down what affects you, with a search for places in the code.

## Order

1. Tools without influence on the product (types, linters, test runner).
2. Small and patch versions, all together.
3. Major versions **one at a time**, from the bottom up: runtime, build tool, framework, then add-ons.
4. Several major versions behind? Go through each one. The guides assume that, and warnings of version n tell you what breaks in n+1.

## For each step

1. Green tests before. Smoke tests and pictures of the main screens if there are few tests.
2. Upgrade, run the official codemod, commit the result separately.
3. Work through warnings, then errors, then differences in the pictures.
4. Look at bundle size and start time.
5. Release alone, not together with a new feature. If something goes wrong, there is only one suspect.

## When something is in the way

- An add-on does not support the new version: is there a maintained successor, can you do without, can `overrides` bridge the gap for a while? Note it with a date.
- Strange errors: two versions of the same package. `npm ls react`.
- Works locally but not in CI: lock file not committed or different Node version.

Never switch off types or tests in order to get through.

## Way back

Version and lock file in one commit, so that `git revert` is enough. Careful with steps that change data or stored formats: no way back without preparation.

## Afterwards

A bot that suggests small updates weekly, bundled, and merges when the tests are green. A date every three months for major ones. Regular small steps are cheaper than one large one every three years.

## Check

Fresh clone, fresh install, tests, build, start. No new warnings in the console. A list of what was postponed and why.
