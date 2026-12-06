import { describe, it, expect } from 'vitest';
import { buildColliders } from '../src/world/colliders.js';
import { createPlayerState, stepPlayer, surfaceAt, MOVE, PLAYER_RADIUS } from '../src/player/movement.js';
import { createStructures } from '../src/world/structures.js';
import { plantBase } from '../src/world/vegetation.js';

// Flat ground at y = 2 with the given solid circles; the explorer starts at the origin looking north (-z).
function world(circles) {
  const cols = buildColliders([]);
  for (const c of circles) cols.add(c);
  return { height: () => 2, wave: () => -10, t: 0, colliders: (x, z) => cols.query(x, z) };
}
const DT = 1 / 60;
// Walk or run north for n frames; jump once on frame `jumpAt`. Returns the track [{z, y, mode}].
function go(env, { run = true, jumpAt = -1, n = 180, start = [0, 0] } = {}) {
  const s = createPlayerState(start[0], start[1], env), track = [];
  for (let i = 0; i < n; i++) {
    stepPlayer(s, { mx: 0, mz: 1, run, jump: i === jumpAt }, 0, DT, env);
    track.push({ z: s.pos[2], y: s.pos[1], mode: s.mode });
  }
  return { s, track };
}

describe('jumping over obstacles', () => {
  it('jumps about 1.6 m high', () => {
    const env = world([]);
    const { track } = go(env, { jumpAt: 0, n: 60 });
    const top = Math.max(...track.map((p) => p.y)) - 2;
    expect(top).toBeGreaterThan(1.6);
    expect(top).toBeLessThan(1.8);
    expect(MOVE.jump * MOVE.jump / (2 * MOVE.gravity)).toBeCloseTo(top, 1);
  });
  it('a fallen trunk stops a walker, a jump carries them over it', () => {
    const log = { x: 0, z: -4, r: 0.5, h: 0.9 };
    const walk = go(world([log]), { run: false, n: 240 });
    expect(walk.s.pos[2]).toBeGreaterThan(log.z + log.r + PLAYER_RADIUS - 0.05);
    const jump = go(world([log]), { jumpAt: 12 });
    expect(jump.s.pos[2]).toBeLessThan(log.z - 3);
  });
  it('lands on a rock, stands on it, then walks off and falls back down', () => {
    const rock = { x: 0, z: -5, r: 1.6, h: 1.2 };
    const { track, s } = go(world([rock]), { jumpAt: 22, n: 200, run: false });
    const on = track.filter((p) => Math.abs(p.z - rock.z) < rock.r - 0.4);
    expect(on.length).toBeGreaterThan(5);
    for (const p of on) { expect(p.y).toBeCloseTo(3.2, 2); expect(p.mode).toBe('walk'); }
    // Off the far side: through the air, then on the ground again.
    const after = track.filter((p) => p.z < rock.z - rock.r - 0.3);
    expect(after.some((p) => p.mode === 'air')).toBe(true);
    expect(s.pos[1]).toBe(2);
    expect(s.mode).toBe('walk');
  });
  it('steps onto something low without jumping', () => {
    const step = { x: 0, z: -4, r: 1.5, h: 0.25 };
    const { track } = go(world([step]), { run: false, n: 120 });
    const on = track.filter((p) => Math.abs(p.z - step.z) < 1);
    expect(on.length).toBeGreaterThan(3);
    for (const p of on) expect(p.y).toBeCloseTo(2.25, 2);
  });
  it('a tree is still too tall to jump over', () => {
    const tree = { x: 0, z: -4, r: 0.5 };
    const { s } = go(world([tree]), { jumpAt: 14 });
    expect(s.pos[2]).toBeGreaterThan(tree.z);
  });
  it('a bush can be jumped over but not stood on', () => {
    const bush = { x: 0, z: -5, r: 0.9, h: 0.9, soft: true };
    const over = go(world([bush]), { jumpAt: 18 });
    expect(over.s.pos[2]).toBeLessThan(bush.z - 2);
    expect(over.track.every((p) => p.mode === 'air' || p.y === 2)).toBe(true);
  });
  it('stands on the top of the model, which sits on its own base, not on the ground at its centre', () => {
    // A rock sunk into the ground: its base is 0.5 m below the terrain, its top 1.2 m above that base.
    const rock = { x: 0, z: -5, r: 1.6, h: 1.2, base: 1.5 };
    const { track } = go(world([rock]), { jumpAt: 22, n: 120, run: false });
    const on = track.filter((p) => Math.abs(p.z - rock.z) < rock.r - 0.4 && p.mode === 'walk');
    expect(on.length).toBeGreaterThan(5);
    for (const p of on) expect(p.y).toBeCloseTo(2.7, 2);
  });
  it('gives the feet the top they stand on, and the ground beside it', () => {
    const env = world([{ x: 0, z: 0, r: 1, h: 1 }]);
    expect(surfaceAt(env, 0, 0, 3)).toBe(3);
    expect(surfaceAt(env, 0, 0, 2)).toBe(2);   // below its top: not standing on it
    expect(surfaceAt(env, 3, 0, 3)).toBe(2);
  });
});

describe('what can be jumped', () => {
  it('rocks and fallen trunks have a top, trees have none, bushes are soft', () => {
    const items = [
      { type: 'rocher', x: 0, z: 0, s: 1.5, r: 0 },
      { type: 'tronc', x: 20, z: 0, s: 1, r: 0 },
      { type: 'buisson', x: 40, z: 0, s: 1.2, r: 0 },
      { type: 'feuillu', x: 60, z: 0, s: 1, r: 0 },
    ];
    // Sloping ground, as on the island: the model's base is its lowest ground, sunk a little.
    const height = (x, z) => 3 + 0.2 * x - 0.1 * z;
    const c = buildColliders(items, height);
    const rock = c.circlesOf(items[0])[0], log = c.circlesOf(items[1]);
    // The tops measured on the models: a rock rises 0.85 of its size above its base, a trunk 0.93.
    expect(rock.h).toBeCloseTo(0.85 * 1.5, 5);
    expect(rock.base).toBeCloseTo(plantBase(height, items[0]), 9);
    expect(log.every((k) => Math.abs(k.h - 0.93) < 1e-9)).toBe(true);
    // The whole trunk is one model at one height: every circle along it has the same base.
    expect(log.every((k) => k.base === plantBase(height, items[1]))).toBe(true);
    expect(c.circlesOf(items[2])[0]).toMatchObject({ soft: true });
    expect(c.circlesOf(items[2])[0].h).toBeCloseTo(0.9 * 1.2, 5);
    expect(c.circlesOf(items[3])[0].h).toBeUndefined();
  });
  it('without the ground, a top is measured from the ground under the circle', () => {
    const it0 = { type: 'rocher', x: 0, z: 0, s: 1, r: 0 };
    expect(buildColliders([it0]).circlesOf(it0)[0].base).toBeUndefined();
  });
  it('low buildings can be jumped, houses cannot', () => {
    const added = [];
    const S = createStructures({ add: (k) => added.push(k) });
    S.add('cloture', 0, 0, 0, 2, 0);
    S.add('banc', 10, 0, 0, 2, 0);
    S.add('cabane', 30, 30, 0, 4, 0);
    const of = (x0, x1) => added.filter((k) => Math.abs(k.x - x0) < x1);
    expect(of(0, 3).every((k) => k.h === 1.1)).toBe(true);
    expect(of(10, 2).every((k) => k.h === 0.55)).toBe(true);
    expect(added.filter((k) => k.x > 25).every((k) => k.h === undefined)).toBe(true);
  });
});
