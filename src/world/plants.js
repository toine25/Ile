// Procedural plant geometries in the animated-film style. Each builder returns one geometry for
// near (lod = true) or far views. Attributes: position, normal, color, aSway (0 base → 1 tips),
// aLeaf (0 wood, 1 leaf) and aUV, which tells the shader what surface it paints:
//   x < 0 : -1 bark or foliage (by aLeaf), -2 stone;
//   x ≥ 0 : a leaf blade, x = kind + s (s = 0 at the stalk → 1 at the tip), y = −1…1 across the blade.
import * as THREE from 'three';
import { mulberry32 } from './noise.js';

export const BLADE = { none: -1, stone: -2, palm: 0, banana: 2, fern: 4, plain: 6 };
/** Species with leaf blades (their material cuts leaflets out of the blades). */
export const BLADE_TYPES = new Set(['cocotier', 'bananier', 'fougere', 'heliconia']);

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const NONE = [BLADE.none, 0];

/** Accumulates triangles with per-vertex colour, sway, leaf and blade values. */
class Builder {
  constructor() { this.p = []; this.n = []; this.c = []; this.s = []; this.l = []; this.u = []; }
  tri(a, b, c, na, nb, nc, ca, cb, cc, sa, sb, sc, leaf, ua = NONE, ub = ua, uc = ua) {
    for (const [v, nn, col, sw, uv] of [[a, na, ca, sa, ua], [b, nb, cb, sb, ub], [c, nc, cc, sc, uc]]) {
      this.p.push(v.x, v.y, v.z); this.n.push(nn.x, nn.y, nn.z); this.c.push(col[0], col[1], col[2]); this.s.push(sw); this.l.push(leaf);
      this.u.push(uv[0], uv[1]);
    }
  }
  /** Add a THREE geometry (already transformed) with colour/sway functions of position. */
  geo(g, colFn, swayFn, leaf, normalFn, uv = NONE) {
    const gi = g.index ? g : null;
    const pos = g.attributes.position, nor = g.attributes.normal;
    const count = gi ? gi.index.count : pos.count;
    const P = new THREE.Vector3(), N = new THREE.Vector3();
    for (let k = 0; k < count; k += 3) {
      const vs = [], ns = [], cs = [], ss = [];
      for (let j = 0; j < 3; j++) {
        const i = gi ? gi.index.getX(k + j) : k + j;
        P.fromBufferAttribute(pos, i);
        N.fromBufferAttribute(nor, i);
        const nn = normalFn ? normalFn(P.clone(), N.clone()) : N.clone();
        vs.push(P.clone()); ns.push(nn); cs.push(colFn(P)); ss.push(swayFn(P));
      }
      this.tri(vs[0], vs[1], vs[2], ns[0], ns[1], ns[2], cs[0], cs[1], cs[2], ss[0], ss[1], ss[2], leaf, uv);
    }
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aSway', new THREE.Float32BufferAttribute(this.s, 1));
    g.setAttribute('aLeaf', new THREE.Float32BufferAttribute(this.l, 1));
    g.setAttribute('aUV', new THREE.Float32BufferAttribute(this.u, 2));
    g.computeBoundingSphere();
    return g;
  }
}

const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const scl = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const clamp01 = (v) => Math.min(1, Math.max(0, v));

/** Tapered tube along a path; radius r0 → r1 (times rFn(t) if given); colFn(t, ring) gives colour. */
function tube(B, path, r0, r1, seg, colFn, swayFn, rFn) {
  const rings = [];
  for (let i = 0; i < path.length; i++) {
    const p = path[i];
    const tng = (i < path.length - 1 ? path[i + 1].clone().sub(p) : p.clone().sub(path[i - 1])).normalize();
    const ref = Math.abs(tng.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0);
    const u = new THREE.Vector3().crossVectors(tng, ref).normalize();
    const w = new THREE.Vector3().crossVectors(tng, u).normalize();
    const t = i / (path.length - 1);
    const r = (r0 + (r1 - r0) * t) * (rFn ? rFn(t) : 1);
    const ring = [];
    for (let k = 0; k < seg; k++) {
      const a = (k / seg) * Math.PI * 2;
      const n = u.clone().multiplyScalar(Math.cos(a)).add(w.clone().multiplyScalar(Math.sin(a)));
      ring.push({ v: p.clone().add(n.clone().multiplyScalar(r)), n, t });
    }
    rings.push(ring);
  }
  for (let i = 0; i < rings.length - 1; i++) {
    for (let k = 0; k < seg; k++) {
      const a = rings[i][k], b = rings[i][(k + 1) % seg], c = rings[i + 1][k], d = rings[i + 1][(k + 1) % seg];
      const ca = colFn(a.t, i), cc = colFn(c.t, i + 1);
      B.tri(a.v, c.v, b.v, a.n, c.n, b.n, ca, cc, ca, swayFn(a.v), swayFn(c.v), swayFn(b.v), 0);
      B.tri(b.v, c.v, d.v, b.n, c.n, d.n, ca, cc, cc, swayFn(b.v), swayFn(c.v), swayFn(d.v), 0);
    }
  }
}

