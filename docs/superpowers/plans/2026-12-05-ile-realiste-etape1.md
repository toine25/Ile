# Île réaliste, étape 1 : lumière, ombres du soleil, rendu cinéma, ciel, surfaces lisses — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the two-band cartoon light with a natural light in the « façon Wuthering Waves » look. That means:
- real sun shadows around the explorer;
- a cinema finish (halo and grade);
- a sky with soft clouds;
- rocks and trunks without facets;
- detailed ground near the camera.

The game stays fluid on iPhone 13.

**Architecture:**
- **Light.** One shared light function, `natLight`, in `src/world/shading.js` replaces `toonLightK` and `vegLight`, so every material changes at once. It samples a sun shadow map from the new `src/world/sunShadow.js`, which follows the explorer.
- **Finish.** The frame is drawn into an HDR target by the new `src/world/post.js`: bloom on moyen/haut, then one grade pass. The highlight shoulder moves from `applyFog` into that pass.
- **Sky.** The sky dome draws procedural clouds, which replace the instanced cloud meshes.
- **Geometry.** Rocks become one smooth, chiselled, indexed surface. Near-view tubes get more sides.

**Tech Stack:**
- three 0.187 ShaderMaterial and `three/examples/jsm/postprocessing` (EffectComposer, RenderPass, UnrealBloomPass, ShaderPass), plus `BufferGeometryUtils.mergeVertices`;
- esbuild (`npm run build`), vitest, Playwright Chromium/SwiftShader (smoke tests, captures, `scratch/perf.mjs`).

**Spec:** `docs/superpowers/specs/2026-12-05-ile-realiste-design.md` (section « Étape 1 », look chosen by the user: « façon Wuthering Waves »). The look was validated on the throwaway prototype `scratch/spike-tree/tree.js` (`setLook('ww')`): its light, shadow, grade and rock code is the reference for values below.

Steps 2–4 of the spec (trees and wind, water, explorer and animals) get their own plans after this one ships.

## Global Constraints
- three 0.187, one bundle built by esbuild (`npm run build`), target Safari 15 (WebGL2). Game works offline (home-screen service worker).
- No image or model file: everything is painted or built by code at startup. Startup must not become noticeably longer.
- All existing tests (218 today) and the smoke test variants keep passing (`node tests/smoke.mjs`, with `DEVICE=…`, `NOSTORAGE=1`, `QUERY=…`, `OFFLINE=1`).
- Quality levels `QUALITY` in `src/config.js` (bas, moyen, haut) keep their role. The fps monitor (`src/game/quality.js`) still steps down.
- Fluidity rule: at « bas », the new frame must not cost more than today's « moyen » (`scratch/perf.mjs`, same views).
- Sun shadows and bloom only on moyen and haut. On bas: the grade only, no halo, no shadow map.
- Day/night cycle, fires, torch and glowing mushrooms keep their role (`fireGlow`, `uNight`, emissive paths untouched).
- Gameplay untouched: same plants, positions, colliders, buildings' shapes.
- UI text stays French. Commit author `Claude <noreply@anthropic.com>`. Commit messages end with the session's Co-Authored-By / Claude-Session lines. No model name in commits.

## Review Focus
1. **Walking under trees.** The shadow map follows the explorer, and its texels must not crawl or shimmer as they walk. Pinned by the snapping test in Task 2.
2. **Night and dawn.** No hard black shadows when the light is the moon or a low sun. Shadow strength follows `uSunColor` and fades with `uNight`. Pinned by a night capture check in Task 2 and by `shadowStrength` tests.
3. **The fps monitor drops quality while playing** (moyen → bas). Bloom and the shadow map must switch off cleanly: no black frame, no crash, render targets disposed. Pinned by the `LEVELS=1` smoke variant (Task 2) and the `postMode` tests (Task 3).
4. **A browser without WebGL2 or float targets.** The game must still draw directly, as today. Pinned by `postMode` tests in Task 3.
5. **The explorer hidden behind leaves.** The camera dither that hides foliage must not punch holes in the shadows near them. The depth pass skips the dither. Pinned by a GLSL source test in Task 2.

---

### Task 1: Natural light shared by every material

**Files:**
- Modify: `src/world/shading.js` (COMMON_GLSL: `toonLightK`/`toonLight` replaced by `natLight`; TOON_FS)
- Modify: `src/world/vegetation.js:207-213` (`vegLight` → `natLight` with the band shift turned into a light-wrap shift), `src/world/vegetation.js:685` (grass)
- Modify: `src/world/terrainMesh.js:159`, `src/player/body.js:362`
- Test: `tests/shading.test.js` (new)

