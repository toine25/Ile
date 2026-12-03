// Procedural plant geometries in the animated-film style. Each builder returns {hi, lo}
// (lo may be null). Attributes: position, normal, color, aSway (0 base → 1 tips), aLeaf (0 wood, 1 leaf).
import * as THREE from 'three';
import { mulberry32 } from './noise.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

/** Accumulates triangles with per-vertex colour, sway and leaf values. */
class Builder {
  constructor() { this.p = []; this.n = []; this.c = []; this.s = []; this.l = []; }
  tri(a, b, c, na, nb, nc, ca, cb, cc, sa, sb, sc, leaf) {
    for (const [v, nn, col, sw] of [[a, na, ca, sa], [b, nb, cb, sb], [c, nc, cc, sc]]) {
      this.p.push(v.x, v.y, v.z); this.n.push(nn.x, nn.y, nn.z); this.c.push(col[0], col[1], col[2]); this.s.push(sw); this.l.push(leaf);
    }
  }
  /** Add an indexed THREE geometry (already transformed) with colour/sway functions of position. */
  geo(g, colFn, swayFn, leaf, normalFn) {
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
      this.tri(vs[0], vs[1], vs[2], ns[0], ns[1], ns[2], cs[0], cs[1], cs[2], ss[0], ss[1], ss[2], leaf);
    }
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aSway', new THREE.Float32BufferAttribute(this.s, 1));
    g.setAttribute('aLeaf', new THREE.Float32BufferAttribute(this.l, 1));
    g.computeBoundingSphere();
    return g;
  }
}

const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const scl = (a, k) => [a[0] * k, a[1] * k, a[2] * k];

/** Tapered tube along a path; colFn(t, ring) gives colour along the length. */
function tube(B, path, r0, r1, seg, colFn, swayFn) {
  const rings = [];
  for (let i = 0; i < path.length; i++) {
    const p = path[i];
    const tng = (i < path.length - 1 ? path[i + 1].clone().sub(p) : p.clone().sub(path[i - 1])).normalize();
    const ref = Math.abs(tng.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0);
    const u = new THREE.Vector3().crossVectors(tng, ref).normalize();
    const w = new THREE.Vector3().crossVectors(tng, u).normalize();
    const t = i / (path.length - 1);
    const r = r0 + (r1 - r0) * t;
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

/** Soft foliage blob: lumpy sphere whose normals point away from its centre (fluffy shading). */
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
    (P) => mix(bottom, top, Math.min(1, Math.max(0, (P.y - center.y) / (r * (opts.sy || 1)) * 0.5 + 0.5))),
    opts.sway || (() => 0.8),
    1,
    (P) => P.sub(center).normalize().lerp(V(0, 1, 0), 0.15).normalize()
  );
}