/** Small round lump (fruit, flower, berry cluster). */
function blob(B, rand, center, r, detail, col, opts = {}) {
  const g = new THREE.IcosahedronGeometry(r, detail);
  const pos = g.attributes.position;
  const seedOff = rand() * 100;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const k = 1 + 0.16 * Math.sin(x * 3.1 + seedOff) * Math.sin(y * 2.7 + seedOff * 0.5) * Math.sin(z * 3.3 + seedOff * 1.3);
    pos.setXYZ(i, x * k * (opts.sx || 1), y * k * (opts.sy || 1), z * k * (opts.sz || 1));
  }
  g.translate(center.x, center.y, center.z);
  g.computeVertexNormals();
  const top = opts.top || scl(col, 1.3), bottom = opts.bottom || scl(col, 0.62);
  B.geo(
    g,
    (P) => mix(bottom, top, clamp01((P.y - center.y) / (r * (opts.sy || 1)) * 0.5 + 0.5)),
    opts.sway || (() => 0.8),
    1,
    (P) => P.sub(center).normalize().lerp(UP, 0.15).normalize(),
  );
}

// ---- Canopies: a crown of leafy clumps ----------------------------------------------------------
// Each clump is a lumpy ball whose normals lean toward the crown's own roundness, so the crown lights
// as one soft volume with bumps; small leaf tufts poke out of the clumps to break the silhouette.

function crownNormal(k, P) {
  const b = P.clone().sub(k.c);
  b.y /= k.sy;
  return b.normalize();
}
function crownColor(k, P) {
  const h = clamp01((P.y - (k.c.y - k.R * k.sy)) / (2 * k.R * k.sy));
  const b = P.clone().sub(k.c); b.y /= k.sy;
  const depth = clamp01(b.length() / k.R);
  return mix(k.bottom, k.top, clamp01(h * 0.7 + depth * 0.45 - 0.12));
}

function clump(B, rand, p, r, detail, k, sq, tufts) {
  const g = new THREE.IcosahedronGeometry(r, detail);
  const pos = g.attributes.position, off = rand() * 100;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) / r, y = pos.getY(i) / r, z = pos.getZ(i) / r;
    const n = 1 + 0.2 * Math.sin(x * 3.1 + off) * Math.sin(y * 2.7 + off * 0.5) * Math.sin(z * 3.3 + off * 1.3);
    pos.setXYZ(i, x * r * n, y * r * n * sq, z * r * n);
  }
  g.translate(p.x, p.y, p.z);
  B.geo(g, (P) => crownColor(k, P), () => k.sway, 1,
    (P) => P.clone().sub(p).normalize().lerp(crownNormal(k, P), 0.45).addScaledVector(UP, 0.12).normalize());
  // Leaf sprays lying almost flat on the clump and slanting out past its edge, like overlapping
  // scales: they soften the silhouette without sticking out as spikes.
  for (let t = 0; t < tufts; t++) {
    const d = V(rand() * 2 - 1, rand() * 1.2 - 0.2, rand() * 2 - 1).normalize();
    const base = p.clone().add(V(d.x * r * 0.86, d.y * r * 0.86 * sq, d.z * r * 0.86));
    const u = new THREE.Vector3().crossVectors(d, Math.abs(d.y) > 0.9 ? V(1, 0, 0) : UP).normalize();
    const w = new THREE.Vector3().crossVectors(d, u).normalize();
    const dir = w.clone().multiplyScalar(rand() < 0.5 ? -1 : 1).addScaledVector(d, 0.45).addScaledVector(UP, -0.2).normalize();
    const len = r * (0.42 + rand() * 0.18), half = r * (0.2 + rand() * 0.08);
    const side = new THREE.Vector3().crossVectors(dir, d).normalize();
    const mid = base.clone().addScaledVector(dir, len * 0.45);
    const tip = base.clone().addScaledVector(dir, len);
    const left = mid.clone().addScaledVector(side, -half), right = mid.clone().addScaledVector(side, half);
    const n = crownNormal(k, base).lerp(d, 0.3).addScaledVector(UP, 0.1).normalize();
    const cb = crownColor(k, base), ct = scl(cb, 1.1);
    B.tri(base, left, tip, n, n, n, cb, cb, ct, k.sway, k.sway, k.sway * 1.15, 1);
    B.tri(base, tip, right, n, n, n, cb, ct, cb, k.sway, k.sway * 1.15, k.sway, 1);
  }
}