**Interfaces:**
- Produces (GLSL, in COMMON_GLSL): `vec3 natLight(vec3 albedo, vec3 n, vec3 p, float occl, float sunK, float ambK)` where `p` is the world position (used by Task 2), and `float sunShadowAt(vec3 p, vec3 n)` returning 1.0 for now (Task 2 fills it).
- Produces (GLSL): `vec3 natLightShift(vec3 albedo, vec3 n, vec3 p, float occl, float shift, float sunK, float ambK)` for foliage clumps (`shift` moves the wrap like `vegLight` did).
- Produces (GLSL): `vec3 natSpec(vec3 n, vec3 p, float gloss)`, the spec's « léger reflet brillant sur ce qui est lisse ou mouillé »: `uSunColor * pow(max(dot(n, normalize(uLightDir + normalize(cameraPosition - p))), 0.0), 8.0 + 56.0 * gloss) * gloss * 0.35 * sunShadowAt(p, n)`. Used by the body's wet shine and by wet sand and stone (Task 5).

- [ ] **Step 1: Write the failing test** `tests/shading.test.js`:

```js
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { COMMON_GLSL } from '../src/world/shading.js';

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });

describe('natural light', () => {
  it('shares one natural light function and a sun shadow lookup', () => {
    expect(COMMON_GLSL).toContain('vec3 natLight(vec3 albedo, vec3 n, vec3 p, float occl, float sunK, float ambK)');
    expect(COMMON_GLSL).toContain('float sunShadowAt(vec3 p, vec3 n)');
    expect(COMMON_GLSL).toContain('vec3 natSpec(vec3 n, vec3 p, float gloss)');
  });
  it('leaves no cartoon light bands anywhere', () => {
    for (const f of walk('src').filter((f) => f.endsWith('.js'))) {
      const s = readFileSync(f, 'utf8');
      expect(s, f).not.toMatch(/toonLightK|toonLight\(|vegLight\(/);
    }
  });
});
```

- [ ] **Step 2: Run it to verify it fails**

Run: `npx vitest run tests/shading.test.js`
Expected: FAIL (`natLight` missing, `toonLightK` found in 4 files).

- [ ] **Step 3: Implement `natLight` / `natLightShift` in `src/world/shading.js` and switch the call sites**

The light is computed in display space as today. Starting values, tuned later on captures in Task 6:

```glsl
vec3 natLightShift(vec3 albedo, vec3 n, vec3 p, float occl, float shift, float sunK, float ambK) {
  float ndl = dot(n, uLightDir) + shift;
  float wrap = clamp((ndl + 0.3) / 1.3, 0.0, 1.0);            // soft terminator, no band
  vec3 sky = uAmbient * 0.6 + uSkyTop * 0.3;                    // cool light from above
  vec3 bounce = uAmbient * vec3(0.55, 0.47, 0.38);              // warm light back from the ground
  vec3 hemi = mix(bounce, sky, n.y * 0.5 + 0.5);
  float sun = sunK * sunShadowAt(p, n);
  return albedo * (hemi * occl * ambK + uSunColor * wrap * mix(0.7, 1.0, occl) * sun);
}
```

`natLight(...)` is `natLightShift(..., 0.0, ...)`.

Call-site changes:
- Grass, terrain and body call `natLight(…, vWorld, …)` with the same `occl/sunK/ambK` as before.
- The body's own wet highlight line becomes `col += natSpec(n, vWorld, 0.15 + 0.6 * uWet);`.
- `vegLight` is deleted. VEG_FS calls `natLightShift(albedo, n, vWorld, occl, shift, sun, leafSky(cover))`.
- TOON_FS calls `natLight(vColor, n, vWorld, 1.0, 1.0, 1.0)`.
- `applyFog` keeps `shoulder()` until Task 3.

- [ ] **Step 4: Run the tests**

Run: `npx vitest run`
Expected: all tests pass (218 + 2).

- [ ] **Step 5: Build, smoke and look**

Run:
```bash
npm run build
node tests/smoke.mjs
node scratch/look.mjs
```
Expected:
- the build prints `built dist/index.html + dist/game.js + sw.js (…)`;
- smoke ends without page errors;
- the captures show soft light with no band edge on trunks, rocks or hills, and the island stays as colourful as before (compare with `scratch/look-1-plants-close.png`, `look-2-sea.png`, `look-3-shore.png`).

