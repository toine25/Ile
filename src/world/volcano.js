// Eruptions. Every 30 to 70 seconds the lava lake surges: the ground rumbles, fountains of glowing
// lava leap from the crater, a few bombs arc high above the rim trailing sparks, and a burst of
// dark ash rolls up into the plume, lit red from below. Nothing ever leaves the crater.
// The schedule and every trajectory are fixed in advance; the GPU moves the particles.
import * as THREE from 'three';
import { U, COMMON_GLSL } from './shading.js';
import { mulberry32 } from './noise.js';

export const ERUPTION = { first: 25, min: 30, max: 70, dur: 11, seed: 9 };
const G = 9.8;

/** Start times (s) of the first n eruptions. */
export function eruptionSchedule(n, seed = ERUPTION.seed) {
  const r = mulberry32(seed), out = [];
  let t = ERUPTION.first;
  for (let k = 0; k < n; k++) { out.push(t); t += ERUPTION.min + (ERUPTION.max - ERUPTION.min) * r(); }
  return out;
}

/** How strong an eruption is `age` seconds after it starts: 0 … 1 … 0. */
export function eruptionPower(age) {
  if (age < 0 || age > ERUPTION.dur) return 0;
  const s = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  return s(0, 2, age) * (1 - s(6.5, ERUPTION.dur, age));
}

/**
 * Camera tremble (m) `age` seconds into an eruption, `dist` metres from the crater:
 * about 0.15 m at the rim, 0.03 m at 300 m, fading out over four seconds.
 */
export function shakeAmount(age, dist) {
  if (age < 0 || age > 8) return 0;
  const env = Math.min(1, age / 1.2) * Math.exp(-Math.max(0, age - 1.5) / 1.4);
  return 0.16 * Math.exp(-dist / 180) * env;
}

/**
 * The eruption clock: at(t) gives the current or last eruption {k, age} (age < 0 before the
 * first), stepping forward as time passes.
 */
export function createEruptionClock(seed = ERUPTION.seed) {
  let r, k, start, next;
  const reset = () => { r = mulberry32(seed); k = -1; start = -Infinity; next = ERUPTION.first; };
  reset();
  return {
    at(t) {
      if (t < start) reset();
      while (t >= next) { k++; start = next; next += ERUPTION.min + (ERUPTION.max - ERUPTION.min) * r(); }
      return { k, age: k < 0 ? -1 : t - start, next };
    },
  };
}

/**
 * Lava thrown out by one eruption: [{x, y, z, vx, vy, vz, delay, T, size, lag, bomb}], where (x, y, z)
 * is the launch point, delay the launch time after the eruption starts and T the flight time until
 * the lava falls back to the crater floor (ground(x, z), never below the lake).
 * Blobs fall back into the lake; bombs fly higher and land on the crater's inner wall, each
 * followed by a trail of fading sparks (lag > 0).
 */
export function lavaParticles(volcano, lavaR, ground, { blobs = 190, bombs = 8, trail = 5, seed = 31 } = {}) {
  const r = mulberry32(seed), out = [];
  const floor = (x, z) => Math.max(volcano.lavaLevel, ground(x, z));
  const fly = (p) => {
    // Step along the arc until it comes back down onto the ground.
    let t = p.vy / G;
    for (; t < 30; t += 0.02) {
      const x = p.x + p.vx * t, z = p.z + p.vz * t, y = p.y + p.vy * t - 0.5 * G * t * t;
      if (y <= floor(x, z)) break;
    }
    return t;
  };
  // Two or three vents in the lake: the fountains leap from them in tight jets with some spray.
  const vents = [0, 1, 2].map((k) => {
    const a = k * 2.2 + r() * 0.8, d = lavaR * (0.12 + r() * 0.25);
    return [volcano.x + Math.cos(a) * d, volcano.z + Math.sin(a) * d];
  });
  for (let i = 0; i < blobs + bombs; i++) {
    const bomb = i >= blobs;
    const [vx0, vz0] = vents[i % 3], a0 = r() * Math.PI * 2, r0 = r() * 2.5;
    const p = { x: vx0 + Math.cos(a0) * r0, y: volcano.lavaLevel + 0.3, z: vz0 + Math.sin(a0) * r0, bomb };
    p.vy = bomb ? 46 + r() * 12 : 18 + r() * 26;
    const flight = (2 * p.vy) / G;
    // Blobs land back in the lake, bombs on the crater wall, well inside the rim.
    const spray = r();
    const reach = bomb ? volcano.craterRadius * (0.55 + r() * 0.2) : lavaR * 0.7 * spray * spray;
    const ha = r() * Math.PI * 2;
    const vh = reach / flight;
    p.vx = Math.cos(ha) * vh; p.vz = Math.sin(ha) * vh;
    p.delay = bomb ? 1.4 + r() * 3 : 1.0 + r() * 5.8;
    p.size = bomb ? 3.2 + r() * 1 : 1.6 + r() * 1.8;
    p.T = fly(p);
    p.lag = 0;
    out.push(p);
    if (bomb) for (let k = 1; k <= trail; k++) out.push({ ...p, lag: k * 0.07, size: p.size * (1 - k / (trail + 1.5)) });
  }
  return out;
}