/**
 * A crown around c with radius R (squashed to sy vertically): a core plus n clumps on the
 * upper part of the crown's surface (from the top down to lowY, −1…1).
 */
function crown(B, rand, c, R, o) {
  const k = { c, R, sy: o.sy ?? 0.75, top: o.top || scl(o.col, 1.35), bottom: o.bottom || scl(o.col, 0.52), sway: o.sway ?? 0.8 };
  const detail = o.detail ?? 1, n = o.n ?? 9, rc = o.rc ?? R * 0.45, lowY = o.lowY ?? -0.35, csq = o.csq ?? 0.85;
  clump(B, rand, c, R * (o.core ?? 0.74), o.coreDetail ?? detail, k, k.sy, 0);
  const reach = R - rc * 0.55;
  for (let i = 0; i < n; i++) {
    const y = 1 - ((i + 0.5) / n) * (1 - lowY), rr = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996 + rand() * 0.5;
    const p = V(c.x + Math.cos(a) * rr * reach, c.y + y * reach * k.sy, c.z + Math.sin(a) * rr * reach);
    clump(B, rand, p, rc * (0.85 + rand() * 0.3), detail, k, csq, o.tufts ?? 0);
  }
}

/** Leaf blade along a curve; width(s) and a V-shaped cross-section, normals facing up. */
function strip(B, pts, width, colFn, swayFn, vfold = 0.25, kind = BLADE.plain) {
  for (let i = 0; i < pts.length - 1; i++) {
    const s0 = i / (pts.length - 1), s1 = (i + 1) / (pts.length - 1);
    const a = pts[i], b = pts[i + 1];
    const dir = b.clone().sub(a).normalize();
    const side = new THREE.Vector3().crossVectors(dir, UP);
    if (side.lengthSq() < 1e-4) side.set(1, 0, 0);
    side.normalize();
    const up = new THREE.Vector3().crossVectors(side, dir).normalize();
    const w0 = width(s0), w1 = width(s1);
    const la = a.clone().addScaledVector(side, -w0).addScaledVector(up, -w0 * vfold), ra = a.clone().addScaledVector(side, w0).addScaledVector(up, -w0 * vfold);
    const lb = b.clone().addScaledVector(side, -w1).addScaledVector(up, -w1 * vfold), rb = b.clone().addScaledVector(side, w1).addScaledVector(up, -w1 * vfold);
    const ca = colFn(s0), cb = colFn(s1), cEa = scl(ca, 1.12), cEb = scl(cb, 1.12);
    const sa = swayFn(s0), sb = swayFn(s1);
    const nl = up.clone().addScaledVector(side, -0.35).normalize(), nr = up.clone().addScaledVector(side, 0.35).normalize();
    const ua = [kind + s0, 0], ub = [kind + s1, 0], uLa = [kind + s0, -1], uLb = [kind + s1, -1], uRa = [kind + s0, 1], uRb = [kind + s1, 1];
    B.tri(a, la, b, up, nl, up, ca, cEa, cb, sa, sa, sb, 1, ua, uLa, ub);
    B.tri(la, lb, b, nl, nl, up, cEa, cEb, cb, sa, sb, sb, 1, uLa, uLb, ub);
    B.tri(a, b, ra, up, up, nr, ca, cb, cEa, sa, sb, sa, 1, ua, ub, uRa);
    B.tri(ra, b, rb, nr, up, nr, cEa, cb, cEb, sa, sb, sb, 1, uRa, ub, uRb);
  }
}

/** Arching frond path from origin in direction angle a. */
function frondPath(o, a, len, rise, droop, n) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const s = i / n;
    pts.push(V(o.x + Math.cos(a) * len * s, o.y + rise * s - droop * s * s, o.z + Math.sin(a) * len * s));
  }
  return pts;
}

const curve = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));