- [ ] **Step 6: Commit**

```bash
git add src/world/shading.js src/world/vegetation.js src/world/terrainMesh.js src/player/body.js tests/shading.test.js
git commit -m "Lumière naturelle partagée : plus de bandes de dessin animé"
```

---

### Task 2: Sun shadows around the explorer

**Files:**
- Create: `src/world/sunShadow.js`
- Modify: `src/config.js` (`QUALITY.*.shadow`), `src/world/shading.js` (uniforms, `sunShadowAt`, toon depth material), `src/world/vegetation.js` (depth variant of `vegMaterial`), `src/player/body.js` (depth material for the skinned mesh), `src/main.js` (create, register casters, update each frame, `applyQuality`)
- Test: `tests/sunShadow.test.js` (new), `tests/shading.test.js`, `tests/smoke.mjs` (`LEVELS=1` variant)

**Interfaces:**
- Consumes: `natLight` / `sunShadowAt` from Task 1.
- Produces:
  - `QUALITY.bas.shadow = null`, `QUALITY.moyen.shadow = { size: 1024, radius: 40 }`, `QUALITY.haut.shadow = { size: 2048, radius: 60 }` (radius in metres around the explorer).
  - `snapCenter(focus: [x, y, z], sunDir: [x, y, z], radius: number, size: number) => [x, y, z]` (pure). It moves the box centre in whole texels of the light's view plane, so a texel stays on the same ground while the explorer walks.
  - `shadowStrength(sunColor: [r, g, b], night: number) => number` in 0…1 (pure): `clamp((max(r, g, b) - 0.15) / 0.5, 0, 1) * (1 - 0.7 * night)`.
  - `createSunShadow(renderer, level: object|null) => { addCaster(mesh, depthMaterial), update(focus: [x, y, z], sunDir: [x, y, z], sunColor: [r, g, b], night: number), render(scene), setLevel(level), dispose() }`
  - Uniforms in `U`:
    - `uShadowMap` (depth texture);
    - `uShadowMat` (mat4: light projection × view);
    - `uShadowOn` (float, 0 when off);
    - `uShadowFocus` (vec4: x, z, radius, strength);
    - `uShadowTexel` (float, 1/size).
  - `createToonDepthMaterial()` in shading.js (instancing-aware).
  - `vegMaterial(..., { depth: true })` adds the define `DEPTH`.

- [ ] **Step 1: Write the failing tests** `tests/sunShadow.test.js`:

```js
import { describe, it, expect } from 'vitest';
import { snapCenter, shadowStrength } from '../src/world/sunShadow.js';
import { QUALITY } from '../src/config.js';

const sun = [-0.6, 0.6, 0.5];
describe('sun shadow', () => {
  it('is off on bas, wider and finer on haut', () => {
    expect(QUALITY.bas.shadow).toBeNull();
    expect(QUALITY.moyen.shadow).toEqual({ size: 1024, radius: 40 });
    expect(QUALITY.haut.shadow).toEqual({ size: 2048, radius: 60 });
  });
  it('keeps the box still while the explorer moves less than a texel', () => {
    const texel = (2 * 40) / 1024;
    const a = snapCenter([10, 3, 10], sun, 40, 1024), b = snapCenter([10 + texel * 0.3, 3, 10], sun, 40, 1024);
    expect(b).toEqual(a);
  });
  it('stays within one texel of the explorer', () => {
    const texel = (2 * 40) / 1024;
    for (const x of [0, 7.31, -123.9]) {
      const c = snapCenter([x, 5, 42.2], sun, 40, 1024);
      expect(Math.hypot(c[0] - x, c[1] - 5, c[2] - 42.2)).toBeLessThan(texel * 1.8);
    }
  });
  it('fades shadows at night and under a weak sun', () => {
    expect(shadowStrength([0.84, 0.82, 0.77], 0)).toBe(1);
    expect(shadowStrength([0.1, 0.12, 0.14], 1)).toBe(0);
    expect(shadowStrength([0.5, 0.3, 0.2], 0)).toBeCloseTo(0.7, 5);
  });
});
```

Add to `tests/shading.test.js`:

```js
it('skips the camera dither in the shadow pass', async () => {
  const s = readFileSync('src/world/vegetation.js', 'utf8');
  expect(s).toMatch(/#ifndef DEPTH[\s\S]*bayer4\(gl_FragCoord\.xy\)[\s\S]*#endif/);
});
```

