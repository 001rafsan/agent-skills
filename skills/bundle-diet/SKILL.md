---
name: bundle-diet
description: "Reduce JavaScript sent to the browser by finding what is large, removing or replacing it and loading the rest later, with a limit that keeps it small. Use when first load is slow, when a bundle has grown quietly, or before adding a big dependency."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: frontend
---

# Bundle diet

JavaScript costs three times: download, parse, run. 200 KB of script hurts a cheap phone far more than a 200 KB photo.

## Find

1. Build for production and open the analyser (`rollup-plugin-visualizer`, `@next/bundle-analyzer`, or `esbuild --analyze`).
2. In the browser, Coverage panel: load the page and note the share of unused code.
3. For each large block ask who imports it: `npm why <name>` or the analyser's import chain.

## Usual suspects

| Found | Do |
| --- | --- |
| moment, full lodash | `Intl`, `date-fns` with named imports, or three lines of your own |
| Icon library, all of it | import single icons |
| Chart or editor library on every page | `import()` on the page that needs it |
| Two versions of one package | align versions, `npm dedupe` |
| Old-browser polyfills | update the build target |
| JSON data in the bundle | fetch it, or move it to the server |
| Animation library for one fade | CSS |

## Load later

- **By route:** automatic in most frameworks; check that a shared file does not pull everything in.
- **By visibility:** maps, videos and 3D when they come near the screen.
- **By intent:** start loading on hover or touch start, so the click feels instant.

Leave room for the arriving part, or the page jumps.

## Shared "index" files

`import { Button } from "@/components"` may drag in the whole folder. Import from the file itself, or mark the package `"sideEffects": false` if that is true.

## Before adding a package

Size when compressed, last release, number of its own dependencies, whether you need more than 10% of it. Often copying one function, with its licence, is the better choice.

## Hold the line

Put a limit in CI, for example 170 KB compressed for the first load of each route, and fail when it is passed. Raising it should need a sentence of explanation in the pull request.

## Check

Before and after table: compressed size per route, time until interactive on a 4x slowed CPU, and a click through every lazy part to see that it still loads.
