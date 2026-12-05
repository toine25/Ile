// Vegetation: deterministic placement + instanced rendering with distance LOD, wind and near grass.
import { FLORA, DENSITY, MULT, UNDERSTORY, TALL } from './flora.js';
import { heightAt, biomeAt, regionAt, findSpawn, moistureAt } from './terrain.js';
import { mulberry32, createNoise2D, fbm } from './noise.js';
import { lavaFlowAt } from './volcanoShape.js';
import { LANDMARK_POS, POOLS, TERRACES, CASCADE, VOLCANO } from '../config.js';

const CELL = 3.6;
const MAX_SLOPE = Math.tan((38 * Math.PI) / 180);
// The wild jungle is a labyrinth: winding paths (the zero line of a noise, 3 to 5 m wide) run
// between walls of trunks, bushes and roots, and open now and then onto a sunny clearing.
const PATH = 0.04, WALL = 0.09;
const pathNoise = createNoise2D(4242), roomNoise = createNoise2D(777);
/** 0 on a jungle path's centre line, growing away from it (paths are where this is below 0.04). */
export const pathAt = (x, z) => Math.abs(fbm(pathNoise, x / 75, z / 75, 2));
/** A clearing in the wild forest: open sky, flowers and carnivorous plants, no trees. */
export const clearingAt = (x, z) => roomNoise(x / 55, z / 55) > 0.62;
export const isPath = (x, z) => pathAt(x, z) < PATH;

function pickWeighted(options, r) {
  let total = 0;
  for (const [, w] of options) total += w;
  let acc = r * total;
  for (const [t, w] of options) { acc -= w; if (acc <= 0) return t; }
  return options[options.length - 1][0];
}

/**
 * Place plants over the island. Returns [{type, x, z, s, r, tint, giant?}].
 * height(x, z) gives the ground (heightAt by default; the game passes its faster heightfield).
 */
export function scatter(seed, densityMul, height = heightAt) {
  const rand = mulberry32(seed);
  const out = [];
  const sp = findSpawn(height);
  const landmarks = [...Object.values(LANDMARK_POS), ...POOLS.map((p) => ({ x: p.x, z: p.z, clear: p.r + 4 })), { x: sp.x, z: sp.z, clear: 16 }];
  const water = [...POOLS, { x: CASCADE.x, z: CASCADE.z }];
  const blocked = (x, z) => landmarks.some((l) => (x - l.x) ** 2 + (z - l.z) ** 2 <= l.clear * l.clear);
  const slope = (x, z) => Math.hypot(height(x + 2, z) - height(x - 2, z), height(x, z + 2) - height(x, z - 2)) / 4;
  const wetAt = (x, z) => moistureAt(x, z) > 0.78 || water.some((w) => (x - w.x) ** 2 + (z - w.z) ** 2 < 45 * 45);
  const cellP = (CELL * CELL) / 56.25;
  const add = (type, x, z, sr, rr, tr) => {
    const [s0, s1] = FLORA[type].scale;
    out.push({ type, x, z, s: s0 + (s1 - s0) * sr, r: rr * Math.PI * 2, tint: tr });
  };
  for (let gz = -700; gz <= 700; gz += CELL) {
    for (let gx = -700; gx <= 700; gx += CELL) {
      const x = gx + (rand() - 0.5) * CELL * 0.9;
      const z = gz + (rand() - 0.5) * CELL * 0.9;
      const roll = rand(), pick = rand(), sr = rand(), rr = rand(), tr = rand();
      const h = height(x, z);
      if (h < 0.3) continue;
      const biome = biomeAt(x, z, h);
      const under = UNDERSTORY[biome];
      let dens = Math.min(0.97, (DENSITY[biome] || 0) * cellP * (MULT[biome] || 1)) * densityMul;
      if (roll > dens && !under) continue;
      const wild = biome === 'jungle' || biome === 'foret';
      const path = wild ? pathAt(x, z) : 1;
      if (path < PATH) continue;
      const room = wild && clearingAt(x, z);
      if (room) dens *= 0.35;
      if (blocked(x, z)) continue;
      const sl = slope(x, z), steep = sl > MAX_SLOPE;
      // Nothing takes root on the old lava flows nor in the crater (skipping keeps the random
      // sequence of the cells).
      const lava = lavaFlowAt(x, z).m > 0.25 || Math.hypot(x - VOLCANO.x, z - VOLCANO.z) < VOLCANO.craterRadius - 2;
      if (roll <= dens && !lava) {
        const coast = regionAt(x, z).dc > -45 && h < 8;
        const wet = wetAt(x, z);
        const options = [];
        for (const [type, f] of Object.entries(FLORA)) {
          let w = f.biomes[biome] || 0;
          if (!w) continue;
          if (steep && type !== 'rocher') continue;
          if (room && TALL.has(type) && type !== 'rocher') continue;
          if (f.log && sl > 0.2) continue;
          if (f.coastal && coast) w *= 12;
          if (f.wet && wet) w *= 6;
          options.push([type, w]);
        }
        if (options.length) add(pickWeighted(options, pick), x, z, sr, rr, tr);
      }
      // Understory: lush layers of smaller plants under the jungle and forest canopy, thickest
      // along the paths, where they make the labyrinth's walls.
      if (!under || steep) continue;
      const p = under.p * densityMul * (path < WALL ? 1.6 : 1) * (room ? 0.6 : 1);
      for (let k = 0; k < under.tries; k++) {
        const ux = x + (rand() - 0.5) * CELL, uz = z + (rand() - 0.5) * CELL, ur = rand(), ut = rand(), us = rand(), urot = rand(), utint = rand();
        if (ur > p) continue;
        const uh = height(ux, uz);
        if (uh < 0.3 || biomeAt(ux, uz, uh) !== biome || pathAt(ux, uz) < PATH) continue;
        if (slope(ux, uz) > MAX_SLOPE || blocked(ux, uz) || lavaFlowAt(ux, uz).m > 0.25) continue;
        const opts = Object.entries(under.types).filter(([t]) => !(room && TALL.has(t))).map(([t, w]) => [t, FLORA[t].wet && wetAt(ux, uz) ? w * 4 : w]);
        if (opts.length) add(pickWeighted(opts, ut), ux, uz, us, urot, utint);
      }
    }
  }
  const b = LANDMARK_POS.baobabgeant;
  out.push({ type: 'baobab', x: b.x, z: b.z, s: 2.6, r: 0.7, tint: 0.5, giant: true });
  return out;
}

