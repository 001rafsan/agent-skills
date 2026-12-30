---
name: three-scene-starter
description: "Set up a Three.js scene for the web that is sharp, correctly coloured, sized to its container, paused when unseen and cleaned up fully. Use when starting a 3D section, when a scene looks washed out or blurry, or when memory grows after navigating away."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: motion-3d
---

# Three.js scene starter

## Skeleton

```js
import * as THREE from "three";

export function mount(host, { draw, fov = 35 }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  host.append(renderer.domElement);

  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 100);
  const fit = new ResizeObserver(([e]) => {
    const { width, height } = e.contentRect; if (!width || !height) return;
    renderer.setSize(width, height); camera.aspect = width / height; camera.updateProjectionMatrix();
  });
  fit.observe(host);

  let last = 0;
  const loop = (now) => { const step = Math.min((now - last) / 1000, 0.05); last = now; draw(step, scene, camera); renderer.render(scene, camera); };
  const eye = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? loop : null));
  eye.observe(host);

  return { scene, camera, renderer, dispose() {
    fit.disconnect(); eye.disconnect(); renderer.setAnimationLoop(null);
    scene.traverse((o) => { o.geometry?.dispose(); for (const m of [o.material].flat()) if (m) { for (const v of Object.values(m)) if (v?.isTexture) v.dispose(); m.dispose(); } });
    renderer.dispose(); renderer.domElement.remove();
  } };
}
```

## Why each part is there

- **Pixel ratio capped at 2.** A phone at 3 draws more than twice the pixels for a difference nobody sees.
- **Step capped at 0.05 s.** After a hidden tab, objects would otherwise leap.
- **IntersectionObserver.** A scene below the fold should cost nothing.
- **Dispose.** The garbage collector does not free GPU memory.

## Colour

Colour textures need `texture.colorSpace = THREE.SRGBColorSpace`. Normal, roughness and metalness maps stay linear. Wrong here is the usual cause of "washed out".

## Order of work

1. Grey shapes, right scale: 1 unit = 1 metre.
2. Camera and framing. Use a longer lens (fov 25 to 35) for products and wider (50 to 65) for places.
3. Light. 4. Materials. 5. Motion. 6. Details.

People do this backwards and then fight the lighting for days.

## In React

Mount inside `useEffect` and return `dispose`. Strict Mode mounts twice in development; if you see two canvases, the cleanup is incomplete. Load the module with a dynamic import so it stays out of the first bundle.

## Check

`renderer.info.render.calls` under about 100 on phones; `renderer.info.memory` returns to its starting values after leaving the page.