- [ ] **Step 2: Run them to verify they fail**

Run: `npx vitest run tests/sunShadow.test.js tests/shading.test.js`
Expected: FAIL (module missing, `shadow` undefined, no `DEPTH` guard).

- [ ] **Step 3: Implement `src/world/sunShadow.js` and the config values**

Light camera and render target:
- an `OrthographicCamera` of ±radius, near 1, far 400, placed at `centre + sunDir * 200` looking at the centre;
- a `WebGLRenderTarget(size, size, { depthTexture: new DepthTexture(size, size) })`.

`snapCenter` algorithm:
1. Build the light basis: `fwd = -sunDir`, `right = normalize(cross(fwd, up))` (`up` = (0, 0, 1) if |sunDir.y| > 0.99, else (0, 1, 0)), `upL = cross(right, fwd)`.
2. Project the focus onto `right` and `upL`, round each to `texel = 2 * radius / size`, keep the projection on `fwd`.
3. Rebuild the world point from these three.

`render(scene)` with `level` null or `strength` 0: sets `uShadowOn = 0` and returns.

Otherwise `render(scene)`:
1. Swaps each registered caster's material for its depth material.
2. Renders the scene with the light camera, with `camera.layers` set to a dedicated caster layer, so the sky, sea, terrain and grass are not drawn.
3. Restores the materials.

`update` sets the uniforms, with `uShadowFocus.w = shadowStrength(...)`.

`setLevel(null)` disposes the target. A new level recreates it.

- [ ] **Step 4: Implement the receiving side and the depth materials**

In COMMON_GLSL, `sunShadowAt(p, n)`:
1. Return 1.0 when `uShadowOn < 0.5`.
2. Project `p + n * 0.08` with `uShadowMat`.
3. Run a 3×3 PCF with a step of 1.2 texel and a bias of 0.0015.
4. Fade to 1.0 between 0.8 and 1.0 × radius from (`uShadowFocus.x`, `uShadowFocus.y`).
5. Return `mix(1.0, pcf, fade * uShadowFocus.w)`.

Near the explorer, `natLightShift` uses `sunK = mix(sunK, 1.0, fadeIn) * shadow`, where `fadeIn` is that near weight. Real shadows thus replace the canopy flecks of `leafSun`, which keep working beyond the radius.

Depth materials:
- **Vegetation.** VEG_FS, under `#ifdef DEPTH`:
  - keeps the card alpha cut and the blade cuts, so the shadows show cut-out leaves;
  - skips the camera dither (`#ifndef DEPTH` around the `bayer4` discard);
  - ends with `gl_FragColor = vec4(1.0); return;` before the lighting.
- **Body.** body.js gets a depth `ShaderMaterial` with the same skinning chunks and a white FS.
- **Toon.** `createToonDepthMaterial()` serves toon meshes: structures, landmarks, resources, fauna.

In `main.js`:
- create `sunShadow` with `quality.shadow`;
- register the casters: vegetation near/far instanced meshes and cards, structures, landmarks, resources, player mesh, fauna;
- call `sunShadow.update(player.pos, U.uLightDir.value.toArray(), U.uSunColor.value.toArray(), U.uNight.value)` then `sunShadow.render(scene)` each frame before the main render;
- call `sunShadow.setLevel(QUALITY[level].shadow)` in `applyQuality`.

- [ ] **Step 5: Run the tests**

Run: `npx vitest run`
Expected: all pass.

- [ ] **Step 6: Build, smoke, captures by day and by night**

Run:
```bash
npm run build
node tests/smoke.mjs
node scratch/look.mjs
```
Add views at `tod: 0.3`, `tod: 0.5` and `tod: 0.95` near a tree and the explorer.

Expected:
- trunks and crowns cast soft shadows with leaf holes on the ground and on the explorer;
- the shadow edge 40 m away fades with no visible line;
- at `tod 0.95`, no black shadows;
- smoke has no errors.

Add a `LEVELS=1` variant to `tests/smoke.mjs`:
1. After the game is ready, it calls `__ile.applyQuality('haut')` and waits 1 s.
2. It calls `__ile.applyQuality('bas')` and waits 1 s.
3. It checks that the canvas centre pixel is not black and that no page error was logged.

Run: `LEVELS=1 node tests/smoke.mjs`
Expected: passes.

- [ ] **Step 7: Commit**