/** Leaf strip along a curve; width(s) and a V-shaped cross-section, normals facing up. */
function strip(B, pts, width, colFn, swayFn, vfold = 0.25) {
  for (let i = 0; i < pts.length - 1; i++) {
    const s0 = i / (pts.length - 1), s1 = (i + 1) / (pts.length - 1);
    const a = pts[i], b = pts[i + 1];
    const dir = b.clone().sub(a).normalize();
    const side = new THREE.Vector3().crossVectors(dir, V(0, 1, 0));
    if (side.lengthSq() < 1e-4) side.set(1, 0, 0);
    side.normalize();
    const up = new THREE.Vector3().crossVectors(side, dir).normalize();
    const w0 = width(s0), w1 = width(s1);
    const la = a.clone().addScaledVector(side, -w0).addScaledVector(up, -w0 * vfold), ra = a.clone().addScaledVector(side, w0).addScaledVector(up, -w0 * vfold);
    const lb = b.clone().addScaledVector(side, -w1).addScaledVector(up, -w1 * vfold), rb = b.clone().addScaledVector(side, w1).addScaledVector(up, -w1 * vfold);
    const ca = colFn(s0), cb = colFn(s1), cEa = scl(ca, 1.12), cEb = scl(cb, 1.12);
    const sa = swayFn(s0), sb = swayFn(s1);
    const nl = up.clone().addScaledVector(side, -0.35).normalize(), nr = up.clone().addScaledVector(side, 0.35).normalize();
    B.tri(a, la, b, up, nl, up, ca, cEa, cb, sa, sa, sb, 1);
    B.tri(la, lb, b, nl, nl, up, cEa, cEb, cb, sa, sb, sb, 1);
    B.tri(a, b, ra, up, up, nr, ca, cb, cEa, sa, sb, sa, 1);
    B.tri(ra, b, rb, nr, up, nr, cEa, cb, cEb, sa, sb, sb, 1);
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

// ---- Species --------------------------------------------------------------------------

function cocotier(lod) {
  const B = new Builder(), rand = mulberry32(11);
  const H = 8.2, seg = lod ? 7 : 5, n = lod ? 9 : 4;
  const trunk = curve(n, (t) => V(1.1 * t * t, H * t, 0.15 * Math.sin(t * 3)));
  const sway = (P) => Math.pow(Math.max(0, P.y) / H, 1.6);
  tube(B, trunk, 0.24, 0.15, seg, (t, i) => (i % 2 ? [0.56, 0.43, 0.30] : [0.47, 0.35, 0.25]), sway);
  const top = trunk[trunk.length - 1];
  const fronds = lod ? 10 : 6;
  for (let k = 0; k < fronds; k++) {
    const a = (k / fronds) * Math.PI * 2 + rand() * 0.4;
    const pts = frondPath(top, a, 3.9 + rand() * 0.6, 1.3, 3.0 + rand() * 0.8, lod ? 7 : 3);
    strip(B, pts, (s) => 0.62 * Math.sin(Math.PI * Math.min(1, s * 1.15 + 0.05)) + 0.04,
      (s) => mix([0.24, 0.52, 0.18], [0.58, 0.74, 0.27], s), (s) => 1 + s * 0.8, 0.3);
  }
  if (lod) for (let k = 0; k < 3; k++) {
    const a = k * 2.1;
    blob(B, rand, V(top.x + Math.cos(a) * 0.22, top.y - 0.35, top.z + Math.sin(a) * 0.22), 0.17, 1, [0.42, 0.35, 0.16], { sway: () => 1 });
  }
  return B.build();
}

function hibiscus() {
  const B = new Builder(), rand = mulberry32(12);
  for (let k = 0; k < 4; k++) {
    const a = k * 1.7, r = 0.45;
    blob(B, rand, V(Math.cos(a) * r, 0.65 + rand() * 0.3, Math.sin(a) * r), 0.62 + rand() * 0.2, 1, [0.20, 0.48, 0.20], { sway: () => 0.6 });
  }
  for (let k = 0; k < 9; k++) {
    const a = rand() * Math.PI * 2, y = 0.5 + rand() * 0.8, r = 0.75 + rand() * 0.2;
    blob(B, rand, V(Math.cos(a) * r, y, Math.sin(a) * r), 0.12, 0, k % 3 ? [0.95, 0.25, 0.30] : [1.0, 0.55, 0.65], { top: [1, 0.45, 0.5], sway: () => 0.7 });
  }
  return B.build();
}

function acacia(lod) {
  const B = new Builder(), rand = mulberry32(13);
  const wood = (t) => mix([0.30, 0.23, 0.19], [0.40, 0.31, 0.24], t);
  const sway = (P) => Math.max(0, P.y / 5) ** 2 * 0.6;
  tube(B, curve(lod ? 4 : 2, (t) => V(0.25 * Math.sin(t * 2), 2.6 * t, 0)), 0.2, 0.14, lod ? 6 : 4, wood, sway);
  const branches = lod ? 3 : 2;
  for (let k = 0; k < branches; k++) {
    const a = (k / branches) * Math.PI * 2 + 0.4;
    tube(B, curve(lod ? 3 : 1, (t) => V(Math.cos(a) * 1.7 * t, 2.6 + 1.6 * t, Math.sin(a) * 1.7 * t)), 0.12, 0.07, lod ? 5 : 3, wood, sway);
  }
  const col = [0.44, 0.55, 0.22];
  if (lod) {
    blob(B, rand, V(0, 4.75, 0), 2.4, 1, col, { sy: 0.32, sx: 1.25, sz: 1.25, sway: () => 0.7 });
    for (let k = 0; k < 4; k++) {
      const a = k * 1.57 + 0.3;
      blob(B, rand, V(Math.cos(a) * 2.0, 4.45 + rand() * 0.4, Math.sin(a) * 2.0), 1.5, 1, col, { sy: 0.38, sway: () => 0.8 });
    }
  } else blob(B, rand, V(0, 4.6, 0), 3.4, 0, col, { sy: 0.3 });
  return B.build();
}

function baobab(lod) {
  const B = new Builder(), rand = mulberry32(14);
  const prof = [[0, 0], [1.25, 0], [1.4, 0.8], [1.55, 2.6], [1.25, 4.6], [0.92, 6.2], [0.8, 7.3], [0, 7.4]].map(([r, y]) => new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(prof, lod ? 12 : 6);
  B.geo(g, (P) => mix([0.52, 0.45, 0.42], [0.66, 0.58, 0.53], P.y / 7.4), () => 0, 0);
  const n = lod ? 7 : 4;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rand() * 0.5;
    const end = V(Math.cos(a) * 2.4, 9.0 + rand() * 0.8, Math.sin(a) * 2.4);
    tube(B, [V(Math.cos(a) * 0.4, 7.0, Math.sin(a) * 0.4), V(Math.cos(a) * 1.3, 8.2, Math.sin(a) * 1.3), end], 0.28, 0.12, lod ? 5 : 3,
      () => [0.6, 0.53, 0.48], (P) => (P.y - 7) / 3 * 0.3);
    blob(B, rand, end.clone().add(V(0, 0.5, 0)), 1.1, lod ? 1 : 0, [0.42, 0.55, 0.23], { sy: 0.6, sway: () => 0.5 });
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
    const c0 = [0.62, 0.50, 0.22], c1 = mix([0.93, 0.80, 0.42], [0.85, 0.86, 0.45], rand());
    B.tri(base.clone().sub(side), base.clone().add(side), tip, n, n, n, c0, c0, c1, 0, 0, 1, 1);
  }
  return B.build();
}

function fromager(lod) {
  const B = new Builder(), rand = mulberry32(16);
  const H = 15;
  const wood = (t) => mix([0.44, 0.40, 0.34], [0.55, 0.50, 0.42], t);
  const sway = (P) => Math.max(0, P.y / 22) ** 2 * 0.5;
  tube(B, curve(lod ? 5 : 2, (t) => V(0.3 * Math.sin(t * 2.5), H * t, 0)), 0.75, 0.42, lod ? 8 : 5, wood, sway);
  if (lod) for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2;
    const o = V(Math.cos(a) * 2.2, 0, Math.sin(a) * 2.2), top = V(Math.cos(a) * 0.5, 3.2, Math.sin(a) * 0.5), in0 = V(Math.cos(a) * 0.5, 0, Math.sin(a) * 0.5);
    const n = V(-Math.sin(a), 0, Math.cos(a));
    const c = [0.48, 0.43, 0.36];
    B.tri(in0, o, top, n, n, n, c, c, c, 0, 0, 0, 0);
  }
  for (let k = 0; k < (lod ? 4 : 2); k++) {
    const a = k * 1.6 + 0.3;
    tube(B, [V(0, H - 3, 0), V(Math.cos(a) * 2.5, H + 0.5, Math.sin(a) * 2.5), V(Math.cos(a) * 4.2, H + 2, Math.sin(a) * 4.2)], 0.3, 0.14, lod ? 5 : 3, wood, sway);
  }
  const col = [0.15, 0.42, 0.18];
  if (lod) {
    blob(B, rand, V(0, H + 2.5, 0), 4.6, 1, col, { sy: 0.6, top: [0.32, 0.6, 0.25] });
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + 0.2;
      blob(B, rand, V(Math.cos(a) * 4.6, H + 0.2 + rand() * 1.5, Math.sin(a) * 4.6), 3.2 + rand() * 0.6, 1, col, { sy: 0.65, top: [0.3, 0.58, 0.24] });
    }
  } else {
    blob(B, rand, V(0, H + 1.8, 0), 6.6, 1, col, { sy: 0.6, top: [0.3, 0.58, 0.24] });
  }
  return B.build();
}