/** Buttress fins around a trunk base: thin wedges from the trunk out onto the ground. */
function buttresses(B, n, rIn, rOut, h, thick, col, rot = 0) {
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rot;
    const dir = V(Math.cos(a), 0, Math.sin(a)), side = V(-Math.sin(a), 0, Math.cos(a));
    const inB = dir.clone().multiplyScalar(rIn * 0.8), out = dir.clone().multiplyScalar(rOut).setY(-0.1), top = dir.clone().multiplyScalar(rIn * 0.85).setY(h);
    const mid = inB.clone().lerp(out, 0.45).setY(h * 0.28);
    const L = (v) => v.clone().addScaledVector(side, -thick), R = (v) => v.clone().addScaledVector(side, thick);
    const nl = side.clone().negate(), nr = side, c2 = scl(col, 1.1);
    // Two faces, each a fan (inB, out, mid, top), then the outer edge.
    for (const [S, nn, flip] of [[L, nl, false], [R, nr, true]]) {
      const q = [S(inB), S(out), S(mid), S(top)];
      const t1 = flip ? [q[0], q[2], q[1]] : [q[0], q[1], q[2]], t2 = flip ? [q[0], q[3], q[2]] : [q[0], q[2], q[3]];
      B.tri(t1[0], t1[1], t1[2], nn, nn, nn, col, col, c2, 0, 0, 0, 0);
      B.tri(t2[0], t2[1], t2[2], nn, nn, nn, col, c2, c2, 0, 0, 0, 0);
    }
    const edgeN = dir.clone().add(V(0, 0.6, 0)).normalize();
    B.tri(L(out), R(out), L(mid), edgeN, edgeN, edgeN, col, col, c2, 0, 0, 0, 0);
    B.tri(R(out), R(mid), L(mid), edgeN, edgeN, edgeN, col, c2, c2, 0, 0, 0, 0);
    B.tri(L(mid), R(mid), L(top), edgeN, edgeN, edgeN, c2, c2, c2, 0, 0, 0, 0);
    B.tri(R(mid), R(top), L(top), edgeN, edgeN, edgeN, c2, c2, c2, 0, 0, 0, 0);
  }
}

// ---- Species --------------------------------------------------------------------------

function cocotier(lod) {
  const B = new Builder(), rand = mulberry32(11);
  const H = 8.2, seg = lod ? 8 : 5, n = lod ? 14 : 4;
  const trunk = curve(n, (t) => V(1.1 * t * t, H * t, 0.15 * Math.sin(t * 3)));
  const sway = (P) => Math.pow(Math.max(0, P.y) / H, 1.6);
  // Ringed trunk: each ring a little bulge, darker in the grooves, a wider foot.
  tube(B, trunk, 0.26, 0.15, seg, (t, i) => (i % 2 ? [0.6, 0.47, 0.33] : [0.45, 0.34, 0.25]), sway,
    (t) => (1 + 0.6 * Math.max(0, 0.12 - t) * 8 * 0.12) * (lod ? (t * n) % 1 < 0.5 ? 1.06 : 0.97 : 1));
  const top = trunk[trunk.length - 1];
  const fronds = lod ? 12 : 6;
  const kind = lod ? BLADE.palm : BLADE.plain;
  for (let k = 0; k < fronds; k++) {
    const a = (k / fronds) * Math.PI * 2 + rand() * 0.4;
    const young = k % 4 === 0;
    const pts = frondPath(top, a, (young ? 3.0 : 4.0) + rand() * 0.6, young ? 2.0 : 1.3, (young ? 1.6 : 3.1) + rand() * 0.8, lod ? 9 : 3);
    strip(B, pts, (s) => 0.78 * Math.sin(Math.PI * Math.min(1, s * 1.1 + 0.05)) + 0.05,
      (s) => mix([0.2, 0.47, 0.16], young ? [0.62, 0.78, 0.3] : [0.52, 0.7, 0.24], s), (s) => 1 + s * 0.8, 0.3, kind);
  }
  if (lod) {
    // Two dry fronds hanging under the crown, and the coconuts.
    for (let k = 0; k < 2; k++) {
      const a = k * 2.6 + 1.0;
      const pts = curve(5, (s) => V(top.x + Math.cos(a) * (0.3 + 1.1 * s), top.y - 0.2 - 2.4 * s * s, top.z + Math.sin(a) * (0.3 + 1.1 * s)));
      strip(B, pts, (s) => 0.5 * Math.sin(Math.PI * Math.min(1, s + 0.1)) + 0.04, (s) => mix([0.55, 0.42, 0.25], [0.72, 0.6, 0.38], s), (s) => 0.8 + s * 0.4, 0.2, BLADE.palm);
    }
    for (let k = 0; k < 4; k++) {
      const a = k * 1.6;
      blob(B, rand, V(top.x + Math.cos(a) * 0.24, top.y - 0.38 - (k % 2) * 0.12, top.z + Math.sin(a) * 0.24), 0.18, 1, k % 3 ? [0.42, 0.35, 0.16] : [0.45, 0.52, 0.2], { sway: () => 1 });
    }
  }
  return B.build();
}

