---
name: glb-budget
description: "Inspect a GLB model for triangles, materials, texture sizes and compression, compare it with a budget for the web, and shrink it in the right order. Use when a 3D model loads slowly, crashes phones or needs preparing for a website or game."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: motion-3d
---

# GLB budget

File size and memory are different problems. A 2 MB JPEG texture of 4096 x 4096 becomes about 85 MB on the GPU once mipmaps are added. Phones crash on the second number.

## Measure

`node scripts/glb.mjs model.glb` lists triangles, draw calls, materials, each texture with its size on disk and in GPU memory, and extensions in use.

## Budget for one hero object

| | Phone | Desktop |
| --- | --- | --- |
| Download | 1.5 MB | 4 MB |
| Triangles | 50 k | 200 k |
| Draw calls | 20 | 60 |
| Texture memory | 32 MB | 128 MB |

Backgrounds and repeated props get a tenth of that each.

## Shrink, in this order

1. **Delete what is never seen:** insides, undersides, hidden parts, unused UV sets, cameras, lights, stray animations.
2. **Resize textures.** Usually the largest win. If the object covers 600 px of the screen, 1024 is enough. Roughness and normal maps can be half the size of the colour map.
3. **Merge materials** that differ only in colour, using vertex colours or a small palette texture. Fewer materials, fewer draw calls.
4. **Simplify the mesh.** Keep the outline, reduce flat and hidden areas first. Check the silhouette from the final camera.
5. **Compress.**
   - Geometry: Meshopt (fast to decode, also animations) or Draco (smaller, slower).
   - Textures: KTX2 stays compressed on the GPU. WebP and AVIF only shrink the download.

`npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp --texture-size 1024` covers most of this in one go. For `ktx2` instead of `webp`, the KTX-Software tools must be installed. Look at the result; do not trust it blindly.

## Load well

- Same decoder file for all models, loaded once.
- Show a still picture first, then replace it when the model has been drawn once: `renderer.compileAsync(scene, camera)` avoids the stutter.
- Repeated objects: `InstancedMesh`.

## Check

Side-by-side screenshot of before and after from the real camera distance, then on a mid-range Android phone, watching for a page reload caused by memory.
