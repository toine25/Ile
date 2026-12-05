// Procedural plant geometries in the animated-film style. Each builder returns one geometry for
// near (lod = true) or far views, and the near view of the leafy trees also gets a set of leaf cards
// (painted leaf sprays, see leafTextures.js). Attributes: position, normal, color, aSway (0 base →
// 1 tips), aLeaf (0 wood, 1 leaf) and aUV, which tells the shader what surface it paints:
//   x = -1 : canopy foliage (aLeaf 1, painted with a carpet of leaves) or plain wood (aLeaf 0);
//   x = -2 : stone;  x = -3 : smooth surface (palm trunk, stems, fruit, petals);
//   x = -6 : glowing surface (mushroom caps: they light up at night);
//   x in [-5, -4] : bark wrapped around a tube, x = -4 - u (u = 0…1 around), y = along, in tiles;
//   x in [0, 8) : a leaf blade, x = kind + s (s = 0 at the stalk → 1 at the tip), y = −1…1 across;
//   x ≥ 8 : a leaf card, x = CARD + 2 × cell + u, y = v (0 where the spray's twig starts).
import * as THREE from 'three';
import { mulberry32 } from './noise.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CARD_CELLS } from './leafTextures.js';

export const BLADE = { none: -1, stone: -2, smooth: -3, bark: -4, glow: -6, palm: 0, banana: 2, fern: 4, plain: 6 };
/** Species with leaf blades cut into leaflets or torn (their material discards pixels). */
export const BLADE_TYPES = new Set(['cocotier', 'bananier', 'fougere', 'palmier']);
export const CARD = 8;
/** Species whose near view carries leaf cards, and which spray of the atlas they use. */
export const CARD_TYPES = new Map([
  ['feuillu', CARD_CELLS.broad], ['hibiscus', CARD_CELLS.broad], ['acacia', CARD_CELLS.fine],
  ['baobab', CARD_CELLS.fine], ['pin', CARD_CELLS.needle], ['fromager', CARD_CELLS.tropical],
  ['figuier', CARD_CELLS.tropical], ['buisson', CARD_CELLS.broad],
]);
/** Species whose leaves move by themselves (their material bends them around hinges). */
export const HINGED = new Set(['dionee']);

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const NONE = [BLADE.none, 0];
const SMOOTH = [BLADE.smooth, 0];

/** Accumulates triangles with per-vertex colour, sway, leaf and blade values. */
class Builder {
  constructor() { this.p = []; this.n = []; this.c = []; this.s = []; this.l = []; this.u = []; this.hp = null; this.ha = null; this.h = null; }
  /**
   * Triangles added from now on turn around a hinge (pivot, unit axis) by up to `angle` radians
   * when the explorer comes close (see the SNAP shader); hinge(null) stops.
   */
  hinge(pivot, axis, angle) {
    if (!this.hp) { this.hp = new Array(this.p.length).fill(0); this.ha = new Array((this.p.length / 3) * 4).fill(0); }
    this.h = pivot ? [pivot.x, pivot.y, pivot.z, axis.x, axis.y, axis.z, angle] : null;
  }
  tri(a, b, c, na, nb, nc, ca, cb, cc, sa, sb, sc, leaf, ua = NONE, ub = ua, uc = ua) {
    for (const [v, nn, col, sw, uv] of [[a, na, ca, sa, ua], [b, nb, cb, sb, ub], [c, nc, cc, sc, uc]]) {
      this.p.push(v.x, v.y, v.z); this.n.push(nn.x, nn.y, nn.z); this.c.push(col[0], col[1], col[2]); this.s.push(sw); this.l.push(leaf);
      this.u.push(uv[0], uv[1]);
      if (this.hp) {
        const h = this.h || [0, 0, 0, 0, 1, 0, 0];
        this.hp.push(h[0], h[1], h[2]); this.ha.push(h[3], h[4], h[5], h[6]);
      }
    }
  }
  /** Add a THREE geometry (already transformed) with colour/sway functions of position; uv is a pair or fn(i). */
  geo(g, colFn, swayFn, leaf, normalFn, uv = NONE) {
    const gi = g.index ? g : null;
    const pos = g.attributes.position, nor = g.attributes.normal;
    const count = gi ? gi.index.count : pos.count;
    const P = new THREE.Vector3(), N = new THREE.Vector3();
    for (let k = 0; k < count; k += 3) {
      const vs = [], ns = [], cs = [], ss = [], us = [];
      for (let j = 0; j < 3; j++) {
        const i = gi ? gi.index.getX(k + j) : k + j;
        P.fromBufferAttribute(pos, i);
        N.fromBufferAttribute(nor, i);
        const nn = normalFn ? normalFn(P.clone(), N.clone()) : N.clone();
        vs.push(P.clone()); ns.push(nn); cs.push(colFn(P)); ss.push(swayFn(P)); us.push(typeof uv === 'function' ? uv(i) : uv);
      }
      this.tri(vs[0], vs[1], vs[2], ns[0], ns[1], ns[2], cs[0], cs[1], cs[2], ss[0], ss[1], ss[2], leaf, us[0], us[1], us[2]);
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
    if (this.hp) {
      g.setAttribute('aPivot', new THREE.Float32BufferAttribute(this.hp, 3));
      g.setAttribute('aAxis', new THREE.Float32BufferAttribute(this.ha, 4));
    }
    g.computeBoundingSphere();
    return g;
  }
}

const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const scl = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth01 = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// True while the near model (hi) is being built: thick trunks get more sides there.
let NEAR = false;
/** How many sides a tube gets: up close, about one every 13 cm around a thick trunk (at most 14). */
export function tubeSides(r0, seg, near) {
  return near ? Math.min(14, Math.max(seg, Math.ceil(r0 * 48))) : seg;
}

/**
 * Tapered tube along a path; radius r0 → r1 (times rFn(t) if given); colFn(t, ring) gives colour.
 * kind BLADE.bark wraps the bark texture around it (twice around, tiles 1.2 times taller than wide).
 */
function tube(B, path, r0, r1, seg, colFn, swayFn, rFn, kind = BLADE.bark) {
  seg = tubeSides(r0, seg, NEAR);
  const rings = [], along = [0];
  for (let i = 1; i < path.length; i++) along.push(along[i - 1] + path[i].distanceTo(path[i - 1]));
  const tileV = 1 / (1.2 * Math.PI * Math.max(r0, 0.03));
  const uv = (i, k) => (kind === BLADE.bark ? [BLADE.bark - k / seg, along[i] * tileV] : [kind, 0]);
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
      const ua = uv(i, k), ub = uv(i, k + 1), uc = uv(i + 1, k), ud = uv(i + 1, k + 1);
      B.tri(a.v, c.v, b.v, a.n, c.n, b.n, ca, cc, ca, swayFn(a.v), swayFn(c.v), swayFn(b.v), 0, ua, uc, ub);
      B.tri(b.v, c.v, d.v, b.n, c.n, d.n, ca, cc, cc, swayFn(b.v), swayFn(c.v), swayFn(d.v), 0, ub, uc, ud);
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
    SMOOTH,
  );
}