```bash
git add src/world/sunShadow.js src/config.js src/world/shading.js src/world/vegetation.js src/player/body.js src/main.js tests/sunShadow.test.js tests/shading.test.js tests/smoke.mjs
git commit -m "Ombres du soleil autour de l'explorateur (moyen et haut)"
```

---

### Task 3: Cinema finish (halo and grade)

**Files:**
- Create: `src/world/post.js`
- Modify: `src/world/shading.js` (`applyFog` no longer calls `shoulder`), `src/main.js` (renderer `antialias: false`, `post.render()` replaces `renderer.render`, `resize` → `post.setSize`, `applyQuality` → `post.setLevel`)
- Test: `tests/post.test.js` (new)

**Interfaces:**
- Consumes: nothing from Tasks 1–2 beyond the uniforms.
- Produces:
  - `GRADE = { sharpen: 1.0, saturation: 1.25, contrast: 1.2, shadows: [-0.05, 0.0, 0.1], highlights: [0.06, 0.028, -0.045], vignette: 0.55 }`
  - `BLOOM = { strength: 0.42, radius: 0.45, threshold: 0.93 }`
  - `postMode(levelName: string, caps: { isWebGL2: boolean, halfFloat: boolean }) => 'direct' | 'grade' | 'bloom+grade'`
  - `createPost(renderer, scene, camera, levelName) => { render(), setSize(w, h, dpr), setLevel(levelName), mode }`

- [ ] **Step 1: Write the failing test** `tests/post.test.js`:

```js
import { describe, it, expect } from 'vitest';
import { postMode, GRADE, BLOOM } from '../src/world/post.js';

const ok = { isWebGL2: true, halfFloat: true };
describe('cinema finish', () => {
  it('blooms on moyen and haut, grades only on bas', () => {
    expect(postMode('bas', ok)).toBe('grade');
    expect(postMode('moyen', ok)).toBe('bloom+grade');
    expect(postMode('haut', ok)).toBe('bloom+grade');
  });
  it('draws directly where float targets are missing', () => {
    expect(postMode('haut', { isWebGL2: false, halfFloat: false })).toBe('direct');
    expect(postMode('moyen', { isWebGL2: true, halfFloat: false })).toBe('direct');
  });
  it('uses the look chosen on the prototype', () => {
    expect(GRADE).toEqual({ sharpen: 1.0, saturation: 1.25, contrast: 1.2, shadows: [-0.05, 0.0, 0.1], highlights: [0.06, 0.028, -0.045], vignette: 0.55 });
    expect(BLOOM).toEqual({ strength: 0.42, radius: 0.45, threshold: 0.93 });
  });
});
```

- [ ] **Step 2: Run it to verify it fails**

Run: `npx vitest run tests/post.test.js`
Expected: FAIL (module missing).

- [ ] **Step 3: Implement `src/world/post.js`**

Composer:
- `EffectComposer(renderer, new WebGLRenderTarget(w, h, { samples: 4, type: HalfFloatType }))`;
- a `RenderPass`;
- an `UnrealBloomPass` with the `BLOOM` values, only in `bloom+grade` mode;
- one grade `ShaderPass`.

The grade pass applies, in this order:
1. sharpen (4-tap, `GRADE.sharpen`);
2. the highlight `shoulder` (moved here from `applyFog`, same curve);
3. saturation;
4. contrast around 0.5;
5. split tone: `mix(shadows, highlights, smoothstep(0.15, 0.85, luma))`;
6. vignette `mix(GRADE.vignette, 1.0, smoothstep(0.95, 0.3, length((uv - 0.5) * vec2(1.2, 1.0))))`;
7. clamp.

Other behaviour:
- In `direct` mode, `render()` calls `renderer.render(scene, camera)` and `applyFog` keeps its shoulder: guard it with a `uShoulder` uniform in `U`, 1.0 in direct mode, 0.0 otherwise.
- `caps` come from `renderer.capabilities.isWebGL2` and `renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float')`.
- `setLevel` rebuilds the passes and disposes the old bloom pass.

- [ ] **Step 4: Run the tests**

Run: `npx vitest run`
Expected: all pass.

- [ ] **Step 5: Build, smoke, captures**

Run:
```bash
npm run build
node tests/smoke.mjs
DEVICE='iPhone SE' node tests/smoke.mjs
node scratch/look.mjs
```
Expected:
- no errors;
- the sun, foam and glints get a soft halo;
- shadows lean blue and lights gold;
- no colour banding in the sky;
- no white blow-out on the sand.