function bananier(lod) {
  const B = new Builder(), rand = mulberry32(17);
  const stems = lod ? 3 : 1;
  for (let k = 0; k < stems; k++) {
    const a = k * 2.1, o = V(Math.cos(a) * 0.35 * (k ? 1 : 0), 0, Math.sin(a) * 0.35 * (k ? 1 : 0));
    const h = 2.4 - k * 0.4;
    tube(B, [o, o.clone().add(V(0, h, 0))], 0.15, 0.11, lod ? 6 : 4, (t) => mix([0.38, 0.45, 0.22], [0.45, 0.55, 0.25], t), (P) => P.y / 3 * 0.4);
    const leaves = lod ? 5 : 3;
    for (let j = 0; j < leaves; j++) {
      const la = (j / leaves) * Math.PI * 2 + rand() + k;
      const top = o.clone().add(V(0, h, 0));
      strip(B, frondPath(top, la, 2.4, 1.3, 2.0, lod ? 5 : 2), (s) => 0.42 * Math.sin(Math.PI * Math.min(1, 0.1 + s)) + 0.05,
        (s) => mix([0.30, 0.62, 0.20], [0.52, 0.78, 0.30], s), (s) => 0.6 + s, 0.12);
    }
  }
  return B.build();
}

function fougere(lod) {
  const B = new Builder(), rand = mulberry32(18);
  const H = 2.9;
  tube(B, curve(lod ? 3 : 1, (t) => V(0.15 * t, H * t, 0)), 0.16, 0.13, lod ? 6 : 4, () => [0.30, 0.22, 0.16], (P) => P.y / H * 0.3);
  const top = V(0.15, H, 0);
  const n = lod ? 11 : 5;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rand() * 0.3;
    strip(B, frondPath(top, a, 2.3, 1.0, 1.9, lod ? 6 : 2), (s) => 0.34 * Math.sin(Math.PI * Math.min(1, s * 1.05 + 0.06)),
      (s) => mix([0.20, 0.46, 0.17], [0.42, 0.66, 0.25], s), (s) => 0.6 + s, 0.05);
  }
  return B.build();
}

