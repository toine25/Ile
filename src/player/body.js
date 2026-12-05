// The explorer's body as one skinned mesh: a friendly animated-film face (eyes with irises, lids that
// blink, brows, nose, ears, a mouth that opens with the jaw), hair in a ponytail under a bandana,
// a shirt with sleeves and a pocket, shorts, hands with five two-segment fingers and nails, bare feet
// with five toes in sandals, and a backpack with a bedroll. Bone weights blend at the joints so
// elbows, knees and knuckles bend smoothly.
import * as THREE from 'three';
import { hex } from '../world/geo.js';
import { aimQuat } from './ik.js';
import { bindPositions, createBones, FINGERS } from './skeleton.js';
import { COMMON_GLSL, U } from '../world/shading.js';

const COL = {
  skin: 0xf0b892, skinD: 0xd9977a, lip: 0xd98b74, hair: 0x3b2618, shirt: 0xe8715a, shirtD: 0xc65a46,
  shorts: 0xc9b07c, shortsD: 0xa98f5c, belt: 0x5a3a24, sandal: 0x6b4a33, strap: 0x8f5e38, band: 0x2f8f86,
  eyeW: 0xf7f4ee, iris: 0x4f7f3a, pupil: 0x16110d, mouth: 0x5e2626, nail: 0xf7d6c6, pack: 0x8a5a3c,
  packD: 0x6e4630, roll: 0x5c7a4a, button: 0xf3eadb,
};

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const P0 = bindPositions();
const P = Object.fromEntries(Object.entries(P0).map(([k, p]) => [k, V(...p)]));
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Accumulates indexed geometry with colour and skin weights (bone name → weight). */
class SkinBuilder {
  constructor(index) { this.index = index; this.pos = []; this.nor = []; this.col = []; this.si = []; this.sw = []; this.ind = []; }
  add(geo, color, weightFn) {
    const g = geo.index ? geo : geo;
    const pos = g.attributes.position, nor = g.attributes.normal, base = this.pos.length / 3;
    const p = new THREE.Vector3(), n = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      p.fromBufferAttribute(pos, i); n.fromBufferAttribute(nor, i);
      this.pos.push(p.x, p.y, p.z); this.nor.push(n.x, n.y, n.z);
      const c = typeof color === 'function' ? color(p, n) : color;
      const rgb = typeof c === 'number' ? hex(c) : c;
      this.col.push(rgb[0], rgb[1], rgb[2]);
      const w = weightFn(p).filter(([, x]) => x > 1e-4).sort((a, b) => b[1] - a[1]).slice(0, 4);
      const sum = w.reduce((s, [, x]) => s + x, 0) || 1;
      for (let k = 0; k < 4; k++) {
        this.si.push(w[k] ? this.index[w[k][0]] : 0);
        this.sw.push(w[k] ? w[k][1] / sum : 0);
      }
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.ind.push(base + g.index.getX(i));
    else for (let i = 0; i < pos.count; i++) this.ind.push(base + i);
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(this.si, 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(this.sw, 4));
    g.setIndex(this.ind);
    g.computeBoundingSphere();
    return g;
  }
}

// ---- Weights ---------------------------------------------------------------------------------
const rigid = (b) => () => [[b, 1]];
/** Parent a on the near side of the joint at `at`, child b past it, blended over ±blend along axis. */
const joint = (a, b, at, axis, blend) => (p) => {
  const t = p.clone().sub(at).dot(axis), w = smooth(-blend, blend, t);
  return [[a, 1 - w], [b, w]];
};
/** Linear bands along y: [[bone, y], ...] sorted by y. */
const bands = (list) => (p) => {
  if (p.y <= list[0][1]) return [[list[0][0], 1]];
  for (let i = 0; i < list.length - 1; i++) {
    const [a, ya] = list[i], [b, yb] = list[i + 1];
    if (p.y <= yb) { const w = smooth(ya, yb, p.y); return [[a, 1 - w], [b, w]]; }
  }
  return [[list[list.length - 1][0], 1]];
};
const mixW = (f, g, k) => (p) => {
  const t = k(p);
  if (t <= 0) return f(p);
  if (t >= 1) return g(p);
  return [...f(p).map(([n, w]) => [n, w * (1 - t)]), ...g(p).map(([n, w]) => [n, w * t])];
};
const dirOf = (a, b) => b.clone().sub(a).normalize();

