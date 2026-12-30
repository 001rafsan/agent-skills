---
name: smoke-suite-playwright
description: "Create a small, fast set of browser tests that protects the few journeys a product cannot live without. Use when a project has no end-to-end tests, when releases break basic things, or when an existing suite is slow and ignored."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: quality
---

# Playwright smoke suite

Five tests that everyone trusts are worth more than two hundred that people re-run until green.

## Choose the journeys

What would make the owner call you at night? Usually: the home page opens, search finds something, an order goes through, sign-in works, the admin sees the order. That is the suite.

## Write

```ts
import { test, expect } from "@playwright/test";

test("a visitor can order with cash on delivery", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("searchbox").fill("napa");
  await page.getByRole("option", { name: /Napa 500/ }).click();
  await page.getByRole("button", { name: "Add to bag" }).click();
  await page.getByRole("link", { name: /Checkout/ }).click();
  await page.getByLabel("Phone").fill("01700000000");
  await page.getByRole("button", { name: /Place order/ }).click();
  await expect(page.getByRole("heading", { name: /Order \d+/ })).toBeVisible();
});
```

- Find things by role and name, like a person. This also catches missing labels.
- Never `waitForTimeout`. Wait for something visible with `expect(…).toBeVisible()`.
- One journey per test, no dependence on another test's leftovers.
- Create data through the API, act through the page.

## Fail on silent trouble

In a shared fixture, collect `pageerror`, console errors and responses of 400 or higher, and fail the test if any appear. This finds more bugs than the assertions do.

## Settings worth having

- Two projects: desktop Chrome and a phone profile. Add WebKit if customers use iPhones.
- `trace: "on-first-retry"`, `screenshot: "only-on-failure"`.
- `retries: 1` in CI, and treat every retry as a bug to look into.
- Start the production build through `webServer`, not the development server.

## Where to run

On every pull request against a preview, and after each release against production with a test account. Keep the total under three minutes; beyond that, people stop waiting.

## Check

Break the order button on purpose. If the suite stays green, it protects nothing.
