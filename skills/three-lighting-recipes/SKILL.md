---
name: three-lighting-recipes
description: "Light a Three.js scene for products, glass, characters or outdoor places with environment maps, key lights and grounded shadows. Use when 3D looks flat, plastic, too dark or like it is floating."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: motion-3d
---

# Three.js lighting recipes

Reflections do most of the work. If metal looks grey and glass looks dead, there is nothing around them to reflect.

## Always start here

```js
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.6;
```
Then add one key light for direction. Two or more strong lights cancel each other's shape.

## Recipes

**Product on a light page.** Environment 0.7; key light from upper left at intensity 2, slightly warm; large soft shape behind for a bright edge. Tone mapping `NeutralToneMapping` or `AgXToneMapping`; ACES shifts brand colours.

**Glass.** `MeshPhysicalMaterial` with `transmission: 1`, `thickness` near the real thickness, `ior: 1.45`, `roughness: 0.05`. Put dark strips in the environment: glass is defined by dark edges, not by highlights. Each transmissive object renders the scene again, so use one or two. For many, fake it with a fresnel shader and transparency.

**Character.** Key at 45 degrees and above the eyes, fill from the other side at a third of the strength, a cool rim light from behind to separate hair from the background.

**Outdoors, day.** `HemisphereLight` (sky blue above, ground colour below) plus one sun. Fog in the horizon colour hides the end of the world and gives distance.

**Dusk.** Low warm sun, blue environment, light fog, small lights with emissive materials and bloom on only the brightest parts.

## Ground it

Objects float when nothing connects them to the floor.

- Cheap: a plane with a soft radial gradient, multiplied.
- Better: real shadow map from the key light only, `mapSize` 1024, a tight shadow camera around the object, `normalBias` 0.02 to remove stripes.
- Static scene: bake it.

## Fix by symptom

| Looks | Cause |
| --- | --- |
| Flat | environment too strong compared with the key |
| Plastic | roughness the same everywhere; add a roughness map |
| Milky | colour texture not marked as sRGB |
| Burnt | intensities guessed; lower exposure, then the key |
| Dirty stripes | shadow bias |

## Check

Switch on one light at a time and look at each alone. Then compare with a photo of a similar object.
