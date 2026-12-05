// Terrain mesh: heightfield grid with painted vertex colours and soft toon lighting.
import * as THREE from 'three';
import { U, COMMON_GLSL } from './shading.js';
import { createNoise2D } from './noise.js';
import { moistureAt, regionAt } from './terrain.js';
import { lavaFlowAt, FUMAROLES } from './volcanoShape.js';
import { SEED, VOLCANO, SOURCES } from '../config.js';

const C = {
  sand: [0.96, 0.88, 0.67], wet: [0.80, 0.70, 0.50], under: [0.92, 0.84, 0.62],
  savA: [0.86, 0.72, 0.36], savB: [0.76, 0.60, 0.29], savG: [0.62, 0.66, 0.31],
  junA: [0.17, 0.42, 0.18], junB: [0.24, 0.50, 0.21], junD: [0.12, 0.30, 0.14], litter: [0.36, 0.33, 0.18],
  forA: [0.29, 0.47, 0.24], forM: [0.42, 0.56, 0.27],
  volR: [0.21, 0.19, 0.19], volA: [0.38, 0.33, 0.31], volH: [0.45, 0.22, 0.15],
  scoria: [0.44, 0.26, 0.19], ash: [0.52, 0.49, 0.46], basalt: [0.15, 0.14, 0.16], lichen: [0.4, 0.45, 0.32],
  sulfur: [0.88, 0.78, 0.24],
  cliffR: [0.58, 0.55, 0.50], cliffG: [0.52, 0.64, 0.33], rock: [0.55, 0.49, 0.41],
  travW: [0.90, 0.84, 0.72], travO: [0.80, 0.55, 0.32],
};
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mixc = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

const nCol = createNoise2D(SEED + 11);
const nCol2 = createNoise2D(SEED + 12);

/** Painted ground colour from position, height and slope (0 = flat, 1 = vertical). */
export function groundColor(x, z, h, slope) {
  if (h < -0.2) return mixc(C.under, C.wet, smooth(-0.2, -6, h) * 0.3);
  const m = moistureAt(x, z);
  const v = nCol(x / 70, z / 70) * 0.5 + 0.5;
  const v2 = nCol2(x / 23, z / 23) * 0.5 + 0.5;
  let sav = mixc(mixc(C.savA, C.savB, v), C.savG, smooth(0.32, 0.46, m) * 0.7);
  let jun = mixc(mixc(mixc(C.junA, C.junB, v), C.junD, v2 * 0.55), C.litter, Math.max(0, v2 - 0.62) * 1.2);
  let c = mixc(sav, jun, smooth(0.40, 0.52, m));
  c = mixc(c, mixc(C.forA, C.forM, v2), smooth(36, 58, h));
  const dv = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
  const vol = smooth(100, 128, h) * (dv < 260 ? 1 : 0);
  let vc = mixc(C.volA, C.volR, v);
  if (vol > 0) {
    // Red scoria fields, and pale ash streaks running down the cone.
    vc = mixc(vc, C.scoria, smooth(0.58, 0.76, v2) * 0.6);
    const ang = Math.atan2(z - VOLCANO.z, x - VOLCANO.x);
    const streak = nCol(Math.cos(ang) * 9 + dv / 160, Math.sin(ang) * 9) * 0.5 + 0.5;
    vc = mixc(vc, C.ash, smooth(0.6, 0.8, streak) * smooth(120, 165, h) * 0.75);
  }
  c = mixc(c, vc, vol);
  if (dv < VOLCANO.craterRadius + 4) c = mixc(c, C.volH, smooth(VOLCANO.craterRadius + 4, VOLCANO.craterRadius - 12, dv) * 0.8);
  // Yellow sulphur crusts around the crater's fumaroles.
  for (const f of FUMAROLES) {
    const df = Math.hypot(x - f.x, z - f.z);
    if (df < 8) c = mixc(c, C.sulfur, smooth(8, 3, df + v2 * 2.5) * 0.9);
  }
  const g = regionAt(x, z);
  const cliff = g.north * (1 - g.cove) * smooth(-70, -5, g.dc);
  c = mixc(c, mixc(C.cliffG, C.cliffR, smooth(0.25, 0.5, slope)), cliff);
  const rockW = smooth(0.32, 0.55, slope) * (1 - cliff);
  c = mixc(c, vol > 0.5 ? C.volR : C.rock, rockW);
  // Hot springs: mineral terraces, cream near the water, rusty further out.
  const ds = Math.hypot(x - SOURCES.x - 12, z - SOURCES.z - 6);
  if (ds < 42) c = mixc(c, mixc(C.travW, C.travO, smooth(0.35, 0.7, v2 * 0.6 + ds / 60)), smooth(42, 26, ds) * (1 - smooth(0.55, 0.9, slope) * 0.6));
  // Old lava flows: dark basalt, lichens on the lower, older ends.
  const fl = lavaFlowAt(x, z);
  if (fl.m > 0) c = mixc(c, mixc(C.basalt, C.lichen, smooth(0.55, 1, fl.u) * 0.55 * v2), smooth(0.2, 0.75, fl.m));
  const beach = 1 - smooth(1.2, 3.0, h);
  c = mixc(c, mixc(C.wet, C.sand, smooth(0.0, 0.9, h)), beach * (1 - cliff * 0.8));
  return c;
}