- [ ] **Step 6: Commit**

```bash
git add src/world/post.js src/world/shading.js src/main.js tests/post.test.js
git commit -m "Rendu final cinéma : halo doux et étalonnage"
```

---

### Task 4: Sky with soft clouds

**Files:**
- Modify: `src/world/sky.js` (SKY_FS clouds and sun halo; delete CLOUD_VS/FS, `cloudGeometry`, the instanced clouds and `placeClouds`). Keep `mergeSimple` only if still imported elsewhere (`grep -rn mergeSimple src`).
- Test: `tests/sky.test.js`

**Interfaces:**
- Consumes: `U` (uSunDir, uSunColor, uSkyTop, uHorizon, uNight, uTime, uWind).
- Produces: `createSky()` unchanged signature, `group` holding only the dome.

- [ ] **Step 1: Write the failing test** in `tests/sky.test.js`:

```js
import { createSky } from '../src/world/sky.js';
it('draws its clouds in the dome, with no cloud meshes', () => {
  const sky = createSky();
  const meshes = []; sky.group.traverse((o) => { if (o.isMesh) meshes.push(o); });
  expect(meshes).toHaveLength(1);
  expect(meshes[0].material.fragmentShader).toContain('float cloudLayer(');
});
```

- [ ] **Step 2: Run it to verify it fails**

Run: `npx vitest run tests/sky.test.js`
Expected: FAIL (4 meshes).

- [ ] **Step 3: Implement the clouds in SKY_FS**

`float cloudLayer(vec3 d)` works like the prototype:
1. A layer seen in perspective: `q = d.xz / (d.y + 0.08) * 0.9 + uWind * uTime * 0.004`.
2. Coverage: 6-octave fbm, `smoothstep(0.54, 0.8, cov)`.
3. Thinning near the horizon: `smoothstep(0.0, 0.18, d.y)`.

Cloud colour:
- lit on the sun side by `cov − fbm(q + uSunDir.xz * 0.12)`;
- lit colour `mix(vec3(1.0), uSunColor, 0.45)` and shade colour `mix(uSkyTop, uHorizon, 0.5) * 0.8`, both capped at 0.97 so they never bloom;
- darkened toward `uSkyTop * 0.5` with `uNight`.

Sun halo: `pow(sd, 10.0) * 0.22 + pow(sd, 90.0) * 0.4`, times `uSunColor`.

- [ ] **Step 4: Run the tests**

Run: `npx vitest run`
Expected: all pass.

- [ ] **Step 5: Captures at tod 0.3, 0.5, 0.74, 0.95**

Run: `npm run build && node scratch/look.mjs`
Expected:
- fair-weather clouds drift slowly;
- they are golden at sunset and dim at night, with stars still visible;
- no clipped white blobs.

- [ ] **Step 6: Commit**

```bash
git add src/world/sky.js tests/sky.test.js
git commit -m "Ciel : nuages doux peints dans le dôme"
```

---

### Task 5: Smooth surfaces: rocks, trunks, ground detail, contact shade

**Files:**
- Modify: `src/world/plants.js`:
  - `rocher` (smooth, chiselled, indexed);
  - `tube` (near-view sides by radius);
  - new export `tubeSides`.
- Create: `src/world/feet.js`: shade at plant feet in a fine 128² map covering ±32 m around the explorer, repainted once they have moved 8 m. The canopy map's 4 m texels are too coarse for it.
- Modify: `src/main.js` (create it; call `feet.update(player.pos[0], player.pos[2])` each frame), `src/world/shading.js` (uniforms `uFoot`, `uFootBox`).
- Modify: `src/world/terrainMesh.js` FS:
  - near-camera detail normals for sand ripples, soil and grass speckle;
  - wet sand at the waterline;
  - foot shade.
- Modify: `src/world/vegetation.js` (stone surface: per-pixel relief and cracks from 3D noise, as `rockMat` in the prototype; moss on top).
- Test: `tests/plants.test.js`, `tests/feet.test.js` (new).

**Interfaces:**
- Consumes: `natLight` (Task 1).
- Produces:
  - `tubeSides(r0: number, seg: number, near: boolean) => number`: `near ? Math.min(14, Math.max(seg, Math.ceil(r0 * 48))) : seg`;
  - `paintFeet(items, cx: number, cz: number, res = 128, ext = 32) => Uint8Array` (res² bytes, 255 = full shade). Each plant adds `(1 − d / R)²` with `R = 2.2 × (FLORA[type].log || FLORA[type].collide || 0.2) × s`; the sum is capped at 1.
  - `createFootMap(items) => { tex, update(x, z) }`. Uniforms in `U`: `uFoot` (texture) and `uFootBox` (vec3: cx, cz, ext).