// ---- Shapes ----------------------------------------------------------------------------------
/**
 * Round-ended tube from a to b with radius rFn(t) (t = 0 at a, 1 at b). Cross-section scaled by
 * (sx, sz); `side` says where the cross-section's x axis points.
 */
function tube(a, b, rFn, { seg = 10, rings = 6, cap = 3, sx = 1, sz = 1, side = V(1, 0, 0) } = {}) {
  const L = a.distanceTo(b), r0 = rFn(0), r1 = rFn(1);
  const prof = [];
  for (let i = 0; i <= cap; i++) { const th = (i / cap) * Math.PI / 2; prof.push(new THREE.Vector2(Math.max(1e-4, r0 * Math.sin(th)), -r0 * Math.cos(th))); }
  for (let i = 1; i < rings; i++) { const t = i / rings; prof.push(new THREE.Vector2(rFn(t), t * L)); }
  for (let i = 0; i <= cap; i++) { const th = (i / cap) * Math.PI / 2; prof.push(new THREE.Vector2(Math.max(1e-4, r1 * Math.cos(th)), L + r1 * Math.sin(th))); }
  const g = new THREE.LatheGeometry(prof, seg);
  g.scale(sx, 1, sz);
  g.applyQuaternion(aimQuat(V(0, 1, 0), V(1, 0, 0), dirOf(a, b), side));
  g.translate(a.x, a.y, a.z);
  return g;
}
const taper = (a, b, r0, r1, o) => tube(a, b, (t) => r0 + (r1 - r0) * t, o);
function ellipsoid(c, rx, ry, rz, ws = 12, hs = 8, rot) {
  const g = new THREE.SphereGeometry(1, ws, hs);
  g.scale(rx, ry, rz);
  if (rot) g.applyQuaternion(rot);
  g.translate(c.x, c.y, c.z);
  return g;
}
function torus(c, r, tube_, rx = 0, ry = 0, rz = 0, seg = 18) {
  const g = new THREE.TorusGeometry(r, tube_, 5, seg);
  g.rotateX(Math.PI / 2 + rx); g.rotateY(ry); g.rotateZ(rz);
  g.translate(c.x, c.y, c.z);
  return g;
}
/** Lathe around the vertical axis through (x0, z0): profile [[r, y]], cross-section scaled (sx, sz). */
function trunk(prof, sx, sz, seg = 22, x0 = 0, z0 = 0, dz = 0) {
  const g = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), seg);
  g.scale(sx, 1, sz);
  g.translate(x0, 0, z0 + dz);
  return g;
}

