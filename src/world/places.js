// The props of each landmark, built from painted primitives in world space and merged per place.
// Each builder gets a kit and the ground height, and returns the extra pieces it needs (water, fx).
import * as THREE from 'three';
import { paint, merge, tintNoise } from './geo.js';
import { mulberry32 } from './noise.js';

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
const TAU = Math.PI * 2;

/** Collects painted geometry (solid and double-sided), colliders and puff emitters for one place. */
export class Kit {
  constructor(seed) {
    this.solid = []; this.thin = []; this.colliders = []; this.puffs = []; this.extra = [];
    this.rand = mulberry32(seed);
  }
  /** Add geo painted with colour, rotated (yaw, pitch, roll) and scaled, at (x, y, z). */
  add(geo, color, x, y, z, ry = 0, rx = 0, rz = 0, sx = 1, sy = sx, sz = sx, thin = false) {
    _e.set(rx, ry, rz, 'YXZ');
    _q.setFromEuler(_e);
    _m.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz));
    const g = paint(geo, color).applyMatrix4(_m);
    (thin ? this.thin : this.solid).push(g);
    return g;
  }
  /** A solid circle; h: the top's height above the ground for what a jump clears (none: too tall). */
  block(x, z, r, sea = false, h = 0) { this.colliders.push(h > 0 ? { x, z, r, sea, h } : { x, z, r, sea }); }
  build(mats) {
    const group = new THREE.Group();
    if (this.solid.length) group.add(new THREE.Mesh(tintNoise(merge(this.solid), 0.07, 7), mats.solid));
    if (this.thin.length) group.add(new THREE.Mesh(merge(this.thin), mats.thin));
    for (const o of this.extra) group.add(o);
    return group;
  }
}

/** A lumpy boulder of radius ~1 (non-indexed, faceted). */
function boulder(seed, detail = 1) {
  const g = new THREE.IcosahedronGeometry(1, detail);
  const p = g.attributes.position, a = seed * 1.7;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + 0.2 * Math.sin(x * 3.9 + a) * Math.cos(z * 3.3 - a) + 0.1 * Math.sin(y * 5.1 + a * 2);
    p.setXYZ(i, x * k, y * k, z * k);
  }
  g.computeVertexNormals();
  return g;
}

/** A jagged spire of radius ~1 and height 2 (−1 … 1), tapering to a broken point. */
function spire(seed) {
  const g = new THREE.IcosahedronGeometry(1, 1);
  const p = g.attributes.position, a = seed * 2.3;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), u = (y + 1) / 2;
    const k = (1 - 0.72 * u) * (1 + 0.28 * Math.sin(x * 4.7 + a) * Math.cos(z * 3.9 - a) + 0.18 * Math.sin(y * 6.3 + a * 1.7));
    p.setXYZ(i, x * k + 0.25 * u * u * Math.sin(a), y, z * k + 0.25 * u * u * Math.cos(a));
  }
  g.computeVertexNormals();
  return g;
}

/** A rock standing in the sea at (x, z), from the sea floor up to `top` metres above the surface. */
export function seaRock(kit, H, x, z, s, top) {
  const r = kit.rand, base = Math.min(H(x, z), -1) - 1, half = (top - base) / 2;
  kit.add(boulder(Math.floor(r() * 50)), 0x5a5650, x, base + half, z, r() * TAU, (r() - 0.5) * 0.2, (r() - 0.5) * 0.2, s, half, s * 0.85);
}

/** A rock half buried at (x, z): radius s, flattened by squash. */
export function rock(kit, H, x, z, s, color = 0x8a8478, squash = 0.65, sink = 0.35) {
  const r = kit.rand;
  kit.add(boulder(Math.floor(r() * 50)), color, x, H(x, z) - s * sink * squash, z, r() * TAU, (r() - 0.5) * 0.3, (r() - 0.5) * 0.3, s * (0.9 + r() * 0.3), s * squash, s);
}