function heliconia() {
  const B = new Builder(), rand = mulberry32(19);
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + rand() * 0.4;
    const pts = curve(4, (s) => V(Math.cos(a) * 0.5 * s, 1.6 * s, Math.sin(a) * 0.5 * s));
    strip(B, pts, (s) => 0.24 * Math.sin(Math.PI * Math.min(1, 0.15 + s * 0.9)), (s) => mix([0.18, 0.45, 0.18], [0.36, 0.62, 0.24], s), (s) => s, 0.1);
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
  tube(B, [V(0, 0, 0), V(0, 10.5, 0)], 0.26, 0.08, lod ? 6 : 4, () => [0.36, 0.25, 0.18], (P) => (P.y / 11) ** 2 * 0.4);
  const tiers = lod ? [[2.6, 3.4, 2.4], [2.1, 3.0, 4.6], [1.6, 2.6, 6.6], [1.0, 2.2, 8.4]] : [[2.5, 5.0, 2.6], [1.5, 4.0, 6.2]];
  for (const [r, h, y] of tiers) {
    const g = new THREE.ConeGeometry(r, h, lod ? 9 : 6, 1, true);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) if (pos.getY(i) < 0) pos.setY(i, pos.getY(i) - rand() * 0.35);
    g.translate(0, y + h / 2, 0);
    g.computeVertexNormals();
    B.geo(g, (P) => mix([0.10, 0.28, 0.21], [0.24, 0.46, 0.31], Math.min(1, (P.y - y) / h + 0.15)), (P) => (P.y / 11) ** 1.5 * 0.7, 1,
      (P, N) => N.lerp(V(0, 1, 0), 0.25).normalize());
  }
  return B.build();
}

