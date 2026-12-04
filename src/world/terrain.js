// Island relief and biomes. Pure functions of (x, z).
import { createNoise2D, fbm } from './noise.js';
import { SEED, VOLCANO, TERRAIN_SIZE, CRIQUE, POOLS, TERRACES } from '../config.js';
import { flowRidge } from './volcanoShape.js';

const nCoast = createNoise2D(SEED);
const nHills = createNoise2D(SEED + 1);
const nMoist = createNoise2D(SEED + 2);
const nDetail = createNoise2D(SEED + 3);
const nRidge = createNoise2D(SEED + 4);

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;
function smax(a, b, k) {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.max(a, b) + h * h * k * 0.25;
}
function angDiff(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

/** Regional factors used by both height and biome rules. */
export function regionAt(x, z) {
  const r = Math.hypot(x, z) + 1e-6;
  const theta = Math.atan2(z, x);
  const south = smoothstep(0.35, 0.85, z / r);
  const north = smoothstep(0.35, 0.8, -z / r);
  const cove = Math.exp(-((angDiff(theta, CRIQUE.angle) / 0.055) ** 2));
  let R = 565 + 70 * fbm(nCoast, Math.cos(theta) * 1.6 + 3, Math.sin(theta) * 1.6 + 3, 4);
  R *= 1 - 0.22 * south;
  R -= 38 * cove;
  const dc = r - R; // >0 at sea, <0 inland (metres from coast)
  return { r, theta, south, north, cove, R, dc, d: r / R };
}

function volcanoHeight(x, z) {
  const dv = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
  const cr = VOLCANO.craterRadius;
  const H = VOLCANO.height;
  if (dv < cr) {
    const u = dv / cr;
    return H - 42 * (1 - u * u) * (1 - u * u * 0.3);
  }
  const s = Math.min(1, (dv - cr) / (400 - cr));
  const ang = Math.atan2(z - VOLCANO.z, x - VOLCANO.x);
  const gullies = -7 * Math.abs(nRidge(Math.cos(ang) * 4 + dv * 0.004, Math.sin(ang) * 4)) * smoothstep(cr + 5, cr + 60, dv) * (1 - s);
  // Falls below the seabed far away so the blend never lifts the sea.
  return H * Math.pow(1 - s, 2.3) - 90 * s * s * s + gullies;
}

/** Analytic terrain height in metres (slow; use the heightfield at runtime). */
export function heightAt(x, z) {
  const g = regionAt(x, z);
  let h;
  if (g.dc < 0) {
    const inland = -g.dc;
    h = 26 * (1 - Math.exp(-inland / 155));
    const hills = fbm(nHills, x / 230, z / 230, 4);
    h += Math.max(-4, 34 * (hills + 0.15)) * smoothstep(30, 200, inland);
    // North cliffs: raise the coastline sharply.
    const cliff = g.north * (1 - g.cove);
    h += cliff * 24 * smoothstep(0, 9, inland) * (0.8 + 0.4 * nDetail(x / 60, z / 60));
  } else {
    const open = -42 * (1 - Math.exp(-g.dc / 55));
    // Lagoon: shallow sand flat, then a reef bump, then the drop-off.
    let lag = -0.4 - 3.4 * smoothstep(0, 45, g.dc);
    lag = lerp(lag, -0.35, smoothstep(118, 140, g.dc) * (1 - smoothstep(150, 172, g.dc)));
    lag = lerp(lag, open, smoothstep(160, 230, g.dc));
    h = lerp(open, lag, g.south);
    if (g.north > 0.2) h = Math.min(h, lerp(h, -8 - g.dc * 0.2, g.north * smoothstep(0, 6, g.dc)));
  }
  // Small surface detail everywhere on land.
  h += 0.6 * nDetail(x / 22, z / 22) * smoothstep(1, 6, h);
  // Volcano cone blended over the land.
  h = smax(h, volcanoHeight(x, z), 18);
  // Old lava flows: low basalt tongues with raised edges down the flanks.
  h += flowRidge(x, z);
  return carve(h, x, z);
}

// Places shaped by hand: level terraces, then pools from the lowest to the highest so an upper
// pool's rim always wins over the bank of the pool below it.
const POOLS_UP = [...POOLS].sort((a, b) => a.level - b.level);
const POOL_RIM = 2.5, POOL_BLEND = 6;
function carve(h, x, z) {
  for (const t of TERRACES) {
    const d = Math.hypot(x - t.x, z - t.z);
    if (d < t.r + 12) h = lerp(t.level, h, smoothstep(t.r, t.r + 12, d));
  }
  for (const p of POOLS_UP) {
    const d = Math.hypot(x - p.x, z - p.z);
    if (d >= p.r + POOL_RIM + POOL_BLEND) continue;
    const bowl = p.level - p.depth * Math.max(0, 1 - (d / p.r) ** 2);
    const inner = lerp(bowl, p.level + 0.5, smoothstep(p.r - 0.8, p.r + 0.6, d));
    h = lerp(inner, h, smoothstep(p.r + POOL_RIM, p.r + POOL_RIM + POOL_BLEND, d));
  }
  return h;
}

export function moistureAt(x, z) {
  const m = 0.5 + 0.48 * (x / 520) + 0.1 * (z / 520) + 0.34 * fbm(nMoist, x / 210, z / 210, 4);
  return Math.min(1, Math.max(0, m));
}

/** 'ocean'|'plage'|'lagon'|'savane'|'jungle'|'foret'|'volcan'|'falaises' */
export function biomeAt(x, z, h = heightAt(x, z)) {
  const g = regionAt(x, z);
  if (h < 0) return g.south > 0.5 && g.dc < 165 ? 'lagon' : 'ocean';
  const dv = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
  if (dv < 230 && h > 105) return 'volcan';
  if (g.north * (1 - g.cove) > 0.5 && g.dc > -70) return 'falaises';
  if (h < 2.5) return 'plage';
  if (h > 52 || (dv < 320 && h > 38)) return 'foret';
  return moistureAt(x, z) < 0.45 ? 'savane' : 'jungle';
}

/** Regular grid of heights covering [-size/2, size/2]². */
export function buildHeightfield(size = TERRAIN_SIZE, res = 513) {
  const data = new Float32Array(res * res);
  const step = size / (res - 1);
  const half = size / 2;
  for (let j = 0; j < res; j++) {
    const z = -half + j * step;
    for (let i = 0; i < res; i++) {
      const x = -half + i * step;
      data[j * res + i] = heightAt(x, z);
    }
  }
  return { size, res, step, data };
}

export function sampleHeight(hf, x, z) {
  const half = hf.size / 2;
  const fx = (x + half) / hf.step, fz = (z + half) / hf.step;
  if (fx < 0 || fz < 0 || fx >= hf.res - 1 || fz >= hf.res - 1) return -42;
  const i = Math.floor(fx), j = Math.floor(fz);
  const tx = fx - i, tz = fz - j;
  const r = hf.res, d = hf.data;
  const a = d[j * r + i], b = d[j * r + i + 1], c = d[(j + 1) * r + i], e = d[(j + 1) * r + i + 1];
  return lerp(lerp(a, b, tx), lerp(c, e, tx), tz);
}

export function sampleNormal(hf, x, z) {
  const e = hf.step;
  const hx = sampleHeight(hf, x + e, z) - sampleHeight(hf, x - e, z);
  const hz = sampleHeight(hf, x, z + e) - sampleHeight(hf, x, z - e);
  const nx = -hx, ny = 2 * e, nz = -hz;
  const l = Math.hypot(nx, ny, nz);
  return [nx / l, ny / l, nz / l];
}

/** Start point: south beach, a little west, facing the lagoon. Works with any height function. */
export function findSpawn(height = heightAt) {
  const th = Math.PI / 2 + 0.18;
  const dx = Math.cos(th), dz = Math.sin(th);
  let r = 50;
  while (r < 700 && height(dx * r, dz * r) > 1.4) r += 2;
  r -= 10;
  return { x: dx * r, z: dz * r, yaw: Math.atan2(-dx, -dz) };
}
