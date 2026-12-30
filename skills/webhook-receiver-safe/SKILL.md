---
name: webhook-receiver-safe
description: "Receive webhooks from payment, courier or messaging providers without losing, duplicating or trusting forged events. Use when integrating Stripe, SSLCommerz, bKash, GitHub, WhatsApp or similar callbacks, or when events are processed twice or go missing."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: backend-security
---

# Safe webhook receiver

Assume that each event can be forged, arrive twice, arrive late, arrive out of order, or not arrive.

## The receiver

1. **Read the raw body** before any parser touches it. Signatures cover exact bytes.
2. **Verify** the signature with a constant-time comparison, and reject timestamps older than 5 minutes.
3. **Store** the event with the provider's event id as a unique key.
4. **Answer 200** at once, within a second or two.
5. **Work** afterwards from the stored row, in a job.

```js
app.post("/hooks/pay", express.raw({ type: "*/*", limit: "200kb" }), async (req, res) => {
  const mac = createHmac("sha256", SECRET).update(req.body).digest(), sent = Buffer.from(req.get("x-signature") ?? "", "hex");
  if (sent.length !== mac.length || !timingSafeEqual(sent, mac)) return res.sendStatus(401);
  const e = JSON.parse(req.body);
  await db.query("insert into events (id, type, body) values ($1, $2, $3) on conflict (id) do nothing", [e.id, e.type, e]);
  res.sendStatus(200);
});
```

Some providers sign differently or not at all. Then treat the event as a hint only, and ask their API for the truth before acting.

## The worker

- One event, one transaction: change the order and mark the event as done together.
- **Out of order:** do not copy the state from the event blindly. Compare versions or fetch the current state. "Paid" after "refunded" must not reopen an order.
- Unknown types: store, ignore, do not fail.
- Failures: retry with growing pauses, then set aside in a list somebody looks at.

## The safety net

Every night, or every ten minutes for payments, ask the provider for all recent records and compare them with your own. This finds what never arrived. It is not optional for money.

## Secrets

One per provider and environment. Accept old and new together during a change. Never in the address, since addresses are logged.

## Check

Send the same event five times: one effect. Send events in reverse order: correct end state. Change one byte: 401. Stop the worker for an hour: everything is processed afterwards. Return 500 on purpose and watch how the provider repeats.