const LAVA_VS = /* glsl */ `
${COMMON_GLSL}
uniform float uAge;
attribute vec3 aO;
attribute vec3 aV;
attribute vec4 aT; // delay, flight time, size, trail lag
varying vec2 vUv;
varying float vHeat;
varying float vFade;
varying float vDist;
void main() {
  float tau = uAge - aT.x - aT.w;
  if (tau < 0.0 || tau > aT.y) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
  vec3 c = aO + aV * tau + vec3(0.0, -0.5 * ${G.toFixed(1)} * tau * tau, 0.0);
  float cool = tau / aT.y;
  float s = aT.z * (1.0 - 0.3 * cool) * (aT.w > 0.0 ? 1.4 : 1.0);
  // Stretched along its motion, like a streak of molten rock caught by the eye.
  vec3 vel = aV + vec3(0.0, -${G.toFixed(1)} * tau, 0.0);
  vec3 toCam = normalize(c - cameraPosition);
  vec3 along = vel - dot(vel, toCam) * toCam;
  float sp = length(along);
  along = sp > 0.01 ? along / sp : vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 side = normalize(cross(toCam, along));
  vec3 wp = c + side * position.x * s + along * position.y * s * (1.0 + sp * 0.07);
  vUv = uv;
  vHeat = 1.0 - cool * (aT.w > 0.0 ? 0.9 : 0.55);
  vFade = (aT.w > 0.0 ? 0.55 - aT.w * 1.2 : 1.0) * smoothstep(0.0, 0.08, tau) * (1.0 - smoothstep(0.85, 1.0, cool));
  vDist = length(wp - cameraPosition);
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`;
const LAVA_FS = /* glsl */ `
${COMMON_GLSL}
varying vec2 vUv;
varying float vHeat;
varying float vFade;
varying float vDist;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  float core = 1.0 - smoothstep(0.12, 0.42, d);
  float halo = exp(-d * d * 5.0) * (1.0 - smoothstep(0.7, 1.0, d)) * 0.45;
  vec3 hot = mix(vec3(0.85, 0.14, 0.03), vec3(1.0, 0.86, 0.42), vHeat * core);
  float a = (core + halo) * vFade;
  if (a < 0.01) discard;
  // Premultiplied: the glowing core covers the sky behind it, the halo only adds light. Through
  // the haze the glow fades with distance.
  float fog = exp(-pow(vDist * uFogDensity, 2.0));
  gl_FragColor = vec4(hot * a * mix(0.6, 1.0, fog) * (0.9 + 0.4 * uNight), core * vFade * fog);
}`;

const ASH_VS = /* glsl */ `
${COMMON_GLSL}
uniform float uAge;
attribute vec3 aO;
attribute vec4 aP; // delay, life, rise, size
attribute vec2 aDir;
varying vec2 vUv;
varying float vA;
varying vec3 vWorld;
void main() {
  float tau = uAge - aP.x;
  if (tau < 0.0 || tau > aP.y) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
  float u = tau / aP.y;
  float climb = 1.0 - exp(-tau / 3.2);
  vec3 c = aO + vec3(aDir.x, 0.0, aDir.y) * (4.0 + 18.0 * climb) + vec3(0.0, aP.z * climb, 0.0)
    + vec3(uWind.x, 0.0, uWind.y) * u * u * 40.0;
  float s = aP.w * (0.35 + 1.4 * climb);
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 wp = c + (right * position.x + up * position.y) * s;
  vUv = uv;
  vA = smoothstep(0.0, 0.06, u) * (1.0 - smoothstep(0.45, 1.0, u));
  vWorld = wp;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`;