// ---- Canopies: a crown of leafy clumps ----------------------------------------------------------
// Each clump is a lumpy ball whose normals lean toward the crown's own roundness, so the crown lights
// as one soft volume with bumps; leaf cards (painted sprays) root in the clumps and give the edges real leaves.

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

function clump(B, rand, p, r, detail, k, sq, cards, core = false) {
  // With boughs, the leafy ball is only the shaded heart of the clump: smaller and darker, the
  // leaves on the twigs around it make its outline.
  // With boughs only the crown's heart stays a leafy ball, smaller and darker; the leaves on the
  // twigs make everything else.
  const rb = k.boughs ? r * 0.72 : r;
  if (k.boughs && !core) { boughs(B, rand, k, p, r, crownNormal(k, p)); return; }
  const g = new THREE.IcosahedronGeometry(rb, detail);
  const pos = g.attributes.position, off = rand() * 100;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) / rb, y = pos.getY(i) / rb, z = pos.getZ(i) / rb;
    const n = 1 + 0.2 * Math.sin(x * 3.1 + off) * Math.sin(y * 2.7 + off * 0.5) * Math.sin(z * 3.3 + off * 1.3);
    pos.setXYZ(i, x * rb * n, y * rb * n * sq, z * rb * n);
  }
  g.translate(p.x, p.y, p.z);
  const dim = k.boughs ? 0.86 : 1;
  B.geo(g, (P) => scl(crownColor(k, P), dim), () => k.sway, 1,
    (P) => P.clone().sub(p).normalize().lerp(crownNormal(k, P), 0.45).addScaledVector(UP, 0.12).normalize());
  if (!k.C) return;
  const out = crownNormal(k, p);
  if (k.boughs && !core) { boughs(B, rand, k, p, r, out); return; }
  // Leaf sprays rooted just under the clump's outer side, slanting out past it: they give the
  // crown real leaves at its edges.
  for (let t = 0; t < cards; t++) {
    const d = out.clone().multiplyScalar(0.9).add(V(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1)).normalize();
    const base = p.clone().add(V(d.x * rb * 0.8, d.y * rb * 0.8 * sq, d.z * rb * 0.8));
    leafCard(k.C, rand, k, base, crownNormal(k, base).lerp(d, 0.4).normalize(), k.cardSize * (0.8 + rand() * 0.4), k.cardOut);
  }
}

/**
 * A bough from the top of the trunk (k.boughs.from) out to a clump at p, then twigs fanning out of
 * the clump, each carrying leaf sprays along its outer part.
 */
function boughs(B, rand, k, p, r, out) {
  const o = k.boughs, wood = () => o.wood;
  const sw = (P) => k.sway * clamp01(P.distanceTo(o.from) / (k.R * 1.1)) ** 1.5;
  const mid = o.from.clone().lerp(p, 0.55).add(V(0, k.R * 0.12 * k.sy, 0));
  const br = Math.min(0.09, k.R * 0.022);
  tube(B, [o.from, mid, p], br, br * 0.45, 4, wood, sw);
  for (let i = 0; i < o.twigs; i++) {
    const d = out.clone().add(V(rand() * 2 - 1, rand() * 1.4 - 0.5, rand() * 2 - 1).multiplyScalar(0.75)).normalize();
    const L = r * (1.05 + rand() * 0.35);
    const q = p.clone().addScaledVector(d, L);
    tube(B, [p, q], br * 0.4, br * 0.12, 3, wood, sw);
    for (let j = 0; j < o.per; j++) {
      const at = p.clone().lerp(q, 0.3 + (0.7 * (j + rand() * 0.6)) / o.per);
      leafCard(k.C, rand, k, at, crownNormal(k, at).lerp(d, 0.5).normalize(), k.cardSize * o.size * (0.75 + rand() * 0.45), k.cardOut);
    }
  }
}

/** One leaf card: a square spray rooted at base, slanting from the surface normal n by `out`. */
function leafCard(C, rand, k, base, n, size, out) {
  const ref = V(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1);
  const tan = new THREE.Vector3().crossVectors(n, ref).normalize();
  const L = n.clone().multiplyScalar(out).add(tan).addScaledVector(UP, -0.25 * rand()).normalize();
  const side = new THREE.Vector3().crossVectors(L, n).normalize().applyAxisAngle(L, (rand() - 0.5) * 1.2);
  const p0 = base.clone().addScaledVector(side, -size / 2), p1 = base.clone().addScaledVector(side, size / 2);
  const p2 = p1.clone().addScaledVector(L, size), p3 = p0.clone().addScaledVector(L, size);
  const flip = rand() < 0.5, u0 = flip ? 1 : 0, u1 = 1 - u0, x = (u) => CARD + 2 * k.cell + u;
  const nn = (P) => crownNormal(k, P).lerp(n, 0.3).addScaledVector(UP, 0.1).normalize();
  const col = (P, tip) => scl(crownColor(k, P), tip ? 1.08 : 0.92);
  const sw = k.sway, st = k.sway * 1.2;
  C.tri(p0, p1, p2, nn(p0), nn(p1), nn(p2), col(p0), col(p1), col(p2, 1), sw, sw, st, 1, [x(u0), 0], [x(u1), 0], [x(u1), 1]);
  C.tri(p0, p2, p3, nn(p0), nn(p2), nn(p3), col(p0), col(p2, 1), col(p3, 1), sw, st, st, 1, [x(u0), 0], [x(u1), 1], [x(u0), 1]);
}