/**
 * Height to stand a plant on: the lowest ground under its trunk, so nothing floats on a slope.
 * height(x, z) gives the ground; it is a scatter item.
 */
export function plantBase(height, it) {
  const f = FLORA[it.type];
  const r = (f.log || f.collide || 0.2) * it.s * 0.8;
  let y = height(it.x, it.z);
  for (let a = 0; a < 8; a++) y = Math.min(y, height(it.x + Math.cos(a * Math.PI / 4) * r, it.z + Math.sin(a * Math.PI / 4) * r));
  return y - (it.type === 'rocher' ? 0.35 * it.s : 0.1);
}

// ---- Rendering ---------------------------------------------------------------------------
import * as THREE from 'three';
import { U, COMMON_GLSL } from './shading.js';
import { buildPlantGeometries, SWAY, BLADE_TYPES, HINGED } from './plants.js';
import { paintCards, paintCarpet, paintBark } from './leafTextures.js';
import { CROWN } from './canopy.js';
import { sampleHeight } from './terrain.js';

const VEG_VS = /* glsl */ `
${COMMON_GLSL}
attribute float aSway;
attribute float aLeaf;
attribute vec2 aUV;
uniform float uSwayAmp;
#ifdef SNAP
attribute vec3 aPivot;
attribute vec4 aAxis;
vec3 rotAxis(vec3 v, vec3 k, float a) { float c = cos(a), s = sin(a); return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }
#endif
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
varying float vLeaf;
varying vec3 vLocal;
varying vec3 vLN;
varying vec2 vUV;
varying vec3 vOrigin;
void main() {
  mat4 m = modelMatrix * instanceMatrix;
  vec3 origin = (m * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 pos = position, nrm = normal;
#ifdef SNAP
  if (aAxis.w != 0.0) {
    // The trap shuts as the explorer comes near, and opens again once they have gone.
    float shut = smoothstep(3.2, 1.4, distance(origin.xz, uPlayer.xz));
    float a = aAxis.w * shut;
    pos = aPivot + rotAxis(position - aPivot, aAxis.xyz, a);
    nrm = rotAxis(normal, aAxis.xyz, a);
  }
#endif
  vec4 wp = m * vec4(pos, 1.0);
  float ph = origin.x * 0.13 + origin.z * 0.17;
  // Three motions on top of each other, all stronger in a gust: the tree leans and sways at its own
  // pace (more at the top), each branch rocks to its own rhythm, the leaves flutter fast.
  float g = windGust(origin.xz);
  float sw = aSway * uSwayAmp * g * 0.85;
  vec2 wd = normalize(uWind);
  float main = sin(uTime * 1.5 + ph);
  float branch = sin(uTime * 2.6 + ph * 1.7 + dot(pos, vec3(0.8, 0.5, 0.6))) * aLeaf;
  float flutter = sin(uTime * 7.0 + ph * 3.0 + pos.x * 2.3 + pos.z * 1.9) * aLeaf;
  wp.xz += wd * sw * (1.0 + 0.5 * main + 0.3 * branch + 0.12 * flutter) + vec2(-wd.y, wd.x) * sw * 0.25 * branch;
  wp.y += sw * flutter * 0.08;
  vN = normalize(mat3(m) * nrm);
  vColor = color;
  #ifdef USE_INSTANCING_COLOR
  vColor *= instanceColor;
  #endif
  vWorld = wp.xyz;
  vLeaf = aLeaf;
  // Local position, offset per plant so neighbours of one species don't share the same pattern.
  vLocal = pos + vec3(origin.x, 0.0, origin.z) * 0.137;
  vUV = aUV;
  vLN = nrm;
  vOrigin = origin;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

// Painted surfaces (textures painted in code, see leafTextures.js): a carpet of leaves over the canopy
// clumps, leaf sprays on the cards at their edges, bark wrapped around trunks and branches, mottled
// stone, and leaf blades cut into leaflets (palm, fern) or torn (banana). Detail fades out with
// distance so far trees stay calm and nothing shimmers.
const VEG_FS = /* glsl */ `
${COMMON_GLSL}
uniform sampler2D uCarpet;
uniform sampler2D uBark;
uniform vec3 uLodFade;
#ifdef CARDS
uniform sampler2D uCards;
uniform vec2 uCardFade;
#endif
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
varying float vLeaf;
varying vec3 vLocal;
varying vec3 vLN;
varying vec2 vUV;
varying vec3 vOrigin;
float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
float vnoise3(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash13(i), hash13(i + vec3(1, 0, 0)), u.x), mix(hash13(i + vec3(0, 1, 0)), hash13(i + vec3(1, 1, 0)), u.x), u.y),
             mix(mix(hash13(i + vec3(0, 0, 1)), hash13(i + vec3(1, 0, 1)), u.x), mix(hash13(i + vec3(0, 1, 1)), hash13(i + vec3(1, 1, 1)), u.x), u.y), u.z);
}
float fb4(vec3 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * vnoise3(p); p = p * 2.03 + 1.7; a *= 0.5; }
  return s / 0.9375;
}
float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
// Bark: light plates, dark furrows, pale lichen, and moss on the surfaces that face the sky.
vec3 barkPaint(vec3 albedo, vec4 b, vec3 n, float near, out float occl) {
  albedo *= mix(1.0, mix(0.45, 1.3, b.r), near);
  albedo = mix(albedo, vec3(0.56, 0.58, 0.47) * (0.75 + 0.4 * b.r), b.b * 0.3 * near);
  occl = mix(1.0, 0.72 + 0.28 * b.g, near);
  float moss = smoothstep(0.35, 0.8, n.y) * smoothstep(0.45, 0.7, vnoise3(vLocal * 3.1 + 2.0));
  return mix(albedo, vec3(0.3, 0.42, 0.16) * (0.8 + 0.4 * b.r), moss * 0.55 * near);
}
void main() {
  // What stands between the camera and the explorer dissolves in a fine dither, so they are never
  // lost in the jungle; so does a leaf brushing the lens.
  // (Not in the sun's shadow pass: hidden leaves still cast their shadow.)
  vec3 rel = vWorld - cameraPosition;
  float lodA = 1.0;
#ifndef DEPTH
  // Near and far models of a tree cross-fade over a band (uLodFade: start, end, +1 near model
  // going / −1 far model coming), in two halves so nothing behind ever shows through: first the far
  // model appears around the near one, then the near one fades away inside it. Their opacity goes
  // to the anti-aliasing samples (alpha to coverage): a soft blend inside each pixel.
  if (uLodFade.z != 0.0) {
    float ld = distance(vOrigin.xz, cameraPosition.xz), lm = 0.5 * (uLodFade.x + uLodFade.y);
    lodA = uLodFade.z > 0.0 ? 1.0 - smoothstep(lm, uLodFade.y, ld) : smoothstep(uLodFade.x, lm, ld);
    if (lodA < 0.02) discard;
  }
  vec3 toP = uPlayer + vec3(0.0, 0.9, 0.0) - cameraPosition;
  float L = max(length(toP), 1e-3);
  float along = dot(rel, toP) / L;
  float perp = length(rel - toP * (along / L));
  float hide = step(0.3, along) * (1.0 - smoothstep(L - 1.3, L - 0.5, along)) * (1.0 - smoothstep(0.6, 1.5, perp)) * step(L, 30.0);
  hide = max(hide, 1.0 - smoothstep(0.6, 1.5, length(rel)));
  if (hide * 0.88 > bayer4(gl_FragCoord.xy) + 0.001) discard;
#endif
  vec3 n = normalize(vN);
  float kindU = vUV.x;
  float dist = length(rel);
  vec3 albedo = vColor;
  float shift = 0.0, occl = 1.0, glow = 0.0, gloss = 0.0;
#ifdef CARDS
  // A painted leaf spray from the atlas (2×2 cells). Its coverage is kept up in the smaller
  // mipmaps, then the leaves thin out toward the distance where the tree swaps to its far model.
  float cell = floor((kindU - 8.0) * 0.5 + 0.001);
  float cu = clamp(kindU - 8.0 - cell * 2.0, 0.0, 1.0);
  vec2 cuv = (vec2(mod(cell, 2.0), floor(cell * 0.5)) + vec2(cu, clamp(vUV.y, 0.0, 1.0)) * 0.996 + 0.002) * 0.5;
  vec4 tc = texture2D(uCards, cuv);
  vec2 tp = cuv * 1024.0;
  float mip = max(0.0, 0.5 * log2(max(dot(dFdx(tp), dFdx(tp)), dot(dFdy(tp), dFdy(tp)))));
#ifdef DEPTH
  float cut = 0.5;  // seen from the sun, far away: no thinning with distance
#else
  float cut = mix(0.5, 0.64, smoothstep(uCardFade.x, uCardFade.y, dist));
#endif
  // A card seen edge-on would show as a stray line: let it fade out as it turns away.
  vec3 faceN = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  cut += (1.0 - smoothstep(0.1, 0.35, abs(dot(faceN, normalize(cameraPosition - vWorld))))) * 0.55;
  if (tc.a * (1.0 + mip * 0.3) < cut) discard;
  albedo *= mix(0.5, 1.3, tc.r) * mix(vec3(0.95, 1.0, 1.05), vec3(1.1, 1.05, 0.84), tc.b);
  albedo = mix(vec3(0.36, 0.27, 0.19) * (0.6 + tc.r), albedo, smoothstep(0.2, 0.8, tc.g));
  occl = 0.85 + 0.15 * tc.r;
  shift = (tc.r - 0.6) * 0.3;
#else
  // Canopy leaves light the same from both sides; blades, bark and stone show their shaded back.
  bool canopy = vLeaf > 0.5 && kindU > -1.5 && kindU < -0.5;
  if (!gl_FrontFacing && !canopy) n = -n;
  float near = 1.0 - smoothstep(45.0, 150.0, dist);
  if (kindU >= 0.0) {
    float kind = floor(kindU * 0.5 + 0.001) * 2.0, s = kindU - kind, aw = abs(vUV.y);
#ifdef BLADES
    if (kind < 1.0) {
      // Palm: a bare stalk at the base, then leaflets slanting toward the tip, thinner at their ends.
      float x = s * 26.0 - aw * 1.1, f = fract(x), fw = fwidth(x);
      float w = 0.36 * (1.0 - 0.7 * aw);
      if (fw < 0.45 && aw > 0.07 && (abs(f - 0.5) > w || s < 0.07)) discard;
      albedo *= 0.92 + 0.16 * smoothstep(w, 0.0, abs(f - 0.5)) * near;
    } else if (kind < 3.0) {
      // Banana: fine parallel veins, and a few tears from the edge along the veins.
      float x = s * 9.0, cell = floor(x), f = fract(x);
      if (aw > 0.4 && s > 0.15 && hash12(vec2(cell, 7.0)) > 0.5 && abs(f - 0.5) < 0.09 * (aw - 0.3) && fwidth(x) < 0.12) discard;
      albedo *= 1.0 + 0.07 * near * (smoothstep(0.08, 0.0, abs(fract(s * 70.0 - aw * 0.6) - 0.5)) - 0.4);
    } else if (kind < 5.0) {
      // Fern: many small pinnae, shorter toward the tip.
      float x = s * 34.0 - aw * 0.6, f = fract(x);
      float w = 0.4 * (1.0 - 0.55 * aw) * (1.0 - 0.4 * s);
      if (fwidth(x) < 0.45 && aw > 0.06 && abs(f - 0.5) > w) discard;
      albedo *= 0.94 + 0.12 * smoothstep(w, 0.0, abs(f - 0.5)) * near;
    }
#endif
    // Every blade: a lighter midrib and a little darker toward the base.
    albedo = mix(albedo, albedo * vec3(1.18, 1.16, 0.95), smoothstep(0.06, 0.0, aw) * 0.7);
    albedo *= 0.88 + 0.12 * smoothstep(0.0, 0.3, s);
    occl = 0.9 + 0.1 * s;
  } else if (kindU < -5.5) {
    // Glowing caps: a soft light of their own, bright at night.
    glow = 1.0;
  } else if (kindU < -3.5) {
    // Bark wrapped around a trunk or branch: twice around, along its length.
    vec4 b = texture2D(uBark, vec2((-4.0 - kindU) * 2.0, vUV.y));
    albedo = barkPaint(albedo, b, n, 1.0 - smoothstep(30.0, 130.0, dist), occl);
  } else if (kindU < -2.5) {
    // Smooth: palm trunks, stems, fruit, petals. Soft streaks only.
    float st = vnoise3(vLocal * vec3(9.0, 0.9, 9.0)) * 0.7 + vnoise3(vLocal * 4.0) * 0.3;
    albedo *= mix(1.0, mix(0.84, 1.08, st), near);
  } else if (kindU < -1.5) {
    // Stone: mottled grey; up close a fine relief that catches the light, thin cracks, moss on top
    // and a faint sheen on the bare rock.
    float m = vnoise3(vLocal * 2.4) * 0.6 + vnoise3(vLocal * 7.0) * 0.4;
    albedo *= mix(1.0, mix(0.82, 1.12, m), near);
    float rn = 1.0 - smoothstep(20.0, 40.0, dist);  // the fine relief only within 40 m
    if (rn > 0.0) {
      vec3 p = vWorld * 1.7;
      float b = fb4(p);
      vec2 e = vec2(0.035, 0.0);
      vec3 g = vec3(fb4(p + e.xyy) - b, fb4(p + e.yxy) - b, fb4(p + e.yyx) - b) / e.x;
      vec3 n0 = n;
      n = normalize(n0 - 0.32 * rn * (g - n0 * dot(g, n0)));
      // Thin cracks, only in some places on the stone.
      float crack = (1.0 - smoothstep(0.0, 0.022, abs(fb4(p * 1.6 + 5.0) - 0.5))) * smoothstep(0.5, 0.68, fb4(p * 0.8 + 2.0));
      albedo *= 1.0 - 0.45 * crack * rn;
      occl = 1.0 - 0.3 * crack * rn;
      float moss = smoothstep(0.62, 0.9, n0.y + (vnoise3(p * 0.6 + 9.0) - 0.5) * 0.9) * rn;
      albedo = mix(albedo, vec3(0.3, 0.42, 0.16) * (0.8 + 0.4 * b), moss * 0.7);
      gloss = 0.12 * (1.0 - moss) * rn;
    }
  } else if (canopy) {
    // Canopy clumps: a carpet of painted leaves wrapped over them (projected from three sides);
    // further away, broad soft clusters that catch the light in patches.
    vec3 w = pow(abs(normalize(vLN)), vec3(4.0));
    w /= w.x + w.y + w.z;
    vec3 p = vLocal * 0.85;
    vec4 tx = texture2D(uCarpet, p.yz) * w.x + texture2D(uCarpet, p.xz) * w.y + texture2D(uCarpet, p.xy) * w.z;
    float fc = 1.0 - smoothstep(50.0, 170.0, dist);
    // Toward its outline (where the ball turns away), the gaps between the painted leaves open up:
    // the edge is ragged with leaf shapes, never a smooth curve.
    vec3 Vc = normalize(cameraPosition - vWorld);
    float rim2 = 1.0 - min(abs(dot(normalize(cross(dFdx(vWorld), dFdy(vWorld))), Vc)), abs(dot(n, Vc)));
    if (tx.g < smoothstep(0.35, 0.85, rim2) * 0.95) discard;
    float c = smoothstep(0.25, 0.75, vnoise3(vLocal * 1.1) * 0.7 + vnoise3(vLocal * 3.0 + 7.3) * 0.3);
    albedo *= mix(0.88, 1.1, c);
    albedo *= mix(vec3(1.0), mix(0.68, 1.18, tx.r) * mix(vec3(0.96, 1.0, 1.04), vec3(1.08, 1.04, 0.86), tx.b), fc);
    shift = (tx.g - 0.6) * 0.35 * fc + (c - 0.5) * 0.4;
    occl = mix(1.0, 0.8 + 0.2 * tx.g, fc) * (0.9 + 0.1 * c);
  } else {
    // Other wood (buttress roots, pine boughs' wood): bark projected from the sides.
    vec3 a = abs(normalize(vLN));
    vec2 q = vec2(0.0, vLocal.y * 0.3);
    vec4 b = mix(texture2D(uBark, (q + vec2(vLocal.x, 0.0)) * 0.6), texture2D(uBark, (q + vec2(vLocal.z, 0.0)) * 0.6), a.x / (a.x + a.z + 1e-3));
    albedo = barkPaint(albedo, b, n, 1.0 - smoothstep(30.0, 130.0, dist), occl);
  }
#endif
#ifdef DEPTH
  gl_FragColor = vec4(1.0);
  return;
#endif
  vec3 V = normalize(cameraPosition - vWorld);
  // Under the canopy the light is dim and flecked; the crowns up in the sun are not.
  float cover = canopyAt(vOrigin.xz) * (1.0 - smoothstep(7.0, 17.0, vWorld.y - vOrigin.y));
  float sun = leafSun(vWorld, cover);
  // Each tree its own green: some yellower, some bluer.
  albedo *= mix(vec3(1.0), mix(vec3(0.9, 1.0, 0.9), vec3(1.1, 1.04, 0.8), hash13(floor(vOrigin) + 0.5)), vLeaf);
  float sh = sunShadowAt(vWorld, n);
  vec3 col = natLightSh(albedo, n, vWorld, occl, shift, sun, leafSky(cover), sh) + albedo * fireGlow(vWorld, n);
  float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0);
  if (uLeafFx > 0.5 && vLeaf > 0.0) {
    // Leaves against the sun light up, brightest at the thin edges of a crown (a little even in the
    // shade of others); their wax sparkles.
    float lit = mix(sun, 1.0, shadowNear(vWorld)) * mix(0.25, 1.0, sh);
    col += (leafTransmit(albedo, V, lit) * (0.7 + 1.3 * rim) + natSpecSh(n, vWorld, 0.22, sh) * sun) * vLeaf;
  }
  if (gloss > 0.0) col += natSpecSh(n, vWorld, gloss, sh);
  col += uSunColor * rim * 0.12 * vLeaf;
  col = mix(col, albedo * (0.45 + 1.4 * uNight), glow * (0.3 + 0.65 * uNight));
  gl_FragColor = vec4(applyFog(col, dist * (1.0 - 0.6 * glow * uNight)), lodA);
}`;

// Textures are painted once, on first use, and shared by all species.
let TEX = null;
function vegTextures() {
  if (TEX) return TEX;
  const mk = ({ size, data }, repeat) => {
    const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
    t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
    t.magFilter = THREE.LinearFilter;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.generateMipmaps = true;
    // No anisotropic filtering: it made the forest about 40% slower to draw for little gain on
    // leaves seen mostly face-on.
    t.needsUpdate = true;
    return t;
  };
  TEX = { cards: mk(paintCards(), false), carpet: mk(paintCarpet(), true), bark: mk(paintBark(), true) };
  return TEX;
}

/** mode: 'plain', 'blades' (cut-out leaf blades) or 'cards' (leaf sprays); hinged: leaves that move (SNAP). */
function vegMaterial(swayAmp, mode, tex, hinged = false, opts = {}) {
  const uniforms = { ...U, uSwayAmp: { value: swayAmp }, uCarpet: { value: tex.carpet }, uBark: { value: tex.bark }, uLodFade: { value: new THREE.Vector3(0, 1, 0) } };
  if (mode === 'cards') Object.assign(uniforms, { uCards: { value: tex.cards }, uCardFade: { value: new THREE.Vector2(60, 100) } });
  const defines = mode === 'blades' ? { BLADES: '' } : mode === 'cards' ? { CARDS: '' } : {};
  if (hinged) defines.SNAP = '';
  if (opts.depth) defines.DEPTH = '';
  const mat = new THREE.ShaderMaterial({
    uniforms,
    defines,
    vertexShader: VEG_VS,
    fragmentShader: VEG_FS,
    vertexColors: true,
    side: THREE.DoubleSide,
    alphaToCoverage: !opts.depth,
  });
  // The same plant seen from the sun, for its shadow (its leaves still cut out and sway).
  if (!opts.depth) mat.userData.depth = vegMaterial(swayAmp, mode, tex, hinged, { depth: true });
  return mat;
}

// The island is cut into 48 m chunks; each refresh keeps the chunks in front of the camera (with a
// margin for turning), nearest first so the GPU can skip what nearer trees hide, and thins the far
// models out with distance (the ones kept grow a little to fill in).
const CHUNK = 48, CH_N = 34, CH_OFF = 17;
const chunkOf = (x, z) => (Math.floor(z / CHUNK) + CH_OFF) * CH_N + Math.floor(x / CHUNK) + CH_OFF;

/**
 * Which chunks to draw from a camera, nearest first. chunks: [{x, z, y, h}] (centre, mean height,
 * height span); frustum: THREE.Frustum or null; maxD: farthest draw distance.
 */
/** Metres around the cross-fade band where a tree is in both lists (the camera moves between refreshes). */
const LOD_MARGIN = 6;
/** The band where a near model dissolves into its far model, from hiD × 0.8 to hiD. */
export function lodBand(hiD) { return [hiD * 0.8, hiD]; }
/** Which lists a plant at distance d goes in: near model, far model, or both in the band. */
export function lodLists(d, hiD) { return { hi: d < hiD + LOD_MARGIN, lo: d > hiD * 0.8 - LOD_MARGIN }; }

export function visibleChunks(chunks, cx, cy, cz, frustum, maxD, sphere = new THREE.Sphere()) {
  const out = [];
  const R = CHUNK * 0.7072;
  for (let i = 0; i < chunks.length; i++) {
    const c = chunks[i];
    const d = Math.hypot(c.x - cx, c.z - cz);
    if (d - R > maxD) continue;
    if (frustum && d > CHUNK * 1.2) {
      sphere.center.set(c.x, c.y, c.z);
      sphere.radius = Math.hypot(R + 7, c.h * 0.5 + 12) + d * 0.32;
      if (!frustum.intersectsSphere(sphere)) continue;
    }
    out.push({ i, d });
  }
  return out.sort((a, b) => a.d - b.d);
}

/** Instanced plants with near (detailed) / far (light) versions refreshed as the camera moves. */
export function createVegetation(items, hf, quality) {
  const group = new THREE.Group();
  const geos = buildPlantGeometries();
  const tex = vegTextures();
  const typeNames = Object.keys(geos);
  const types = {};
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), sc = new THREE.Vector3(), tr = new THREE.Vector3();
  // Chunks with at least one plant, each holding per-type ranges into the type's arrays.
  const chunkIdx = new Map(), chunks = [];
  const keyOf = items.map((it) => chunkOf(it.x, it.z));
  for (const k of keyOf) if (!chunkIdx.has(k)) chunkIdx.set(k, -1);
  [...chunkIdx.keys()].sort((a, b) => a - b).forEach((k, i) => {
    chunkIdx.set(k, i);
    const cx = ((k % CH_N) - CH_OFF + 0.5) * CHUNK, cz = (Math.floor(k / CH_N) - CH_OFF + 0.5) * CHUNK;
    chunks.push({ x: cx, z: cz, y: 0, h: 0, lo: Infinity, hi: -Infinity, start: new Int32Array(typeNames.length), end: new Int32Array(typeNames.length) });
  });
  for (const type of typeNames) types[type] = { list: [], chunk: [] };
  const where = new Map(); // plant → [type, index in its type's arrays]
  items.forEach((it, i) => { const T = types[it.type]; T.list.push(it); T.chunk.push(chunkIdx.get(keyOf[i])); });
  const ground = (x, z) => sampleHeight(hf, x, z);
  typeNames.forEach((type, ti) => {
    const T = types[type];
    // Sort the type's plants by chunk so each chunk is one contiguous range.
    const order = T.list.map((_, i) => i).sort((a, b) => T.chunk[a] - T.chunk[b] || a - b);
    T.list = order.map((i) => T.list[i]);
    T.chunk = order.map((i) => T.chunk[i]);
    const n = T.list.length;
    T.hidden = new Uint8Array(n);
    T.list.forEach((it, i) => where.set(it, [type, i]));
    T.mat = new Float32Array(n * 16);
    T.col = new Float32Array(n * 3);
    T.xz = new Float32Array(n * 2);
    T.rank = new Float32Array(n);
    T.list.forEach((it, i) => {
      const y = plantBase(ground, it);
      tr.set(it.x, y, it.z);
      q.setFromAxisAngle(up, it.r);
      sc.setScalar(it.s);
      m4.compose(tr, q, sc).toArray(T.mat, i * 16);
      const k = 0.88 + it.tint * 0.24;
      let c = [k * (1.02 - it.tint * 0.05), k, k * (0.96 + it.tint * 0.06)];
      if (type === 'rocher' && ground(it.x, it.z) > 100) c = [0.52, 0.48, 0.48];
      T.col.set(c, i * 3);
      T.xz[i * 2] = it.x; T.xz[i * 2 + 1] = it.z;
      // Which far plants go first when thinning: a fixed random rank per plant.
      T.rank[i] = ((Math.sin(it.x * 12.9898 + it.z * 78.233) * 43758.5453) % 1 + 1) % 1;
      const ch = chunks[T.chunk[i]];
      if (i === 0 || T.chunk[i] !== T.chunk[i - 1]) ch.start[ti] = i;
      ch.end[ti] = i + 1;
      ch.lo = Math.min(ch.lo, y); ch.hi = Math.max(ch.hi, y);
    });
    const mat = vegMaterial(SWAY[type], BLADE_TYPES.has(type) ? 'blades' : 'plain', tex, HINGED.has(type));
    const mk = (geo, material = mat) => {
      if (!geo || !n) return null;
      const mesh = new THREE.InstancedMesh(geo, material, n);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3);
      mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false;
      mesh.count = 0;
      group.add(mesh);
      return mesh;
    };
    T.hi = mk(geos[type].hi);
    T.lo = mk(geos[type].lo, vegMaterial(SWAY[type], BLADE_TYPES.has(type) ? 'blades' : 'plain', tex, HINGED.has(type)));
    T.triHi = geos[type].hi.attributes.position.count / 3;
    T.triLo = geos[type].lo ? geos[type].lo.attributes.position.count / 3 : 0;
    T.triCards = geos[type].cards ? geos[type].cards.attributes.position.count / 3 : 0;
    // Leaf cards follow the near model: same instances, drawn after the opaque plants.
    if (geos[type].cards && T.hi) {
      T.cards = mk(geos[type].cards, vegMaterial(SWAY[type], 'cards', tex));
      T.cards.instanceMatrix = T.hi.instanceMatrix;
      T.cards.instanceColor = T.hi.instanceColor;
      T.cards.renderOrder = 1;
    }
  });
  for (const c of chunks) { if (c.lo === Infinity) { c.lo = c.hi = 0; } c.y = (c.lo + c.hi) / 2 + 8; c.h = c.hi - c.lo + 16; }
  let maxCull = 0;
  for (const type of typeNames) maxCull = Math.max(maxCull, FLORA[type].cull);

  let lodMul = quality.lodMul || 1, lodFade = quality.lodFade !== false, timer = 0;
  // Near plants out of view are kept while the sun casts shadows: theirs fall into the view.
  let keep2 = 0;
  const crowns = {};
  const last = { x: 1e9, y: 0, z: 1e9, dir: new THREE.Vector3() };
  const frustum = new THREE.Frustum(), pm = new THREE.Matrix4(), dir = new THREE.Vector3();
  const stats = { instances: 0, tris: 0, chunks: 0, refreshes: 0 };
  // Leaves on the cards thin out over the last stretch before the far model takes over.
  // And the near model (with its cards) dissolves into the far one over the band before it.
  function setCardFade() {
    for (const [type, T] of Object.entries(types)) {
      if (!T.hi) continue;
      const [a, b] = lodBand(FLORA[type].hi * lodMul);
      const m = lodFade ? 1 : 0;
      T.hi.material.uniforms.uLodFade.value.set(a, b, m);
      if (T.lo) T.lo.material.uniforms.uLodFade.value.set(a, b, -m);
      if (T.cards) {
        T.cards.material.uniforms.uCardFade.value.set(a * 0.75, b);
        T.cards.material.uniforms.uLodFade.value.set(a, b, m);
      }
    }
  }
  setCardFade();
  const upload = (mesh, count) => {
    for (const a of [mesh.instanceMatrix, mesh.instanceColor]) {
      a.clearUpdateRanges();
      a.addUpdateRange(0, Math.max(1, count) * a.itemSize);
      a.needsUpdate = true;
    }
  };
  // Plants left and right of the view are skipped one by one (the chunks only roughly): a wedge
  // around the camera's heading, its field of view plus a margin for turning, widened by each
  // plant's own size. Not when the camera looks steeply down.
  const wedge = { on: false, nLx: 0, nLz: 0, nRx: 0, nRz: 0 };
  function setWedge(camera, d) {
    const h = Math.hypot(d.x, d.z);
    wedge.on = !!camera && Math.abs(d.y) < 0.5 && h > 1e-3;
    if (!wedge.on) return;
    const hfov = 2 * Math.atan(Math.tan((camera.fov * Math.PI) / 360) * camera.aspect);
    const th = hfov / 2 + (22 * Math.PI) / 180;
    if (th >= Math.PI / 2) { wedge.on = false; return; }
    const phi = Math.atan2(d.z, d.x);
    wedge.nRx = -Math.sin(phi - th); wedge.nRz = Math.cos(phi - th);
    wedge.nLx = Math.sin(phi + th); wedge.nLz = -Math.cos(phi + th);
  }
  function refresh(cx, cy, cz, useFrustum) {
    const vis = visibleChunks(chunks, cx, cy, cz, useFrustum ? frustum : null, maxCull * Math.max(1, lodMul));
    stats.instances = 0; stats.tris = 0; stats.chunks = vis.length; stats.refreshes++;
    stats.byType = {};
    typeNames.forEach((type, ti) => {
      const T = types[type];
      if (!T.hi) return;
      const f = FLORA[type];
      const hiD = f.hi * lodMul, cull = f.cull * (type === 'herbes' || !T.lo ? lodMul : Math.max(1, lodMul));
      // Without the cross-fade (bas), each plant is in one list only.
      const hiIn = lodFade ? hiD + LOD_MARGIN : hiD, loIn = lodFade ? Math.max(0, hiD * 0.8 - LOD_MARGIN) : hiD;
      const hi2 = hiIn * hiIn, lo2 = T.lo ? loIn * loIn : Infinity, cull2 = cull * cull, thin = (f.thin || 1e9) * lodMul, thin2 = thin * thin;
      let nh = 0, nl = 0;
      const W = wedge.on, R = (CROWN[type] || 1.5) * 1.4 + 2.5;
      const hm = T.hi.instanceMatrix.array, hc = T.hi.instanceColor.array;
      const lm = T.lo ? T.lo.instanceMatrix.array : null, lc = T.lo ? T.lo.instanceColor.array : null;
      for (const v of vis) {
        const c = chunks[v.i];
        if (v.d - CHUNK * 0.71 > cull) continue;
        for (let i = c.start[ti], e = c.end[ti]; i < e; i++) {
          if (T.hidden[i]) continue;
          const dx = T.xz[i * 2] - cx, dz = T.xz[i * 2 + 1] - cz, d2 = dx * dx + dz * dz;
          if (d2 > cull2) continue;
          if (W && d2 > keep2 && (dx * wedge.nLx + dz * wedge.nLz < -R || dx * wedge.nRx + dz * wedge.nRz < -R)) continue;
          // In the cross-fade band a plant is in both lists (see lodLists).
          if (d2 < hi2) {
            hm.set(T.mat.subarray(i * 16, i * 16 + 16), nh * 16);
            hc.set(T.col.subarray(i * 3, i * 3 + 3), nh * 3);
            nh++;
          }
          if (lm && d2 > lo2) {
            let k = 1;
            if (d2 > thin2) {
              const keep = thin2 / d2;
              if (T.rank[i] > keep) continue;
              k = Math.min(1.35, 1 / Math.sqrt(keep));
            }
            const o = nl * 16;
            lm.set(T.mat.subarray(i * 16, i * 16 + 16), o);
            if (k !== 1) for (const j of [0, 1, 2, 4, 5, 6, 8, 9, 10]) lm[o + j] *= k;
            lc.set(T.col.subarray(i * 3, i * 3 + 3), nl * 3);
            nl++;
          }
        }
      }
      T.hi.count = nh; upload(T.hi, nh);
      if (T.cards) T.cards.count = nh;
      if (T.lo) { T.lo.count = nl; upload(T.lo, nl); }
      stats.instances += nh + nl;
      stats.tris += nh * (T.triHi + T.triCards) + nl * T.triLo;
      stats.byType[type] = [nh, nl, Math.round((nh * (T.triHi + T.triCards) + nl * T.triLo) / 1000)];
    });
  }

  return {
    group,
    stats,
    setQuality(qq) { lodMul = qq.lodMul || 1; lodFade = qq.lodFade !== false; last.x = 1e9; setCardFade(); },
    /** Near models and leaf cards: what casts the sun's shadows (their materials carry a depth variant). */
    casters() { return Object.values(types).flatMap((T) => [T.hi, T.cards]).filter(Boolean); },
    /** Keep the plants within r metres of the camera even out of view (0: only what is in view). */
    setShadowKeep(r) { if (r * r !== keep2) { keep2 = r * r; last.x = 1e9; } },
    /** Hide a plant (a tree that was cut down) or show it again. */
    setHidden(it, on) {
      const w = where.get(it);
      if (!w) return;
      types[w[0]].hidden[w[1]] = on ? 1 : 0;
      last.x = 1e9;
    },
    /** Where a plant's fruit hangs, in its own space at scale 1: the centre of its crown and its top. */
    crown(type) {
      if (crowns[type]) return crowns[type];
      const p = geos[type].hi.attributes.position;
      let top = 0;
      for (let i = 0; i < p.count; i++) top = Math.max(top, p.getY(i));
      let x = 0, z = 0, k = 0;
      for (let i = 0; i < p.count; i++) if (p.getY(i) > top * 0.8) { x += p.getX(i); z += p.getZ(i); k++; }
      return (crowns[type] = { x: k ? x / k : 0, z: k ? z / k : 0, top });
    },
    /**
     * One plant drawn on its own with the island's materials (a tree falling): returns
     * {group, set(matrix4)} — the matrix places it in the world.
     */
    single(it) {
      const T = types[it.type], g = new THREE.Group(), w = where.get(it);
      const one = (geo, material) => {
        const m = new THREE.InstancedMesh(geo, material, 1);
        m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(T.col.subarray(w[1] * 3, w[1] * 3 + 3)), 3);
        m.frustumCulled = false;
        g.add(m);
        return m;
      };
      const meshes = [one(geos[it.type].hi, T.hi.material)];
      if (T.cards) { const c = one(geos[it.type].cards, T.cards.material); c.renderOrder = 1; meshes.push(c); }
      const base = new THREE.Matrix4().fromArray(T.mat, w[1] * 16);
      return {
        group: g,
        base,
        set(m) { for (const x of meshes) { x.setMatrixAt(0, m); x.instanceMatrix.needsUpdate = true; } },
      };
    },
    /** camera: a THREE camera (its frustum culls the chunks), or a position (no culling). */
    update(dt, camera) {
      const isCam = !!camera.isCamera, p = isCam ? camera.position : camera;
      timer += dt;
      if (isCam) camera.getWorldDirection(dir); else dir.set(0, 0, 0);
      const moved = Math.hypot(p.x - last.x, p.y - last.y, p.z - last.z);
      const turned = dir.distanceTo(last.dir);
      // Refresh when the camera has moved or turned enough (at once if it turns fast), or each second.
      if (moved > 6 || turned > 0.2 || (timer > 0.12 && (moved > 1.5 || turned > 0.08)) || (timer > 1 && (moved > 0.2 || turned > 0.02))) {
        if (isCam) {
          camera.updateMatrixWorld();
          pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
          frustum.setFromProjectionMatrix(pm);
        }
        setWedge(isCam ? camera : null, dir);
        refresh(p.x, p.y, p.z, isCam);
        last.x = p.x; last.y = p.y; last.z = p.z; last.dir.copy(dir); timer = 0;
      }
    },
  };
}

// ---- Near-player grass (positions computed on the GPU, no per-frame CPU work) -------------

const GRASS_VS = /* glsl */ `
${COMMON_GLSL}
uniform sampler2D uHeight;
uniform sampler2D uMask;
uniform float uHSize;
uniform vec2 uCenter;
uniform float uR;
attribute float aTip;
varying vec3 vColor;
varying vec3 vWorld;
varying vec3 vN;
varying float vCover;
void main() {
  vec2 off = vec2(instanceMatrix[3][0], instanceMatrix[3][2]);
  vec2 wpos = uCenter + mod(off - uCenter + uR, 2.0 * uR) - uR;
  vec2 uv = wpos / uHSize + 0.5;
  float h = texture2D(uHeight, uv).r;
  vec4 mk = texture2D(uMask, uv);
  float hv = fract(sin(dot(off, vec2(12.9898, 78.233))) * 43758.5453);
  float dist = length(wpos - cameraPosition.xz);
  float fade = 1.0 - smoothstep(uR * 0.55, uR * 0.95, dist);
  vCover = canopyAt(wpos);
  // Under a closed canopy only a few tufts grow.
  float s = step(hv, mk.r * (1.0 - 0.6 * vCover)) * fade * step(0.35, h);
  float tall = mix(0.75, 1.05, mk.g) * (0.75 + 0.5 * fract(hv * 13.7));
  vec3 lp = mat3(instanceMatrix) * position;
  lp.xz *= s;
  lp.y *= s * tall;
  vec2 wd = normalize(uWind);
  float wave = sin(dot(wpos, wd) * 0.16 - uTime * 2.1) * 0.5 + 0.5;
  // The same gusts as the trees: a wave of bending runs through the grass.
  float gust = windGust(wpos) * 1.3;
  vec2 bend = wd * (0.06 + 0.36 * wave * (0.3 + gust)) * aTip * aTip * tall * s;
  vec3 wp = vec3(wpos.x + lp.x + bend.x, h + lp.y - 0.05 - (1.0 - s) * 0.1, wpos.y + lp.z + bend.y);
  vec3 green = vec3(0.26, 0.52, 0.18), gold = vec3(0.90, 0.75, 0.38);
  vec3 base = mix(green, gold, mk.g) * (0.82 + 0.32 * fract(hv * 7.31));
  vColor = mix(base * 0.5, base * 1.15, aTip) * (0.9 + 0.2 * wave * aTip);
  vWorld = wp;
  vN = normalize(vec3(bend.x * 2.0, 1.0, bend.y * 2.0));
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`;

const GRASS_FS = /* glsl */ `
${COMMON_GLSL}
varying vec3 vColor;
varying vec3 vWorld;
varying vec3 vN;
varying float vCover;
void main() {
  vec3 V = normalize(cameraPosition - vWorld);
  float sun = leafSun(vWorld, vCover);
  vec3 n = normalize(vN);
  float sh = sunShadowAt(vWorld, n);
  vec3 col = natLightSh(vColor, n, vWorld, 1.0, 0.0, sun, leafSky(vCover), sh) + vColor * fireGlow(vWorld, n);
  // Blades against the sun light up too.
  if (uLeafFx > 0.5) col += leafTransmit(vColor, V, mix(sun, 1.0, shadowNear(vWorld)) * mix(0.25, 1.0, sh)) * 0.8;
  gl_FragColor = vec4(applyFog(col, length(vWorld - cameraPosition)), 1.0);
}`;

/** Density (R) and golden-ness (G) of the grass carpet, from the landscapes. */
export function makeGrassMask(hf, res = 257) {
  const data = new Uint8Array(res * res * 4);
  const step = hf.size / (res - 1), half = hf.size / 2;
  const DENS = { savane: 1, jungle: 0.95, foret: 0.75, falaises: 0.75, volcan: 0.04, plage: 0, lagon: 0, ocean: 0 };
  for (let j = 0; j < res; j++) for (let i = 0; i < res; i++) {
    const x = -half + i * step, z = -half + j * step;
    if (Math.abs(x) > 760 || Math.abs(z) > 760) continue;
    const h = sampleHeight(hf, x, z);
    if (h < 0.3) continue;
    const b = biomeAt(x, z, h);
    if (POOLS.some((p) => Math.hypot(x - p.x, z - p.z) < p.r + 1.5) || TERRACES.some((t) => Math.hypot(x - t.x, z - t.z) < 10)) continue;
    const slope = Math.hypot(sampleHeight(hf, x + 3, z) - sampleHeight(hf, x - 3, z), sampleHeight(hf, x, z + 3) - sampleHeight(hf, x, z - 3)) / 6;
    const bare = 1 - Math.min(1, Math.max(0, (lavaFlowAt(x, z).m - 0.15) / 0.3)); // no grass on lava flows
    const d = (DENS[b] || 0) * bare * Math.max(0, 1 - Math.max(0, slope - 0.5) * 2) * Math.min(1, (h - 0.3) / 1.6);
    const gold = b === 'savane' ? 1 : b === 'falaises' ? 0.3 : b === 'plage' ? 0.6 : 0;
    const k = (j * res + i) * 4;
    data[k] = Math.round(d * 255); data[k + 1] = Math.round(gold * 255); data[k + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, res, res, THREE.RGBAFormat);
  tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/** Clear the grass around a building (the mask is coarse: a little yard is cleared with it). */
export function clearGrass(tex, size, x, z, r) {
  const res = tex.image.width, data = tex.image.data, step = size / (res - 1), half = size / 2;
  const i0 = Math.max(0, Math.floor((x - r + half) / step) - 1), i1 = Math.min(res - 1, Math.ceil((x + r + half) / step) + 1);
  const j0 = Math.max(0, Math.floor((z - r + half) / step) - 1), j1 = Math.min(res - 1, Math.ceil((z + r + half) / step) + 1);
  let changed = false;
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const d = Math.hypot(-half + i * step - x, -half + j * step - z);
    if (d > r + step * 0.5) continue;
    const k = (j * res + i) * 4;
    const keep = Math.min(1, Math.max(0, (d - r) / (step * 0.5) + 0.5));
    const v = Math.round(data[k] * keep);
    if (v !== data[k]) { data[k] = v; changed = true; }
  }
  if (changed) tex.needsUpdate = true;
}

function bladeCluster() {
  const pos = [], nor = [], tip = [];
  const rand = mulberry32(5);
  for (let k = 0; k < 7; k++) {
    const a = rand() * Math.PI * 2, r = rand() * 0.35;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const ba = rand() * Math.PI, w = 0.035 + rand() * 0.02, h = 0.4 + rand() * 0.3;
    const sx = Math.cos(ba) * w, sz = Math.sin(ba) * w;
    const lean = rand() * 0.15;
    pos.push(x - sx, 0, z - sz, x + sx, 0, z + sz, x + Math.cos(a) * lean, h, z + Math.sin(a) * lean);
    for (let j = 0; j < 3; j++) nor.push(0, 1, 0);
    tip.push(0, 0, 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('aTip', new THREE.Float32BufferAttribute(tip, 1));
  return g;
}

export function createGrass(hf, heightTex, maskTex, quality) {
  const uniforms = { ...U, uHeight: { value: heightTex }, uMask: { value: maskTex }, uHSize: { value: hf.size }, uCenter: { value: new THREE.Vector2() }, uR: { value: quality.grassRadius } };
  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: GRASS_VS, fragmentShader: GRASS_FS, side: THREE.DoubleSide });
  const geo = bladeCluster();
  let mesh = null;
  const group = new THREE.Group();
  function build(qq) {
    if (mesh) { group.remove(mesh); mesh.dispose(); }
    const count = Math.round(qq.grassCount / 7), R = qq.grassRadius;
    uniforms.uR.value = R;
    mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.frustumCulled = false;
    const rand = mulberry32(77), m = new THREE.Matrix4();
    for (let i = 0; i < count; i++) {
      m.makeRotationY(rand() * Math.PI * 2);
      m.setPosition((rand() * 2 - 1) * R, 0, (rand() * 2 - 1) * R);
      mesh.setMatrixAt(i, m);
    }
    group.add(mesh);
  }
  build(quality);
  return {
    group,
    setQuality: build,
    update(camPos, camYaw) {
      const R = uniforms.uR.value;
      uniforms.uCenter.value.set(camPos.x - Math.sin(camYaw) * R * 0.35, camPos.z - Math.cos(camYaw) * R * 0.35);
    },
  };
}
