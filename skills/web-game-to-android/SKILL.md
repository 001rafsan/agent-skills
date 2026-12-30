---
name: web-game-to-android
description: "Package a browser game as an Android app that starts fast, works offline, handles the back button and passes store review. Use when turning an HTML5 or Three.js game into an APK or AAB with Capacitor, a Trusted Web Activity or a WebView."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: games
---

# Web game to Android

## Which wrapper

| Situation | Use |
| --- | --- |
| Site is online, good PWA, always current | Trusted Web Activity |
| Works offline, needs vibration, files, purchases | Capacitor |
| Total control, tiny app | own WebView with asset loader |

## Prepare the game

1. All files local. Search the build for `https://` and put fonts, libraries and models into the package.
2. Relative paths, or a virtual host such as `https://localhost`. `file://` breaks modules, workers and `fetch`.
3. Compress models and textures. Under 30 MB people install on mobile data; above that many cancel.

## Behave like an app

- **Back button:** closes a dialog, then pauses the game, then asks to leave. Never exits from the middle of a match.
- **Pause:** on `visibilitychange` stop the loop, the sound and the timers. Sound that keeps playing in the pocket gets one-star reviews.
- **Full screen** in immersive mode, with content clear of the camera cut-out: `env(safe-area-inset-*)`.
- **Orientation** fixed in the manifest, not only in JavaScript.
- **Screen stays on** only during play.
- **First start under 3 s:** splash in the same colour as the first frame, and shaders compiled behind it.

## Sign and build

Create the upload key once, store it outside the repository with a copy in a safe place. If it is lost, updates become difficult. Release with `minifyEnabled`, `versionCode` counting up every time, and the target API level the store currently demands. Upload an AAB; use the APK for direct tests.

## Store page

Honest screenshots from the real game, a privacy policy even if nothing is collected, the data safety form filled in to match what your libraries really do, and the age questionnaire. Use no names, characters or music of known brands without permission.

## Size and memory

WebView shares memory with the system. Test with 3 GB of RAM: play for ten minutes, switch to the camera, come back.

## Check

Fresh install in airplane mode; back button at each screen; phone call during play; rotate; update from the previous version with saved progress; largest system font; one old and one new Android version.