const cyl = (r1, r2, h, seg = 10) => new THREE.CylinderGeometry(r1, r2, h, seg);
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const sph = (r, seg = 10) => new THREE.SphereGeometry(r, seg, Math.max(6, Math.round(seg * 0.7)));
const ring = (R, r, seg = 32, arc = TAU) => new THREE.TorusGeometry(R, r, 6, seg, arc);

// ---- La Cascade --------------------------------------------------------------------------------
export function buildCascade(kit, H, pool, lip) {
  const ux = lip.x - pool.x, uz = lip.z - pool.z, L = Math.hypot(ux, uz);
  const dx = ux / L, dz = uz / L;
  // Lip of the cliff: the first point, walking out from the pool, where the climb flattens.
  let dLip = pool.r + 3;
  for (let d = pool.r + 3; d < L + 6; d += 0.5) {
    if (H(pool.x + dx * (d + 1), pool.z + dz * (d + 1)) - H(pool.x + dx * d, pool.z + dz * d) < 1.2) { dLip = d; break; }
  }
  const path = [];
  // Stream on the plateau, flowing down toward the lip.
  for (let d = dLip + 14; d > dLip; d -= 1) {
    const x = pool.x + dx * d, z = pool.z + dz * d;
    path.push({ x, y: H(x, z) + 0.14, z, w: 1.8 + (dLip + 14 - d) * 0.07, fall: d < dLip + 1.5 });
  }
  // Free fall: a ballistic arc out over the cliff.
  const x0 = pool.x + dx * dLip, z0 = pool.z + dz * dLip, y0 = H(x0, z0) + 0.2, v = 6.2;
  let impact = { x: x0, z: z0, d: dLip };
  for (let i = 0; i <= 26; i++) {
    const t = i * 0.075, s = v * t, y = y0 - 0.5 * 9.8 * t * t;
    const x = x0 - dx * s, z = z0 - dz * s;
    path.push({ x, y: Math.max(y, pool.level - 0.3), z, w: 3.4 + s * 0.22, fall: true });
    impact = { x, z, d: dLip - s };
    if (y < pool.level - 0.3) break;
  }
  // Rocks framing the lip and ringing the pool, except under the falls.
  const sx = -dz, sz = dx;
  for (const side of [-1, 1]) {
    rock(kit, H, x0 + sx * side * 3.4, z0 + sz * side * 3.4, 1.8, 0x6f7568, 0.9, 0.4);
    rock(kit, H, x0 + sx * side * 4.6 - dx * 0.8, z0 + sz * side * 4.6 - dz * 0.8, 1.2, 0x6f7568, 0.9, 0.4);
  }
  for (let k = 0; k < 9; k++) {
    const a = Math.atan2(dz, dx) + 0.75 + k * ((TAU - 1.5) / 8);
    const rr = pool.r + 1.6 + kit.rand() * 1.2, x = pool.x + Math.cos(a) * rr, z = pool.z + Math.sin(a) * rr;
    const s = 0.7 + kit.rand() * 0.9;
    rock(kit, H, x, z, s, k % 2 ? 0x7d8274 : 0x6b7466, 0.7, 0.4);
    if (s > 1) kit.block(x, z, s * 0.9, false, s * 0.45);
  }
  // Mossy bank stones along the waterline hide the jagged edge of the terrain grid.
  kit.add(ring(pool.r + 0.15, 0.6, 40), 0x5f7052, pool.x, pool.level - 0.05, pool.z, 0, Math.PI / 2, 0, 1, 1, 0.45);
  kit.puffs.push({ x: impact.x, y: pool.level + 0.3, z: impact.z, n: 16, life: 3.2, rise: 3.5, spread: 4.5, size: 3.2, color: [0.95, 0.97, 1], alpha: 0.32 });
  kit.puffs.push({ x: (x0 + impact.x) / 2, y: pool.level + 5, z: (z0 + impact.z) / 2, n: 6, life: 4, rise: 2.5, spread: 3, size: 2.6, color: [0.95, 0.97, 1], alpha: 0.18 });
  return { path, impact, dir: [dx, dz] };
}