function hibiscus() {
  const B = new Builder(), rand = mulberry32(12);
  crown(B, rand, V(0, 0.85, 0), 0.95, { col: [0.2, 0.48, 0.2], top: [0.36, 0.64, 0.27], sy: 0.8, n: 6, rc: 0.46, tufts: 5, sway: 0.6, lowY: -0.5 });
  for (let k = 0; k < 10; k++) {
    const a = rand() * Math.PI * 2, y = 0.55 + rand() * 0.75, r = 0.85 + rand() * 0.2;
    const c = V(Math.cos(a) * r, y, Math.sin(a) * r);
    const pink = k % 3 === 0;
    // Five petals around a yellow heart.
    for (let p = 0; p < 5; p++) {
      const pa = (p / 5) * Math.PI * 2, d = V(Math.cos(a), 0.4, Math.sin(a)).normalize();
      const u = new THREE.Vector3().crossVectors(d, UP).normalize(), w = new THREE.Vector3().crossVectors(d, u).normalize();
      const dir = u.clone().multiplyScalar(Math.cos(pa)).addScaledVector(w, Math.sin(pa));
      const tip = c.clone().addScaledVector(dir, 0.16).addScaledVector(d, 0.04), l = c.clone().addScaledVector(dir.clone().applyAxisAngle(d, 0.6), 0.1), rr = c.clone().addScaledVector(dir.clone().applyAxisAngle(d, -0.6), 0.1);
      const col = pink ? [1, 0.55, 0.66] : [0.95, 0.22, 0.28];
      B.tri(c, l, tip, d, d, d, scl(col, 0.8), col, col, 0.7, 0.7, 0.7, 1);
      B.tri(c, tip, rr, d, d, d, scl(col, 0.8), col, col, 0.7, 0.7, 0.7, 1);
    }
    blob(B, rand, c.clone().add(V(0, 0.02, 0)), 0.035, 0, [1, 0.85, 0.3], { sway: () => 0.7 });
  }
  return B.build();
}

function acacia(lod) {
  const B = new Builder(), rand = mulberry32(13);
  const wood = (t) => mix([0.3, 0.23, 0.19], [0.42, 0.32, 0.25], t);
  const sway = (P) => Math.max(0, P.y / 5) ** 2 * 0.6;
  tube(B, curve(lod ? 4 : 2, (t) => V(0.25 * Math.sin(t * 2), 2.6 * t, 0)), 0.22, 0.14, lod ? 7 : 4, wood, sway, (t) => 1 + Math.max(0, 0.15 - t) * 3);
  const branches = lod ? 4 : 2;
  for (let k = 0; k < branches; k++) {
    const a = (k / branches) * Math.PI * 2 + 0.4;
    tube(B, curve(lod ? 3 : 1, (t) => V(Math.cos(a) * 2.0 * t, 2.6 + 1.7 * t - 0.3 * t * t, Math.sin(a) * 2.0 * t)), 0.12, 0.06, lod ? 5 : 3, wood, sway);
  }
  const col = [0.42, 0.54, 0.21];
  if (lod) crown(B, rand, V(0, 4.7, 0), 3.3, { col, top: [0.6, 0.68, 0.3], sy: 0.3, n: 10, rc: 1.35, csq: 0.55, lowY: 0.05, tufts: 6, sway: 0.7 });
  else crown(B, rand, V(0, 4.6, 0), 3.3, { col, top: [0.6, 0.68, 0.3], sy: 0.3, n: 4, rc: 1.4, csq: 0.55, lowY: 0.1, detail: 0, coreDetail: 1, sway: 0.7 });
  return B.build();
}

function baobab(lod) {
  const B = new Builder(), rand = mulberry32(14);
  const prof = [[0, 0], [1.3, 0], [1.45, 0.8], [1.58, 2.6], [1.28, 4.6], [0.94, 6.2], [0.8, 7.3], [0, 7.4]].map(([r, y]) => new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(prof, lod ? 14 : 6);
  B.geo(g, (P) => mix([0.5, 0.43, 0.4], [0.68, 0.6, 0.55], P.y / 7.4), () => 0, 0);
  const n = lod ? 6 : 4;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rand() * 0.5;
    const end = V(Math.cos(a) * 2.5, 9.0 + rand() * 0.8, Math.sin(a) * 2.5);
    tube(B, [V(Math.cos(a) * 0.4, 7.0, Math.sin(a) * 0.4), V(Math.cos(a) * 1.3, 8.2, Math.sin(a) * 1.3), end], 0.3, 0.12, lod ? 5 : 3,
      () => [0.6, 0.53, 0.48], (P) => (P.y - 7) / 3 * 0.3);
    const c = end.clone().add(V(0, 0.55, 0));
    if (lod) crown(B, rand, c, 1.3, { col: [0.4, 0.54, 0.22], top: [0.56, 0.68, 0.3], sy: 0.6, n: 1, rc: 0.75, tufts: 8, sway: 0.5, core: 0.85 });
    else crown(B, rand, c, 1.3, { col: [0.4, 0.54, 0.22], sy: 0.6, n: 0, core: 0.95, detail: 0, sway: 0.5 });
  }
  return B.build();
}

