// Terrain mesh: heightfield grid with painted vertex colours and soft toon lighting.
import * as THREE from 'three';
import { U, COMMON_GLSL } from './shading.js';
import { createNoise2D } from './noise.js';
import { moistureAt, regionAt } from './terrain.js';
import { SEED, VOLCANO, SOURCES } from '../config.js';

const C = {
  sand: [0.96, 0.88, 0.67], wet: [0.80, 0.70, 0.50], under: [0.92, 0.84, 0.62],
  savA: [0.86, 0.72, 0.36], savB: [0.76, 0.60, 0.29], savG: [0.62, 0.66, 0.31],
  junA: [0.17, 0.42, 0.18], junB: [0.24, 0.50, 0.21], junD: [0.12, 0.30, 0.14], litter: [0.36, 0.33, 0.18],
  forA: [0.29, 0.47, 0.24], forM: [0.42, 0.56, 0.27],
  volR: [0.21, 0.19, 0.19], volA: [0.38, 0.33, 0.31], volH: [0.45, 0.22, 0.15],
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
  c = mixc(c, mixc(C.volA, C.volR, v), vol);
  if (dv < VOLCANO.craterRadius + 4) c = mixc(c, C.volH, smooth(VOLCANO.craterRadius + 4, VOLCANO.craterRadius - 12, dv) * 0.8);
  const g = regionAt(x, z);
  const cliff = g.north * (1 - g.cove) * smooth(-70, -5, g.dc);
  c = mixc(c, mixc(C.cliffG, C.cliffR, smooth(0.25, 0.5, slope)), cliff);
  const rockW = smooth(0.32, 0.55, slope) * (1 - cliff);
  c = mixc(c, vol > 0.5 ? C.volR : C.rock, rockW);
  // Hot springs: mineral terraces, cream near the water, rusty further out.
  const ds = Math.hypot(x - SOURCES.x - 12, z - SOURCES.z - 6);
  if (ds < 42) c = mixc(c, mixc(C.travW, C.travO, smooth(0.35, 0.7, v2 * 0.6 + ds / 60)), smooth(42, 26, ds) * (1 - smooth(0.55, 0.9, slope) * 0.6));
  const beach = 1 - smooth(1.2, 3.0, h);
  c = mixc(c, mixc(C.wet, C.sand, smooth(0.0, 0.9, h)), beach * (1 - cliff * 0.8));
  return c;
}

const VS = /* glsl */ `
${COMMON_GLSL}
attribute float aOcc;
varying vec3 vColor;
varying vec3 vNormal;
varying vec3 vWorld;
varying float vOcc;
void main() {
  vColor = color;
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
  float cover = vWorld.y > 0.3 ? canopyAt(vWorld.xz) : 0.0;
  // The forest floor under a closed canopy: darker, mossier, with leaf litter.
  col = mix(col, col * vec3(0.78, 0.8, 0.62) + vec3(0.04, 0.03, 0.0), cover * 0.6);
  vec3 lit = toonLightK(col, nrm, vOcc, leafSun(vWorld, cover), leafSky(cover));
  if (vWorld.y < 0.0) {
    float depth = -vWorld.y;
    float c = caustic(vWorld.xz * 0.16, uTime * 1.2) + 0.6 * caustic(vWorld.xz * 0.31 + 3.0, uTime * 1.6);
    lit += vec3(0.75, 0.95, 0.9) * c * 0.22 * exp(-depth * 0.22) * (1.0 - uNight * 0.85) * uSunColor.g;
    lit = mix(lit, vec3(0.08, 0.42, 0.52) * (uAmbient + uSunColor * 0.4), 1.0 - exp(-depth * 0.11));
  }
  // Lava lake light on the crater walls, strongest at night.
  if (uLava.w > 0.0) {
    float lg = exp(-max(0.0, length(vWorld - uLava.xyz) - uLava.w) / 20.0);
    lit += vec3(1.0, 0.36, 0.1) * lg * (0.3 + 0.7 * uNight) * 0.85;
  }
  gl_FragColor = vec4(applyFog(lit, length(vWorld - cameraPosition)), 1.0);
}`;

/** Build the terrain mesh from the heightfield, covering [-extent, extent]². */
export function createTerrainMesh(hf, extent = 780) {
  const step = hf.step, half = hf.size / 2, r = hf.res;
  const i0 = Math.round((half - extent) / step), i1 = Math.round((half + extent) / step);
  const n = i1 - i0 + 1;
  const H = (i, j) => hf.data[Math.min(r - 1, Math.max(0, j)) * r + Math.min(r - 1, Math.max(0, i))];
  const pos = new Float32Array(n * n * 3), nor = new Float32Array(n * n * 3), col = new Float32Array(n * n * 3), occ = new Float32Array(n * n);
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
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  geo.computeBoundingSphere();
  const mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: FS, vertexColors: true });
  return new THREE.Mesh(geo, mat);
}
