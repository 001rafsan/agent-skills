---
name: secret-sweep
description: "Find API keys, passwords, private keys and personal data in a project before it is shared or published, and deal properly with anything already leaked. Use before pushing to a public repository, handing over code, or when a key may have been exposed."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: backend-security
---

# Secret sweep

## Before publishing

1. **See what would really be shared:** `git ls-files`, not the folder listing.
2. **Scan:** `python scripts/sweep.py .` checks every file git would share for known key formats, long random strings next to words like "secret", private key blocks, `.env` files, database addresses with passwords, personal folder paths, emails and phone numbers. It prints file, line and type, never the value itself.
3. **Scan the history as well:** `python scripts/sweep.py . --history`. A key deleted yesterday is still in yesterday's commit.
4. **Look at what scanners miss:** screenshots, `.har` files, database dumps, notebooks with output, source maps, build folders, photo location data, log files.
5. **Front-end bundle:** build, then search the output. Whatever is prefixed for the browser (`NEXT_PUBLIC_`, `VITE_`) is public by design, so it must only hold values that are allowed to be.
6. **Commit identity:** `git log --format='%ae' | sort -u`. Use a no-reply address if the private one should not be public.

## Judge findings

| Finding | Usually |
| --- | --- |
| Firebase web key, publishable payment key | meant to be public, but restrict by domain and check the rules behind it |
| Example or test value | mark it clearly, such as `sk_test_example` |
| Key in a test file | real more often than people think; try whether it still works only if it is yours |

## If something leaked

Order matters:

1. **Revoke** the key at the provider. Now, before cleaning anything. Bots find new keys on public hosts within minutes.
2. **Replace** it wherever it is used.
3. **Look** at the provider's logs for use since the commit.
4. **Then clean** the history (`git filter-repo`) if it is worth it. Copies and forks remain, so cleaning never replaces step 1.
5. Write down what happened and tell those affected if personal data was involved.

## Prevent

`.env` in `.gitignore`, and an `.env.example` with empty values. A pre-commit hook with this script. Push protection switched on at the host. Short-lived, narrowly scoped keys, one per use, so that revoking one hurts little.