function herbes() {
  const B = new Builder(), rand = mulberry32(15);
  for (let k = 0; k < 11; k++) {
    const a = rand() * Math.PI * 2, lean = 0.2 + rand() * 0.35, h = 0.9 + rand() * 0.6;
    const base = V(Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12);
    const tip = V(Math.cos(a) * (0.12 + lean), h, Math.sin(a) * (0.12 + lean));
    const side = V(-Math.sin(a), 0, Math.cos(a)).multiplyScalar(0.06);
    const n = V(Math.cos(a), 0.6, Math.sin(a)).normalize();
    const c0 = [0.62, 0.5, 0.22], c1 = mix([0.93, 0.8, 0.42], [0.85, 0.86, 0.45], rand());
    B.tri(base.clone().sub(side), base.clone().add(side), tip, n, n, n, c0, c0, c1, 0, 0, 1, 1);
  }
  return B.build();
}

function fromager(lod) {
  const B = new Builder(), rand = mulberry32(16);
  const H = 15;
  const wood = (t) => mix([0.46, 0.42, 0.36], [0.58, 0.53, 0.45], t);
  const sway = (P) => Math.max(0, P.y / 22) ** 2 * 0.5;
  tube(B, curve(lod ? 5 : 1, (t) => V(0.3 * Math.sin(t * 2.5), H * t, 0)), 0.78, 0.42, lod ? 9 : 5, wood, sway);
  if (lod) buttresses(B, 5, 0.75, 2.6, 3.4, 0.13, [0.5, 0.45, 0.38], 0.3);
  const limbs = lod ? 5 : 3;
  for (let k = 0; k < limbs; k++) {
    const a = (k / limbs) * Math.PI * 2 + 0.3;
    tube(B, [V(0, H - 3, 0), V(Math.cos(a) * 2.4, H + 0.3, Math.sin(a) * 2.4), V(Math.cos(a) * 4.3, H + 1.6, Math.sin(a) * 4.3)], 0.32, 0.14, lod ? 5 : 3, wood, sway);
  }
  const col = [0.14, 0.4, 0.17];
  if (lod) crown(B, rand, V(0, H + 2.4, 0), 6.4, { col, top: [0.34, 0.6, 0.25], sy: 0.5, n: 13, rc: 2.3, lowY: -0.15, tufts: 8, sway: 0.8 });
  else crown(B, rand, V(0, H + 2.2, 0), 6.4, { col, top: [0.32, 0.58, 0.24], sy: 0.5, n: 6, rc: 2.5, lowY: 0, detail: 0, coreDetail: 1 });
  return B.build();
}

function bananier(lod) {
  const B = new Builder(), rand = mulberry32(17);
  const stems = lod ? 3 : 1;
  for (let k = 0; k < stems; k++) {
    const a = k * 2.1, o = V(Math.cos(a) * 0.38 * (k ? 1 : 0), 0, Math.sin(a) * 0.38 * (k ? 1 : 0));
    const h = 2.4 - k * 0.4;
    tube(B, [o, o.clone().add(V(0.05, h * 0.5, 0)), o.clone().add(V(0, h, 0))], 0.17, 0.11, lod ? 7 : 4,
      (t) => mix([0.36, 0.44, 0.21], [0.47, 0.57, 0.26], t), (P) => P.y / 3 * 0.4);
    const leaves = lod ? 6 : 3;
    const top = o.clone().add(V(0, h, 0));
    for (let j = 0; j < leaves; j++) {
      const la = (j / leaves) * Math.PI * 2 + rand() + k;
      const old = lod && j === leaves - 1;
      const pts = old ? curve(5, (s) => V(top.x + Math.cos(la) * (0.2 + 1.4 * s), top.y - 0.1 - 1.1 * s * s, top.z + Math.sin(la) * (0.2 + 1.4 * s)))
        : frondPath(top, la, 2.4 + rand() * 0.4, 1.4, 1.9, lod ? 7 : 2);
      strip(B, pts, (s) => 0.5 * Math.sin(Math.PI * Math.min(1, 0.08 + s * 0.95)) + 0.05,
        old ? (s) => mix([0.55, 0.5, 0.24], [0.7, 0.58, 0.3], s) : (s) => mix([0.28, 0.6, 0.19], [0.5, 0.78, 0.3], s), (s) => 0.6 + s, 0.12, BLADE.banana);
    }
    if (lod && k === 0) {
      // A bunch of green bananas and the purple flower below it.
      const bt = top.clone().add(V(0.35, -0.5, 0.1));
      for (let r = 0; r < 3; r++) for (let q = 0; q < 5; q++) {
        const qa = (q / 5) * Math.PI * 2 + r * 0.6;
        blob(B, rand, bt.clone().add(V(Math.cos(qa) * 0.13, -r * 0.16, Math.sin(qa) * 0.13)), 0.07, 0, [0.5, 0.62, 0.22], { sy: 1.9, sway: () => 0.5 });
      }
      blob(B, rand, bt.clone().add(V(0.02, -0.65, 0)), 0.1, 1, [0.55, 0.18, 0.32], { sy: 1.6, sway: () => 0.6 });
    }
  }
  return B.build();
}

