---
name: hydration-mismatch-hunt
description: "Track down React hydration errors where server and browser render different HTML, and fix the cause instead of silencing the warning. Use when the console shows \"hydration failed\", \"text content does not match\", or when content flickers right after load."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: frontend
---

# Hydration mismatch hunt

The server sent one thing, the browser drew another on its first pass. React then throws away the server's work and renders again, slower, and sometimes loses what the user typed.

## Find it

1. Read the development error: it shows the differing text and the component stack.
2. No clear hint? Compare directly: `curl` the page and search for the text, then look at the same element in the browser.
3. Try a private window without extensions. Extensions that change the page (translators, password managers) are a frequent false alarm.
4. Cut the page in half by commenting out sections until the warning goes away.

## Causes and fixes

| Cause | Fix |
| --- | --- |
| `Date.now()`, `new Date().toLocaleString()` | pass the time from the server, and format with a fixed locale **and** time zone |
| `Math.random()`, generated ids | `useId()`, or a seeded value |
| `typeof window !== "undefined"` in render | render the same both times, change it in an effect |
| `localStorage`, theme, screen width | default first, real value in an effect, or decide in CSS |
| `<div>` in `<p>`, `<a>` in `<a>`, missing `<tbody>` | correct the HTML; the browser rearranged it |
| Data changed between the two renders | send the data along with the page |
| CSS-in-JS class names | the library's server setup is missing |

## The two-pass pattern

```jsx
const [ready, setReady] = useState(false);
useEffect(() => setReady(true), []);
return <span>{ready ? localValue : fallback}</span>;
```
Give the fallback the same size. For outside stores, `useSyncExternalStore` with a server snapshot is the cleaner form.

## Last resorts

- `suppressHydrationWarning` on one element whose text truly differs, such as a clock. It covers one level only and hides real bugs if used widely.
- Client-only rendering for a widget that has no meaning on the server, such as a map, with a placeholder of the same size.

## Check

Production build, not only development. Set the machine to another time zone and language, load with a dark theme saved, and with an old saved bag. The console stays empty.
