---
name: row-level-security-check
description: "Verify that database row level security really stops users from reading or changing other people's data, with tests per role and table. Use before launching a Supabase or multi-tenant Postgres app, or after adding tables or policies."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: backend-security
---

# Row level security check

When the browser talks to the database directly, the policies are the entire back end. A table without them is public.

## 1. Find the gaps

```sql
select c.relname, c.relrowsecurity as enabled, c.relforcerowsecurity as forced, count(p.polname) as policies
from pg_class c join pg_namespace n on n.oid = c.relnamespace left join pg_policy p on p.polrelid = c.oid
where n.nspname = 'public' and c.relkind in ('r', 'p') group by 1, 2, 3 order by 2, 4;
```

- `enabled = false`: open to whoever has rights to the table.
- Enabled without policies: closed to everyone but the owner. Safe, though probably not intended.
- Views run with the rights of their owner. Set `security_invoker = true` (version 15 and later).
- Functions with `security definer` skip policies. Each needs its own check and a fixed `search_path`.

## 2. Read each policy

- `using` filters rows that can be seen or touched. `with check` limits what may be written. An update without `with check` reuses `using`; an insert needs `with check`.
- `using (true)` is only right for truly public data.
- Permissive policies are joined with **or**: one generous policy cancels all the strict ones.
- Roles or tenant ids taken from data that the user can edit are not proof.

## 3. Test like an attacker

Two users in two organisations, plus one who is not signed in. For **every** table try: read all, read by id, insert with someone else's owner id, change the owner id, delete. Use the same public key and token as the browser.

```sql
begin; set local role authenticated; set local request.jwt.claims = '{"sub":"USER_B"}';
select count(*) from orders where user_id <> 'USER_B'; -- must be 0
rollback;
```
Put these in the test suite. A new table without a test should fail the build.

## 4. Also check

Files in storage have their own rules. Realtime channels too. Service keys exist only on the server; search the front-end bundle for them. Error messages do not reveal whether a row exists.

## 5. Speed

Index the columns used in policies. Wrap the user lookup: `(select auth.uid()) = user_id` is calculated once instead of once per row.

## Report

A table of tables by roles by actions, with allowed or refused, as measured, not as planned. Only test systems you own or are authorised to test.
