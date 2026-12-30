---
name: payment-state-machine
description: "Model orders and payments as explicit states with allowed transitions so money is never lost, taken twice or marked paid wrongly. Use when integrating any payment gateway, wallet or cash on delivery, or when orders end up in impossible states."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: backend-security
---

# Payment state machine

Never keep payment status in several true-or-false fields. `paid = true, refunded = true, cancelled = false` means nothing.

## States of one payment attempt

```
created → pending → paid → partly_refunded → refunded
             ├────→ failed
             └────→ expired → (late success) → review
```

One order has several attempts. The order is paid when the sum of paid attempts minus refunds covers the total.

## Rules

1. **Only the server moves states,** based on an answer from the provider's API. The browser returning to `/success` proves nothing; anyone can type that address.
2. **A table of allowed moves** in code, everything else refused and logged.
```sql
update payments set state = 'paid', paid_at = now() where id = $1 and state = 'pending' returning id;
```
No row returned means that somebody else was faster or the move is illegal. Do nothing.
3. **Check amount, currency and your own reference** in the provider's answer, not only "success".
4. **Whole numbers** in the smallest unit.
5. **Never delete.** Keep each attempt and raw answer, without card data.
6. **One effect per move:** write "send receipt" to an outbox table in the same transaction, and send from there.

## The hard moment: unknown

A timeout is not a failure. The money may have moved. Stay in `pending`, ask the provider for the status with growing pauses, and tell the person: "We are checking your payment. Do not pay again." After the provider's own limit, mark it as expired. If success comes later, send it to `review`, then fulfil or refund.

## Cash on delivery

`pending` until the courier has handed the money over, not at delivery. Track three amounts: collected, courier fee, received. They will differ, and somebody has to notice.

## Daily check

Compare your list with the provider's report by reference: missing here, missing there, different amount. Zero differences, or a person looks at it.

## Check

Double click on pay; closing the browser right after paying; two callbacks at the same moment; a wrong amount; success after expiry; refunding more than was paid; the provider being down for an hour.
