# 100 skills, now in one place

**All my skills for AI coding agents, in one repository, UI first.** Each one is a short, practical guide in the open `SKILL.md` format: when to use it, what to decide, which numbers to aim for, and how to check the result. Written by [@001rafsan](https://github.com/001rafsan), free under the MIT licence.

14 of them bring a small script that measures instead of guessing (marked ⚙). The scripts install nothing: Node 18 or Python 3.9 is enough. They are tested on every push.

**[Search all 100 on my website →](https://001rafsan.github.io/rafsan01/#/skills)** Type a keyword such as `contrast`, `payment` or `বাংলা`.

## Install

All 100 at once:

```bash
npx skills add 001rafsan/agent-skills --skill "*"
```

Or pick from the list:

```bash
npx skills add 001rafsan/agent-skills
```

Or take one:

```bash
npx skills add 001rafsan/agent-skills --skill contrast-audit
```

Or copy a folder from [`skills/`](./skills) into the skills folder of your agent, for example `.claude/skills/` in a project for Claude Code.

## Use

Agents pick a skill by its description, so describe the problem in normal words:

- "The text on this card is hard to read" → `contrast-audit`
- "Customers type medicine names in Banglish and find nothing" → `banglish-search-index`
- "The checkout loses people in Bangladesh" → `checkout-bangladesh`
- "Players say the dice are rigged" → `fair-dice-and-shuffle`

The scripts also work alone:

```bash
node skills/contrast-audit/scripts/contrast.mjs "#9ca3af/#f8fafc"
# #9ca3af   #f8fafc    2.42  4.5  FAIL  try #6d747f (4.50)
```

## The skills

<!-- index:start -->
### UI foundations

Type, colour, spacing, depth, icons and tokens.

| Skill | What it does |
| :--- | :--- |
| **[fluid-type-scale](./skills/fluid-type-scale/SKILL.md)** ⚙ | Build a type scale that grows smoothly from phone to desktop with CSS clamp(), including line height, letter spacing and line length per step. |
| **[contrast-audit](./skills/contrast-audit/SKILL.md)** ⚙ | Check every text and background pair in an interface against WCAG 2.2 contrast ratios and repair the failures without changing the hue. |
| **[oklch-palette-builder](./skills/oklch-palette-builder/SKILL.md)** ⚙ | Turn one brand colour into a full set of ramps, neutrals and semantic colours using OKLCH, with contrast built in. |
| **[spacing-rhythm](./skills/spacing-rhythm/SKILL.md)** | Replace scattered margins and paddings with one spacing scale and clear rules for what sits close and what sits apart. |
| **[layout-grid-recipes](./skills/layout-grid-recipes/SKILL.md)** | Choose the right CSS layout for a page or component, from auto-fitting cards to full-bleed editorial pages, using grid, subgrid and container queries. |
| **[surface-and-depth](./skills/surface-and-depth/SKILL.md)** | Decide when to use shadows, borders, blur and layers so an interface has believable depth without looking muddy. |
| **[icon-set-consistency](./skills/icon-set-consistency/SKILL.md)** | Make every icon in a product look like it came from one hand, with matching stroke, size, alignment and accessible names. |
| **[dark-theme-pass](./skills/dark-theme-pass/SKILL.md)** | Add or repair a dark theme so it is comfortable, readable and free of flashes, rather than an inverted light theme. |
| **[design-token-extraction](./skills/design-token-extraction/SKILL.md)** | Pull colours, sizes, radii and shadows out of an existing codebase into a small set of named tokens, then migrate to them safely. |
| **[ui-state-matrix](./skills/ui-state-matrix/SKILL.md)** | List and design every state a screen can be in, including empty, loading, partial, error, offline and too much data, before building it. |

### UI components

Forms, search, tables, dialogs, menus and the states people forget.

| Skill | What it does |
| :--- | :--- |
| **[forgiving-forms](./skills/forgiving-forms/SKILL.md)** | Design and build forms that accept what people naturally type, explain problems kindly and never lose their work. |
| **[tolerant-search-box](./skills/tolerant-search-box/SKILL.md)** | Build a search box that finds things despite typos, other scripts, synonyms and half-remembered names, with fast keyboard-friendly suggestions. |
| **[data-table-that-works](./skills/data-table-that-works/SKILL.md)** | Build tables people can actually read, compare and act on, including sorting, selection, long lists and phones. |
| **[dialog-and-sheet](./skills/dialog-and-sheet/SKILL.md)** | Decide whether something should be a dialog at all, then build it with correct focus, scrolling, closing and back-button behaviour on desktop and phones. |
| **[small-screen-navigation](./skills/small-screen-navigation/SKILL.md)** | Plan and build navigation for phones, choosing between a bottom bar, menu sheet or tabs, with reachable targets and a clear sense of place. |
| **[toast-and-undo](./skills/toast-and-undo/SKILL.md)** | Replace confirmation pop-ups with instant actions and a reliable undo, and write short messages people have time to read. |
| **[date-range-picker-ux](./skills/date-range-picker-ux/SKILL.md)** | Design a date or date-range picker for bookings and reports that is quick on phones, safe across time zones and usable by keyboard. |
| **[photo-viewer-zoom](./skills/photo-viewer-zoom/SKILL.md)** | Build a gallery viewer that opens from the thumbnail, supports pinch, pan and swipe, and closes naturally on phones and desktop. |
| **[command-palette-build](./skills/command-palette-build/SKILL.md)** | Add a Ctrl+K command palette with good ranking, sensible defaults and full keyboard and screen reader support. |
| **[filter-and-sort-panel](./skills/filter-and-sort-panel/SKILL.md)** | Design filters for a catalogue or list so people narrow down quickly, never hit zero results by surprise, and can share the filtered view. |

### Pages and flows

Landing, product, pricing, checkout, dashboard and case study pages.

| Skill | What it does |
| :--- | :--- |
| **[landing-page-story](./skills/landing-page-story/SKILL.md)** | Plan the order and content of a landing page as one argument that answers a visitor's doubts in turn, before any visual design. |
| **[hero-five-second-test](./skills/hero-five-second-test/SKILL.md)** | Design and check the first screen of a website so a stranger understands what it is and what to do within five seconds. |
| **[pricing-page-clarity](./skills/pricing-page-clarity/SKILL.md)** | Structure a pricing page so people can pick a plan with confidence, including comparison, billing terms and honest limits. |
| **[product-page-details](./skills/product-page-details/SKILL.md)** | Design an online shop's product page that answers buying questions in the right order, with correct variants, stock, delivery and reviews. |
| **[checkout-bangladesh](./skills/checkout-bangladesh/SKILL.md)** | Design an online checkout that suits how people in Bangladesh order and pay, with cash on delivery, bKash, Nagad, phone-first identity and local addresses. |
| **[dashboard-one-question](./skills/dashboard-one-question/SKILL.md)** | Design a dashboard around the decision it supports, with few numbers, honest comparisons and clear next steps. |
| **[case-study-page](./skills/case-study-page/SKILL.md)** | Write and lay out a portfolio case study that shows judgement and real results rather than a gallery of mockups. |
| **[sign-in-screens](./skills/sign-in-screens/SKILL.md)** | Design and build sign-in, sign-up, code and recovery screens that are quick for real users and safe against abuse. |
| **[settings-page-structure](./skills/settings-page-structure/SKILL.md)** | Organise settings so people find the one they need, understand what it does and trust that it was saved. |
| **[dead-end-pages](./skills/dead-end-pages/SKILL.md)** | Turn 404, 500, offline, expired-link and no-access pages into useful next steps with correct status codes. |

### Motion and 3D

Scroll scenes, springs, Three.js, light, shaders and frame time.

| Skill | What it does |
| :--- | :--- |
| **[scroll-story-scenes](./skills/scroll-story-scenes/SKILL.md)** | Plan and build scroll-driven sections that tell a story without hijacking the page, using pinning, progress and simple fallbacks. |
| **[card-to-page-zoom](./skills/card-to-page-zoom/SKILL.md)** | Make a card grow into its detail page and shrink back again, using View Transitions or a manual FLIP technique, with correct Back behaviour. |
| **[spring-motion-tuning](./skills/spring-motion-tuning/SKILL.md)** ⚙ | Choose spring stiffness, damping and mass from the feel you want, predict how long a spring takes, and convert it to a CSS linear() easing. |
| **[reduced-motion-pass](./skills/reduced-motion-pass/SKILL.md)** | Give people who get dizzy or distracted a calm version of an animated interface that loses no information. |
| **[three-scene-starter](./skills/three-scene-starter/SKILL.md)** | Set up a Three.js scene for the web that is sharp, correctly coloured, sized to its container, paused when unseen and cleaned up fully. |
| **[glb-budget](./skills/glb-budget/SKILL.md)** ⚙ | Inspect a GLB model for triangles, materials, texture sizes and compression, compare it with a budget for the web, and shrink it in the right order. |
| **[three-lighting-recipes](./skills/three-lighting-recipes/SKILL.md)** | Light a Three.js scene for products, glass, characters or outdoor places with environment maps, key lights and grounded shadows. |
| **[shader-background-safe](./skills/shader-background-safe/SKILL.md)** | Create an animated shader background such as aurora, mesh gradient or grain that stays readable, light on battery and safe on weak devices. |
| **[webgl-fallback-plan](./skills/webgl-fallback-plan/SKILL.md)** | Make 3D sections survive missing WebGL, lost contexts, weak phones, slow networks and JavaScript errors without blank areas. |
| **[frame-budget-hunt](./skills/frame-budget-hunt/SKILL.md)** | Find out why an animation, scroll or game stutters by measuring frames, separating CPU from GPU cost and fixing the largest cause first. |

### Front-end engineering

Next.js, routes, state, storage, images, fonts and bundle size.

| Skill | What it does |
| :--- | :--- |
| **[next-static-pages-export](./skills/next-static-pages-export/SKILL.md)** ⚙ | Publish a Next.js App Router site as plain files under a subfolder such as GitHub Pages, and fix the images, fonts, links and routes that break there. |
| **[bilingual-routes](./skills/bilingual-routes/SKILL.md)** | Add a second language to a website with clean addresses, complete translations, correct hreflang and a switch that stays on the same page. |
| **[server-client-split](./skills/server-client-split/SKILL.md)** | Decide which React components run on the server and which in the browser, keep the client bundle small and avoid passing the wrong things across. |
| **[url-holds-the-state](./skills/url-holds-the-state/SKILL.md)** | Keep filters, tabs, search, selected items and open dialogs in the address so reload, Back, sharing and bookmarks work. |
| **[optimistic-update-flow](./skills/optimistic-update-flow/SKILL.md)** | Make actions feel instant by updating the screen before the server answers, with safe rollback, ordering and retries. |
| **[browser-storage-safe](./skills/browser-storage-safe/SKILL.md)** | Store drafts, carts, settings and offline data in the browser without crashes, corrupted data, broken updates or leaked secrets. |
| **[image-weight-budget](./skills/image-weight-budget/SKILL.md)** ⚙ | Find oversized images in a website, set a weight limit per use, and serve the right size and format without layout jumps. |
| **[font-loading-no-jump](./skills/font-loading-no-jump/SKILL.md)** | Load web fonts fast, avoid invisible text and layout shift, and handle scripts such as Bangla properly. |
| **[bundle-diet](./skills/bundle-diet/SKILL.md)** | Reduce JavaScript sent to the browser by finding what is large, removing or replacing it and loading the rest later, with a limit that keeps it small. |
| **[hydration-mismatch-hunt](./skills/hydration-mismatch-hunt/SKILL.md)** | Track down React hydration errors where server and browser render different HTML, and fix the cause instead of silencing the warning. |

### Testing and quality

Finding bugs, browser tests, keyboard, screen readers and real phones.

| Skill | What it does |
| :--- | :--- |
| **[bug-repro-first](./skills/bug-repro-first/SKILL.md)** | Turn a vague bug report into a reliable reproduction, find the real cause by narrowing down, and fix it with a test that would have caught it. |
| **[smoke-suite-playwright](./skills/smoke-suite-playwright/SKILL.md)** | Create a small, fast set of browser tests that protects the few journeys a product cannot live without. |
| **[visual-diff-check](./skills/visual-diff-check/SKILL.md)** | Catch unintended visual changes by comparing screenshots before and after, with stable captures and sensible thresholds. |
| **[keyboard-only-pass](./skills/keyboard-only-pass/SKILL.md)** | Test and repair an interface so everything works without a mouse, with visible focus, logical order and correct key behaviour. |
| **[screen-reader-pass](./skills/screen-reader-pass/SKILL.md)** | Check a website with a real screen reader and correct names, roles, structure and announcements. |
| **[real-phone-pass](./skills/real-phone-pass/SKILL.md)** | Test a website on actual phones for touch, keyboard, safe areas, address bar, heat and memory problems that desktop emulation hides. |
| **[slow-network-pass](./skills/slow-network-pass/SKILL.md)** | Check how a site behaves on slow, unstable or lost connections and make it stay useful. |
| **[flaky-test-triage](./skills/flaky-test-triage/SKILL.md)** | Find out why tests pass and fail without code changes, fix the cause by type, and stop flakiness from returning. |
| **[error-message-writing](./skills/error-message-writing/SKILL.md)** | Write error messages that say what happened, why and what to do next, for users, API clients and logs. |
| **[launch-day-checklist](./skills/launch-day-checklist/SKILL.md)** | Run a final check of content, function, search, privacy, speed, monitoring and rollback before a website or app goes public. |

### Back end and security

APIs, Postgres, sessions, webhooks, payments, secrets and backups.

| Skill | What it does |
| :--- | :--- |
| **[api-contract-first](./skills/api-contract-first/SKILL.md)** | Agree on the shape of an HTTP API before building it, covering resources, errors, paging, versions and idempotency, so front end and back end can work in parallel. |
| **[postgres-schema-review](./skills/postgres-schema-review/SKILL.md)** | Review a PostgreSQL schema for wrong types, missing constraints, weak indexes and designs that will hurt later. |
| **[zero-downtime-migration](./skills/zero-downtime-migration/SKILL.md)** | Change a live database schema in small safe steps without locking tables or breaking the running version of the app. |
| **[row-level-security-check](./skills/row-level-security-check/SKILL.md)** | Verify that database row level security really stops users from reading or changing other people's data, with tests per role and table. |
| **[session-and-cookie-hardening](./skills/session-and-cookie-hardening/SKILL.md)** | Review and fix how a web app keeps people signed in, covering cookie flags, token storage, expiry, logout and cross-site request forgery. |
| **[rate-limit-design](./skills/rate-limit-design/SKILL.md)** | Choose limits, keys and algorithms that stop abuse and runaway clients without locking out real users. |
| **[webhook-receiver-safe](./skills/webhook-receiver-safe/SKILL.md)** | Receive webhooks from payment, courier or messaging providers without losing, duplicating or trusting forged events. |
| **[payment-state-machine](./skills/payment-state-machine/SKILL.md)** | Model orders and payments as explicit states with allowed transitions so money is never lost, taken twice or marked paid wrongly. |
| **[secret-sweep](./skills/secret-sweep/SKILL.md)** ⚙ | Find API keys, passwords, private keys and personal data in a project before it is shared or published, and deal properly with anything already leaked. |
| **[backup-restore-drill](./skills/backup-restore-drill/SKILL.md)** | Set up backups for a small product and prove they work by restoring them on a schedule. |

### Games

Rules, bots, multiplayer, physics, touch controls and fair chance.

| Skill | What it does |
| :--- | :--- |
| **[turn-based-rules-engine](./skills/turn-based-rules-engine/SKILL.md)** | Build the rules of a board or card game as a small pure module that can be tested, replayed, played by bots and shared between browser and server. |
| **[turn-clock-and-rejoin](./skills/turn-clock-and-rejoin/SKILL.md)** | Keep online turn-based games moving when players hesitate, lose connection or leave, using fair clocks, reconnection and bot substitutes. |
| **[peer-room-multiplayer](./skills/peer-room-multiplayer/SKILL.md)** | Add online rooms to a browser game with a share code, using WebRTC peer connections with one player as host and no game server. |
| **[bot-difficulty-levels](./skills/bot-difficulty-levels/SKILL.md)** | Create computer opponents that feel beatable at the easy level and clever at the hard one, without cheating. |
| **[game-feel-pass](./skills/game-feel-pass/SKILL.md)** | Make hits, jumps, card plays and wins feel satisfying through timing, sound, movement and restraint. |
| **[physics-tuning-rapier](./skills/physics-tuning-rapier/SKILL.md)** | Set up and tune a Rapier or similar rigid-body physics game so objects feel right, do not tunnel or jitter, and behave the same on every device. |
| **[touch-game-controls](./skills/touch-game-controls/SKILL.md)** | Design controls for browser and mobile games that feel precise under a thumb, including drag-to-aim, virtual sticks and multi-touch. |
| **[fair-dice-and-shuffle](./skills/fair-dice-and-shuffle/SKILL.md)** ⚙ | Implement random dice, shuffles and draws that are truly fair, can be repeated from a seed and proven to players. |
| **[web-game-to-android](./skills/web-game-to-android/SKILL.md)** | Package a browser game as an Android app that starts fast, works offline, handles the back button and passes store review. |
| **[first-minute-tutorial](./skills/first-minute-tutorial/SKILL.md)** | Teach a game through play in the first sixty seconds instead of with text screens, and check where new players give up. |

### Writing and search

Bangla copy, Banglish search, titles, sitemaps and product texts.

| Skill | What it does |
| :--- | :--- |
| **[bangla-interface-writing](./skills/bangla-interface-writing/SKILL.md)** | Write and typeset Bangla for apps and websites so it sounds natural, fits the layout and renders correctly. |
| **[banglish-search-index](./skills/banglish-search-index/SKILL.md)** ⚙ | Make search understand Bangla typed in Latin letters, such as "jor", "jhor" or "joor" for জ্বর, by building phonetic keys. |
| **[plain-language-rewrite](./skills/plain-language-rewrite/SKILL.md)** | Rewrite complicated text so ordinary readers understand it on the first reading, without losing accuracy. |
| **[title-and-meta-check](./skills/title-and-meta-check/SKILL.md)** ⚙ | Check and write page titles, descriptions and share previews across a whole site, finding missing, duplicate, cut-off or misleading ones. |
| **[structured-data-from-facts](./skills/structured-data-from-facts/SKILL.md)** | Add schema.org JSON-LD that describes only what is visible and true on a page, choose the right types and validate it. |
| **[sitemap-health](./skills/sitemap-health/SKILL.md)** ⚙ | Check that a sitemap lists exactly the pages that should be found, with working addresses, correct canonicals and honest dates. |
| **[honest-product-copy](./skills/honest-product-copy/SKILL.md)** | Write product descriptions that help people decide, using concrete facts and admitting limits, without hype or invented claims. |
| **[release-to-social-post](./skills/release-to-social-post/SKILL.md)** | Turn a project release or finished piece of work into short posts for LinkedIn, Facebook, X or a community, each fitted to its place and honest about what was done. |
| **[readme-that-works](./skills/readme-that-works/SKILL.md)** | Write a README that lets a stranger understand, run and trust a project within a few minutes. |
| **[changelog-for-people](./skills/changelog-for-people/SKILL.md)** | Write release notes that tell users what changed for them, what they need to do and what was fixed, instead of listing commits. |

### Working and delivery

Reading code, small changes, reviews, upgrades, estimates and handover.

| Skill | What it does |
| :--- | :--- |
| **[first-hour-in-a-codebase](./skills/first-hour-in-a-codebase/SKILL.md)** | Understand an unfamiliar repository quickly by running it, following one request through it and writing a short map. |
| **[small-diff-plan](./skills/small-diff-plan/SKILL.md)** | Split a large change into a series of small, safe, reviewable steps that can each be released. |
| **[commit-story](./skills/commit-story/SKILL.md)** | Shape commits and messages so that others can review them, find causes and undo single changes. |
| **[review-what-matters](./skills/review-what-matters/SKILL.md)** | Review code changes in order of damage, find real bugs instead of style points and give comments people can act on. |
| **[dependency-upgrade-path](./skills/dependency-upgrade-path/SKILL.md)** | Upgrade frameworks and libraries step by step with a plan, a safety net and a way back, including major versions. |
| **[incident-notes](./skills/incident-notes/SKILL.md)** | Handle an outage calmly with clear roles and messages, then write a review that prevents a repeat without blaming anyone. |
| **[honest-estimates](./skills/honest-estimates/SKILL.md)** | Estimate software work as a range with stated assumptions and risks, and communicate changes early. |
| **[client-handover-pack](./skills/client-handover-pack/SKILL.md)** | Hand over a finished website or app so the client can run it without you, including access, documentation, training and open points. |
| **[agent-skill-writer](./skills/agent-skill-writer/SKILL.md)** ⚙ | Write a SKILL.md that an AI agent picks at the right moment and follows well, with a sharp description, checkable steps and tested scripts. |
| **[licence-and-credits-check](./skills/licence-and-credits-check/SKILL.md)** ⚙ | Check code, fonts, photos, icons, 3D models and data in a project for licences and required credits before publishing or selling it. |
<!-- index:end -->

A machine-readable list is in [`skills.json`](./skills.json).

## Also by the same author

| Skill | Focus | Modes and scripts | Install |
| :--- | :--- | :--- | :--- |
| **[nfc-card-inspector](https://github.com/001rafsan/nfc-card-inspector)** | Authorized NFC / RFID identification and visual coil analysis | **Mode A:** `decode_nfc.py` (`UID`, `ATQA`, `SAK`, `ATS`, `GET_VERSION`, `NDEF`, logs)<br>**Mode B:** `enhance_card_photo.py` (OpenCV backlit coil and edge enhancer)<br>**Mode C:** Open-source SDK stack guide | `npx skills add 001rafsan/nfc-card-inspector` |

## Security and publishing standards

Skills are kept apart from application code, so they stay portable and free of project secrets. Every skill here has to pass two automatic checks.

[`skill-security-gate.yml`](./.github/workflows/skill-security-gate.yml):

1. **No secret material:** no `.env` files, API keys, tokens, private keys or binary card dumps.
2. **Portable paths only:** no local folder paths (`C:\Users\...`, `/Users/...`, `/home/...`) in `SKILL.md` or scripts.
3. **Authorized use:** skills close to security or hardware must ask for authorization and refuse access-control bypass or cloning.
4. **Facts apart from guesses:** a skill separates what was observed from what was inferred, and says what it could not verify.

[`skills-check.yml`](./.github/workflows/skills-check.yml) checks the form of every skill and runs all scripts against known answers.

See [`SECURITY.md`](./SECURITY.md) for the full policy and how to report a problem.

## Contribute

Found something wrong, or know a better number? Open an issue with the case where the advice failed. For a pull request:

```bash
python skills/agent-skill-writer/scripts/check.py skills
node --test tests/scripts.test.mjs
```

[MIT](./LICENSE)