/**
 * A crown around c with radius R (squashed to sy vertically): a core plus n clumps on the
 * upper part of the crown's surface (from the top down to lowY, −1…1).
 */
function crown(B, rand, c, R, o) {
  const k = { c, R, sy: o.sy ?? 0.75, top: o.top || scl(o.col, 1.35), bottom: o.bottom || scl(o.col, 0.52), sway: o.sway ?? 0.8 };
  if (o.C) Object.assign(k, { C: o.C, cell: o.cell, cardSize: o.cardSize ?? 1.2, cardOut: o.cardOut ?? 0.55 });
  // Near view with boughs: branches from the trunk top (o.from) out to the clumps, twigs and leaves.
  if (o.C && o.twigs) k.boughs = { from: o.from || V(c.x, c.y - R * k.sy * 0.75, c.z), twigs: o.twigs, per: o.per ?? 6, size: o.twigSize ?? 0.8, wood: o.wood || [0.36, 0.28, 0.2] };
  const detail = o.detail ?? 1, n = o.n ?? 9, rc = o.rc ?? R * 0.45, lowY = o.lowY ?? -0.35, csq = o.csq ?? 0.85;
  clump(B, rand, c, R * (o.core ?? 0.74), o.coreDetail ?? detail, k, k.sy, o.coreCards ?? 0, true);
  const reach = R - rc * 0.55;
  for (let i = 0; i < n; i++) {
    const y = 1 - ((i + 0.5) / n) * (1 - lowY), rr = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996 + rand() * 0.5;
    const p = V(c.x + Math.cos(a) * rr * reach, c.y + y * reach * k.sy, c.z + Math.sin(a) * rr * reach);
    clump(B, rand, p, rc * (0.85 + rand() * 0.3), detail, k, csq, o.cards ?? 0);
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
/** Crown options that root `cards` leaf cards per clump into C (near view only). */
const withCards = (C, type, cards, cardSize, cardOut, extra = {}) => (C ? { C, cell: CARD_TYPES.get(type), cards, cardSize, cardOut, ...extra } : {});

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
    (t) => (1 + 0.6 * Math.max(0, 0.12 - t) * 8 * 0.12) * (lod ? (t * n) % 1 < 0.5 ? 1.06 : 0.97 : 1), BLADE.smooth);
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

function hibiscus(lod, C) {
  const B = new Builder(), rand = mulberry32(12);
  crown(B, rand, V(0, 0.85, 0), 0.95, { col: [0.2, 0.48, 0.2], top: [0.36, 0.64, 0.27], sy: 0.8, n: 6, rc: 0.46, sway: 0.6, lowY: -0.5, ...withCards(C, 'hibiscus', 3, 0.55, 0.5) });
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
      B.tri(c, l, tip, d, d, d, scl(col, 0.8), col, col, 0.7, 0.7, 0.7, 1, SMOOTH);
      B.tri(c, tip, rr, d, d, d, scl(col, 0.8), col, col, 0.7, 0.7, 0.7, 1, SMOOTH);
    }
    blob(B, rand, c.clone().add(V(0, 0.02, 0)), 0.035, 0, [1, 0.85, 0.3], { sway: () => 0.7 });
  }
  return B.build();
}

function acacia(lod, C) {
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
  if (lod) crown(B, rand, V(0, 4.7, 0), 3.3, { col, top: [0.6, 0.68, 0.3], sy: 0.3, n: 10, rc: 1.35, csq: 0.55, lowY: 0.05, sway: 0.7, ...withCards(C, 'acacia', 5, 1.4, 0.25, { twigs: 4, per: 5, from: V(0, 3.9, 0) }) });
  else crown(B, rand, V(0, 4.6, 0), 3.3, { col, top: [0.6, 0.68, 0.3], sy: 0.3, n: 4, rc: 1.4, csq: 0.55, lowY: 0.1, detail: 0, coreDetail: 1, sway: 0.7 });
  return B.build();
}

function baobab(lod, C) {
  const B = new Builder(), rand = mulberry32(14);
  const prof = [[0, 0], [1.3, 0], [1.45, 0.8], [1.58, 2.6], [1.28, 4.6], [0.94, 6.2], [0.8, 7.3], [0, 7.4]].map(([r, y]) => new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(prof, lod ? 14 : 6), guv = g.attributes.uv;
  B.geo(g, (P) => mix([0.5, 0.43, 0.4], [0.68, 0.6, 0.55], P.y / 7.4), () => 0, 0, null, (i) => [BLADE.bark - guv.getX(i), guv.getY(i) * 0.75]);
  const n = lod ? 6 : 4;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rand() * 0.5;
    const end = V(Math.cos(a) * 2.5, 9.0 + rand() * 0.8, Math.sin(a) * 2.5);
    tube(B, [V(Math.cos(a) * 0.4, 7.0, Math.sin(a) * 0.4), V(Math.cos(a) * 1.3, 8.2, Math.sin(a) * 1.3), end], 0.3, 0.12, lod ? 5 : 3,
      () => [0.6, 0.53, 0.48], (P) => (P.y - 7) / 3 * 0.3);
    const c = end.clone().add(V(0, 0.55, 0));
    if (lod) crown(B, rand, c, 1.3, { col: [0.4, 0.54, 0.22], top: [0.56, 0.68, 0.3], sy: 0.6, n: 1, rc: 0.75, sway: 0.5, core: 0.85, ...withCards(C, 'baobab', 5, 0.95, 0.5, { coreCards: 4 }) });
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
    B.tri(base.clone().sub(side), base.clone().add(side), tip, n, n, n, c0, c0, c1, 0, 0, 1, 1, SMOOTH);
  }
  return B.build();
}

