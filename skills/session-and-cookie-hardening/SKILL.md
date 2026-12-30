---
name: session-and-cookie-hardening
description: "Review and fix how a web app keeps people signed in, covering cookie flags, token storage, expiry, logout and cross-site request forgery. Use when building authentication, preparing a security review, or when sessions never expire or cannot be revoked."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: backend-security
---

# Session and cookie hardening

## Default that fits most web apps

A random session id in a cookie, the session itself on the server.

```
Set-Cookie: __Host-session=<256 random bits>; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=1209600
```

| Part | Protects against |
| --- | --- |
| `HttpOnly` | theft by injected scripts |
| `Secure`, `__Host-` | plain HTTP, and subdomains setting it |
| `SameSite=Lax` | most cross-site form posts |
| Store only a hash on the server | a leaked database handing out sessions |

Tokens in `localStorage` can be read by every script on the page, including the analytics snippet somebody adds next year.

## If you use JWTs

- Short life, 5 to 15 minutes, with a refresh token in an `HttpOnly` cookie that changes at each use. If an old refresh token appears again, end the whole family: someone copied it.
- Fix the algorithm on the server, check `exp`, `iss` and `aud`.
- Nothing private inside; the content is readable by anyone.

## Life of a session

1. **Sign-in:** always create a new id. Keeping the old one allows session fixation.
2. **While used:** idle limit (14 days for shops, 30 minutes for admin) and an absolute limit.
3. **Sensitive actions:** ask again for a password, passkey or code before changing email, payout or deleting.
4. **Logout:** delete it on the server, not only the cookie.
5. **Password change or "this was not me":** end all other sessions.
6. Show people their devices, with a way to sign each one out.

## Cross-site requests

`SameSite=Lax` still sends cookies on top-level GET, so GET must never change anything. For writes, also compare the `Origin` header with your own address, or use a token. With `SameSite=None`, a token is required.

## CORS

An exact list of origins. Never reflect the incoming origin together with `Allow-Credentials: true`.

## Check

- Copy the cookie, sign out, use the copy: must fail.
- Sign in twice: different ids.
- Post from another origin: refused.
- `document.cookie` does not show the session.
- Look for tokens in addresses, logs and error reports.

Test only on systems you own or are allowed to test.
