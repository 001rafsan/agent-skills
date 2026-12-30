---
name: webgl-fallback-plan
description: "Make 3D sections survive missing WebGL, lost contexts, weak phones, slow networks and JavaScript errors without blank areas. Use when shipping Three.js or shaders to the public, or when some users report an empty hero."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: motion-3d
---

# WebGL fallback plan

Some visitors will not get your scene: blocked GPU, old phone, power saving, a proxy that eats the file. They should see a finished page and never know.

## Layers

1. **Still image in the HTML.** A render from the same camera, compressed, with real `alt` text. It is also the LCP element, so the page is fast for everybody.
2. **The canvas on top**, transparent until its first good frame, then faded in over 300 ms. The match must be exact, or people see a jump.
3. **Controls** (rotate, colour choice) appear only once the scene runs. Without it, colour choice swaps still images.

## Decide before loading

```js
export function canRender3D() {
  if (matchMedia("(prefers-reduced-data: reduce)").matches || navigator.connection?.saveData) return false;
  if ((navigator.deviceMemory ?? 8) < 3) return false;
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return !!gl;
}
```
`failIfMajorPerformanceCaveat` refuses software rendering, where a scene would run at 3 fps. Releasing the test context matters, since browsers allow only about 8 to 16 at once.

## While running

- `webglcontextlost`: `preventDefault()`, stop the loop, show the still. `webglcontextrestored`: rebuild or leave the still.
- Watch the first two seconds. If the average frame is above 30 ms, lower the pixel ratio to 1, then drop shadows, then return to the still. Never go back up; switching to and fro is worse than either.
- Wrap mounting in an error boundary whose fallback is the same still.
- Set a time limit for loading: after 8 s keep the still and stop.

## Several scenes on one page

Share one renderer and draw into separate areas with `setScissor`, or mount only the visible one.

## Check

| Test | How |
| --- | --- |
| No WebGL | start Chrome with `--disable-gpu --disable-software-rasterizer` |
| Context loss | run `loseContext()` from the console |
| Missing model | block the file in the network panel |
| JavaScript off | page still complete |
| Slow phone | 6x CPU slowdown |
