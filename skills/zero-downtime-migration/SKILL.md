---
name: zero-downtime-migration
description: "Change a live database schema in small safe steps without locking tables or breaking the running version of the app. Use when renaming or removing columns, adding constraints or indexes to large tables, or splitting tables in production."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: backend-security
---

# Zero-downtime migration

During a release, old and new code run at the same time. Every step of the schema must work with both.

## Expand, move, contract

Renaming `phone` to `mobile`:

1. **Expand.** Add `mobile`, nullable. Release code that writes both and reads `phone`.
2. **Move.** Copy old rows in batches.
3. **Switch.** Release code that reads `mobile` and still writes both. Watch for a day or more.
4. **Contract.** Stop writing `phone`. Later, drop it.

Four small releases, each of which can be undone. One big one cannot.

## What locks in PostgreSQL

| Statement | Problem | Instead |
| --- | --- | --- |
| `create index` | blocks writes | `create index concurrently`, outside a transaction |
| `add column … default` a constant | fine since version 11 | a volatile default (`random()`) rewrites the table |
| `set not null` | scans the table under a lock | add `check (x is not null) not valid`, `validate constraint`, then `set not null`, then drop the check |
| `add foreign key` | locks both tables | `not valid` first, then `validate constraint` |
| `alter type` | usually rewrites | new column and move |

Even a quick `alter table` can stop everything: it waits behind a long query, and everyone else queues behind it. So always:

```sql
set lock_timeout = '3s';
set statement_timeout = '15min';
```
If it times out, try again later. Better a failed migration than a frozen shop.

## Moving data

Batches of 1,000 to 10,000 by primary key, commit each, short pause, stop when replication falls behind. Make it repeatable (`where mobile is null`), so it can be interrupted and continued. Show progress.

## Before running

- Try it on a copy with production size and note the time.
- Know the way back for each step. After dropping a column there is none except a backup.
- Do not mix schema and data changes in one migration file.

## Check

Old code against the new schema and new code against the old one, both with the smoke tests. Afterwards: invalid indexes (`select indexrelid::regclass from pg_index where not indisvalid`), row counts old against new, and slow queries.