function fromager(lod, C) {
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
  if (lod) {
    // Lianas hanging from the limbs, some down to the ground, with a few leaves; air plants on the limbs.
    const kL = { c: V(0, H * 0.5, 0), R: 8, sy: 1, top: [0.3, 0.55, 0.22], bottom: [0.14, 0.36, 0.15], sway: 0.35, cell: CARD_CELLS.tropical };
    [0.4, 4.5, 0.5, 6.5].forEach((endY, k) => {
      const a = (k / limbs) * Math.PI * 2 + 0.3, ca = Math.cos(a), sa = Math.sin(a);
      const start = V(ca * 3.2, H + 0.8, sa * 3.2), s0 = sway(start);
      const pts = curve(8, (t) => V(start.x + ca * 0.7 * t + 0.25 * Math.sin(t * 5 + k), start.y - (start.y - endY) * t - 0.4 * Math.sin(t * Math.PI), start.z + sa * 0.7 * t + 0.25 * Math.cos(t * 4 + k)));
      tube(B, pts, 0.05, 0.035, 4, () => [0.36, 0.33, 0.22], (P) => s0 + ((start.y - P.y) / start.y) * 0.2);
      if (C) for (const t of [0.3, 0.55, 0.8]) leafCard(C, rand, kL, pts[Math.round(t * 8)], V(ca, 0.3, sa).normalize(), 0.8, 0.3);
    });
    for (const k of [1, 2, 4]) {
      const a = (k / limbs) * Math.PI * 2 + 0.3, ca = Math.cos(a), sa = Math.sin(a);
      const c = V(ca * 1.5, H - 0.72, sa * 1.5), sw = sway(c);
      for (let j = 0; j < 7; j++) {
        const b = (j / 7) * Math.PI * 2 + k, cb = Math.cos(b), sb = Math.sin(b);
        strip(B, [c, c.clone().add(V(cb * 0.25, 0.3, sb * 0.25)), c.clone().add(V(cb * 0.55, 0.36, sb * 0.55))], (s) => 0.07 * (1 - s * 0.6),
          (s) => mix([0.25, 0.45, 0.18], [0.75, 0.32, 0.28], s * s), () => sw, 0.3, BLADE.plain);
      }
    }
    crown(B, rand, V(0, H + 2.4, 0), 6.4, { col, top: [0.34, 0.6, 0.25], sy: 0.5, n: 13, rc: 2.3, lowY: -0.15, sway: 0.8, ...withCards(C, 'fromager', 5, 2.0, 0.45, { twigs: 3, per: 5, from: V(0, H + 0.4, 0), wood: [0.5, 0.46, 0.38] }) });
  }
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
      (t) => mix([0.36, 0.44, 0.21], [0.47, 0.57, 0.26], t), (P) => P.y / 3 * 0.4, null, BLADE.smooth);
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
      () => [0.42, 0.55, 0.22], () => 0.5, null, BLADE.smooth);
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
      B.geo(g, (P) => mix([0.92, 0.18, 0.12], [1.0, 0.8, 0.2], Math.max(0, Math.abs(P.x - fx) - 0.1) * 5), () => 0.8, 1, null, SMOOTH);
    }
  }
  return B.build();
}

function pin(lod, C) {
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
  if (C) {
    // Needle sprays along each bough's rim, hanging out and down.
    const k = { c: V(0, 6, 0), R: 4, sy: 1.3, top: [0.26, 0.48, 0.32], bottom: [0.09, 0.27, 0.2], sway: 0.45, cell: CARD_CELLS.needle };
    tiers.forEach(([r, h, y], ti) => {
      for (let j = 0; j < 9; j++) {
        const a = (j / 9) * Math.PI * 2 + ti * 0.35 + rand() * 0.3;
        leafCard(C, rand, k, V(Math.cos(a) * r * 0.72, y + h * 0.12, Math.sin(a) * r * 0.72), V(Math.cos(a), 0.7, Math.sin(a)).normalize(), 1.2 + r * 0.15, 0.6);
      }
    });
  }
  return B.build();
}

function feuillu(lod, C) {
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
    lianas(B, C, rand, [[0.5, 1.9, 6.3, 0.6], [2.2, 1.7, 6.0, 2.4], [4.1, 1.8, 6.1, 1.2]], sway, CARD_CELLS.broad);
    crown(B, rand, V(0, 7.0, 0), 3.0, { col, top, sy: 0.82, n: 9, rc: 1.35, sway: 0.8, ...withCards(C, 'feuillu', 5, 1.3, 0.55, { twigs: 4, per: 6, from: V(0.15, 4.6, 0) }) });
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

// 3D value noise for shaping rocks (smooth, deterministic).
const h3 = (x, y, z) => { const v = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return v - Math.floor(v); };
function vn3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  let xf = x - xi, yf = y - yi, zf = z - zi;
  xf = xf * xf * (3 - 2 * xf); yf = yf * yf * (3 - 2 * yf); zf = zf * zf * (3 - 2 * zf);
  const L = (a, b, t) => a + (b - a) * t, c = (i, j, k) => h3(xi + i, yi + j, zi + k);
  return L(L(L(c(0, 0, 0), c(1, 0, 0), xf), L(c(0, 1, 0), c(1, 1, 0), xf), yf), L(L(c(0, 0, 1), c(1, 0, 1), xf), L(c(0, 1, 1), c(1, 1, 1), xf), yf), zf);
}
function fbm3(x, y, z) {
  let s = 0, a = 0.5;
  for (let i = 0; i < 5; i++) { s += a * vn3(x, y, z); x = x * 2.03 + 1.7; y = y * 2.03 + 1.7; z = z * 2.03 + 1.7; a *= 0.5; }
  return s;
}

/** A boulder: one smooth indexed surface, lumpy, then shaved flat in a few places like chiselled stone. */
function rocher(lod) {
  const B = new Builder(), rand = mulberry32(40);
  let g = new THREE.IcosahedronGeometry(1, lod ? 5 : 1);
  g.deleteAttribute('normal');
  g.deleteAttribute('uv');
  g = mergeVertices(g);
  const cuts = Array.from({ length: 6 }, () => [V(rand() * 2 - 1, rand() * 1.2 - 0.2, rand() * 2 - 1).normalize(), 0.62 + rand() * 0.23]);
  const pos = g.attributes.position, q = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    q.fromBufferAttribute(pos, i);
    const big = fbm3(q.x * 1.2 + 3.1, q.y * 1.2, q.z * 1.2) - 0.5, small = fbm3(q.x * 4.5 + 3.1, q.y * 4.5, q.z * 4.5) - 0.5;
    q.multiplyScalar(1 + big * 0.7 + small * 0.14);
    for (const [n, o] of cuts) { const h = q.dot(n) - o; if (h > 0) q.addScaledVector(n, -h * 0.88); }
    pos.setXYZ(i, q.x * 1.3, Math.max(-0.3, q.y * 0.7) + 0.25, q.z);
  }
  g.computeVertexNormals();
  B.geo(g, (P) => mix([0.44, 0.42, 0.39], [0.66, 0.63, 0.58], Math.min(1, P.y * 0.8 + 0.3)), () => 0, 0, null, [BLADE.stone, 0]);
  return B.build();
}


