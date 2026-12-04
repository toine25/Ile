// Special surfaces for the landmarks: pool water, a falling ribbon, lava, a rainbow, and soft puffs
// (mist, steam, smoke) animated entirely in the vertex shader.
import * as THREE from 'three';
import { U, COMMON_GLSL } from './shading.js';

const WORLD_VS = /* glsl */ `
varying vec3 vWorld;
varying vec2 vUv;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

// ---- Pools ---------------------------------------------------------------------------------
const POOL_FS = /* glsl */ `
${COMMON_GLSL}
uniform vec3 uCenter;
uniform float uR;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uImpact; // x, z, strength of the foam where the waterfall lands
varying vec3 vWorld;
void main() {
  float d = length(vWorld.xz - uCenter.xz) / uR;
  float depth = 1.0 - smoothstep(0.15, 1.0, d);
  vec2 rp = vWorld.xz * 0.9;
  float n1 = vnoise(rp + vec2(uTime * 0.35, uTime * 0.2));
  float n2 = vnoise(rp * 1.9 - vec2(uTime * 0.25, -uTime * 0.4));
  vec3 nrm = normalize(vec3((n1 - 0.5) * 0.45, 1.0, (n2 - 0.5) * 0.45));
  vec3 V = normalize(cameraPosition - vWorld);
  float fres = pow(1.0 - max(dot(nrm, V), 0.0), 4.0);
  vec3 col = mix(uShallow, uDeep, depth) * (uAmbient * 0.75 + uSunColor * 0.45);
  col = mix(col, mix(uHorizon, uSkyTop, 0.4) * (0.35 + 0.65 * (1.0 - uNight)), fres * 0.55);
  vec3 H = normalize(uSunDir + V);
  col += uSunColor * pow(max(dot(nrm, H), 0.0), 140.0) * 0.8 * (1.0 - uNight);
  float di = length(vWorld.xz - uImpact.xy);
  float foam = uImpact.z * (1.0 - smoothstep(0.6, 4.5, di))
    * smoothstep(0.3, 0.6, vnoise(vWorld.xz * 2.4 + vec2(0.0, uTime * 1.6)) + 0.35 * (1.0 - di / 4.5));
  foam += smoothstep(0.86, 1.0, d) * 0.4 * smoothstep(0.45, 0.7, n1);
  foam = clamp(foam, 0.0, 1.0);
  col = mix(col, vec3(0.96) * (uAmbient * 0.6 + uSunColor * 0.5), foam);
  float alpha = max(mix(0.6, 0.9, depth), max(foam, fres));
  gl_FragColor = vec4(applyFog(col, length(vWorld - cameraPosition)), alpha);
}`;

/** A water disc at the pool level, reaching under the rim so no gap shows at the bank. */
export function createPoolWater(pool, shallow, deep, impact = null) {
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      ...U,
      uCenter: { value: new THREE.Vector3(pool.x, pool.level, pool.z) },
      uR: { value: pool.r },
      uShallow: { value: new THREE.Color(...shallow) },
      uDeep: { value: new THREE.Color(...deep) },
      uImpact: { value: new THREE.Vector3(impact ? impact.x : 0, impact ? impact.z : 0, impact ? 1 : 0) },
    },
    vertexShader: WORLD_VS, fragmentShader: POOL_FS, transparent: true, depthWrite: false,
  });
  const m = new THREE.Mesh(new THREE.CircleGeometry(pool.r + 2, 40).rotateX(-Math.PI / 2), mat);
  m.position.set(pool.x, pool.level, pool.z);
  m.renderOrder = 1;
  return m;
}

// ---- Waterfall ribbon --------------------------------------------------------------------------
const FALL_VS = /* glsl */ `
attribute float aLen;
attribute float aFall;
varying vec3 vWorld;
varying vec2 vUv;
varying float vLen;
varying float vFall;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vUv = uv;
  vLen = aLen;
  vFall = aFall;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const FALL_FS = /* glsl */ `
${COMMON_GLSL}
varying vec3 vWorld;
varying vec2 vUv;
varying float vLen;
varying float vFall;
void main() {
  float edge = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
  float s = vLen * 0.32 - uTime * mix(1.2, 2.4, vFall);
  float w = smoothstep(0.32, 0.78, vnoise(vec2(vUv.x * 13.0, s)) * 0.6 + vnoise(vec2(vUv.x * 29.0 + 7.0, s * 1.7)) * 0.45);
  w *= mix(0.35, 1.0, vFall);
  vec3 water = mix(vec3(0.3, 0.62, 0.68), vec3(0.5, 0.76, 0.84), vFall);
  vec3 c = mix(water, vec3(1.0), w) * (uAmbient * 0.8 + uSunColor * 0.5);
  float a = edge * mix(0.42 + 0.35 * w, 0.5 + 0.45 * w, vFall);
  gl_FragColor = vec4(applyFog(c, length(vWorld - cameraPosition)), a);
}`;