// ---- La Crique cachée ------------------------------------------------------------------------------
export function buildCrique(kit, H, c) {
  const l = Math.hypot(c.x, c.z), ox = c.x / l, oz = c.z / l, sx = -oz, sz = ox;
  const at = (out, w) => [c.x + ox * out + sx * w, c.z + oz * out + sz * w];
  // Tall dark rocks at the mouth make the cove feel hidden.
  for (const [out, w, s, top] of [[44, 46, 4.5, 6], [52, 38, 3.2, 8.5], [40, 57, 2.6, 3.5], [50, -56, 3.4, 4.5], [56, -48, 2.2, 7]]) {
    const [x, z] = at(out, w);
    if (H(x, z) < 0) seaRock(kit, H, x, z, s, top); else rock(kit, H, x, z, s, 0x5a5650, top / s, 0.2);
    kit.block(x, z, s * 0.85, true);
  }
  // Driftwood and shells on the sand.
  const [lx, lz] = at(-6, 8);
  kit.add(cyl(0.22, 0.3, 4.2, 7), 0xa89a84, lx, H(lx, lz) + 0.15, lz, 0.9, 0, Math.PI / 2 - 0.05);
  kit.add(cyl(0.08, 0.12, 1.4, 5), 0xa89a84, lx + 1.2, H(lx, lz) + 0.4, lz - 0.6, 0.2, 0.6, 0.9);
  for (let k = 0; k < 16; k++) {
    const [x, z] = at(-12 + kit.rand() * 14, -16 + kit.rand() * 32);
    const pink = kit.rand() < 0.5;
    kit.add(new THREE.ConeGeometry(0.09, 0.16, 6), pink ? 0xf2b8b0 : 0xf4ede0, x, H(x, z) + 0.04, z, kit.rand() * TAU, Math.PI / 2 - 0.3, 0);
  }
}

// ---- Le Bord du cratère ----------------------------------------------------------------------------------
/** Headings (radians from the volcano) kept free of rim crags: the viewpoint and each flow's mouth. */
export function cragGaps(volcano, look, flows) {
  const gaps = [{ a: Math.atan2(look.z - volcano.z, look.x - volcano.x), w: 0.36 }];
  for (const f of flows) gaps.push({ a: f.a, w: (f.w0 + 3) / volcano.craterRadius });
  return gaps;
}
const inGap = (a, gaps) => gaps.some((g) => Math.abs(Math.atan2(Math.sin(a - g.a), Math.cos(a - g.a))) < g.w);

/**
 * The crater rim: jagged spires of dark lava and rust, a cairn at the viewpoint, sulphur
 * crystals around the fumaroles, and the smoke plume over the lava lake.
 * Returns the crags [{x, z, r, h}] (the tall ones block the way).
 */
