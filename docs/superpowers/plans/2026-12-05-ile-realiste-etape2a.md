# Île réaliste, étape 2a : feuillage lumineux, image nette, rafales — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The user's two priorities from the Wuthering Waves reference (5 Dec, TikTok capture): leaves that light up against the sun, and a punchier, sharper image. Plus the step-2 wind: gusts that roll across the island.

**Architecture:** One shared transmission term and one shared gust field in `COMMON_GLSL` (`src/world/shading.js`), used by trees, cards, blades and grass. The sun shadow is looked up once per leaf pixel and shared by light, transmission and sheen. The global wind strength changes slowly in JS (`src/world/wind.js`) and drives the uniform `uWindK`. The grade gets more contrast and sharpening.

**Tech Stack:** three 0.187 ShaderMaterials, vitest, Playwright/SwiftShader captures (`scratch/aa.mjs`), `scratch/perf.mjs`.

**Spec:** `docs/superpowers/specs/2026-12-05-ile-realiste-design.md` (Étape 2: "la lumière qui traverse les feuilles à contre-jour, et des variations de teinte", "Vent").

## Global Constraints
- Performance (user, 5 Dec: first "Équilibré", then "Maximal"): beauty first on moyen/haut; « bas » stays ≤ its step-1 time so the fps monitor still has a fluid fallback.
- The island must not blow out: beach sand centre pixel < 250 and shade > 20 in the `1-plage` capture.
- No direction change of `uWind` at runtime (clouds scroll with `uWind * uTime`).
- Tree positions, species and gameplay unchanged.

## Review Focus
1. Leaves in the shade of other leaves glowing as brightly as lit ones (transmission must follow the sun shadow and the canopy dapple).
2. Night: no glowing leaves under the moon beyond a faint hint (follows `uSunColor`, `sun`).
3. Wind looking like jelly: all trees moving in phase. Gusts must travel and each tree keep its own phase.
4. Grade clipping: sand and foam stay below white, shade not crushed.
5. Shadow pass: leaves still cast swaying shadows (depth materials share the vertex shader).

---

### Task 1: Glowing foliage
**Files:** `src/world/shading.js`, `src/world/vegetation.js`, `tests/shading.test.js`
- [ ] Test (RED): `COMMON_GLSL` contains `vec3 leafTransmit(vec3 albedo, vec3 V, float sunLit)` and `vec3 natLightSh(` ; `VEG_FS` and `GRASS_FS` sources (vegetation.js) call `leafTransmit(` ; the leaf pixel calls `sunShadowAt(` once (`natLightSh` takes it).
- [ ] Implement: `natLightSh(albedo, n, p, occl, shift, sunK, ambK, sh)` (natLightShift calls it with `sunShadowAt`); `leafTransmit` = albedo tinted yellow-green (×(1.35, 1.45, 0.55)) × sun colour × a tight + a wide lobe around the sun seen from behind; trees: per-tree hue (hash of origin), sheen sparkle on leaves; grass uses it too.
- [ ] Captures `scratch/aa.mjs`, perf; commit "Feuillage lumineux à contre-jour".

### Task 2: Contrast and sharpness
**Files:** `src/world/post.js`, `tests/post.test.js`
- [ ] Test (RED): GRADE pinned to the new tuned values (start: contrast 1.32, saturation 1.3, sharpen 1.6).
- [ ] Implement, capture, measure sand/shade; tune; commit "Image plus contrastée et plus nette".

### Task 3: Gusts
**Files:** create `src/world/wind.js`, `tests/wind.test.js`; modify `src/world/shading.js` (uniform `uWindK`, `float windGust(vec2 xz)`), `src/world/vegetation.js` (trees and grass), `src/main.js`.
- [ ] Test (RED): `windStrength(t)` stays in [0.45, 1.15] over 0…20 000 s, changes < 0.02 per second, spans > 0.3; `COMMON_GLSL` has `float windGust(vec2 xz)`; tree and grass vertex shaders call `windGust(`; main.js sets `U.uWindK` from `windStrength`.
- [ ] Implement: travelling gust bands along the wind (with a slow lateral wobble), × `uWindK`; trees: trunk lean with the gust + own-phase sway + branch rhythm + fast leaf flutter; grass bends with the same gusts.
- [ ] Short video-like capture sequence to check travel; commit "Rafales qui traversent l'île".

### Task 4: Check, publish
- [ ] Full suite, smoke (plain, iPhone SE, NOSTORAGE, OFFLINE, LEVELS), UPDATE OK, perf vs step 1.
- [ ] `npm run pages`, push `ile-v1:main`, republish the artifact, before/after captures to the user.