- [ ] **Step 1: Write the failing tests**

In `tests/plants.test.js`:

```js
import { tubeSides } from '../src/world/plants.js';
const smoothAtSharedVertices = (g) => {
  const p = g.attributes.position.array, n = g.attributes.normal.array, seen = new Map();
  for (let i = 0; i < p.length; i += 3) {
    const k = `${p[i].toFixed(4)},${p[i + 1].toFixed(4)},${p[i + 2].toFixed(4)}`;
    if (!seen.has(k)) { seen.set(k, i); continue; }
    const j = seen.get(k);
    if (Math.hypot(n[i] - n[j], n[i + 1] - n[j + 1], n[i + 2] - n[j + 2]) > 1e-3) return false;
  }
  return true;
};
it('rocks are one smooth surface with no facets', () => {
  expect(smoothAtSharedVertices(geos.rocher.hi)).toBe(true);
  expect(smoothAtSharedVertices(geos.rocher.lo)).toBe(true);
  expect(tris(geos.rocher.hi)).toBeGreaterThanOrEqual(600);
});
it('gives thick trunks more sides up close', () => {
  expect(tubeSides(0.3, 7, true)).toBe(14);
  expect(tubeSides(0.22, 7, true)).toBe(11);
  expect(tubeSides(0.05, 4, true)).toBe(4);
  expect(tubeSides(0.3, 4, false)).toBe(4);
});
```

Raise the budget in 'stays within the iPhone triangle budget' from 1800 to 2600 for `hi`. This is the spec's « budget tenu par la règle de fluidité ». Task 6 verifies it with `scratch/perf.mjs`.

`tests/feet.test.js`:

```js
import { describe, it, expect } from 'vitest';
import { paintFeet } from '../src/world/feet.js';
describe('shade at plant feet', () => {
  it('darkens the ground at a trunk and nowhere else', () => {
    const d = paintFeet([{ type: 'feuillu', x: 10, z: 10, s: 1 }], 10, 10, 128, 32);
    const at = (x, z) => d[Math.floor((z - 10 + 32) / 64 * 128) * 128 + Math.floor((x - 10 + 32) / 64 * 128)];
    expect(at(10, 10)).toBeGreaterThan(128);
    expect(at(16, 10)).toBe(0);
  });
  it('ignores plants outside the map', () => {
    const d = paintFeet([{ type: 'feuillu', x: 100, z: 10, s: 1 }], 0, 0, 128, 32);
    expect(d.every((v) => v === 0)).toBe(true);
  });
});
```

- [ ] **Step 2: Run them to verify they fail**

Run: `npx vitest run tests/plants.test.js tests/feet.test.js`
Expected: FAIL.

- [ ] **Step 3: Implement**

`rocher(lod)`:
1. `IcosahedronGeometry(1, lod ? 3 : 1)`, drop normal/uv, then `mergeVertices`.
2. Displace along the radius with two octaves of `noise.js` 3D-style noise: amplitude 0.35 large and 0.07 small.
3. Shave with 6 random planes from the plant's `mulberry32` seed. Per plane: `h = dot(q, n) - o; if (h > 0) q -= n * h * 0.88`, with `o` in [0.62, 0.85].
4. Keep today's proportions: ×1.3 x, ×0.7 y, +0.25, and y ≥ −0.3.
5. `computeVertexNormals()` on the indexed geometry, then `B.geo(...)` as today.

The resulting `lo` stays ≤ 280 triangles: detail 1 gives 80 triangles.

`tube`: `seg = tubeSides(r0, seg, NEAR)`. `NEAR` is a module variable that `buildPlantGeometries` sets to `true` around `fn(true, C)` and to `false` around `fn(false, null)`. Check the budget test.

Foot shade: `feet.js` as in Interfaces. The terrain FS samples `uFoot` inside `uFootBox` (0 outside) and applies `occl *= 1.0 - 0.45 * foot`.

Terrain FS detail, only where `dist < 60` (faded 40→60 m):
- Sand ripples: normal tilt from `sin(dot(xz, dir) * 9.0 + vnoise * 4.0)`, strength 0.18, on sand only.
- Wet band: `vWorld.y` in [−0.05, 0.5], darker ×0.72, plus `natSpec(nrm, vWorld, 0.5)`.
- Soil and grass speckle: two octaves of `vnoise` on the albedo, ±10%.