export function buildCratere(kit, H, look, volcano, lavaY, lavaR, opts = {}) {
  const { flows = [], fumaroles = [] } = opts;
  const vx = look.x - volcano.x, vz = look.z - volcano.z, l = Math.hypot(vx, vz), ox = vx / l, oz = vz / l;
  // Cairn on the rim, a little back from the edge.
  const cx = look.x + ox * 2.5, cz = look.z + oz * 2.5, g = H(cx, cz);
  let y = g - 0.1;
  for (let k = 0; k < 6; k++) {
    const s = 0.75 - k * 0.1, hh = 0.32 - k * 0.02;
    kit.add(boulder(k + 3, 1), k % 2 ? 0x6e625a : 0x5d544e, cx + (kit.rand() - 0.5) * 0.12, y + hh * 0.5, cz + (kit.rand() - 0.5) * 0.12, kit.rand() * TAU, 0, 0, s, hh, s * 0.9);
    y += hh * 0.9;
  }
  kit.block(cx, cz, 0.9);
  for (let k = 0; k < 7; k++) {
    const a = Math.atan2(oz, ox) + (kit.rand() - 0.5) * 1.6, rr = 6 + kit.rand() * 9;
    rock(kit, H, look.x + Math.cos(a) * rr, look.z + Math.sin(a) * rr, 0.5 + kit.rand() * 0.8, 0x5b4038, 0.7, 0.4);
  }
  // Jagged rim: leaning spires and broken teeth of old lava all around, open at the viewpoint
  // and where the flows spill over.
  const gaps = cragGaps(volcano, look, flows), crags = [];
  const R = volcano.craterRadius, cols = [0x3d3536, 0x5a4038, 0x6b4634, 0x4a4241];
  for (let k = 0; k < 46; k++) {
    const a = (k / 46) * TAU + (kit.rand() - 0.5) * 0.05;
    const hgt = 3 + kit.rand() * 6, w = 1.1 + kit.rand() * 1.3, rr = R + (kit.rand() - 0.35) * 4.5;
    if (inGap(a, gaps)) { kit.rand(); kit.rand(); continue; }
    const x = volcano.x + Math.cos(a) * rr, z = volcano.z + Math.sin(a) * rr, base = H(x, z) - 0.8;
    // Lean outward a little, like teeth splayed by old eruptions.
    const lean = 0.12 + kit.rand() * 0.18, yaw = -a + Math.PI / 2;
    kit.add(spire(10 + k), cols[k % 4], x, base + hgt * 0.5, z, yaw, lean, (kit.rand() - 0.5) * 0.2, w, hgt * 0.5, w * 0.8);
    if (hgt > 5) kit.add(boulder(60 + k, 0), cols[(k + 1) % 4], x + Math.cos(a + 1.6) * w, base + hgt * 0.22, z + Math.sin(a + 1.6) * w, yaw, lean * 0.5, 0, w * 0.7, hgt * 0.24, w * 0.6);
    crags.push({ x, z, r: w * 0.85, h: hgt });
    if (hgt > 4) kit.block(x, z, w * 0.85);
  }
  // Smoke rising from the lava: a tall plume, darker at its heart.
  kit.puffs.push({ x: volcano.x, y: lavaY + 1, z: volcano.z, n: 40, life: 22, rise: 170, spread: 22, size: 28, color: [0.6, 0.58, 0.57], alpha: 0.5 });
  kit.puffs.push({ x: volcano.x, y: lavaY + 2, z: volcano.z, n: 16, life: 14, rise: 95, spread: 12, size: 20, color: [0.36, 0.34, 0.34], alpha: 0.45 });
  // Fumaroles on the inner wall: sulphur crystals and pale yellow steam.
  for (const f of fumaroles) {
    const fy = H(f.x, f.z);
    kit.puffs.push({ x: f.x, y: fy + 0.2, z: f.z, n: 7, life: 4.5, rise: 9, spread: 1.4, size: 3.2, color: [0.97, 0.95, 0.8], alpha: 0.32 });
    for (let k = 0; k < 5; k++) {
      const a = kit.rand() * TAU, rr = 0.6 + kit.rand() * 2.2, x = f.x + Math.cos(a) * rr, z = f.z + Math.sin(a) * rr, s = 0.18 + kit.rand() * 0.3;
      kit.add(new THREE.OctahedronGeometry(1, 0), k % 2 ? 0xe8d040 : 0xd9b52a, x, H(x, z) + s * 0.4, z, kit.rand() * TAU, kit.rand() * 0.6, 0, s, s * 1.6, s);
    }
  }
  return crags;
}

// ---- Les Ruines de la jungle -----------------------------------------------------------------------------------
export const RUIN_TIERS = [6, 4.5, 3];
export const RUIN_STEP = 0.45;
const STAIR_HALF = 1.2, STAIR_FRONT = 7.2;