/**
 * Lianas hanging from a crown: [angle, radius, top y, bottom y] each, a thin wavy vine with a few
 * leaves (cards from `cell`), swaying with the tree above them.
 */
function lianas(B, C, rand, list, sway, cell) {
  const kL = { c: V(0, 4, 0), R: 6, sy: 1, top: [0.32, 0.56, 0.22], bottom: [0.14, 0.36, 0.15], sway: 0.35, cell };
  list.forEach(([a, r, y0, y1], k) => {
    const ca = Math.cos(a), sa = Math.sin(a), start = V(ca * r, y0, sa * r), s0 = sway(start);
    const pts = curve(7, (t) => V(start.x + ca * 0.4 * t + 0.18 * Math.sin(t * 5 + k), y0 - (y0 - y1) * t - 0.3 * Math.sin(t * Math.PI), start.z + sa * 0.4 * t + 0.18 * Math.cos(t * 4 + k)));
    tube(B, pts, 0.04, 0.028, 4, () => [0.36, 0.33, 0.22], (P) => s0 + ((y0 - P.y) / y0) * 0.2);
    if (C) for (const t of [0.35, 0.65, 0.9]) leafCard(C, rand, kL, pts[Math.round(t * 7)], V(ca, 0.3, sa).normalize(), 0.65, 0.3);
  });
}

/** A lathe (profile [radius, y] pairs turned around y), placed with a matrix, into B. */
function lathe(B, prof, seg, m, colFn, swayFn, uv = SMOOTH, leaf = 1) {
  const g = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), seg);
  g.applyMatrix4(m);
  B.geo(g, colFn, swayFn, leaf, null, uv);
}
const placeM = (pos, dir, scale = 1) => new THREE.Matrix4().compose(pos, new THREE.Quaternion().setFromUnitVectors(UP, dir.clone().normalize()), new THREE.Vector3(scale, scale, scale));
/** Painted spots: a value 0…1 that is 1 in irregular blotches over a surface. */
const spots = (P, f) => clamp01((Math.sin(P.x * f + 1.3) * Math.sin(P.y * f * 0.9 + 0.4) * Math.sin(P.z * f * 1.1 + 2.1) - 0.15) * 4);

// Areca palm: a clump of three slender ringed stems, each with a green crownshaft and arching fronds.
function palmier(lod) {
  const B = new Builder(), rand = mulberry32(23);
  const stems = lod ? [[0, 0, 10.2, 0.04, 9], [0.75, 1.9, 7.8, 0.12, 7], [0.65, 4.2, 5.9, 0.2, 6]] : [[0, 0, 10.2, 0.04, 4]];
  const kind = lod ? BLADE.palm : BLADE.plain;
  for (const [off, a, H, lean, fronds] of stems) {
    const ca = Math.cos(a), sa = Math.sin(a), o = V(ca * off, 0, sa * off);
    const sway = (P) => Math.pow(Math.max(0, P.y) / 10.5, 1.5);
    const path = curve(lod ? 6 : 2, (t) => V(o.x + ca * lean * H * t * t, H * t, o.z + sa * lean * H * t * t));
    tube(B, path, 0.15, 0.1, lod ? 7 : 4, (t, i) => (i % 2 ? [0.6, 0.6, 0.52] : [0.5, 0.5, 0.43]), sway, (t) => 1 + Math.max(0, 0.1 - t) * 3, BLADE.smooth);
    const top = path[path.length - 1], dir = top.clone().sub(path[path.length - 2]).normalize();
    const shaft = top.clone().addScaledVector(dir, 1.3);
    tube(B, [top, shaft], 0.12, 0.1, lod ? 7 : 4, () => [0.38, 0.55, 0.22], sway, null, BLADE.smooth);
    for (let k = 0; k < fronds; k++) {
      const fa = (k / fronds) * Math.PI * 2 + rand() * 0.5;
      const young = k % 3 === 0;
      const pts = frondPath(shaft, fa, (young ? 2.4 : 3.1) * H / 10 + 0.6, young ? 1.9 : 1.2, young ? 1.2 : 2.3, lod ? 8 : 2);
      strip(B, pts, (s) => 0.55 * Math.sin(Math.PI * Math.min(1, s * 1.05 + 0.06)) + 0.04,
        (s) => mix([0.18, 0.44, 0.16], young ? [0.55, 0.74, 0.3] : [0.42, 0.66, 0.24], s), (s) => 0.9 + s * 0.8, 0.32, kind);
    }
  }
  return B.build();
}