/** A strip along points [{x, y, z, w, fall}] (w = width): a calm stream on the ground, then the white free fall. */
export function createFall(path) {
  const n = path.length, pos = [], uv = [], len = [], fall = [], idx = [];
  let L = 0;
  for (let i = 0; i < n; i++) {
    const p = path[i], q = path[Math.min(n - 1, i + 1)], o = path[Math.max(0, i - 1)];
    if (i > 0) L += Math.hypot(p.x - o.x, p.y - o.y, p.z - o.z);
    let tx = q.x - o.x, tz = q.z - o.z;
    const tl = Math.hypot(tx, tz) || 1;
    tx /= tl; tz /= tl;
    for (let k = 0; k <= 2; k++) {
      const u = k / 2, off = (u - 0.5) * p.w;
      pos.push(p.x - tz * off, p.y + (k === 1 ? 0.12 : 0), p.z + tx * off);
      uv.push(u, i / (n - 1));
      len.push(L);
      fall.push(p.fall ? 1 : 0);
    }
  }
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < 2; k++) {
    const a = i * 3 + k, b = a + 3;
    idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aLen', new THREE.Float32BufferAttribute(len, 1));
  g.setAttribute('aFall', new THREE.Float32BufferAttribute(fall, 1));
  g.setIndex(idx);
  g.computeBoundingSphere();
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: U, vertexShader: FALL_VS, fragmentShader: FALL_FS,
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
  }));
  m.renderOrder = 2;
  return m;
}