function feuillu(lod) {
  const B = new Builder(), rand = mulberry32(21);
  const wood = () => [0.38, 0.29, 0.22];
  const sway = (P) => Math.max(0, P.y / 9) ** 2 * 0.6;
  tube(B, curve(lod ? 3 : 1, (t) => V(0.2 * Math.sin(t * 2), 4.6 * t, 0)), 0.3, 0.2, lod ? 6 : 4, wood, sway);
  const col = [0.26, 0.50, 0.21];
  if (lod) {
    for (let k = 0; k < 2; k++) {
      const a = k * 3.0 + 0.5;
      tube(B, [V(0, 3.6, 0), V(Math.cos(a) * 1.6, 5.6, Math.sin(a) * 1.6)], 0.14, 0.08, 4, wood, sway);
    }
    blob(B, rand, V(0, 7.2, 0), 2.6, 1, col, { sy: 0.85, top: [0.42, 0.64, 0.27] });
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + 0.6;
      blob(B, rand, V(Math.cos(a) * 1.9, 5.9 + rand() * 0.9, Math.sin(a) * 1.9), 1.8 + rand() * 0.4, 1, col, { sy: 0.8, top: [0.42, 0.64, 0.27] });
    }
  } else blob(B, rand, V(0, 6.4, 0), 3.7, 1, col, { sy: 0.8, top: [0.42, 0.64, 0.27] });
  return B.build();
}

function arbremort(lod) {
  const B = new Builder(), rand = mulberry32(22);
  const wood = (t) => mix([0.33, 0.30, 0.29], [0.52, 0.49, 0.46], t);
  tube(B, curve(lod ? 4 : 2, (t) => V(0.5 * Math.sin(t * 2.2), 4.2 * t, 0.3 * Math.sin(t * 3))), 0.22, 0.09, lod ? 5 : 4, wood, () => 0);
  if (lod) for (let k = 0; k < 4; k++) {
    const a = k * 1.7 + rand();
    const y = 2.4 + k * 0.5;
    tube(B, [V(0.4, y, 0), V(Math.cos(a) * 1.2, y + 0.9, Math.sin(a) * 1.2), V(Math.cos(a) * 1.9, y + 1.0 + rand(), Math.sin(a) * 1.9)], 0.09, 0.03, 4, wood, () => 0);
  }
  return B.build();
}

function rocher(lod) {
  const B = new Builder(), rand = mulberry32(23);
  const g = new THREE.IcosahedronGeometry(1, lod ? 1 : 0);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const k = 1 + 0.22 * Math.sin(x * 4.1 + 1) * Math.cos(z * 3.7) + 0.1 * Math.sin(y * 5.3);
    pos.setXYZ(i, x * k * 1.3, Math.max(-0.3, y * k * 0.7) + 0.25, z * k);
  }
  g.computeVertexNormals();
  void rand;
  B.geo(g, (P) => mix([0.44, 0.42, 0.39], [0.66, 0.63, 0.58], Math.min(1, P.y * 0.8 + 0.3)), () => 0, 0);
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