Stone surface (VEG_FS `kindU < -1.5`):
- relief normal from a 3D-noise gradient (4 octaves), strength 0.32;
- cracks `1 − smoothstep(0, 0.035, |n3 − 0.5|)`, darkening 0.5;
- moss where `n.y > 0.62` with noise;
- `natSpec(n, vWorld, 0.12)` on bare stone.

These are the prototype's `rockMat` values.

- [ ] **Step 4: Run the tests**

Run: `npx vitest run`
Expected: all pass.

- [ ] **Step 5: Build, smoke, close captures of a rock, a trunk foot and the beach**

Run: `npm run build && node tests/smoke.mjs && node scratch/look.mjs`
Expected:
- no facet or angle on rocks, trunks or hills, seen from 2 m;
- ripples on the sand, a darker wet band at the shore, darker ground at the trunks.

- [ ] **Step 6: Commit**

```bash
git add src/world/plants.js src/world/feet.js src/world/shading.js src/world/terrainMesh.js src/world/vegetation.js src/main.js tests/plants.test.js tests/feet.test.js
git commit -m "Surfaces lisses : rochers sculptés, troncs ronds, sol détaillé, ombre au pied des arbres"
```

---

### Task 6: Tune the look, check fluidity, publish

**Files:**
- Modify (tuning only): `src/world/shading.js`, `src/world/post.js`, `src/world/sky.js` (KEYS sun colours), values only.
- Modify: `docs/superpowers/plans/2026-12-03-ile.md` (add a « Task 21 : île réaliste, étape 1 » summary line, as for Tasks 19–20).

- [ ] **Step 1: Before/after captures**

Run `node scratch/look.mjs` (with its views list edited to the seven views below, shots written to `scratch/avant-apres/`) on the new build, and on the build of commit `1b78a90` (`git worktree add /tmp/ile-avant 1b78a90 && (cd /tmp/ile-avant && npm ci && npm run build)`). The views are:
- beach;
- lagoon;
- jungle close up;
- palm close up;
- far;
- night;
- sunset.

Expected: 7 pairs of PNGs in `scratch/avant-apres/`.

- [ ] **Step 2: Tune on the captures** toward the prototype's `ww` renders (`scratch/spike-tree/ww-*.png`):
- golden afternoon sun: raise the warmth of the KEYS `sun` at t 0.34 / 0.66 by at most +0.05 red, −0.05 blue;
- blue shade: the `sky` term in `natLightShift`;
- no blow-out: `BLOOM.threshold`.

Re-run the tests after any value moved in `GRADE` or `BLOOM`: the Task 3 test pins them, so update test and constant together.

- [ ] **Step 3: Fluidity**

First make `scratch/perf.mjs` read its level from `process.env.LEVEL || 'moyen'`.

Run:
```bash
LEVEL=moyen node scratch/perf.mjs /tmp/ile-avant/dist scratch/v-perf.json
LEVEL=bas node scratch/perf.mjs dist scratch/v-perf.json
```

Expected: new « bas » median frame ≤ old « moyen » median frame on every view. If not:
1. lower `QUALITY.moyen.shadow.size` to 768;
2. drop sharpen on bas;
3. measure again.

- [ ] **Step 4: Full checks**

Run:
```bash
npx vitest run
node tests/smoke.mjs
DEVICE='iPhone SE' node tests/smoke.mjs
NOSTORAGE=1 node tests/smoke.mjs
OFFLINE=1 node tests/smoke.mjs
LEVELS=1 node tests/smoke.mjs
node tests/update.mjs
```
Expected:
- all tests pass;
- the smoke runs show no page errors;
- `update.mjs` prints `UPDATE OK`.

- [ ] **Step 5: Publish and commit**

Run:
```bash
npm run pages
git add -A src docs
git commit -m "Île réaliste, étape 1 : réglages du look et publication"
git push origin ile-v1:main
git branch -f main ile-v1
```
Republish the claude.ai artifact (slug `a7cd5200-9ec1-4b4e-9b5a-b704de7219a5`) with `dist/index.html` + `dist/game.js`: read its live version first, then `publish_files`.

Expected:
- `published gh-pages from … → https://toine25.github.io/Ile/`;
- the artifact shows the new light.
