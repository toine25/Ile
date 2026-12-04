// What the island gives: branches, stones, fibres, palm leaves and fallen coconuts lying on the
// ground (they come back a day and a half after being picked up), fruit on the trees (back the next
// day), and trees to cut down with the axe (they fall, then grow back two days later).
// Pickups are placed by a fixed rule per 12 m cell, so nothing but what was taken needs saving.
import * as THREE from 'three';
import { mulberry32 } from './noise.js';
import { paint, merge } from './geo.js';
import { createToonMaterial } from './shading.js';
import { plantBase } from './vegetation.js';
import { lavaFlowAt } from './volcanoShape.js';
import { VOLCANO } from '../config.js';

const TAU = Math.PI * 2;
export const PICKUP_CELL = 12;
export const RESPAWN_DAYS = 1.5, FRUIT_DAYS = 1, REGROW_DAYS = 2;

const KINDS = {
  jungle: [['branche', 0.5], ['fibre', 0.22], ['pierre', 0.16], ['palme', 0.12]],
  foret: [['branche', 0.55], ['pierre', 0.3], ['fibre', 0.15]],
  savane: [['fibre', 0.5], ['branche', 0.3], ['pierre', 0.2]],
  plage: [['palme', 0.32], ['coco', 0.22], ['pierre', 0.2], ['branche', 0.26]],
  volcan: [['pierre', 1]],
  falaises: [['pierre', 0.6], ['fibre', 0.4]],
};
const CHANCE = { jungle: 0.55, foret: 0.5, savane: 0.45, plage: 0.5, volcan: 0.35, falaises: 0.42 };
const cellSeed = (i, j) => (((i * 73856093) ^ (j * 19349663)) >>> 0) + 7;
function pickWeighted(list, r) {
  let acc = r * list.reduce((s, [, w]) => s + w, 0);
  for (const [id, w] of list) { acc -= w; if (acc <= 0) return id; }
  return list[list.length - 1][0];
}

/**
 * The things lying in cell (i, j): [{id, item, x, z, rot}]. height(x, z) and biomeOf(x, z, h) describe
 * the island, solid(x, z) is true inside a trunk or a rock.
 */
export function pickupsInCell(i, j, height, biomeOf, solid = () => false) {
  const r = mulberry32(cellSeed(i, j)), out = [];
  for (let k = 0; k < 2; k++) {
    const x = (i + r()) * PICKUP_CELL, z = (j + r()) * PICKUP_CELL, roll = r(), pick = r(), rot = r() * TAU;
    const h = height(x, z);
    if (h < 0.4) continue;
    const b = biomeOf(x, z, h), p = CHANCE[b];
    if (!p || roll > p) continue;
    if (Math.hypot(x - VOLCANO.x, z - VOLCANO.z) < VOLCANO.craterRadius + 3 || lavaFlowAt(x, z).m > 0.3 || solid(x, z)) continue;
    out.push({ id: `${i}:${j}:${k}`, item: pickWeighted(KINDS[b], pick), x, z, rot });
  }
  return out;
}

/** Fruit trees: the fruit, how many come at once, the gesture, the button's words, the share of trees bearing. */
export const FRUIT = {
  cocotier: { item: 'coco', n: [1, 2], act: 'shake', label: 'Secouer le cocotier', share: 0.75 },
  bananier: { item: 'banane', n: [2, 3], act: 'reach', label: 'Cueillir des bananes', share: 0.65 },
  buisson: { item: 'baies', n: [2, 4], act: 'pick', label: 'Cueillir des baies', share: 0.45 },
  figuier: { item: 'figue', n: [2, 3], act: 'shake', label: 'Secouer le figuier', share: 0.5 },
};
/** What the axe can bring down: blows needed and what it gives. The giants are too big for it. */
export const CHOP = {
  cocotier: { hp: 6, give: { buche: 3, palme: 3 } },
  palmier: { hp: 4, give: { buche: 2, palme: 3 } },
  acacia: { hp: 6, give: { buche: 4, branche: 2 } },
  pin: { hp: 6, give: { buche: 4, branche: 2 } },
  feuillu: { hp: 6, give: { buche: 4, branche: 2 } },
  arbremort: { hp: 3, give: { buche: 2, branche: 3 } },
  bambou: { hp: 6, give: { buche: 4 } },
  bananier: { hp: 3, give: { palme: 2, fibre: 1 } },
  fougere: { hp: 3, give: { palme: 2, fibre: 2 } },
  buisson: { hp: 3, give: { branche: 2, fibre: 2 } },
};
export const TOO_BIG = new Set(['fromager', 'figuier', 'baobab']);
const rankOf = (it) => ((Math.sin(it.x * 91.7 + it.z * 37.3) * 43758.5453) % 1 + 1) % 1;
export const bearsFruit = (it) => !!FRUIT[it.type] && !it.giant && rankOf(it) < FRUIT[it.type].share;
/** A plant's key in the save: its kind and place (stable even if the island's plant list changes). */
export const plantKey = (it) => `${it.type}@${Math.round(it.x * 10)},${Math.round(it.z * 10)}`;