// Strangler fig: a trunk braided from roots that twist around one another, pillar roots dropping
// from its limbs, a wide dark crown and hanging lianas.
function figuier(lod, C) {
  const B = new Builder(), rand = mulberry32(24);
  const H = 12;
  const wood = (t) => mix([0.42, 0.38, 0.32], [0.56, 0.51, 0.43], t);
  const sway = (P) => Math.max(0, P.y / 18) ** 2 * 0.5;
  tube(B, curve(lod ? 3 : 1, (t) => V(0.15 * Math.sin(t * 3), H * 0.88 * t, 0)), 0.55, 0.38, lod ? 6 : 4, wood, sway);
  const roots = lod ? 5 : 3;
  for (let k = 0; k < roots; k++) {
    const a0 = (k / roots) * Math.PI * 2 + 0.4;
    tube(B, curve(lod ? 6 : 2, (t) => {
      const a = a0 + t * 2.4, r = 0.5 * (1 - t * 0.35) + 1.7 * Math.max(0, 0.16 - t) * 6;
      return V(Math.cos(a) * r, H * 0.86 * t - 0.15, Math.sin(a) * r);
    }), 0.26, 0.15, lod ? 5 : 3, wood, sway);
  }
  const limbs = lod ? 4 : 3;
  const ends = [];
  for (let k = 0; k < limbs; k++) {
    const a = (k / limbs) * Math.PI * 2 + 0.9, ca = Math.cos(a), sa = Math.sin(a);
    const end = V(ca * 4.4, H + 0.9, sa * 4.4);
    ends.push([a, end]);
    tube(B, [V(0, H * 0.72, 0), V(ca * 2.2, H + 0.1, sa * 2.2), end], 0.3, 0.12, lod ? 5 : 3, wood, sway);
  }
  const col = [0.15, 0.4, 0.17];
  if (lod) {
    // Pillar roots: thin, almost straight, from the limbs down into the ground, wider at the foot.
    for (const [a, end] of ends) {
      const ca = Math.cos(a), sa = Math.sin(a), top = V(ca * 3.3, H + 0.4, sa * 3.3), s0 = sway(top);
      tube(B, curve(5, (t) => V(top.x + 0.12 * Math.sin(t * 7 + a), top.y * (1 - t) - 0.1, top.z + 0.12 * Math.cos(t * 6 + a))), 0.06, 0.1, 4, wood,
        (P) => s0 * Math.max(0, P.y / top.y), (t) => 1 + Math.max(0, t - 0.85) * 6);
    }
    lianas(B, C, rand, [[0.3, 3.0, H + 0.8, 0.5], [2.4, 3.4, H + 0.9, 3.5], [4.3, 2.8, H + 0.7, 1.4]], sway, CARD_CELLS.tropical);
    crown(B, rand, V(0, H + 1.6, 0), 5.8, { col, top: [0.36, 0.62, 0.26], sy: 0.46, n: 9, rc: 2.2, lowY: -0.1, sway: 0.75, ...withCards(C, 'figuier', 5, 1.9, 0.45, { twigs: 4, per: 6, from: V(0, H - 0.5, 0) }) });
  } else crown(B, rand, V(0, H + 1.5, 0), 5.8, { col, top: [0.32, 0.58, 0.24], sy: 0.46, n: 5, rc: 2.4, lowY: 0, detail: 0, coreDetail: 1 });
  return B.build();
}

// Giant bamboo: a grove of tall culms, ringed at each node, arching out, leaves in the upper half.
function bambou(lod) {
  const B = new Builder(), rand = mulberry32(25);
  const n = lod ? 11 : 5;
  for (let k = 0; k < n; k++) {
    const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * 0.85, H = 7 + rand() * 3.5;
    const ca = Math.cos(a), sa = Math.sin(a), o = V(ca * r, 0, sa * r), lean = 0.9 + rand() * 1.4;
    const sway = (P) => Math.pow(Math.max(0, P.y) / 10, 1.6) * 1.1;
    const path = curve(lod ? 6 : 2, (t) => V(o.x + ca * lean * t * t, H * t, o.z + sa * lean * t * t));
    tube(B, path, 0.075, 0.045, lod ? 5 : 3, (t, i) => (i % 2 ? [0.52, 0.62, 0.26] : [0.44, 0.54, 0.22]), sway, (t) => ((t * 6) % 1 < 0.15 ? 1.12 : 1), BLADE.smooth);
    const sprays = lod ? 3 : 1;
    for (let j = 0; j < sprays; j++) {
      const t = lod ? 0.55 + j * 0.18 : 0.8, at = path[Math.min(path.length - 1, Math.round(t * (path.length - 1)))];
      const blades = 3;
      for (let b = 0; b < blades; b++) {
        const ba = a + (b / blades) * Math.PI * 2 + rand(), len = 0.55 + rand() * 0.3;
        const tip = at.clone().add(V(Math.cos(ba) * len, -0.25 - rand() * 0.2, Math.sin(ba) * len));
        strip(B, [at, at.clone().lerp(tip, 0.5).add(V(0, 0.06, 0)), tip], (s) => 0.055 * Math.sin(Math.PI * Math.min(1, s * 0.9 + 0.1)),
          (s) => mix([0.3, 0.5, 0.18], [0.5, 0.7, 0.28], s), () => sway(at) + 0.2, 0.2, BLADE.plain);
      }
    }
  }
  return B.build();
}

// A wild bush: a dense round crown of leafy clumps down to the ground, with a few berries.
function buisson(lod, C) {
  const B = new Builder(), rand = mulberry32(26);
  const o = { col: [0.2, 0.44, 0.18], top: [0.42, 0.63, 0.26], sy: 0.72, rc: 0.62, lowY: -0.65, sway: 0.5 };
  if (lod) {
    crown(B, rand, V(0, 1.0, 0), 1.35, { ...o, n: 5, ...withCards(C, 'buisson', 3, 0.75, 0.5, { coreCards: 3 }) });
    for (let k = 0; k < 6; k++) {
      const a = k * 2.3 + rand(), y = 0.6 + rand() * 0.9, r = 1.15 + rand() * 0.15;
      blob(B, rand, V(Math.cos(a) * r, y, Math.sin(a) * r), 0.06, 0, k % 2 ? [0.85, 0.2, 0.25] : [0.95, 0.75, 0.3], { sway: () => 0.5 });
    }
  } else crown(B, rand, V(0, 0.95, 0), 1.35, { ...o, n: 3, detail: 0, coreDetail: 0, core: 0.85 });
  return B.build();
}

// Elephant ears: giant heart-shaped leaves on long stalks.
function alocasia() {
  const B = new Builder(), rand = mulberry32(27);
  const n = 6;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rand() * 0.5, ca = Math.cos(a), sa = Math.sin(a);
    const top = V(ca * 0.45, 1.15 + rand() * 0.55, sa * 0.45);
    const sway = (P) => P.y / 2 * 0.8;
    tube(B, [V(ca * 0.05, 0, sa * 0.05), V(ca * 0.2, top.y * 0.55, sa * 0.2), top], 0.04, 0.025, 4, () => [0.38, 0.5, 0.2], sway, null, BLADE.smooth);
    // The blade hangs from the stalk's tip: its lobes reach back past the stalk.
    const back = top.clone().add(V(-ca * 0.22, 0.05, -sa * 0.22));
    const pts = curve(6, (s) => V(back.x + ca * 1.2 * s, back.y + 0.12 * s - 0.75 * s * s, back.z + sa * 1.2 * s));
    strip(B, pts, (s) => 0.58 * Math.sqrt(Math.sin(Math.PI * Math.min(1, 0.1 + s * 0.9))) * (1 - 0.25 * s),
      (s) => mix([0.1, 0.33, 0.13], [0.22, 0.5, 0.2], s * 0.7 + 0.2), (s) => 0.5 + s * 0.6, 0.18, BLADE.plain);
  }
  return B.build();
}