// ---- Lava lake -------------------------------------------------------------------------------
// Plates of black crust drift slowly on the molten lava and split apart in glowing seams; bubbles
// swell here and there and burst in a flash. While the volcano erupts the whole lake flares up.
const LAVA_FS = /* glsl */ `
${COMMON_GLSL}
varying vec3 vWorld;
// Distance to the nearest plate edge (small on a seam) and the plate's random id.
vec2 plates(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float d1 = 8.0, d2 = 8.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    float h = hash12(i + g);
    vec2 o = g + 0.5 + 0.4 * vec2(sin(uTime * 0.11 + h * 40.0), cos(uTime * 0.09 + h * 23.0)) - f;
    float d = dot(o, o);
    if (d < d1) { d2 = d1; d1 = d; id = h; } else if (d < d2) d2 = d;
  }
  return vec2(sqrt(d2) - sqrt(d1), id);
}
void main() {
  vec2 p = vWorld.xz;
  vec2 drift = vec2(uTime * 0.05, uTime * 0.03);
  vec2 warp = vec2(vnoise(p * 0.07 + drift), vnoise(p * 0.07 + 5.2 - drift)) - 0.5;
  vec2 pl = plates(p * 0.2 + warp * 2.2 + drift);
  float seam = 1.0 - smoothstep(0.02, (0.07 + 0.1 * vnoise(p * 0.3)) * (1.0 + uErupt), pl.x);
  // Wide open pools of molten lava between the plates.
  float molten = smoothstep(0.62, 0.8, vnoise(p * 0.09 - drift * 0.7));
  seam = max(seam, molten);
  float n = vnoise(p * 0.6 - uTime * 0.07);
  vec3 crust = mix(vec3(0.1, 0.035, 0.03), vec3(0.28, 0.08, 0.035), vnoise(p * 1.3) * 0.7 + pl.y * 0.3);
  // Plates thin out and glow toward their edges.
  float warm = smoothstep(0.35, 0.0, pl.x) * 0.5 + smoothstep(0.7, 1.0, vnoise(p * 0.12 + uTime * 0.02)) * 0.6;
  // Bubbles: each cell of a coarse grid holds one that swells, then bursts.
  vec2 bc = floor(p * 0.22), bf = fract(p * 0.22) - 0.5;
  float bh = hash12(bc + 3.1), cyc = fract(uTime / (3.0 + bh * 4.0) + bh);
  vec2 bo = (vec2(hash12(bc + 7.7), hash12(bc + 1.3)) - 0.5) * 0.5;
  float br = length(bf - bo), grow = smoothstep(0.0, 0.85, cyc) * 0.22;
  float dome = (1.0 - smoothstep(grow * 0.6, grow, br)) * step(cyc, 0.88) * step(0.4, bh);
  float burst = smoothstep(0.88, 0.9, cyc) * (1.0 - smoothstep(0.9, 1.0, cyc)) * (1.0 - smoothstep(0.0, 0.28, abs(br - (cyc - 0.88) * 2.4))) * step(0.4, bh);
  float pulse = 0.78 + 0.22 * sin(uTime * 1.3 + n * 9.0);
  vec3 hot = mix(vec3(1.0, 0.33, 0.05), vec3(1.0, 0.84, 0.38), clamp(seam * pulse + burst + uErupt * 0.4, 0.0, 1.0));
  float heat = clamp(max(seam, warm * 0.75) + dome * 0.55 + burst + uErupt * 0.35, 0.0, 1.0);
  vec3 col = mix(crust, hot, heat) * (1.0 + 0.4 * uErupt);
  gl_FragColor = vec4(applyFog(col, length(vWorld - cameraPosition)), 1.0);
}`;

export function createLava(x, y, z, r) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 40).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({ uniforms: U, vertexShader: WORLD_VS, fragmentShader: LAVA_FS }));
  m.position.set(x, y, z);
  return m;
}

// ---- Rainbow ---------------------------------------------------------------------------------
const BOW_VS = /* glsl */ `
uniform float uIn;
uniform float uOut;
varying float vR;
varying float vAng;
varying vec3 vWorld;
void main() {
  vR = (length(position.xy) - uIn) / (uOut - uIn);
  vAng = atan(position.y, position.x);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const BOW_FS = /* glsl */ `