// ---- Little models ---------------------------------------------------------------------------
function rockLump(seed) {
  const g = new THREE.IcosahedronGeometry(1, 0), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.18 * Math.sin(x * 5 + seed) * Math.cos(z * 4 - seed);
    p.setXYZ(i, x * k, y * k * 0.6, z * k);
  }
  g.computeVertexNormals();
  return g;
}
const MODELS = {
  branche: () => merge([
    paint(new THREE.CylinderGeometry(0.028, 0.04, 1.1, 6).rotateZ(Math.PI / 2).translate(0, 0.04, 0), 0x7a5634),
    paint(new THREE.CylinderGeometry(0.014, 0.022, 0.42, 5).rotateZ(Math.PI / 2 - 0.6).translate(0.18, 0.06, 0.1), 0x7a5634),
    paint(new THREE.CylinderGeometry(0.012, 0.02, 0.32, 5).rotateZ(-Math.PI / 2 - 0.5).rotateY(0.8).translate(-0.25, 0.05, -0.07), 0x6d4b2c),
    paint(new THREE.SphereGeometry(0.07, 6, 4).scale(1.6, 0.4, 1).translate(0.36, 0.09, 0.17), 0x5c8a3a),
  ]),
  pierre: () => merge([
    paint(rockLump(1).scale(0.17, 0.17, 0.14).translate(0, 0.05, 0), 0x8d8a84),
    paint(rockLump(2).scale(0.11, 0.11, 0.1).translate(0.2, 0.035, 0.08), 0x77736d),
    paint(rockLump(3).scale(0.08, 0.08, 0.09).translate(-0.15, 0.03, 0.12), 0x9a958d),
  ]),
  fibre: () => {
    const parts = [];
    for (let k = 0; k < 11; k++) {
      const a = (k / 11 - 0.5) * 0.35;
      parts.push(paint(new THREE.BoxGeometry(0.9, 0.012, 0.025).rotateY(a).translate(0, 0.03 + (k % 3) * 0.012, (k - 5) * 0.012), k % 2 ? 0xc9b65e : 0xa9ad55));
    }
    parts.push(paint(new THREE.TorusGeometry(0.06, 0.014, 4, 10).rotateY(Math.PI / 2).translate(0.05, 0.04, 0), 0x7d5c34));
    return merge(parts);
  },
  palme: () => {
    const parts = [paint(new THREE.CylinderGeometry(0.012, 0.025, 1.6, 5).rotateZ(Math.PI / 2).translate(0, 0.03, 0), 0x8c8a3c)];
    for (let k = 0; k < 14; k++) {
      const u = (k / 13) * 1.4 - 0.65, len = 0.42 * (1 - Math.abs(u + 0.1) * 0.6);
      for (const sg of [-1, 1]) parts.push(paint(new THREE.BoxGeometry(0.07, 0.008, len).translate(0, 0, sg * len / 2).rotateY(sg * 0.45).translate(u, 0.035, 0), k % 2 ? 0x4f8a35 : 0x5e9a3c));
    }
    return merge(parts);
  },
  coco: () => paint(new THREE.SphereGeometry(0.13, 9, 7).scale(1, 0.9, 1.1).translate(0, 0.11, 0), 0x6b4a2e),
};
const FRUIT_MODELS = {
  coco: () => merge([0, 1, 2].map((k) => paint(new THREE.SphereGeometry(0.15, 8, 6).translate(Math.cos(k * 2.1) * 0.2, -0.1 * k, Math.sin(k * 2.1) * 0.2), k === 1 ? 0x7a8a3a : 0x5f6d2e))),
  banane: () => {
    const parts = [paint(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 5).translate(0, 0.1, 0), 0x6b7a2c)];
    for (let k = 0; k < 12; k++) {
      const a = k * 2.4, y = -0.25 + Math.floor(k / 4) * 0.16;
      parts.push(paint(new THREE.CylinderGeometry(0.035, 0.028, 0.24, 5).rotateZ(0.5).rotateY(a).translate(Math.cos(a) * 0.1, y, Math.sin(a) * 0.1), k % 3 ? 0xd8c63c : 0xb7c23a));
    }
    return merge(parts);
  },
  baies: () => {
    const parts = [], r = mulberry32(4);
    for (let k = 0; k < 16; k++) {
      const a = r() * TAU, el = 0.15 + r() * 1.1, rad = 0.95;
      parts.push(paint(new THREE.SphereGeometry(0.055, 5, 4).translate(Math.cos(a) * Math.cos(el) * rad, Math.sin(el) * rad * 0.75, Math.sin(a) * Math.cos(el) * rad), k % 3 ? 0x3b4fa8 : 0xc23b4e));
    }
    return merge(parts);
  },
};
const STUMP = () => merge([
  paint(new THREE.CylinderGeometry(0.22, 0.3, 0.45, 8).translate(0, 0.2, 0), 0x6e4e30),
  paint(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 8).translate(0, 0.43, 0), 0xd2b07a),
]);

