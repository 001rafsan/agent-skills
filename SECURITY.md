# Security Policy — `001rafsan/agent-skills`

## Core Security Principles

1. **Isolation from Production Workspaces:** Skills in this registry must never depend on private repositories, internal endpoints, or user-specific credentials.
2. **Secret-Free Enforcement:** Commits are scanned automatically via GitHub Actions for `.env` files, API keys, bearer/PAT tokens, and private keys.
3. **Portable Execution:** Scripts and `SKILL.md` instructions must use relative paths within the skill folder and avoid embedding local user profiles.
4. **Authorized Use Boundary:** Any diagnostic or protocol-analysis skill must enforce authorized-only scope and prevent unauthorized credential cloning or security control bypass.

## Reporting Vulnerabilities

Please report suspected secret exposure, unsafe script behavior, or policy issues privately via GitHub Security Advisories (`Security` -> `Report a vulnerability`).