/** Walkable top of the stepped platform and its stairs, or -Infinity off it. */
export function ruinFloor(t, yaw, x, z) {
  const dx = x - t.x, dz = z - t.z;
  if (Math.abs(dx) > 9 || Math.abs(dz) > 9) return -Infinity;
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const lx = c * dx - s * dz, lz = s * dx + c * dz;
  const cheb = Math.max(Math.abs(lx), Math.abs(lz));
  let k = 0;
  for (const half of RUIN_TIERS) if (cheb < half) k++;
  let y = k ? t.level + RUIN_STEP * k : -Infinity;
  if (Math.abs(lx) < STAIR_HALF && lz > 0 && lz < STAIR_FRONT) {
    const run = (STAIR_FRONT - RUIN_TIERS[2]) / 9;
    const n = Math.min(9, Math.ceil((STAIR_FRONT - lz) / run));
    y = Math.max(y, t.level + 0.15 * n);
  }
  return y;
}

export function buildRuines(kit, H, t, yaw) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const W = (lx, lz) => [t.x + c * lx + s * lz, t.z - s * lx + c * lz];
  const stone = 0x8d8f80, dark = 0x6f7365, moss = 0x587a3c;
  RUIN_TIERS.forEach((half, k) => {
    const top = t.level + RUIN_STEP * (k + 1), hgt = RUIN_STEP + 1.2;
    kit.add(box(half * 2, hgt, half * 2), k % 2 ? dark : stone, t.x, top - hgt / 2, t.z, yaw);
    // Moss creeping over the edges.
    for (let m = 0; m < 5; m++) {
      const a = kit.rand() * 4, along = (kit.rand() - 0.5) * half * 1.6;
      const [lx, lz] = a < 1 ? [along, half] : a < 2 ? [along, -half] : a < 3 ? [half, along] : [-half, along];
      const [x, z] = W(lx, lz);
      kit.add(sph(0.8, 8), moss, x, top - 0.05, z, kit.rand() * TAU, 0, 0, 1.1 + kit.rand(), 0.25, 0.8);
    }
  });
  // Stairs on the front (+z local).
  const run = (STAIR_FRONT - RUIN_TIERS[2]) / 9;
  for (let n = 1; n <= 9; n++) {
    const front = STAIR_FRONT - (n - 1) * run, back = RUIN_TIERS[2], top = t.level + 0.15 * n, hgt = 0.15 * n + 1.0;
    const [x, z] = W(0, (front + back) / 2);
    kit.add(box(STAIR_HALF * 2, hgt, front - back), n % 2 ? stone : dark, x, top - hgt / 2, z, yaw);
  }
  // Pillars: four around the top tier, two flanking the stairs; some broken.
  const pillars = [[-3.8, -3.8, 3.4], [3.8, -3.8, 1.6], [-3.8, 3.8, 3.4], [3.8, 3.8, 2.3], [-2.5, 6.6, 3.0], [2.5, 6.6, 1.2]];
  for (const [lx, lz, h] of pillars) {
    const [x, z] = W(lx, lz), base = Math.max(H(x, z), ruinFloor(t, yaw, x, z));
    kit.add(cyl(0.42, 0.48, h, 10), stone, x, base + h / 2, z);
    kit.add(box(1.15, 0.3, 1.15), dark, x, base + 0.15, z, yaw);
    if (h > 3) {
      kit.add(box(1.2, 0.35, 1.2), dark, x, base + h + 0.17, z, yaw);
      // A vine hanging from the capital.
      const v = new THREE.CatmullRomCurve3([new THREE.Vector3(0.6, 0, 0), new THREE.Vector3(0.55, -h * 0.4, 0.2), new THREE.Vector3(0.5, -h * 0.85, -0.1)]);
      kit.add(new THREE.TubeGeometry(v, 8, 0.06, 5), 0x3f6a2a, x, base + h + 0.1, z, kit.rand() * TAU);
      kit.add(sph(0.35, 8), moss, x, base + h + 0.4, z, 0, 0, 0, 1.6, 0.4, 1.6);
    } else {
      kit.add(cyl(0.38, 0.42, 0.5, 7), stone, x + 0.2, base + h + 0.1, z, 0, 0.5, 0.3);
    }
    kit.block(x, z, 0.6);
  }
  // A fallen pillar in the undergrowth, broken in two.
  const [fx, fz] = W(8.6, -2.5), fy = H(fx, fz);
  kit.add(cyl(0.42, 0.42, 2.6, 10), stone, fx, fy + 0.3, fz, yaw + 0.3, 0, Math.PI / 2);
  const [gx, gz] = W(9.2, 0.6);
  kit.add(cyl(0.42, 0.42, 1.8, 10), dark, gx, H(gx, gz) + 0.3, gz, yaw + 0.8, 0, Math.PI / 2 - 0.1);
  kit.block(fx, fz, 1.1, false, 0.8); kit.block(gx, gz, 0.8, false, 0.75);
  // The altar on top.
  const top = t.level + RUIN_STEP * 3;
  kit.add(box(1.6, 0.9, 1.0), dark, t.x, top + 0.45, t.z, yaw);
  kit.add(box(1.9, 0.18, 1.25), stone, t.x, top + 0.98, t.z, yaw);
  kit.add(sph(0.22, 10), 0xd9b34a, t.x, top + 1.25, t.z);
  kit.block(t.x, t.z, 0.9);
}