/**
 * The resources around the explorer. world: {items, vegetation, colliders, height(x, z),
 * biomeOf(x, z, h), scene}. Times are in island days (day number + time of day).
 */
export function createResources(world, saved = {}) {
  const { items, vegetation, colliders, height, biomeOf } = world;
  const group = new THREE.Group();
  group.name = 'resources';
  const mat = createToonMaterial();
  const solid = (x, z) => colliders.query(x, z).some((c) => !c.structure && Math.hypot(c.x - x, c.z - z) < c.r + 0.35);
  // Saved state: pickups taken {id: day}, fruit picked {plantKey: day}, trees cut {plantKey: day}.
  const taken = new Map(Object.entries(saved.taken || {}).filter(([, d]) => Number.isFinite(d)));
  const picked = new Map(Object.entries(saved.picked || {}).filter(([, d]) => Number.isFinite(d)));
  const cut = new Map();
  const byKey = new Map(items.map((it) => [plantKey(it), it]));
  for (const [k, d] of Object.entries(saved.cut || {})) {
    const it = byKey.get(k);
    if (it && Number.isFinite(d)) { cut.set(it, d); vegetation.setHidden(it, true); colliders.setPlant(it, false); }
  }
  // Plants near the explorer that matter here (fruit, choppable), refreshed as they walk.
  const near = { x: 1e9, z: 1e9, plants: [] };
  const chunked = new Map();
  for (const it of items) {
    if (!FRUIT[it.type] && !CHOP[it.type] && !TOO_BIG.has(it.type)) continue;
    const k = `${Math.floor(it.x / 32)},${Math.floor(it.z / 32)}`;
    if (!chunked.has(k)) chunked.set(k, []);
    chunked.get(k).push(it);
  }
  const cells = new Map();
  const cellAt = (i, j) => {
    const k = `${i},${j}`;
    if (!cells.has(k)) cells.set(k, pickupsInCell(i, j, height, biomeOf, solid));
    return cells.get(k);
  };

  const inst = (geo, max) => {
    const m = new THREE.InstancedMesh(geo, mat, max);
    m.count = 0;
    m.frustumCulled = false;
    group.add(m);
    return m;
  };
  const pickMeshes = Object.fromEntries(Object.entries(MODELS).map(([k, f]) => [k, inst(f(), 80)]));
  const fruitMeshes = Object.fromEntries(Object.entries(FRUIT_MODELS).map(([k, f]) => [k, inst(f(), 60)]));
  const stumps = inst(STUMP(), 40);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), sc = new THREE.Vector3();
  const falling = [];
  let visible = [], dirty = true, regrowT = 0;

  function rebuild(px, pz, now) {
    // Pickups within ~36 m.
    visible = [];
    const ci = Math.floor(px / PICKUP_CELL), cj = Math.floor(pz / PICKUP_CELL);
    const counts = {};
    for (const k of Object.keys(pickMeshes)) counts[k] = 0;
    for (let j = cj - 3; j <= cj + 3; j++) for (let i = ci - 3; i <= ci + 3; i++) {
      for (const p of cellAt(i, j)) {
        const t = taken.get(p.id);
        if (t !== undefined && now - t < RESPAWN_DAYS) continue;
        if (world.covered && world.covered(p.x, p.z)) continue; // under a building
        const mesh = pickMeshes[p.item], n = counts[p.item];
        if (n >= mesh.instanceMatrix.count) continue;
        q.setFromAxisAngle(up, p.rot);
        m4.compose(v.set(p.x, height(p.x, p.z), p.z), q, sc.set(1, 1, 1));
        mesh.setMatrixAt(n, m4);
        counts[p.item] = n + 1;
        visible.push(p);
      }
    }
    for (const [k, mesh] of Object.entries(pickMeshes)) { mesh.count = counts[k]; mesh.instanceMatrix.needsUpdate = true; }
    // Plants within ~48 m: fruit hanging on them, stumps of the cut ones.
    near.plants = [];
    const bi = Math.floor(px / 32), bj = Math.floor(pz / 32);
    for (let j = bj - 1; j <= bj + 1; j++) for (let i = bi - 1; i <= bi + 1; i++) near.plants.push(...(chunked.get(`${i},${j}`) || []));
    const fc = { coco: 0, banane: 0, baies: 0 };
    let ns = 0;
    for (const it of near.plants) {
      const d2 = (it.x - px) ** 2 + (it.z - pz) ** 2;
      if (d2 > 48 * 48) continue;
      if (cut.has(it)) {
        if (ns < stumps.instanceMatrix.count && it.type !== 'buisson' && it.type !== 'fougere' && it.type !== 'bananier') {
          m4.compose(v.set(it.x, height(it.x, it.z) - 0.05, it.z), q.setFromAxisAngle(up, it.r), sc.setScalar(it.s * (it.type === 'palmier' || it.type === 'cocotier' ? 0.8 : 1.1)));
          stumps.setMatrixAt(ns++, m4);
        }
        continue;
      }
      const f = FRUIT[it.type];
      if (!f || !bearsFruit(it) || !hasFruit(it, now) || !fruitMeshes[f.item]) continue;
      const mesh = fruitMeshes[f.item];
      if (fc[f.item] >= mesh.instanceMatrix.count) continue;
      const c = vegetation.crown(it.type), cs = Math.cos(it.r), sn = Math.sin(it.r);
      const base = plantBase(height, it);
      let lx = c.x, lz = c.z, ly = c.top * 0.84;
      if (f.item === 'banane') { lx = c.x * 0.4 + 0.35; lz = c.z * 0.4; ly = c.top * 0.58; }
      if (f.item === 'baies') { lx = 0; lz = 0; ly = c.top * 0.42; }
      const wx = it.x + (lx * cs + lz * sn) * it.s, wz = it.z + (-lx * sn + lz * cs) * it.s;
      const k = f.item === 'baies' ? it.s * 0.95 : it.s;
      m4.compose(v.set(wx, base + ly * it.s, wz), q.setFromAxisAngle(up, it.r), sc.setScalar(k));
      mesh.setMatrixAt(fc[f.item]++, m4);
    }
    for (const [k, mesh] of Object.entries(fruitMeshes)) { mesh.count = fc[k] || 0; mesh.instanceMatrix.needsUpdate = true; }
    stumps.count = ns; stumps.instanceMatrix.needsUpdate = true;
    near.x = px; near.z = pz;
    dirty = false;
  }

  function hasFruit(it, now) {
    const d = picked.get(plantKey(it));
    return d === undefined || now - d >= FRUIT_DAYS;
  }

  return {
    group,
    /** Pickups lying near the last refresh point: [{id, item, x, z}]. */
    get pickups() { return visible; },
    /** Fruit or choppable plants near the last refresh point. */
    get plants() { return near.plants; },
    isCut: (it) => cut.has(it),
    /** Look again at what lies around (a building went up). */
    refresh() { dirty = true; },
    hasFruit: (it, now) => bearsFruit(it) && !cut.has(it) && hasFruit(it, now),
    update(dt, px, pz, now) {
      if (dirty || Math.hypot(px - near.x, pz - near.z) > 6) rebuild(px, pz, now);
      // Trees falling: they tip over away from the explorer, lie a moment, then sink away.
      for (let k = falling.length - 1; k >= 0; k--) {
        const f = falling[k];
        f.t += dt;
        const a = Math.min(1, (f.t / 1.7) ** 2) * (Math.PI / 2 - 0.12);
        const sink = Math.max(0, f.t - 3.4) * 0.9;
        const R = new THREE.Matrix4().makeRotationAxis(f.axis, a);
        const P = new THREE.Matrix4().makeTranslation(f.x, f.y - sink, f.z), Pi = new THREE.Matrix4().makeTranslation(-f.x, -f.y, -f.z);
        f.one.set(P.multiply(R).multiply(Pi).multiply(f.one.base));
        if (f.t > 1.7 && !f.landed) { f.landed = true; if (f.onLand) f.onLand(); }
        if (f.t > 5.2) { group.remove(f.one.group); falling.splice(k, 1); }
      }
      // Cut trees grow back after a while, out of sight.
      regrowT -= dt;
      if (regrowT <= 0) {
        regrowT = 2;
        for (const [it, d] of cut) {
          if (now - d < REGROW_DAYS || Math.hypot(it.x - px, it.z - pz) < 40) continue;
          cut.delete(it);
          vegetation.setHidden(it, false);
          colliders.setPlant(it, true);
          dirty = true;
        }
      }
    },
    /** Pick up a lying thing; returns its item id, or null if it is gone. */
    take(id, now) {
      const p = visible.find((x) => x.id === id);
      if (!p) return null;
      taken.set(id, now);
      dirty = true;
      return p.item;
    },
    /** Gather a tree's fruit: {item, n} or null. */
    pickFruit(it, now, rand = Math.random) {
      const f = FRUIT[it.type];
      if (!f || !this.hasFruit(it, now)) return null;
      picked.set(plantKey(it), now);
      dirty = true;
      return { item: f.item, n: f.n[0] + Math.floor(rand() * (f.n[1] - f.n[0] + 1)) };
    },
    /**
     * Bring a tree down: it disappears from the forest and falls away from (fromX, fromZ).
     * onLand() is called when it hits the ground. Returns what it gives.
     */
    fell(it, now, fromX, fromZ, onLand) {
      const c = CHOP[it.type];
      if (!c || cut.has(it)) return null;
      cut.set(it, now);
      vegetation.setHidden(it, true);
      colliders.setPlant(it, false);
      const one = vegetation.single(it);
      group.add(one.group);
      const dx = it.x - fromX, dz = it.z - fromZ, l = Math.hypot(dx, dz) || 1;
      const y = plantBase(height, it);
      falling.push({ one, t: 0, x: it.x, y, z: it.z, axis: new THREE.Vector3(dz / l, 0, -dx / l), onLand, landed: false });
      dirty = true;
      return { ...c.give };
    },
    toJSON() {
      return {
        taken: Object.fromEntries(taken),
        picked: Object.fromEntries(picked),
        cut: Object.fromEntries([...cut].map(([it, d]) => [plantKey(it), d])),
      };
    },
    /** Forget pickups and fruit that have long come back (keeps the save small). */
    prune(now) {
      for (const [k, d] of taken) if (now - d > RESPAWN_DAYS) taken.delete(k);
      for (const [k, d] of picked) if (now - d > FRUIT_DAYS) picked.delete(k);
    },
  };
}
