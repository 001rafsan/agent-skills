---
name: postgres-schema-review
description: "Review a PostgreSQL schema for wrong types, missing constraints, weak indexes and designs that will hurt later. Use when designing tables, before a first release, or when queries are slow and data has become inconsistent."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: backend-security
---

# Postgres schema review

The database outlives the application. Whatever it does not forbid will happen.

## Types

| Meaning | Use | Not |
| --- | --- | --- |
| Moment | `timestamptz` | `timestamp`, text |
| Calendar day | `date` | `timestamptz` |
| Money | `bigint` in the smallest unit, or `numeric` | `float`, `money` |
| Text | `text` with a `check` on length | `varchar(255)` out of habit |
| Id | `bigint generated always as identity`, or UUID version 7 | `serial`, random UUID on huge tables |
| Fixed list | `text` with `check (status in (…))`, or a lookup table | free text |

## Constraints

1. `not null` by default. Every column that may be null needs a reason and a meaning.
2. Foreign keys everywhere, with a deliberate `on delete`: `restrict` for money, `cascade` only for true parts.
3. Unique rules live in the database. "One active subscription per customer": `create unique index on subscriptions (customer_id) where status = 'active';`
4. No overlapping bookings: an exclusion constraint on `(room_id with =, during with &&)`. Checking in code loses against two people at the same second.

## Indexes

- Postgres does not index foreign keys by itself. Add them.
- Order of columns: equality first, then range or sort. `(shop_id, created_at desc)` serves "latest orders of this shop".
- Look at `pg_stat_user_indexes` for `idx_scan = 0`: each unused index slows writes.
- Case-insensitive email: index on `lower(email)`. Searching inside text: `pg_trgm`.

## Look out for

- Lists in a comma-separated column. Use a table or an array.
- A `data jsonb` column that slowly takes over. Fine for outside payloads, wrong for things you filter and join by.
- Prices only referenced from the product. Copy name and price into the order line; history must not change.
- `deleted_at` without partial indexes and views. Every query will one day forget it.

## Measure

`explain (analyze, buffers)` on the ten most frequent queries, with a realistic amount of data. Compare estimated and actual rows. A factor of 100 between them means that statistics are missing.

## Report

Order by damage: data can become wrong, will be slow at 100 times the size, untidy. For each: the example that breaks it and the statement that fixes it.