// ---- The body ------------------------------------------------------------------------------
function buildGeometry(index) {
  const B = new SkinBuilder(index);
  const up = V(0, 1, 0);

  // Head: a soft skull, a jaw that the mouth opens with, nose, ears.
  const C = P.head.clone().add(V(0, 0.105, 0.012));
  const jawW = (p) => smooth(C.y - 0.025, C.y - 0.075, p.y) * smooth(C.z - 0.03, C.z + 0.05, p.z);
  const headW = mixW(rigid('head'), rigid('jaw'), jawW);
  const skull = ellipsoid(C, 0.106, 0.118, 0.11, 26, 20);
  {
    // Narrower jaw and chin, flatter back of the head.
    const pos = skull.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) - C.x, y = pos.getY(i) - C.y, z = pos.getZ(i) - C.z;
      const low = smooth(0.0, -0.1, y);
      pos.setXYZ(i, C.x + x * (1 - 0.18 * low), C.y + y, C.z + z * (z < 0 ? 0.93 : 1) + low * 0.012);
    }
    skull.computeVertexNormals();
  }
  B.add(skull, COL.skin, headW);
  B.add(ellipsoid(C.clone().add(V(0, -0.082, 0.058)), 0.045, 0.032, 0.04), COL.skin, rigid('jaw'));
  B.add(ellipsoid(C.clone().add(V(0, -0.01, 0.112)), 0.016, 0.026, 0.02, 10, 8), COL.skin, rigid('head'));
  B.add(ellipsoid(C.clone().add(V(0, -0.03, 0.122)), 0.014, 0.012, 0.012, 10, 8), COL.skinD, rigid('head'));
  for (const s of [1, -1]) {
    B.add(ellipsoid(C.clone().add(V(0.105 * s, -0.005, -0.005)), 0.014, 0.03, 0.022, 8, 6), COL.skin, rigid('head'));
    B.add(ellipsoid(C.clone().add(V(0.109 * s, -0.005, -0.003)), 0.006, 0.019, 0.012, 8, 6), COL.skinD, rigid('head'));
    // Cheeks, a touch of colour.
    B.add(ellipsoid(C.clone().add(V(0.058 * s, -0.033, 0.08)), 0.024, 0.018, 0.012, 8, 6), 0xf2ad90, rigid('head'));
  }

  // Eyes: white, a green iris and a pupil, all on the eyeball so they turn with it.
  for (const s of ['L', 'R']) {
    const e = P['eye' + s];
    B.add(ellipsoid(e, 0.024, 0.024, 0.024, 12, 10), (p) => {
      const d = p.clone().sub(e).normalize();
      return d.z > 0.95 ? COL.pupil : d.z > 0.82 ? COL.iris : COL.eyeW;
    }, rigid('eye' + s));
    // Upper lid: a shell over the front of the eye with a dark lash line at its edge.
    const lid = new THREE.SphereGeometry(0.0272, 12, 8, 0, Math.PI, 0, 1.68);
    lid.translate(e.x, e.y, e.z);
    B.add(lid, (p) => (p.y < e.y + 0.004 ? 0x2a1d16 : COL.skin), rigid('lid' + s));
    const lower = new THREE.SphereGeometry(0.0262, 12, 4, 0, Math.PI, 2.05, 0.5);
    lower.translate(e.x, e.y, e.z);
    B.add(lower, COL.skinD, rigid('head'));
    // Brows.
    const sx = s === 'L' ? 1 : -1;
    B.add(taper(C.clone().add(V(0.018 * sx, 0.052, 0.1)), C.clone().add(V(0.068 * sx, 0.047, 0.083)), 0.007, 0.005, { seg: 6, rings: 2, cap: 2 }), COL.hair, rigid('head'));
  }

  // Mouth: a dark opening whose lower half follows the jaw, and lips.
  const M = C.clone().add(V(0, -0.062, 0.103));
  B.add(ellipsoid(M, 0.024, 0.0075, 0.008, 12, 6), COL.mouth, (p) => (p.y < M.y ? [['jaw', 1]] : [['head', 1]]));
  B.add(taper(M.clone().add(V(-0.024, 0.006, -0.004)), M.clone().add(V(0.024, 0.006, -0.004)), 0.0042, 0.0042, { seg: 6, rings: 3, cap: 2 }), COL.lip, rigid('head'));
  B.add(taper(M.clone().add(V(-0.021, -0.008, -0.002)), M.clone().add(V(0.021, -0.008, -0.002)), 0.005, 0.005, { seg: 6, rings: 3, cap: 2 }), COL.lip, rigid('jaw'));

  // Hair: a cap that leaves the forehead free, a bandana with its knot, and a ponytail.
  const hc = C.clone().add(V(0, 0.006, -0.006));
  const cap = new THREE.SphereGeometry(0.117, 22, 12, 0, Math.PI * 2, 0, 1.95);
  {
    const pos = cap.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      // Hairline: the front below the bandana tucks under the skin.
      if (z > 0.045 && y < 0.05) { const k = 0.88; x *= k; y *= k; z *= k; }
      // Sideburns stop above the ears.
      if (Math.abs(x) > 0.08 && y < -0.03 && z > -0.04) { x *= 0.9; z *= 0.9; }
      pos.setXYZ(i, x + hc.x, y + hc.y, z + hc.z);
    }
    cap.computeVertexNormals();
  }
  B.add(cap, COL.hair, rigid('head'));
  B.add(torus(C.clone().add(V(0, 0.05, -0.006)), 0.114, 0.013, -0.32, 0, 0, 26), COL.band, rigid('head'));
  const knot = C.clone().add(V(0, 0.022, -0.112));
  B.add(ellipsoid(knot, 0.02, 0.016, 0.014), COL.band, rigid('head'));
  for (const s of [1, -1]) B.add(taper(knot, knot.clone().add(V(0.035 * s, -0.07, -0.025)), 0.012, 0.004, { seg: 5, rings: 3, cap: 2, sz: 0.4 }), COL.band, joint('head', 'hairA', knot, V(0, -1, 0), 0.03));
  B.add(torus(P.hairA, 0.024, 0.008, 0.5, 0, 0, 12), COL.band, rigid('hairA'));
  const tip = P.hairB.clone().add(V(0, -0.11, -0.02));
  B.add(taper(P.hairA, P.hairB, 0.026, 0.034, { seg: 8, rings: 4, cap: 2 }), COL.hair, joint('hairA', 'hairB', P.hairB, dirOf(P.hairA, P.hairB), 0.04));
  B.add(taper(P.hairB, tip, 0.034, 0.006, { seg: 8, rings: 4, cap: 2 }), COL.hair, rigid('hairB'));

  // Neck.
  B.add(taper(P.neck.clone().add(V(0, -0.04, -0.005)), P.head.clone().add(V(0, 0.05, 0)), 0.056, 0.049, { seg: 12, rings: 4 }), COL.skin,
    bands([['chest', P.neck.y - 0.02], ['neck', P.neck.y + 0.04], ['neck', P.head.y - 0.01], ['head', P.head.y + 0.03]]));

  // Shirt: chest, waist, shoulders sloping to the neck, buttons and a pocket.
  const torsoW = (p) => {
    const w = bands([['hips', 1.0], ['spine', 1.11], ['chest', 1.25]])(p);
    const k = smooth(0.1, 0.17, Math.abs(p.x)) * smooth(1.3, 1.42, p.y) * 0.6;
    if (k <= 0) return w;
    return [...w.map(([n, x]) => [n, x * (1 - k)]), [p.x > 0 ? 'clavL' : 'clavR', k]];
  };
  B.add(trunk([[0.0, 0.95], [0.166, 0.96], [0.152, 1.05], [0.163, 1.17], [0.183, 1.29], [0.178, 1.37], [0.135, 1.43], [0.07, 1.465], [0.0, 1.47]], 1, 0.66, 20, 0, 0, 0.005),
    (p) => (p.y < 0.985 ? COL.shirtD : COL.shirt), torsoW);
  // Front of the shirt at height y and offset x (the lathe profile squashed to 0.66 in depth).
  const SHIRT_PROF = [[0.152, 1.05], [0.163, 1.17], [0.183, 1.29], [0.178, 1.37], [0.135, 1.43]];
  const shirtFront = (x, y) => {
    let r = SHIRT_PROF[0][0];
    for (let i = 0; i < SHIRT_PROF.length - 1; i++) {
      const [r0, y0] = SHIRT_PROF[i], [r1, y1] = SHIRT_PROF[i + 1];
      if (y >= y0 && y <= y1) r = r0 + (r1 - r0) * (y - y0) / (y1 - y0);
    }
    return 0.66 * Math.sqrt(Math.max(0, r * r - x * x)) * Math.cos(Math.PI / 20) + 0.005;
  };
  for (let k = 0; k < 3; k++) { const y = 1.12 + k * 0.1; B.add(ellipsoid(V(0, y, shirtFront(0, y) + 0.001), 0.0065, 0.0065, 0.003, 6, 4), COL.button, torsoW); }
  // Shorts and belt.
  const shortsW = (p) => {
    const t = smooth(0.88, 0.78, p.y);
    return t > 0 ? [['hips', 1 - t * 0.6], [p.x > 0 ? 'thighL' : 'thighR', t * 0.6]] : [['hips', 1]];
  };
  B.add(trunk([[0.0, 0.79], [0.13, 0.795], [0.168, 0.85], [0.176, 0.95], [0.17, 1.02], [0.0, 1.025]], 1, 0.7, 20), COL.shorts, shortsW);
  B.add(torus(V(0, 0.995, 0), 0.172, 0.013, 0, 0, 0, 22).scale(1, 1, 0.71), COL.belt, rigid('hips'));
  B.add(ellipsoid(V(0, 0.995, 0.125), 0.022, 0.016, 0.008, 8, 6), 0xc8a24a, rigid('hips'));

  // Arms, hands and fingers.
  for (const s of [1, -1]) {
    const n = (b) => b + (s > 0 ? 'L' : 'R');
    const sh = P[n('upperArm')], el = P[n('foreArm')], wr = P[n('hand')];
    const armAxis = dirOf(sh, el), foreAxis = dirOf(el, wr);
    const shoulderW = joint(n('clav'), n('upperArm'), sh, armAxis, 0.05);
    B.add(ellipsoid(sh.clone().add(V(-0.005 * s, 0.0, 0)), 0.068, 0.066, 0.064, 10, 7), COL.shirt, (p) => [[n('clav'), 0.5], [n('upperArm'), 0.5]]);
    B.add(taper(sh, el, 0.05, 0.041, { seg: 10, rings: 4 }), COL.skin, shoulderW);
    const sleeveEnd = sh.clone().lerp(el, 0.45);
    B.add(taper(sh.clone().add(V(0, 0.01, 0)), sleeveEnd, 0.066, 0.058, { seg: 10, rings: 3 }), COL.shirt, shoulderW);
    B.add(torus(sleeveEnd, 0.058, 0.008, 0, 0, s * 0.1, 14), COL.shirtD, rigid(n('upperArm')));
    B.add(tube(el, wr, (t) => 0.04 + 0.006 * Math.sin(Math.PI * Math.min(1, t * 1.6)) - 0.012 * t, { seg: 10, rings: 4, sx: 1, sz: 1.15 }), COL.skin,
      joint(n('upperArm'), n('foreArm'), el, foreAxis, 0.04));
    // Palm and the back of the hand: palm faces the body (−x on the left).
    const palmC = wr.clone().add(V(-0.006 * s, -0.045, 0.002));
    B.add(ellipsoid(palmC, 0.019, 0.05, 0.041, 10, 8), COL.skin, joint(n('foreArm'), n('hand'), wr, V(0, -1, 0), 0.025));
    B.add(ellipsoid(wr.clone().add(V(-0.012 * s, -0.035, 0.03)), 0.017, 0.026, 0.017, 8, 6), COL.skin, (p) => [[n('hand'), 0.6], [n('thumb1'), 0.4]]);
    const R = { thumb: [0.0125, 0.03], index: [0.0098, 0.036], middle: [0.0102, 0.04], ring: [0.0096, 0.036], pinky: [0.0085, 0.029] };
    for (const f of FINGERS) {
      const b1 = P[n(f + '1')], b2 = P[n(f + '2')], [r, len2] = R[f];
      const d2 = dirOf(b1, b2), end = b2.clone().addScaledVector(d2, len2);
      B.add(taper(b1, b2, r, r * 0.93, { seg: 6, rings: 1, cap: 2 }), COL.skin, joint('hand' + (s > 0 ? 'L' : 'R'), n(f + '1'), b1, d2, 0.009));
      B.add(taper(b2, end, r * 0.92, r * 0.8, { seg: 6, rings: 2, cap: 2 }), (p) => {
        const t = p.clone().sub(b2).dot(d2) / len2;
        const back = (p.x - (b2.x + d2.x * t * len2)) * s;
        return t > 0.62 && back > r * 0.35 ? COL.nail : COL.skin;
      }, joint(n(f + '1'), n(f + '2'), b2, d2, 0.008));
    }
  }

  // Legs, sandals and toes.
  for (const s of [1, -1]) {
    const n = (b) => b + (s > 0 ? 'L' : 'R');
    const hip = P[n('thigh')], knee = P[n('shin')], ank = P[n('foot')], ball = P[n('toes')];
    const thighAxis = dirOf(hip, knee), shinAxis = dirOf(knee, ank);
    const hipW = joint('hips', n('thigh'), hip.clone().add(V(0, -0.06, 0)), thighAxis, 0.06);
    const kneeW = joint(n('thigh'), n('shin'), knee, shinAxis, 0.045);
    // Hip blend at the top, knee blend at the bottom: hips + shin shares, the thigh takes the rest.
    const thighW = (p) => {
      const h = hipW(p)[0][1], k = kneeW(p)[1][1];
      return [['hips', h], [n('thigh'), Math.max(0, 1 - h - k)], [n('shin'), k]];
    };
    B.add(taper(hip, knee, 0.078, 0.056, { seg: 12, rings: 3 }), COL.skin, thighW);
    const hemY = 0.67;
    B.add(taper(V(hip.x + 0.005 * s, 0.93, 0), V(hip.x + 0.012 * s, hemY, 0.005), 0.094, 0.083, { seg: 12, rings: 3, cap: 2 }), COL.shorts, hipW);
    B.add(torus(V(hip.x + 0.012 * s, hemY + 0.005, 0.005), 0.083, 0.009, 0, 0, 0, 14), COL.shortsD, rigid(n('thigh')));
    B.add(ellipsoid(knee.clone().add(V(0, 0.005, 0.02)), 0.05, 0.055, 0.045, 10, 7), COL.skin, () => [[n('thigh'), 0.45], [n('shin'), 0.55]]);
    B.add(tube(knee, ank, (t) => 0.052 + 0.012 * Math.sin(Math.PI * Math.min(1, t * 2.2)) * (t < 0.45 ? 1 : 0.5) - 0.02 * t, { seg: 12, rings: 5, sz: 1.1 }), COL.skin,
      joint(n('thigh'), n('shin'), knee, shinAxis, 0.045));
    // Foot: heel to the ball of the foot, ankle bones, then five toes.
    const footW = joint(n('shin'), n('foot'), ank, V(0, -1, 0), 0.03);
    const heel = ank.clone().add(V(0, -0.055, -0.045)), ballC = ball.clone().add(V(-0.004 * s, -0.002, -0.012));
    B.add(tube(heel, ballC, (t) => 0.034 + 0.008 * Math.sin(Math.PI * t), { seg: 10, rings: 4, sx: 1.12, sz: 0.72, side: V(1, 0, 0) }), COL.skin, (p) => (p.z > ballC.z - 0.01 ? [[n('foot'), 0.5], [n('toes'), 0.5]] : footW(p)));
    B.add(ellipsoid(ank.clone().add(V(0, 0.005, 0)), 0.038, 0.04, 0.042, 10, 7), COL.skin, footW);
    for (const k of [1, -1]) B.add(ellipsoid(ank.clone().add(V(0.033 * k, 0, -0.005)), 0.012, 0.014, 0.012, 6, 4), COL.skin, rigid(n('foot')));
    const toes = [[-0.022, 0.0145, 0.042], [-0.004, 0.0105, 0.036], [0.011, 0.0098, 0.032], [0.024, 0.0092, 0.028], [0.035, 0.0085, 0.022]];
    for (const [dx, r, len] of toes) {
      const a = ball.clone().add(V(dx * s, -0.012, 0.004 - Math.abs(dx) * 0.4)), b = a.clone().add(V(dx * s * 0.15, -0.004, len));
      B.add(taper(a, b, r, r * 0.85, { seg: 5, rings: 1, cap: 2, sx: 1, sz: 0.8, side: V(1, 0, 0) }), (p) => (p.z > b.z - r * 0.6 && p.y > b.y + r * 0.2 ? COL.nail : COL.skin), rigid(n('toes')));
    }
    // Sandal: sole bending at the ball of the foot, straps over the toes and around the ankle.
    const sole = ellipsoid(V(ank.x + 0.008 * s, 0.012, 0.045), 0.05, 0.012, 0.125, 14, 6);
    B.add(sole, COL.sandal, (p) => (p.z > ball.z - 0.01 ? [[n('toes'), 1]] : [[n('foot'), 1]]));
    B.add(torus(ball.clone().add(V(0.003 * s, -0.01, -0.02)), 0.042, 0.007, 0, 0, Math.PI / 2, 10).scale(1, 0.7, 1).translate(0, 0.005, 0), COL.strap, () => [[n('foot'), 0.6], [n('toes'), 0.4]]);
    B.add(torus(ank.clone().add(V(0, 0.01, -0.005)), 0.042, 0.007, 0, 0, 0, 10), COL.strap, rigid(n('foot')));
  }

  // Backpack with a rolled mat, and its straps.
  const pc = P.pack.clone().add(V(0, 0.02, -0.02));
  const box = new THREE.BoxGeometry(0.27, 0.33, 0.13, 3, 3, 2);
  {
    const pos = box.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const k = 1 - 0.18 * (Math.abs(x) / 0.135) * (Math.abs(y) / 0.165);
      pos.setXYZ(i, x * k + pc.x, y + pc.y, z * (z < 0 ? 1 : 0.8) + pc.z);
    }
    box.computeVertexNormals();
  }
  B.add(box, (p) => (p.y > pc.y + 0.1 ? COL.packD : COL.pack), rigid('pack'));
  B.add(ellipsoid(pc.clone().add(V(0, -0.05, -0.07)), 0.09, 0.07, 0.03, 10, 8), COL.packD, rigid('pack'));
  B.add(taper(pc.clone().add(V(-0.16, 0.2, 0.0)), pc.clone().add(V(0.16, 0.2, 0.0)), 0.045, 0.045, { seg: 10, rings: 3, cap: 2 }), COL.roll, rigid('pack'));
  for (const s of [1, -1]) {
    // Over the shoulder from the pack, then down the front following the shirt.
    const pts = [V(0.08 * s, 1.42, -0.07), V(0.088 * s, 1.448, 0.0)];
    for (const y of [1.42, 1.37, 1.31, 1.25, 1.2]) { const x = (0.092 + (1.42 - y) * 0.05) * s; pts.push(V(x, y, shirtFront(Math.abs(x), y) + 0.006)); }
    for (let i = 0; i < pts.length - 1; i++) {
      B.add(taper(pts[i], pts[i + 1], 0.012, 0.012, { seg: 6, rings: 1, cap: 1, sx: 1.8, sz: 0.5, side: V(1, 0, 0) }), COL.packD, torsoW);
    }
  }
  return B.build();
}