uniform float uVis;
varying float vR;
varying float vAng;
varying vec3 vWorld;
vec3 hue(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
void main() {
  vec3 c = hue((1.0 - vR) * 0.78);
  float a = sin(3.14159 * vR) * uVis * smoothstep(0.1, 0.55, vAng) * smoothstep(0.1, 0.55, 3.14159 - vAng);
  gl_FragColor = vec4(c * a * 0.4, 1.0);
}`;

/** A half ring standing in the mist; facing = the heading its face looks toward. */
export function createRainbow(x, y, z, facing, rIn = 6.4, rOut = 7.6) {
  const uni = { uIn: { value: rIn }, uOut: { value: rOut }, uVis: { value: 0 } };
  const m = new THREE.Mesh(new THREE.RingGeometry(rIn, rOut, 48, 1, 0, Math.PI),
    new THREE.ShaderMaterial({
      uniforms: uni, vertexShader: BOW_VS, fragmentShader: BOW_FS,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    }));
  m.position.set(x, y, z);
  m.rotation.y = facing;
  m.renderOrder = 3;
  m.userData.uniforms = uni;
  return m;
}

// ---- Puffs (mist, steam, smoke) ------------------------------------------------------------------
const PUFF_VS = /* glsl */ `
${COMMON_GLSL}
attribute vec3 aOrigin;
attribute vec4 aP;   // life (s), rise (m), spread (m), size (m)
attribute vec4 aC;   // rgb, alpha
attribute float aSeed;
varying vec2 vUv;
varying float vA;
varying vec3 vCol;
varying vec3 vWorld;
void main() {
  float cyc = uTime / aP.x + aSeed;
  float age = fract(cyc), k = floor(cyc);
  vec2 j = vec2(hash12(vec2(aSeed * 91.0, k)), hash12(vec2(k, aSeed * 37.0))) - 0.5;
  vec3 c = aOrigin + vec3(j.x, 0.0, j.y) * aP.z * (0.5 + age)
    + vec3(uWind.x, 0.0, uWind.y) * age * age * aP.y * 0.45 + vec3(0.0, aP.y * age, 0.0);
  float s = aP.w * (0.45 + age * 1.2);
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 wp = c + (right * position.x + up * position.y) * s;
  vA = aC.a * smoothstep(0.0, 0.15, age) * (1.0 - smoothstep(0.5, 1.0, age));
  vCol = aC.rgb;
  vUv = uv;
  vWorld = wp;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`;
const PUFF_FS = /* glsl */ `
${COMMON_GLSL}
varying vec2 vUv;
varying float vA;
varying vec3 vCol;
varying vec3 vWorld;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  float a = (1.0 - smoothstep(0.25, 1.0, d)) * vA * (0.75 + 0.25 * vnoise(vUv * 5.0 + vWorld.xz * 0.1));
  if (a < 0.004) discard;
  vec3 col = vCol * (uAmbient * 0.85 + uSunColor * 0.45);
  if (uLava.w > 0.0) {
    float lg = exp(-max(0.0, length(vWorld - uLava.xyz) - uLava.w) / 28.0);
    // The plume over the crater is lit from below by the lava, its belly glowing high into the night.
    float column = 1.0 - smoothstep(25.0, 60.0, length(vWorld.xz - uLava.xz));
    lg = max(lg, column * exp(-max(0.0, vWorld.y - uLava.y) / (55.0 + 50.0 * uErupt)));
    col += vec3(1.0, 0.4, 0.12) * lg * (0.25 + 0.75 * uNight + 0.8 * uErupt) * 0.7;
  }
  gl_FragColor = vec4(applyFog(col, length(vWorld - cameraPosition)), a);
}`;

/**
 * All the puffs of the island in one draw call. emitters: [{x, y, z, n, life, rise, spread, size, color, alpha}].
 * Each puff loops forever along its own drifting path; nothing is computed on the CPU per frame.
 */
export function createPuffs(emitters) {
  const total = emitters.reduce((s, e) => s + e.n, 0);
  const base = new THREE.PlaneGeometry(1, 1);
  const g = new THREE.InstancedBufferGeometry();
  g.index = base.index;
  g.setAttribute('position', base.attributes.position);
  g.setAttribute('uv', base.attributes.uv);
  const O = new Float32Array(total * 3), P = new Float32Array(total * 4), C = new Float32Array(total * 4), S = new Float32Array(total);
  let i = 0;
  for (const e of emitters) for (let k = 0; k < e.n; k++, i++) {
    O.set([e.x, e.y, e.z], i * 3);
    P.set([e.life * (0.85 + 0.3 * ((k * 0.618) % 1)), e.rise, e.spread, e.size], i * 4);
    C.set([...e.color, e.alpha], i * 4);
    S[i] = k / e.n + ((k * 0.381) % 1) * 0.05;
  }
  g.setAttribute('aOrigin', new THREE.InstancedBufferAttribute(O, 3));
  g.setAttribute('aP', new THREE.InstancedBufferAttribute(P, 4));
  g.setAttribute('aC', new THREE.InstancedBufferAttribute(C, 4));
  g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(S, 1));
  g.instanceCount = total;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: U, vertexShader: PUFF_VS, fragmentShader: PUFF_FS, transparent: true, depthWrite: false,
  }));
  m.frustumCulled = false;
  m.renderOrder = 4;
  return m;
}