function fougere(lod) {
  const B = new Builder(), rand = mulberry32(18);
  const H = 2.9;
  tube(B, curve(lod ? 4 : 1, (t) => V(0.15 * t, H * t, 0)), 0.18, 0.13, lod ? 7 : 4, (t) => mix([0.24, 0.17, 0.12], [0.34, 0.25, 0.17], t), (P) => P.y / H * 0.3,
    (t) => 1 + 0.25 * Math.max(0, 0.2 - t) * 5);
  const top = V(0.15, H, 0);
  const n = lod ? 12 : 5;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rand() * 0.3;
    strip(B, frondPath(top, a, 2.4, 1.0, 1.9, lod ? 8 : 2), (s) => 0.44 * Math.sin(Math.PI * Math.min(1, s * 1.05 + 0.06)),
      (s) => mix([0.18, 0.44, 0.16], [0.44, 0.68, 0.26], s), (s) => 0.6 + s, 0.05, lod ? BLADE.fern : BLADE.plain);
  }
  if (lod) for (let k = 0; k < 3; k++) {
    // Young fronds still curled up like violin heads.
    const a = k * 2.1 + 0.5, b = top.clone().add(V(Math.cos(a) * 0.15, 0.1, Math.sin(a) * 0.15));
    tube(B, curve(6, (s) => b.clone().add(V(Math.cos(a) * 0.35 * Math.sin(s * 3), 0.55 * s + 0.12 * Math.cos(s * 6), Math.sin(a) * 0.35 * Math.sin(s * 3)))), 0.04, 0.03, 4,
      () => [0.42, 0.55, 0.22], () => 0.5);
  }
  return B.build();
}

function heliconia() {
  const B = new Builder(), rand = mulberry32(19);
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + rand() * 0.4;
    const pts = curve(4, (s) => V(Math.cos(a) * 0.5 * s, 1.6 * s, Math.sin(a) * 0.5 * s));
    strip(B, pts, (s) => 0.24 * Math.sin(Math.PI * Math.min(1, 0.15 + s * 0.9)), (s) => mix([0.18, 0.45, 0.18], [0.36, 0.62, 0.24], s), (s) => s, 0.1, BLADE.plain);
  }
  for (let f = 0; f < 2; f++) {
    const fx = f ? 0.25 : -0.2, fz = f ? -0.15 : 0.2;
    for (let j = 0; j < 5; j++) {
      const y = 0.8 + j * 0.16, side = j % 2 ? 1 : -1;
      const g = new THREE.ConeGeometry(0.07, 0.3, 5).rotateZ(side * 1.1).translate(fx + side * 0.12, y, fz);
      B.geo(g, (P) => mix([0.92, 0.18, 0.12], [1.0, 0.8, 0.2], Math.max(0, Math.abs(P.x - fx) - 0.1) * 5), () => 0.8, 1);
    }
  }
  return B.build();
}

function pin(lod) {
  const B = new Builder(), rand = mulberry32(20);
  tube(B, [V(0, 0, 0), V(0, 5, 0), V(0, 10.5, 0)], 0.28, 0.08, lod ? 7 : 4, (t) => mix([0.34, 0.23, 0.17], [0.42, 0.3, 0.21], t), (P) => (P.y / 11) ** 2 * 0.4);
  const tiers = lod ? [[2.7, 2.6, 2.0], [2.35, 2.5, 3.6], [1.95, 2.3, 5.1], [1.5, 2.1, 6.6], [1.05, 1.9, 8.0], [0.6, 1.7, 9.3]] : [[2.5, 5.0, 2.6], [1.5, 4.0, 6.2]];
  const segs = lod ? 12 : 6;
  for (const [r, h, y] of tiers) {
    const g = new THREE.ConeGeometry(r, h, segs, lod ? 2 : 1, true);
    const pos = g.attributes.position;
    // Jagged, drooping rim: every other rim vertex reaches further and lower, like a bough.
    for (let i = 0; i < pos.count; i++) {
      if (pos.getY(i) > -h / 2 + 1e-3) continue;
      const k = Math.round(Math.atan2(pos.getZ(i), pos.getX(i)) / (Math.PI * 2 / segs));
      const out = k % 2 ? 1.18 : 0.9;
      pos.setXYZ(i, pos.getX(i) * out, pos.getY(i) - (k % 2 ? 0.35 : 0) - rand() * 0.15, pos.getZ(i) * out);
    }
    g.translate(0, y + h / 2, 0);
    g.computeVertexNormals();
    B.geo(g, (P) => mix([0.09, 0.27, 0.2], [0.26, 0.48, 0.32], clamp01((P.y - y) / h + 0.1)), (P) => (P.y / 11) ** 1.5 * 0.7, 1,
      (P, N) => N.lerp(UP, 0.25).normalize());
  }
  return B.build();
}

