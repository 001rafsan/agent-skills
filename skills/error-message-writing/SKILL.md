---
name: error-message-writing
description: "Write error messages that say what happened, why and what to do next, for users, API clients and logs. Use when creating or reviewing error texts, when support gets screenshots of cryptic messages, or when designing API errors."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: quality
---

# Error message writing

## For people using the product

Three parts, in this order, as short as possible:

1. **What** did not happen: "The photo was not uploaded."
2. **Why**, if it helps them: "It is larger than 10 MB."
3. **Next step**: "Choose a smaller one, or we can shrink it for you."

| Instead of | Write |
| --- | --- |
| Invalid input | Enter the date as day, month, year |
| Error 0x80070057 | We could not open this file. Try saving it as PDF first. |
| Something went wrong | We could not reach the bank. You have not been charged. Try again in a minute. |
| You entered a wrong password | That password does not match. Try again or get a sign-in link. |

- Always answer the fear: was I charged, is my work lost, did it send twice?
- No blame, no "please" and "sorry" in every line, no jokes about money or health.
- Put it next to the cause. Keep it until it is solved. Colour plus an icon plus words.
- If it is ours, say so and give a reference to quote.
- Never offer an action that cannot help. "Try again" on a permission problem wastes time.

## For programs calling your API

```json
{ "error": { "code": "phone_taken", "message": "This phone number already has an account.", "field": "phone", "request_id": "req_8f2c" } }
```

- `code` is stable and documented; programs depend on it. `message` may change.
- Status: 400 malformed, 401 who are you, 403 not allowed, 404 missing, 409 conflict, 422 understood but wrong, 429 too many with `Retry-After`, 5xx our fault.
- Return all field errors at once, not one per attempt.
- No stack traces, table names or file paths.

## For logs

What was attempted, for which id, with which inputs (without secrets and personal data), the original error with its stack, the request id. "Payment 8812 failed: gateway timeout after 10 s, attempt 2 of 3" is worth a hundred lines of "Error".

## Steps

Collect every error string in the code, sort by how often it really occurs, and rewrite the top twenty first. Read each aloud to someone who does not program and ask what they would do next.
