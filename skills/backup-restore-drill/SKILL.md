---
name: backup-restore-drill
description: "Set up backups for a small product and prove they work by restoring them on a schedule. Use when a project has a database or uploads that matter, when nobody has tested the backup, or before risky changes."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: backend-security
---

# Backup and restore drill

Nobody needs a backup. People need a restore.

## Two numbers first

Ask the owner:

- How much work may be lost? (one day, one hour, nothing)
- How long may it be down? (a day, an hour)

The answers decide the method and the price. "Nothing" and "never" cost real money, so say it out loud.

## What to save

Database, uploaded files, configuration and environment variables (encrypted), DNS records, and a list of outside services with who can sign in. Code is already in Git; the rest is what gets forgotten.

## How

| May lose | Method |
| --- | --- |
| a day | nightly `pg_dump -Fc` |
| minutes | continuous archiving with point-in-time recovery |
| almost nothing | that, plus a replica |

A replica is not a backup. It copies the mistaken `delete` within a second.

Three copies, two places, one that the server itself cannot delete (separate account, object lock). Ransomware and leaked keys go for the backups first. Keep 7 daily, 4 weekly, 12 monthly, and check this against privacy rules on deleting data.

## The drill, every three months

1. Pick a backup at random, not the newest.
2. Somebody other than the person who set it up follows the written steps on an empty machine.
3. Start the clock.
4. Compare: number of rows in the main tables, latest order, open ten uploaded files, sign in, run the main journey.
5. Stop the clock. Write down the time, what was missing in the steps, and the date.

An untested step fails: the password is on the broken server, the extension is not installed, the disk is too small.

## Watch

Alert when the **newest good** backup is older than expected or much smaller than the previous one. An alert only on errors stays silent when the job never starts.

## Quick helper before risky work

`create table orders_20270112 as table orders;` takes seconds, and turns a bad evening into five minutes. Note a date for deleting it.

## Check

You can answer without looking: when was the last restore, how long did it take, and who else could do it.