// A fallen trunk lying along x, covered in moss, with its root plate, broken branches and fungi.
function tronc(lod) {
  const B = new Builder(), rand = mulberry32(28);
  const L = 3.2;
  const wood = (t) => mix([0.36, 0.3, 0.24], [0.46, 0.39, 0.3], t);
  tube(B, curve(lod ? 6 : 2, (t) => V(-L + 2 * L * t, 0.4 + 0.06 * Math.sin(t * 5), 0.15 * Math.sin(t * 3))), 0.48, 0.34, lod ? 9 : 5, wood, () => 0);
  if (lod) {
    for (let k = 0; k < 7; k++) {
      const b = (k / 7) * Math.PI * 2 + 0.3;
      tube(B, [V(-L + 0.1, 0.4, 0), V(-L - 0.35, 0.4 + Math.cos(b) * 0.95, Math.sin(b) * 0.95)], 0.13, 0.03, 4, wood, () => 0);
    }
    for (const [x, a, l] of [[-0.8, 0.7, 1.1], [0.9, -0.9, 0.8], [1.9, 0.4, 0.6]]) {
      tube(B, [V(x, 0.7, 0), V(x + 0.2, 0.7 + Math.cos(a) * l, Math.sin(a) * l)], 0.09, 0.04, 4, wood, () => 0);
    }
    // Moss cushions along the top, bracket fungi on the side.
    for (let k = 0; k < 4; k++) {
      const x = -2.4 + k * 1.5 + rand() * 0.4;
      blob(B, rand, V(x, 0.82, 0.1 * Math.sin(x)), 0.36, 1, [0.3, 0.46, 0.17], { sy: 0.35, sx: 1.6, sway: () => 0 });
    }
    for (let k = 0; k < 5; k++) {
      const x = -2.2 + k * 1.05, side = k % 2 ? 1 : -1;
      blob(B, rand, V(x, 0.45 + rand() * 0.2, side * 0.47), 0.13, 0, k % 3 ? [0.9, 0.72, 0.45] : [0.85, 0.5, 0.25], { sy: 0.3, sway: () => 0 });
    }
  }
  return B.build();
}

// Glowing mushrooms: a little group of pale caps that light up blue-green at night.
function champignons() {
  const B = new Builder(), rand = mulberry32(29);
  for (let k = 0; k < 7; k++) {
    const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * 0.45, h = 0.1 + rand() * 0.3, cr = 0.05 + h * 0.3;
    const o = V(Math.cos(a) * r, 0, Math.sin(a) * r), lean = V(rand() - 0.5, 4, rand() - 0.5).normalize();
    const top = o.clone().addScaledVector(lean, h);
    tube(B, [o, top], 0.02 + cr * 0.25, 0.015 + cr * 0.2, 4, () => [0.82, 0.84, 0.74], () => 0, null, BLADE.smooth);
    const glow = k % 4 === 3 ? [0.6, 0.95, 0.55] : [0.5, 0.88, 0.92];
    lathe(B, [[0, -0.01], [cr * 0.95, 0], [cr, cr * 0.15], [cr * 0.8, cr * 0.5], [cr * 0.4, cr * 0.72], [0, cr * 0.78]], 6, placeM(top, lean),
      (P) => mix(glow, scl(glow, 0.55), clamp01((P.y - top.y) / (cr * 0.8))), () => 0, [BLADE.glow, 0], 0);
  }
  return B.build();
}

// Pitcher plant: lance leaves, and on the end of tendrils, cups with a lid that trap insects.
function nepenthes() {
  const B = new Builder(), rand = mulberry32(30);
  const tips = [];
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2 + rand() * 0.4;
    const pts = frondPath(V(0, 0.12, 0), a, 0.85, 0.55, 0.65, 4);
    strip(B, pts, (s) => 0.11 * Math.sin(Math.PI * Math.min(1, 0.1 + s * 0.95)), (s) => mix([0.2, 0.45, 0.15], [0.45, 0.62, 0.2], s), (s) => 0.4 + s * 0.4, 0.2, BLADE.plain);
    tips.push(pts[pts.length - 1]);
  }
  tips.slice(0, 6).forEach((tip, k) => {
    const out = V(tip.x, 0, tip.z).normalize();
    const base = V(tip.x + out.x * 0.15, 0.08 + (k % 3) * 0.12, tip.z + out.z * 0.15);
    tube(B, [tip, tip.clone().lerp(base, 0.5).add(V(0, -0.15, 0)), base], 0.012, 0.01, 3, () => [0.4, 0.5, 0.18], () => 0.4, null, BLADE.smooth);
    const sc = 0.85 + rand() * 0.5, tilt = V(out.x * 0.25, 1, out.z * 0.25);
    const m = placeM(base, tilt, sc);
    const top = 0.3 * sc;
    lathe(B, [[0, 0], [0.07, 0.02], [0.1, 0.09], [0.096, 0.16], [0.065, 0.235], [0.074, 0.28], [0.088, 0.3]], 7, m,
      (P) => {
        const t = clamp01((P.y - base.y) / top);
        const c = mix([0.55, 0.62, 0.22], [0.72, 0.18, 0.18], smooth01(0.25, 0.85, t));
        return t > 0.92 ? [0.5, 0.06, 0.1] : mix(c, [0.55, 0.1, 0.14], spots(P, 47) * 0.7);
      }, () => 0.4);
    // The lid, open and tilted back over the mouth.
    const lid = new THREE.CircleGeometry(0.085, 6).rotateX(-Math.PI / 2 + 0.9).translate(0, 0.33, -0.07);
    lid.applyMatrix4(m);
    B.geo(lid, () => [0.62, 0.22, 0.16], () => 0.45, 1, null, SMOOTH);
  });
  return B.build();
}

