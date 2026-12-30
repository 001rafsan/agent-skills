---
name: api-contract-first
description: "Agree on the shape of an HTTP API before building it, covering resources, errors, paging, versions and idempotency, so front end and back end can work in parallel. Use when designing new endpoints, reviewing an API, or when clients keep breaking after server changes."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: backend-security
---

# API contract first

## Steps

1. **List what the client has to do,** as sentences: "show my last ten orders", "cancel an order that has not shipped". Endpoints follow from these, not from tables.
2. **Write three real examples** per operation: success, the most likely failure, the empty case. Read them with the person who will call them. Most disagreements appear here and cost nothing.
3. **Put it into OpenAPI** or shared types, and generate the client, the mock server and the request checks from that one file.
4. **Build both sides** against the mock. Run a contract test in CI so the real server cannot drift.

## Conventions worth fixing once

| Topic | Choice |
| --- | --- |
| Names | plural nouns, `/orders/{id}`; actions that are not edits: `POST /orders/{id}/cancel` |
| Dates | ISO 8601 with zone, `2027-01-12T09:30:00Z`; calendar days without a time |
| Money | whole number in the smallest unit plus currency: `{ "amount": 125000, "currency": "BDT" }` |
| Ids | strings, even if they are numbers today |
| Lists | always an object, `{ "items": [], "next": "…" }`, so fields can be added |
| Paging | cursor for things that change, page numbers only for stable data |
| Empty | `[]` for no items, `null` for unknown, and never leave a documented field out |

## Repeated requests

Phones lose connections after sending. Every `POST` that creates or charges accepts an `Idempotency-Key`. Store the key with the first answer for 24 hours; the same key returns the same answer; the same key with a different body gives 422.

## Changing it later

Safe: new optional input, new output field, new endpoint. Breaking: removing or renaming, new required input, narrower values, a different meaning. A new value in a fixed list also breaks strict clients, so say in the documentation that lists may grow.

For a breaking change: add the new beside the old, watch who still uses the old, set a date, send a `Sunset` header, then remove.

## Check

Can a stranger make the first successful call within ten minutes from the document alone? Does each endpoint state who may call it, its limits, and all its error codes?