function feuillu(lod) {
  const B = new Builder(), rand = mulberry32(21);
  const wood = (t) => mix([0.34, 0.26, 0.2], [0.44, 0.34, 0.26], t);
  const sway = (P) => Math.max(0, P.y / 9) ** 2 * 0.6;
  tube(B, curve(lod ? 4 : 1, (t) => V(0.2 * Math.sin(t * 2), 4.8 * t, 0)), 0.32, 0.19, lod ? 7 : 4, wood, sway, (t) => 1 + Math.max(0, 0.12 - t) * 4);
  const col = [0.25, 0.49, 0.2], top = [0.46, 0.68, 0.28];
  if (lod) {
    for (let k = 0; k < 4; k++) {
      const a = k * 1.7 + 0.5;
      tube(B, [V(0, 3.4 + k * 0.3, 0), V(Math.cos(a) * 1.0, 4.6 + k * 0.3, Math.sin(a) * 1.0), V(Math.cos(a) * 1.9, 5.7 + k * 0.2, Math.sin(a) * 1.9)], 0.13, 0.06, 4, wood, sway);
    }
    for (let k = 0; k < 4; k++) {
      const a = k * 1.57 + 0.2;
      tube(B, [V(Math.cos(a) * 0.2, 0.3, Math.sin(a) * 0.2), V(Math.cos(a) * 0.7, -0.05, Math.sin(a) * 0.7)], 0.17, 0.05, 4, wood, () => 0);
    }
    crown(B, rand, V(0, 7.0, 0), 3.0, { col, top, sy: 0.82, n: 9, rc: 1.35, tufts: 7, sway: 0.8 });
  } else crown(B, rand, V(0, 6.8, 0), 3.0, { col, top, sy: 0.82, n: 5, rc: 1.5, detail: 0, coreDetail: 0, core: 0.8 });
  return B.build();
}

function arbremort(lod) {
  const B = new Builder(), rand = mulberry32(22);
  const wood = (t) => mix([0.33, 0.3, 0.29], [0.52, 0.49, 0.46], t);
  tube(B, curve(lod ? 4 : 2, (t) => V(0.5 * Math.sin(t * 2.2), 4.2 * t, 0.3 * Math.sin(t * 3))), 0.22, 0.09, lod ? 5 : 4, wood, () => 0);
  if (lod) for (let k = 0; k < 4; k++) {
    const a = k * 1.7 + rand();
    const y = 2.4 + k * 0.5;
    tube(B, [V(0.4, y, 0), V(Math.cos(a) * 1.2, y + 0.9, Math.sin(a) * 1.2), V(Math.cos(a) * 1.9, y + 1.0 + rand(), Math.sin(a) * 1.9)], 0.09, 0.03, 4, wood, () => 0);
  }
  return B.build();
}

function rocher(lod) {
  const B = new Builder();
  const g = new THREE.IcosahedronGeometry(1, lod ? 1 : 0);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const k = 1 + 0.22 * Math.sin(x * 4.1 + 1) * Math.cos(z * 3.7) + 0.1 * Math.sin(y * 5.3);
    pos.setXYZ(i, x * k * 1.3, Math.max(-0.3, y * k * 0.7) + 0.25, z * k);
  }
  g.computeVertexNormals();
  B.geo(g, (P) => mix([0.44, 0.42, 0.39], [0.66, 0.63, 0.58], Math.min(1, P.y * 0.8 + 0.3)), () => 0, 0, null, [BLADE.stone, 0]);
  return B.build();
}

const BUILDERS = { cocotier, hibiscus, acacia, baobab, herbes, fromager, bananier, fougere, heliconia, pin, feuillu, arbremort, rocher };
const NO_LO = new Set(['hibiscus', 'herbes', 'heliconia']);

/** {type: {hi, lo}} for every species. */
export function buildPlantGeometries() {
  const out = {};
  for (const [type, fn] of Object.entries(BUILDERS)) out[type] = { hi: fn(true), lo: NO_LO.has(type) ? null : fn(false) };
  return out;
}

/** Per-type sway amplitude in metres at the tips. */
export const SWAY = { cocotier: 0.35, hibiscus: 0.06, acacia: 0.12, baobab: 0.05, herbes: 0.16, fromager: 0.18, bananier: 0.2, fougere: 0.16, heliconia: 0.1, pin: 0.15, feuillu: 0.16, arbremort: 0, rocher: 0 };