const VS = /* glsl */ `
${COMMON_GLSL}
attribute float aOcc;
attribute vec2 aFlow;
varying vec3 vColor;
varying vec3 vNormal;
varying vec3 vWorld;
varying float vOcc;
varying vec2 vFlow;
void main() {
  vColor = color;
  vFlow = aFlow;
  vNormal = normal;
  vOcc = aOcc;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const FS = /* glsl */ `
${COMMON_GLSL}
varying vec3 vColor;
varying vec3 vNormal;
varying vec3 vWorld;
varying float vOcc;
varying vec2 vFlow; // lava flow: (0 off … 1 in the middle, 0 at the rim … 1 at its end)
const vec2 VOLC = vec2(${VOLCANO.x.toFixed(1)}, ${VOLCANO.z.toFixed(1)});
const float CRATER_R = ${VOLCANO.craterRadius.toFixed(1)};
const float LAVA_Y = ${VOLCANO.lavaLevel.toFixed(1)};
// Crust cells: distance to the nearest cell edge (small on a crack) and the cell's random id.
vec2 crust(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float d1 = 8.0, d2 = 8.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    float h = hash12(i + g);
    vec2 o = g + 0.5 + 0.38 * vec2(sin(h * 40.0), cos(h * 23.0)) - f;
    float d = dot(o, o);
    if (d < d1) { d2 = d1; d1 = d; id = h; } else if (d < d2) d2 = d;
  }
  return vec2(sqrt(d2) - sqrt(d1), id);
}
float caustic(vec2 p, float t) {
  vec2 q = p + vec2(sin(p.y * 1.3 + t * 0.8), cos(p.x * 1.1 - t * 0.7)) * 0.6;
  float v = sin(q.x * 2.1 + t) * sin(q.y * 2.3 - t * 1.1);
  return pow(1.0 - abs(v), 6.0);
}
void main() {
  vec3 col = vColor;
  float n = vnoise(vWorld.xz * 0.22) * 0.55 + vnoise(vWorld.xz * 1.1) * 0.45;
  col *= 0.9 + 0.17 * n;
  vec3 nrm = normalize(vNormal);
  vec3 glow = vec3(0.0);
  float dv = length(vWorld.xz - VOLC);
  // Old lava flows: ropy dark basalt, rough brown clinker, ragged edges; near the summit a few
  // seams still smoulder, glowing red at night.
  if (vFlow.x > 0.05) {
    float fm = smoothstep(0.38, 0.62, vFlow.x + (vnoise(vWorld.xz * 0.45) - 0.5) * 0.5 + (vnoise(vWorld.xz * 1.7) - 0.5) * 0.2);
    float rope = sin(dv * 2.4 + vnoise(vWorld.xz * 0.35) * 6.0);
    vec3 bas = vec3(0.13, 0.12, 0.14) * (0.85 + 0.3 * smoothstep(0.3, 1.0, rope)) * (0.9 + 0.2 * n);
    bas = mix(bas, vec3(0.25, 0.17, 0.14) * (0.8 + 0.4 * vnoise(vWorld.xz * 2.3)), smoothstep(0.55, 0.75, vnoise(vWorld.xz * 0.11 + 4.0)));
    bas = mix(bas, vec3(0.38, 0.42, 0.3), smoothstep(0.6, 1.0, vFlow.y) * smoothstep(0.62, 0.8, vnoise(vWorld.xz * 0.6)) * 0.6);
    col = mix(col, bas, fm);
    vec2 cr = crust(vWorld.xz * 0.75 + vec2(vnoise(vWorld.xz * 0.2), vnoise(vWorld.xz * 0.2 + 9.0)) * 1.5);
    float crack = 1.0 - smoothstep(0.02, 0.07, cr.x);
    float veins = smoothstep(0.42, 0.7, vnoise(vWorld.xz * 0.09 + cr.y * 0.6));
    float heat = pow(1.0 - vFlow.y, 2.5) * fm * veins;
    float pulse = 0.7 + 0.3 * sin(uTime * 0.7 + cr.y * 6.283);
    col = mix(col, col * 0.6, crack * fm);
    glow += vec3(1.0, 0.3, 0.06) * crack * heat * pulse * (0.1 + 0.9 * uNight + 0.8 * uErupt) * 2.0;
  }
  // The bare cone: gravel and long rills of ash running down from the rim.
  if (dv < 250.0 && vWorld.y > 95.0 && vFlow.x < 0.3) {
    float ang = atan(vWorld.z - VOLC.y, vWorld.x - VOLC.x);
    float rill = vnoise(vec2(ang * 70.0, dv * 0.045)) * 0.7 + vnoise(vec2(ang * 190.0, dv * 0.1)) * 0.3;
    float bare = smoothstep(95.0, 125.0, vWorld.y);
    col *= mix(1.0, (0.8 + 0.3 * smoothstep(0.35, 0.75, rill)) * (0.92 + 0.16 * vnoise(vWorld.xz * 2.7)), bare);
  }
  // The crater wall: bands of old lava and ash, rust, ochre and grey.
  if (dv < CRATER_R + 3.0 && vWorld.y > LAVA_Y + 0.5) {
    float b = vWorld.y / 3.1 + (vnoise(vWorld.xz * 0.06) - 0.5) * 1.6;
    float hb = hash12(vec2(floor(b), 7.0));
    vec3 band = hb < 0.3 ? vec3(0.5, 0.25, 0.15) : hb < 0.55 ? vec3(0.6, 0.46, 0.27) : hb < 0.8 ? vec3(0.23, 0.2, 0.2) : vec3(0.62, 0.57, 0.5);
    band *= 0.85 + 0.25 * smoothstep(0.0, 0.25, fract(b)) * (1.0 - smoothstep(0.8, 1.0, fract(b)));
    float wall = smoothstep(0.25, 0.55, 1.0 - nrm.y) * (1.0 - smoothstep(CRATER_R - 2.0, CRATER_R + 3.0, dv));
    col = mix(col, band * (0.92 + 0.16 * n), wall * 0.85);
  }
  float cover = vWorld.y > 0.3 ? canopyAt(vWorld.xz) : 0.0;
  // The forest floor under a closed canopy: darker, mossier, with leaf litter.
  col = mix(col, col * vec3(0.78, 0.8, 0.62) + vec3(0.04, 0.03, 0.0), cover * 0.6);
  // Up close: ripples on the sand, a fine speckle on soil and grass, a dark wet band at the shore.
  float dist = length(vWorld - cameraPosition);
  float near = 1.0 - smoothstep(40.0, 60.0, dist);
  float wet = 0.0;
  if (near > 0.0 && vWorld.y > -0.3) {
    float sand = (1.0 - smoothstep(1.2, 3.0, vWorld.y)) * smoothstep(0.8, 0.92, nrm.y);
    vec2 rd = vec2(0.94, 0.34);
    float ph = dot(vWorld.xz, rd) * 9.0 + vnoise(vWorld.xz * 0.7) * 4.0;
    nrm = normalize(nrm + vec3(rd.x, 0.0, rd.y) * cos(ph) * 0.18 * sand * near);
    float sp = vnoise(vWorld.xz * 3.1) * 0.6 + vnoise(vWorld.xz * 9.7) * 0.4;
    col *= 1.0 + 0.2 * (sp - 0.5) * near * (1.0 - 0.6 * sand);
    wet = smoothstep(-0.05, 0.05, vWorld.y) * (1.0 - smoothstep(0.3, 0.5, vWorld.y)) * near;
    col *= 1.0 - 0.28 * wet;
  }
  // Darker ground where trunks and rocks meet it.
  float occl = vOcc * (1.0 - 0.45 * footShade(vWorld.xz));
  vec3 lit = natLight(col, nrm, vWorld, occl, leafSun(vWorld, cover), leafSky(cover)) + col * fireGlow(vWorld, nrm);
  lit += natSpec(nrm, vWorld, 0.5) * wet;
  if (vWorld.y < 0.0) {
    float depth = -vWorld.y;
    float c = caustic(vWorld.xz * 0.16, uTime * 1.2) + 0.6 * caustic(vWorld.xz * 0.31 + 3.0, uTime * 1.6);
    lit += vec3(0.75, 0.95, 0.9) * c * 0.22 * exp(-depth * 0.22) * (1.0 - uNight * 0.85) * uSunColor.g;
    lit = mix(lit, vec3(0.08, 0.42, 0.52) * (uAmbient + uSunColor * 0.4), 1.0 - exp(-depth * 0.11));
  }
  // Lava lake light on the crater walls, strongest at night and while the volcano erupts.
  if (uLava.w > 0.0) {
    float lg = exp(-max(0.0, length(vWorld - uLava.xyz) - uLava.w) / (20.0 + 22.0 * uErupt));
    lit += vec3(1.0, 0.36, 0.1) * lg * (0.12 + 0.88 * uNight + 0.9 * uErupt) * 0.85;
  }
  lit += glow;
  gl_FragColor = vec4(applyFog(lit, dist), 1.0);
}`;

/** Build the terrain mesh from the heightfield, covering [-extent, extent]². */
export function createTerrainMesh(hf, extent = 780) {
  const step = hf.step, half = hf.size / 2, r = hf.res;
  const i0 = Math.round((half - extent) / step), i1 = Math.round((half + extent) / step);
  const n = i1 - i0 + 1;
  const H = (i, j) => hf.data[Math.min(r - 1, Math.max(0, j)) * r + Math.min(r - 1, Math.max(0, i))];
  const pos = new Float32Array(n * n * 3), nor = new Float32Array(n * n * 3), col = new Float32Array(n * n * 3), occ = new Float32Array(n * n);
  const flow = new Float32Array(n * n * 2);
  let k = 0;
  for (let jj = 0; jj < n; jj++) {
    for (let ii = 0; ii < n; ii++, k++) {
      const i = i0 + ii, j = i0 + jj;
      const x = -half + i * step, z = -half + j * step, h = H(i, j);
      pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z;
      const hx = H(i + 1, j) - H(i - 1, j), hz = H(i, j + 1) - H(i, j - 1);
      let nx = -hx, ny = 2 * step, nz = -hz;
      const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
      nor[k * 3] = nx; nor[k * 3 + 1] = ny; nor[k * 3 + 2] = nz;
      const c = groundColor(x, z, h, 1 - ny);
      col[k * 3] = c[0]; col[k * 3 + 1] = c[1]; col[k * 3 + 2] = c[2];
      const avg = (H(i + 3, j) + H(i - 3, j) + H(i, j + 3) + H(i, j - 3)) / 4;
      occ[k] = Math.min(1.08, Math.max(0.62, 1 + (h - avg) * 0.05));
      const f = lavaFlowAt(x, z);
      flow[k * 2] = f.m; flow[k * 2 + 1] = f.u;
    }
  }
  const idx = new Uint32Array((n - 1) * (n - 1) * 6);
  let q = 0;
  for (let jj = 0; jj < n - 1; jj++) for (let ii = 0; ii < n - 1; ii++) {
    const a = jj * n + ii, b = a + 1, c = a + n, d = c + 1;
    idx[q++] = a; idx[q++] = c; idx[q++] = b;
    idx[q++] = b; idx[q++] = c; idx[q++] = d;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aOcc', new THREE.BufferAttribute(occ, 1));
  geo.setAttribute('aFlow', new THREE.BufferAttribute(flow, 2));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  geo.computeBoundingSphere();
  const mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: FS, vertexColors: true });
  return new THREE.Mesh(geo, mat);
}