// Giant Venus flytrap: a rosette of traps, two red lobes fringed with teeth. They close when the
// explorer comes near (their lobes turn on hinges in the shader).
function dionee() {
  const B = new Builder(), rand = mulberry32(31);
  const n = 7;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rand() * 0.3, ca = Math.cos(a), sa = Math.sin(a), e = 0.35 + rand() * 0.35;
    const bp = V(ca * 0.32, 0.1, sa * 0.32);
    // Winged stalk from the heart of the rosette to the trap.
    B.hinge(null);
    strip(B, [V(ca * 0.03, 0.02, sa * 0.03), V(ca * 0.17, 0.08, sa * 0.17), bp], (s) => 0.035 + 0.05 * s, () => [0.35, 0.55, 0.18], () => 0.2, 0.1, BLADE.plain);
    const d = V(ca * Math.cos(e), Math.sin(e), sa * Math.cos(e)), len = 0.42 + rand() * 0.1;
    const side = new THREE.Vector3().crossVectors(d, UP).normalize(), up = new THREE.Vector3().crossVectors(side, d).normalize();
    const open = 0.6;
    for (const sg of [1, -1]) {
      const w = side.clone().multiplyScalar(sg * Math.cos(open)).addScaledVector(up, Math.sin(open)).normalize();
      const nrm = new THREE.Vector3().crossVectors(d, w).multiplyScalar(sg).normalize();
      B.hinge(bp, d, -sg * (Math.PI / 2 - open) * 0.96);
      const N = 6;
      const mid = (u) => bp.clone().addScaledVector(d, len * u), edge = (u) => mid(u).addScaledVector(w, 0.2 * Math.sin(Math.PI * u));
      const inner = [0.86, 0.2, 0.18], rim = [0.62, 0.7, 0.24];
      for (let i = 0; i < N; i++) {
        const u0 = i / N, u1 = (i + 1) / N;
        B.tri(mid(u0), edge(u0), mid(u1), nrm, nrm, nrm, inner, rim, inner, 0.3, 0.35, 0.3, 1, SMOOTH);
        B.tri(edge(u0), edge(u1), mid(u1), nrm, nrm, nrm, rim, rim, inner, 0.35, 0.35, 0.3, 1, SMOOTH);
      }
      // Teeth along the rim.
      for (let i = 1; i < 8; i++) {
        const u = i / 8, p = edge(u), tip = p.clone().addScaledVector(w, 0.09).addScaledVector(up, 0.02);
        B.tri(p.clone().addScaledVector(d, -0.015), p.clone().addScaledVector(d, 0.015), tip, nrm, nrm, nrm, rim, rim, [0.85, 0.8, 0.35], 0.35, 0.35, 0.4, 1, SMOOTH);
      }
    }
  }
  B.hinge(null);
  // A tall stalk of small white flowers above the traps.
  tube(B, [V(0, 0, 0), V(0.05, 0.4, 0), V(0.02, 0.8, 0.04)], 0.012, 0.008, 3, () => [0.4, 0.55, 0.2], (P) => P.y, null, BLADE.smooth);
  for (let k = 0; k < 3; k++) blob(B, rand, V(0.02 + (k - 1) * 0.04, 0.82 + k * 0.03, 0.04), 0.03, 0, [0.95, 0.95, 0.9], { sway: () => 0.8 });
  return B.build();
}

// Trumpet pitchers: tall yellow-green tubes with a red throat and a hood, in a tuft by the water.
function sarracenie() {
  const B = new Builder(), rand = mulberry32(32);
  for (let k = 0; k < 9; k++) {
    const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * 0.28, H = 0.6 + rand() * 0.5;
    const o = V(Math.cos(a) * r, 0, Math.sin(a) * r), dir = V(Math.cos(a) * 0.12, 1, Math.sin(a) * 0.12);
    const m = placeM(o, dir, H);
    lathe(B, [[0.012, 0], [0.025, 0.2], [0.045, 0.5], [0.07, 0.78], [0.1, 0.92], [0.106, 0.95]], 6, m,
      (P) => { const t = clamp01(P.y / (H * 0.95)); return t > 0.9 ? [0.6, 0.1, 0.12] : mix([0.45, 0.6, 0.22], [0.9, 0.78, 0.28], t * t); }, (P) => P.y * 0.5);
    const hood = new THREE.CircleGeometry(0.12, 6).rotateX(-Math.PI / 2 + 1.1).translate(0, 1.0, -0.08);
    hood.applyMatrix4(m);
    B.geo(hood, () => [0.82, 0.32, 0.16], (P) => P.y * 0.5, 1, null, SMOOTH);
  }
  for (let k = 0; k < 4; k++) {
    const a = k * 1.6 + 0.3;
    strip(B, frondPath(V(0, 0.02, 0), a, 0.45, 0.12, 0.15, 2), (s) => 0.06 * Math.sin(Math.PI * Math.min(1, 0.1 + s)), () => [0.4, 0.56, 0.2], () => 0.2, 0.1, BLADE.plain);
  }
  return B.build();
}

const BUILDERS = { cocotier, hibiscus, acacia, baobab, herbes, fromager, bananier, fougere, heliconia, pin, feuillu, arbremort, rocher, palmier, figuier, bambou, buisson, alocasia, tronc, champignons, nepenthes, dionee, sarracenie };
const NO_LO = new Set(['hibiscus', 'herbes', 'heliconia', 'alocasia', 'champignons', 'nepenthes', 'dionee', 'sarracenie']);

/** {type: {hi, lo, cards}} for every species; cards (leaf sprays for the near view) or null. */
export function buildPlantGeometries() {
  const out = {};
  for (const [type, fn] of Object.entries(BUILDERS)) {
    const C = CARD_TYPES.has(type) ? new Builder() : null;
    NEAR = true;
    const hi = fn(true, C);
    NEAR = false;
    out[type] = { hi, lo: NO_LO.has(type) ? null : fn(false, null), cards: C ? C.build() : null };
  }
  return out;
}

/** Per-type sway amplitude in metres at the tips. */
export const SWAY = {
  cocotier: 0.35, hibiscus: 0.06, acacia: 0.12, baobab: 0.05, herbes: 0.16, fromager: 0.18, bananier: 0.2, fougere: 0.16, heliconia: 0.1, pin: 0.15, feuillu: 0.16, arbremort: 0, rocher: 0,
  palmier: 0.3, figuier: 0.15, bambou: 0.32, buisson: 0.07, alocasia: 0.1, tronc: 0, champignons: 0, nepenthes: 0.05, dionee: 0.04, sarracenie: 0.05,
};
