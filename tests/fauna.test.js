import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import { createFauna, FAUNA_IDS, FAUNA_KIND } from '../src/fauna/index.js';
import { buildHeightfield, sampleHeight, findSpawn } from '../src/world/terrain.js';
import { waveHeightAt } from '../src/world/ocean.js';

const hf = buildHeightfield();
const env = {
  height: (x, z) => sampleHeight(hf, x, z),
  wave: (x, z, t) => waveHeightAt(x, z, t, Math.max(0, -sampleHeight(hf, x, z))),
  t: 0,
};
const spawn = findSpawn(env.height);
const DT = 1 / 20;

function sim(fauna, clock, seconds, tod, player, onFrame) {
  const n = Math.round(seconds / DT);
  for (let i = 0; i < n; i++) {
    clock.t += DT;
    env.t = clock.t;
    fauna.update(DT, clock.t, player, tod);
    if (onFrame) onFrame(fauna.targets(), i);
  }
}

describe('fauna', () => {
  const fauna = createFauna(new THREE.Scene(), env);
  const clock = { t: 0 };
  const player = [spawn.x, env.height(spawn.x, spawn.z), spawn.z];
  const day = new Set(), night = new Set();
  const bad = [];
  const check = (list) => {
    for (const a of list) {
      const g = env.height(a.x, a.z);
      const kind = FAUNA_KIND[a.id];
      if (kind === 'land' && g < -0.3) bad.push(`${a.id} in water (${g.toFixed(2)})`);
      if (kind === 'sea' && g >= 0) bad.push(`${a.id} on land (${g.toFixed(2)})`);
      if (kind === 'shore' && (g < -8 || g > 4)) bad.push(`${a.id} off the shore (${g.toFixed(2)})`);
      if (kind === 'shallow' && a.y - g < 0.5 && (g < -0.8 || g > 0.6)) bad.push(`${a.id} out of the shallows (${g.toFixed(2)})`);
    }
  };
  sim(fauna, clock, 60, 0.5, player, (list, i) => { for (const a of list) day.add(a.id); if (i % 10 === 0) check(list); });
  sim(fauna, clock, 60, 0.95, player, (list, i) => { for (const a of list) night.add(a.id); if (i % 10 === 0) check(list); });

  it('shows all twelve animals over two minutes', () => {
    expect(FAUNA_IDS.length).toBe(12);
    const all = new Set([...day, ...night]);
    expect(FAUNA_IDS.filter((id) => !all.has(id))).toEqual([]);
  });

  it('shows butterflies by day and fireflies at night', () => {
    expect(day.has('papillon')).toBe(true);
    expect(day.has('luciole')).toBe(false);
    expect(night.has('luciole')).toBe(true);
    expect(night.has('papillon')).toBe(false);
  });

  it('keeps land animals out of the water and sea animals off the land', () => {
    expect(bad.slice(0, 5)).toEqual([]);
  });

  it('gives every target a discovery radius', () => {
    for (const a of fauna.targets()) {
      expect(FAUNA_IDS).toContain(a.id);
      expect(a.r).toBeGreaterThan(0);
      expect(Number.isFinite(a.x + a.y + a.z)).toBe(true);
    }
  });
});

/** Nearest target of a species to (x, z). */
function nearest(fauna, id, x, z) {
  let best = null, bd = Infinity;
  for (const a of fauna.targets()) {
    if (a.id !== id) continue;
    const d = Math.hypot(a.x - x, a.z - z);
    if (d < bd) { bd = d; best = a; }
  }
  return best;
}

/** Walk the player straight at (tx, tz) from `dist` metres away at `speed` m/s for `secs`. */
function approach(fauna, clock, target, dist, speed, secs) {
  const ux = -target.x / Math.hypot(target.x, target.z), uz = -target.z / Math.hypot(target.x, target.z); // from the island centre side
  const p = [target.x + ux * dist, 0, target.z + uz * dist];
  p[1] = env.height(p[0], p[2]);
  sim(fauna, clock, 0.5, 0.5, p); // settle with the player standing there
  const n = Math.round(secs / DT);
  for (let i = 0; i < n; i++) {
    const dx = target.x - p[0], dz = target.z - p[2], l = Math.hypot(dx, dz);
    if (l > 2) { p[0] += (dx / l) * speed * DT; p[2] += (dz / l) * speed * DT; }
    p[1] = env.height(p[0], p[2]);
    clock.t += DT; env.t = clock.t;
    fauna.update(DT, clock.t, p, 0.5);
  }
  return p;
}

describe('fauna reactions', () => {
  it('gazelles run away from a running explorer', () => {
    const fauna = createFauna(new THREE.Scene(), env);
    const clock = { t: 0 };
    sim(fauna, clock, 1, 0.5, [0, 0, 0]);
    const g0 = nearest(fauna, 'gazelle', 0, 0);
    const start = { x: g0.x, z: g0.z };
    const p = approach(fauna, clock, g0, 24, 9, 1.6);
    const g1 = nearest(fauna, 'gazelle', start.x, start.z);
    expect(Math.hypot(g1.x - p[0], g1.z - p[2])).toBeGreaterThan(14);
  });

  it('gazelles let a calm walker come close', () => {
    const fauna = createFauna(new THREE.Scene(), env);
    const clock = { t: 0 };
    sim(fauna, clock, 1, 0.5, [0, 0, 0]);
    const g0 = nearest(fauna, 'gazelle', 0, 0);
    const start = { x: g0.x, z: g0.z };
    approach(fauna, clock, g0, 22, 2, 5); // ends ~12 m away
    const g1 = nearest(fauna, 'gazelle', start.x, start.z);
    expect(Math.hypot(g1.x - start.x, g1.z - start.z)).toBeLessThan(6);
  });

  it('crabs scuttle away from an explorer within 4 m', () => {
    const fauna = createFauna(new THREE.Scene(), env);
    const clock = { t: 0 };
    const p = [spawn.x, env.height(spawn.x, spawn.z), spawn.z];
    sim(fauna, clock, 1, 0.5, p);
    const c0 = nearest(fauna, 'crabe', spawn.x, spawn.z);
    const q = [c0.x + 2.5, env.height(c0.x + 2.5, c0.z), c0.z];
    sim(fauna, clock, 1.5, 0.5, q);
    const c1 = nearest(fauna, 'crabe', c0.x, c0.z);
    expect(Math.hypot(c1.x - q[0], c1.z - q[2])).toBeGreaterThan(4);
  });
});
