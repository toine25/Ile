// Vegetation: deterministic placement + instanced rendering with distance LOD, wind and near grass.
import { FLORA, DENSITY } from './flora.js';
import { heightAt, biomeAt, regionAt, findSpawn } from './terrain.js';
import { mulberry32 } from './noise.js';
import { LANDMARK_POS, POOLS, TERRACES } from '../config.js';

const CELL = 7.5;
const UNDERSTORY = {
  jungle: { p: 0.55, types: ['fougere', 'heliconia', 'bananier', 'heliconia', 'hibiscus'] },
  foret: { p: 0.35, types: ['fougere', 'rocher', 'fougere'] },
};
const MAX_SLOPE = Math.tan((38 * Math.PI) / 180);

/** Place plants over the island. Returns [{type, x, z, s, r, tint, giant?}]. */
export function scatter(seed, densityMul) {
  const rand = mulberry32(seed);
  const out = [];
  const sp = findSpawn();
  const landmarks = [...Object.values(LANDMARK_POS), ...POOLS.map((p) => ({ x: p.x, z: p.z, clear: p.r + 4 })), { x: sp.x, z: sp.z, clear: 16 }];
  for (let gz = -700; gz <= 700; gz += CELL) {
    for (let gx = -700; gx <= 700; gx += CELL) {
      const x = gx + (rand() - 0.5) * CELL * 0.9;
      const z = gz + (rand() - 0.5) * CELL * 0.9;
      const roll = rand(), pick = rand(), sr = rand(), rr = rand(), tr = rand();
      const h = heightAt(x, z);
      if (h < 0.3) continue;
      const biome = biomeAt(x, z, h);
      if (roll > (DENSITY[biome] || 0) * densityMul) continue;
      if (landmarks.some((l) => Math.hypot(x - l.x, z - l.z) <= l.clear)) continue;
      const gxs = (heightAt(x + 2, z) - heightAt(x - 2, z)) / 4;
      const gzs = (heightAt(x, z + 2) - heightAt(x, z - 2)) / 4;
      const steep = Math.hypot(gxs, gzs) > MAX_SLOPE;
      const coast = regionAt(x, z).dc > -45 && h < 8;
      let total = 0;
      const options = [];
      for (const [type, f] of Object.entries(FLORA)) {
        let w = f.biomes[biome] || 0;
        if (!w) continue;
        if (steep && type !== 'rocher') continue;
        if (f.coastal && coast) w *= 12;
        total += w;
        options.push([type, w]);
      }
      if (!total) continue;
      let acc = pick * total, type = options[options.length - 1][0];
      for (const [t, w] of options) { acc -= w; if (acc <= 0) { type = t; break; } }
      const [s0, s1] = FLORA[type].scale;
      out.push({ type, x, z, s: s0 + (s1 - s0) * sr, r: rr * Math.PI * 2, tint: tr });
      // Understory: lush layers of smaller plants under the jungle and forest canopy.
      const under = UNDERSTORY[biome];
      if (under && !steep) {
        for (let k = 0; k < 2; k++) {
          const ux = x + (rand() - 0.5) * CELL, uz = z + (rand() - 0.5) * CELL, ur = rand(), ut = rand(), us = rand(), urot = rand(), utint = rand();
          if (ur > under.p * densityMul) continue;
          const uh = heightAt(ux, uz);
          if (uh < 0.3 || biomeAt(ux, uz, uh) !== biome) continue;
          const ugx = (heightAt(ux + 2, uz) - heightAt(ux - 2, uz)) / 4, ugz = (heightAt(ux, uz + 2) - heightAt(ux, uz - 2)) / 4;
          if (Math.hypot(ugx, ugz) > MAX_SLOPE) continue;
          if (landmarks.some((l) => Math.hypot(ux - l.x, uz - l.z) <= l.clear)) continue;
          const utype = under.types[Math.floor(ut * under.types.length)];
          const [a0, a1] = FLORA[utype].scale;
          out.push({ type: utype, x: ux, z: uz, s: a0 + (a1 - a0) * us, r: urot * Math.PI * 2, tint: utint });
        }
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
  const r = (FLORA[it.type].collide || 0.2) * it.s * 0.8;
  let y = height(it.x, it.z);
  for (let a = 0; a < 8; a++) y = Math.min(y, height(it.x + Math.cos(a * Math.PI / 4) * r, it.z + Math.sin(a * Math.PI / 4) * r));
  return y - (it.type === 'rocher' ? 0.35 * it.s : 0.1);
}

// ---- Rendering ---------------------------------------------------------------------------
import * as THREE from 'three';
import { U, COMMON_GLSL } from './shading.js';
import { buildPlantGeometries, SWAY } from './plants.js';
import { sampleHeight } from './terrain.js';

const VEG_VS = /* glsl */ `
${COMMON_GLSL}
attribute float aSway;
attribute float aLeaf;
uniform float uSwayAmp;
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
varying float vLeaf;
void main() {
  mat4 m = modelMatrix * instanceMatrix;
  vec3 origin = (m * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec4 wp = m * vec4(position, 1.0);
  float ph = origin.x * 0.13 + origin.z * 0.17;
  float gust = 0.65 + 0.35 * sin(uTime * 0.45 + origin.x * 0.012 + origin.z * 0.008);
  float sw = aSway * uSwayAmp * gust;
  vec2 wd = normalize(uWind);
  float main = sin(uTime * 1.5 + ph) * 0.7 + 0.3;
  float flutter = sin(uTime * 4.3 + ph * 3.0 + position.x * 2.0) * aLeaf * 0.25;
  wp.xz += wd * sw * (main + flutter);
  wp.y += sw * flutter * 0.3;
  vN = normalize(mat3(m) * normal);
  vColor = color;
  #ifdef USE_INSTANCING_COLOR
  vColor *= instanceColor;
  #endif
  vWorld = wp.xyz;
  vLeaf = aLeaf;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const VEG_FS = /* glsl */ `
${COMMON_GLSL}
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
varying float vLeaf;
void main() {
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 col = toonLight(vColor, n, 1.0);
  float back = pow(max(dot(-V, uLightDir), 0.0), 3.0);
  col += vColor * uSunColor * back * vLeaf * 0.55;
  float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0);
  col += uSunColor * rim * 0.12 * vLeaf;
  gl_FragColor = vec4(applyFog(col, length(vWorld - cameraPosition)), 1.0);
}`;

function vegMaterial(swayAmp) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, uSwayAmp: { value: swayAmp } },
    vertexShader: VEG_VS,
    fragmentShader: VEG_FS,
    vertexColors: true,
    side: THREE.DoubleSide,
  });
}

/** Instanced plants with near (detailed) / far (light) versions refreshed as the camera moves. */
export function createVegetation(items, hf, quality) {
  const group = new THREE.Group();
  const geos = buildPlantGeometries();
  const types = {};
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), sc = new THREE.Vector3(), tr = new THREE.Vector3();
  for (const type of Object.keys(geos)) types[type] = { list: [] };
  for (const it of items) types[it.type].list.push(it);
  for (const [type, T] of Object.entries(types)) {
    const n = T.list.length;
    T.mat = new Float32Array(n * 16);
    T.col = new Float32Array(n * 3);
    T.xz = new Float32Array(n * 2);
    T.list.forEach((it, i) => {
      tr.set(it.x, plantBase((x, z) => sampleHeight(hf, x, z), it), it.z);
      q.setFromAxisAngle(up, it.r);
      sc.setScalar(it.s);
      m4.compose(tr, q, sc).toArray(T.mat, i * 16);
      const k = 0.88 + it.tint * 0.24;
      let c = [k * (1.02 - it.tint * 0.05), k, k * (0.96 + it.tint * 0.06)];
      if (type === 'rocher' && sampleHeight(hf, it.x, it.z) > 100) c = [0.52, 0.48, 0.48];
      T.col.set(c, i * 3);
      T.xz[i * 2] = it.x; T.xz[i * 2 + 1] = it.z;
    });
    const mat = vegMaterial(SWAY[type]);
    const mk = (geo) => {
      if (!geo || !n) return null;
      const mesh = new THREE.InstancedMesh(geo, mat, n);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3);
      mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false;
      mesh.count = 0;
      group.add(mesh);
      return mesh;
    };
    T.hi = mk(geos[type].hi);
    T.lo = mk(geos[type].lo);
  }

  let lodMul = quality.lodMul || 1, lastX = 1e9, lastZ = 1e9, timer = 0;
  function refresh(cx, cz) {
    for (const [type, T] of Object.entries(types)) {
      if (!T.hi) continue;
      const hiD = FLORA[type].hi * lodMul, cull = FLORA[type].cull * (type === 'herbes' ? lodMul : 1);
      const hi2 = hiD * hiD, cull2 = cull * cull;
      let nh = 0, nl = 0;
      const hm = T.hi.instanceMatrix.array, hc = T.hi.instanceColor.array;
      const lm = T.lo ? T.lo.instanceMatrix.array : null, lc = T.lo ? T.lo.instanceColor.array : null;
      for (let i = 0; i < T.list.length; i++) {
        const dx = T.xz[i * 2] - cx, dz = T.xz[i * 2 + 1] - cz, d2 = dx * dx + dz * dz;
        if (d2 > cull2) continue;
        if (d2 < hi2 || !lm) {
          if (d2 >= hi2) continue;
          hm.set(T.mat.subarray(i * 16, i * 16 + 16), nh * 16);
          hc.set(T.col.subarray(i * 3, i * 3 + 3), nh * 3);
          nh++;
        } else {
          lm.set(T.mat.subarray(i * 16, i * 16 + 16), nl * 16);
          lc.set(T.col.subarray(i * 3, i * 3 + 3), nl * 3);
          nl++;
        }
      }
      T.hi.count = nh; T.hi.instanceMatrix.needsUpdate = true; T.hi.instanceColor.needsUpdate = true;
      if (T.lo) { T.lo.count = nl; T.lo.instanceMatrix.needsUpdate = true; T.lo.instanceColor.needsUpdate = true; }
    }
  }

  return {
    group,
    setQuality(qq) { lodMul = qq.lodMul || 1; lastX = 1e9; },
    update(dt, camPos) {
      timer += dt;
      const moved = Math.hypot(camPos.x - lastX, camPos.z - lastZ);
      if (moved > 8 || (timer > 1 && moved > 1)) {
        refresh(camPos.x, camPos.z);
        lastX = camPos.x; lastZ = camPos.z; timer = 0;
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
void main() {
  vec2 off = vec2(instanceMatrix[3][0], instanceMatrix[3][2]);
  vec2 wpos = uCenter + mod(off - uCenter + uR, 2.0 * uR) - uR;
  vec2 uv = wpos / uHSize + 0.5;
  float h = texture2D(uHeight, uv).r;
  vec4 mk = texture2D(uMask, uv);
  float hv = fract(sin(dot(off, vec2(12.9898, 78.233))) * 43758.5453);
  float dist = length(wpos - cameraPosition.xz);
  float fade = 1.0 - smoothstep(uR * 0.55, uR * 0.95, dist);
  float s = step(hv, mk.r) * fade * step(0.35, h);
  float tall = mix(0.75, 1.05, mk.g) * (0.75 + 0.5 * fract(hv * 13.7));
  vec3 lp = mat3(instanceMatrix) * position;
  lp.xz *= s;
  lp.y *= s * tall;
  vec2 wd = normalize(uWind);
  float wave = sin(dot(wpos, wd) * 0.16 - uTime * 2.1) * 0.5 + 0.5;
  float gust = sin(dot(wpos, vec2(0.031, 0.027)) - uTime * 0.7) * 0.5 + 0.5;
  vec2 bend = wd * (0.08 + 0.34 * wave * (0.5 + gust)) * aTip * aTip * tall * s;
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
void main() {
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 col = toonLight(vColor, normalize(vN), 1.0);
  col += vColor * uSunColor * pow(max(dot(-V, uLightDir), 0.0), 3.0) * 0.4;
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
    const d = (DENS[b] || 0) * Math.max(0, 1 - Math.max(0, slope - 0.5) * 2) * Math.min(1, (h - 0.3) / 1.6);
    const gold = b === 'savane' ? 1 : b === 'falaises' ? 0.3 : b === 'plage' ? 0.6 : 0;
    const k = (j * res + i) * 4;
    data[k] = Math.round(d * 255); data[k + 1] = Math.round(gold * 255); data[k + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, res, res, THREE.RGBAFormat);
  tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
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