const ASH_FS = /* glsl */ `
${COMMON_GLSL}
varying vec2 vUv;
varying float vA;
varying vec3 vWorld;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  float a = (1.0 - smoothstep(0.3, 1.0, d)) * vA * (0.7 + 0.3 * vnoise(vUv * 4.0 + vWorld.xz * 0.05)) * 0.7;
  if (a < 0.004) discard;
  vec3 col = vec3(0.3, 0.28, 0.27) * (uAmbient * 0.8 + uSunColor * 0.4);
  // Lit from below by the lava, brightest near the crater.
  float under = exp(-max(0.0, vWorld.y - uLava.y) / 60.0);
  col += vec3(1.0, 0.38, 0.1) * under * (0.35 + 0.65 * uNight) * (0.4 + 0.6 * uErupt);
  gl_FragColor = vec4(applyFog(col, length(vWorld - cameraPosition)), a);
}`;

function billboards(n) {
  const base = new THREE.PlaneGeometry(1, 1);
  const g = new THREE.InstancedBufferGeometry();
  g.index = base.index;
  g.setAttribute('position', base.attributes.position);
  g.setAttribute('uv', base.attributes.uv);
  g.instanceCount = n;
  return g;
}

/**
 * The eruption effects over the crater. ground(x, z): terrain height.
 * update(t, playerPos) → {age, power, started, shake}: started is true on the frame an eruption
 * begins, shake the camera tremble in metres for the explorer at playerPos.
 */
export function createVolcanoFx(volcano, lavaR, ground) {
  const group = new THREE.Group();
  group.name = 'eruption';
  const age = { value: -1 };

  const ps = lavaParticles(volcano, lavaR, ground);
  const lg = billboards(ps.length);
  const O = new Float32Array(ps.length * 3), V = new Float32Array(ps.length * 3), T = new Float32Array(ps.length * 4);
  ps.forEach((p, i) => { O.set([p.x, p.y, p.z], i * 3); V.set([p.vx, p.vy, p.vz], i * 3); T.set([p.delay, p.T, p.size, p.lag], i * 4); });
  lg.setAttribute('aO', new THREE.InstancedBufferAttribute(O, 3));
  lg.setAttribute('aV', new THREE.InstancedBufferAttribute(V, 3));
  lg.setAttribute('aT', new THREE.InstancedBufferAttribute(T, 4));
  const lava = new THREE.Mesh(lg, new THREE.ShaderMaterial({
    uniforms: { ...U, uAge: age }, vertexShader: LAVA_VS, fragmentShader: LAVA_FS,
    transparent: true, depthWrite: false, premultipliedAlpha: true,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  }));
  lava.frustumCulled = false;
  lava.renderOrder = 5;

  // A burst of ash rolling up out of the crater.
  const NA = 22, r = mulberry32(57), ag = billboards(NA);
  const AO = new Float32Array(NA * 3), AP = new Float32Array(NA * 4), AD = new Float32Array(NA * 2);
  for (let i = 0; i < NA; i++) {
    const a = r() * Math.PI * 2, rr = r() * lavaR * 0.6;
    AO.set([volcano.x + Math.cos(a) * rr, volcano.lavaLevel + 2, volcano.z + Math.sin(a) * rr], i * 3);
    AP.set([0.8 + r() * 3.8, 12 + r() * 6, 70 + r() * 90, 14 + r() * 12], i * 4);
    AD.set([Math.cos(a) * r(), Math.sin(a) * r()], i * 2);
  }
  ag.setAttribute('aO', new THREE.InstancedBufferAttribute(AO, 3));
  ag.setAttribute('aP', new THREE.InstancedBufferAttribute(AP, 4));
  ag.setAttribute('aDir', new THREE.InstancedBufferAttribute(AD, 2));
  const ash = new THREE.Mesh(ag, new THREE.ShaderMaterial({
    uniforms: { ...U, uAge: age }, vertexShader: ASH_VS, fragmentShader: ASH_FS, transparent: true, depthWrite: false,
  }));
  ash.frustumCulled = false;
  ash.renderOrder = 4;
  group.add(ash, lava);

  const clock = createEruptionClock();
  let lastK = -1, forced = null;
  return {
    group,
    particles: ps,
    clock,
    /** Test helper: hold the effects at this eruption age (s), or null to follow the clock. */
    force(a) { forced = a; },
    update(t, playerPos) {
      const c = forced === null ? clock.at(t) : { k: lastK, age: forced };
      age.value = c.age;
      // Nothing to draw once the ash has gone.
      group.visible = c.age >= 0 && c.age < 20;
      const power = eruptionPower(c.age);
      U.uErupt.value = power;
      const started = c.k !== lastK && c.k >= 0;
      lastK = c.k;
      const dist = playerPos ? Math.hypot(playerPos[0] - volcano.x, playerPos[1] - volcano.lavaLevel, playerPos[2] - volcano.z) : 1e9;
      return { age: c.age, power, started, dist, shake: shakeAmount(c.age, dist) };
    },
  };
}