// ---- Le Baobab géant --------------------------------------------------------------------------------------
export function buildBaobab(kit, H, b, trunk) {
  // Buttress roots: leave the trunk a metre up and dive into the ground, thick to thin.
  const g0 = H(b.x, b.z);
  for (let k = 0; k < 8; k++) {
    const a = k * (TAU / 8) + kit.rand() * 0.35, len = 2.5 + kit.rand() * 2.5;
    const pts = [];
    for (let i = 0; i <= 5; i++) {
      const u = i / 5, r = trunk * 0.8 + len * u;
      const x = b.x + Math.cos(a + u * 0.15) * r, z = b.z + Math.sin(a + u * 0.15) * r;
      pts.push(new THREE.Vector3(x, Math.max(H(x, z), g0 - 1) + 1.3 * (1 - u) ** 1.6 - 0.15 * u, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.TubeGeometry(curve, 10, 1, 6);
    // Taper each ring around its own centre on the curve.
    const p = tube.attributes.position, c = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      const u = Math.floor(i / 7) / 10;
      curve.getPointAt(u, c);
      const f = 0.75 * (1 - u) + 0.12;
      p.setXYZ(i, c.x + (p.getX(i) - c.x) * f, c.y + (p.getY(i) - c.y) * f * 1.3, c.z + (p.getZ(i) - c.z) * f);
    }
    tube.computeVertexNormals();
    kit.add(tube, 0x8f7a6c, 0, 0, 0);
  }
  // A ring of flat stones to sit on, and fallen fruit.
  for (let k = 0; k < 8; k++) {
    const a = k * (TAU / 8) + 0.3, r = trunk + 6.5, x = b.x + Math.cos(a) * r, z = b.z + Math.sin(a) * r;
    kit.add(boulder(k, 1), 0x9a9182, x, H(x, z) + 0.1, z, a, 0, 0, 0.75, 0.32, 0.6);
  }
  for (let k = 0; k < 12; k++) {
    const a = kit.rand() * TAU, r = trunk + 0.8 + kit.rand() * 5, x = b.x + Math.cos(a) * r, z = b.z + Math.sin(a) * r;
    kit.add(sph(0.16, 7), 0x8a8f5a, x, H(x, z) + 0.12, z, a, 0, 0, 1, 0.8, 1.6);
  }
}

// ---- L'Épave --------------------------------------------------------------------------------------------
export function buildEpave(kit, H, e) {
  const l = Math.hypot(e.x, e.z), ox = e.x / l, oz = e.z / l;
  const cx = e.x + ox * 3, cz = e.z + oz * 3, yaw = Math.atan2(ox, oz) + 1.1, roll = 0.38;
  const ax = Math.sin(yaw), az = Math.cos(yaw);
  const y = Math.max(H(cx, cz), -0.4) + 1.3;
  const hull = new THREE.SphereGeometry(1, 20, 10, 0, TAU, Math.PI / 2, Math.PI / 2);
  kit.add(hull, 0x6b4a33, cx, y, cz, yaw, 0.04, roll, 2.5, 2.3, 7.6, true);
  kit.add(ring(1, 0.05, 40).rotateX(Math.PI / 2), 0x4f3624, cx, y, cz, yaw, 0.04, roll, 2.5, 1, 7.6);
  // What is left of the stern deck.
  kit.add(box(3.6, 0.14, 3.2), 0x7a5a3e, cx - ax * 4.6, y - 0.1, cz - az * 4.6, yaw, 0.04, roll);
  kit.add(box(0.9, 0.9, 0.7), 0x5a3d28, cx - ax * 5.2, y + 0.4, cz - az * 5.2, yaw, 0.04, roll);
  // Ribs where the planks are gone, near the bow.
  for (let k = 0; k < 4; k++) {
    const f = 3.2 + k * 0.9, rx = cx + ax * f, rz = cz + az * f;
    const w = 2.5 * Math.sqrt(Math.max(0.05, 1 - (f / 7.6) ** 2));
    kit.add(ring(w, 0.09, 12, Math.PI), 0x5a3d28, rx, y + 0.1, rz, yaw, 0, Math.PI + roll, 0.97, 0.9, 1);
  }
  // Broken mast and the rag of its sail.
  const mx = cx - ax * 1.0 + Math.cos(yaw) * 0.6, mz = cz - az * 1.0 - Math.sin(yaw) * 0.6;
  kit.add(cyl(0.16, 0.22, 5.2, 8), 0x5e4330, mx, y + 2.0, mz, yaw, 0, roll - 0.15);
  kit.add(cyl(0.09, 0.09, 3.2, 6), 0x5e4330, mx - Math.cos(yaw) * 0.55, y + 3.9, mz + Math.sin(yaw) * 0.55, yaw, Math.PI / 2, roll - 0.15);
  const rag = new THREE.Shape([new THREE.Vector2(-1.5, 0), new THREE.Vector2(1.5, 0), new THREE.Vector2(1.1, -1.2), new THREE.Vector2(0.4, -0.8),
    new THREE.Vector2(0.1, -2.1), new THREE.Vector2(-0.5, -1.4), new THREE.Vector2(-1.3, -1.9)]);
  const sail = new THREE.ShapeGeometry(rag), sp = sail.attributes.position;
  for (let i = 0; i < sp.count; i++) sp.setZ(i, 0.3 * Math.sin(sp.getX(i) * 1.8) - 0.15 * sp.getY(i));
  sail.computeVertexNormals();
  kit.add(sail, 0xeee3c8, mx - Math.cos(yaw) * 0.55, y + 3.85, mz + Math.sin(yaw) * 0.55, yaw - Math.PI / 2, 0.05, 0, 1, 1, 1, true);
  // Barrels and a crate washed up on the sand.
  for (const [f, side, lying] of [[-6, 4.5, 1], [-2, 5.5, 0], [3, -4.6, 1], [-9, 1.5, 0]]) {
    const bx = cx + ax * f + Math.cos(yaw) * side, bz = cz + az * f - Math.sin(yaw) * side, by = H(bx, bz);
    kit.add(cyl(0.42, 0.42, 1.1, 10), 0x7a5536, bx, by + (lying ? 0.38 : 0.5), bz, kit.rand() * TAU, 0, lying ? Math.PI / 2 : 0);
    kit.add(cyl(0.45, 0.45, 0.08, 10), 0x3d3a36, bx, by + (lying ? 0.38 : 0.75), bz, 0, 0, lying ? Math.PI / 2 : 0);
    kit.block(bx, bz, 0.6, false, lying ? 0.85 : 1.1);
  }
  const kx = cx + ax * -4 + Math.cos(yaw) * -4, kz = cz + az * -4 - Math.sin(yaw) * -4;
  kit.add(box(1.1, 0.8, 0.9), 0x8f6b45, kx, H(kx, kz) + 0.32, kz, 0.4, 0, 0.12);
  kit.block(kx, kz, 0.7, false, 0.8);
  for (let f = -6; f <= 6; f += 3) kit.block(cx + ax * f, cz + az * f, 2.1 * Math.sqrt(1 - (f / 8) ** 2));
}

// ---- La Pointe aux oiseaux ------------------------------------------------------------------------------
export function buildPointe(kit, H, p) {
  const l = Math.hypot(p.x, p.z), ox = p.x / l, oz = p.z / l, sx = -oz, sz = ox;
  const at = (out, w) => [p.x + ox * out + sx * w, p.z + oz * out + sz * w];
  for (const [out, w, top, r] of [[64, -18, 16, 5], [80, 14, 22, 6], [92, -32, 11, 4]]) {
    const [x, z] = at(out, w), base = H(x, z) - 1;
    const hgt = top - base, seg = Math.ceil(hgt / 4.5);
    for (let k = 0; k < seg; k++) {
      const f = k / seg, rr = r * (1.15 - f * 0.35);
      kit.add(boulder(k + out, 1), k % 2 ? 0x77695d : 0x6a5e54, x + (kit.rand() - 0.5) * 0.5, base + (k + 0.5) * (hgt / seg), z + (kit.rand() - 0.5) * 0.5, kit.rand() * TAU, 0, 0, rr, hgt / seg * 0.95, rr * 0.9);
    }
    kit.add(sph(1, 10), 0xf1efe8, x, top + 0.2, z, 0, 0, 0, r * 0.75, 0.9, r * 0.7);
    kit.block(x, z, r * 0.95, true);
  }
  // A sea arch.
  const [ax, az] = at(72, 42);
  kit.add(new THREE.TorusGeometry(8, 2.6, 7, 18, Math.PI), 0x6f6257, ax, -3, az, Math.atan2(-sz, sx), 0, 0, 1, 1.25, 1);
  kit.block(ax + sx * 8, az + sz * 8, 3, true); kit.block(ax - sx * 8, az - sz * 8, 3, true);
  // Nests with eggs on the cliff top.
  for (let k = 0; k < 6; k++) {
    const [x, z] = at(16 + kit.rand() * 18, (kit.rand() - 0.5) * 30), y = H(x, z);
    if (y < 5) continue;
    kit.add(ring(0.32, 0.12, 12), 0x8a7350, x, y + 0.06, z, 0, Math.PI / 2, 0);
    for (let e = 0; e < 2; e++) kit.add(sph(0.09, 7), 0xf6f2e8, x + (e - 0.5) * 0.14, y + 0.1, z, 0, 0, 0, 1, 0.8, 1.25);
  }
}

// ---- Les Sources chaudes -------------------------------------------------------------------------------
export function buildSources(kit, H, pools) {
  for (const p of pools) {
    kit.add(ring(p.r + 0.2, 0.6, 32), 0xd9c3a0, p.x, p.level - 0.02, p.z, 0, Math.PI / 2, 0, 1, 1, 0.42);
    kit.puffs.push({ x: p.x, y: p.level + 0.2, z: p.z, n: 12, life: 5, rise: 6, spread: p.r * 0.9, size: 3, color: [0.97, 0.97, 0.95], alpha: 0.4 });
    // Sulphur crusts around the basin.
    for (let k = 0; k < 7; k++) {
      const a = kit.rand() * TAU, r = p.r + 1.8 + kit.rand() * 2.5, x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r;
      kit.add(sph(0.6, 8), kit.rand() < 0.5 ? 0xe2c64a : 0xcfa94a, x, H(x, z) + 0.02, z, a, 0, 0, 1 + kit.rand(), 0.12, 0.8);
    }
  }
}