// ---- Material: the toon look with skinning ------------------------------------------------------
const VS = /* glsl */ `
${COMMON_GLSL}
#include <skinning_pars_vertex>
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec3 transformed = vec3(position);
  vec3 objectNormal = vec3(normal);
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  vec4 wp = modelMatrix * vec4(transformed, 1.0);
  vN = normalize(mat3(modelMatrix) * objectNormal);
  vColor = color;
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const FS = /* glsl */ `
${COMMON_GLSL}
uniform float uWet;
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec3 n = normalize(vN);
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 alb = vColor * (1.0 - 0.18 * uWet);
  // In the jungle the explorer walks through shade and flecks of sun, like the plants around.
  float cover = canopyAt(uPlayer.xz);
  float sun = leafSun(vWorld, cover);
  vec3 col = natLight(alb, n, vWorld, 1.0, sun, leafSky(cover)) + alb * fireGlow(vWorld, n);
  float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0);
  col += (uSunColor * 0.4 + uSkyTop * 0.12) * rim * 0.5;
  // Wet skin and cloth shine a little after a swim.
  col += natSpec(n, vWorld, 0.15 + 0.6 * uWet);
  gl_FragColor = vec4(applyFog(col, length(vWorld - cameraPosition)), 1.0);
}`;

// The body seen from the sun, for its shadow: skinned depth only.
const DEPTH_VS = /* glsl */ `
#include <skinning_pars_vertex>
void main() {
  vec3 transformed = vec3(position);
  #include <skinbase_vertex>
  #include <skinning_vertex>
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(transformed, 1.0);
}`;
const DEPTH_FS = /* glsl */ `void main() { gl_FragColor = vec4(1.0); }`;

/** {mesh, rig}: rig = createBones() result; the mesh is skinned to rig.list. */
// The head is drawn 12% larger than life, the animated-film proportion: head vertices and the bones
// inside the head (eyes, lids, jaw, ponytail) scale about the head joint.
const HEAD_SCALE = 1.12;
const HEAD_GROUP = ['head', 'jaw', 'eyeL', 'eyeR', 'lidL', 'lidR', 'hairA', 'hairB'];

export function createBody() {
  const rig = createBones();
  const geo = buildGeometry(rig.index);
  {
    const hp = bindPositions().head, ids = new Set(HEAD_GROUP.map((n) => rig.index[n]));
    const pos = geo.attributes.position, si = geo.attributes.skinIndex, sw = geo.attributes.skinWeight;
    for (let i = 0; i < pos.count; i++) {
      let w = 0;
      for (let k = 0; k < 4; k++) if (ids.has(si.getComponent(i, k))) w += sw.getComponent(i, k);
      if (w <= 0) continue;
      const f = 1 + (HEAD_SCALE - 1) * w;
      pos.setXYZ(i, hp[0] + (pos.getX(i) - hp[0]) * f, hp[1] + (pos.getY(i) - hp[1]) * f, hp[2] + (pos.getZ(i) - hp[2]) * f);
    }
    for (const n of HEAD_GROUP) if (n !== 'head') rig.byName[n].position.multiplyScalar(HEAD_SCALE);
    geo.computeBoundingSphere();
  }
  const mat = new THREE.ShaderMaterial({ uniforms: { ...U, uWet: { value: 0 } }, vertexShader: VS, fragmentShader: FS, vertexColors: true });
  mat.userData.depth = new THREE.ShaderMaterial({ vertexShader: DEPTH_VS, fragmentShader: DEPTH_FS });
  const mesh = new THREE.SkinnedMesh(geo, mat);
  mesh.add(rig.root);
  mesh.bind(new THREE.Skeleton(rig.list));
  mesh.frustumCulled = false;
  return { mesh, rig };
}
