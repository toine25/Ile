import { describe, it, expect } from 'vitest';
import { buildColliders } from '../src/world/colliders.js';
import { createPlayerState, stepPlayer, PLAYER_RADIUS } from '../src/player/movement.js';

const tree = { x: 0, z: -6, r: 0.5 };
const cols = buildColliders([]);
cols.add(tree);
const env = { height: () => 5, wave: () => 0, t: 0, colliders: (x, z) => cols.query(x, z) };
const step = (s, inp, n) => { for (let i = 0; i < n; i++) stepPlayer(s, inp, 0, 1 / 30, env); };

describe('colliders', () => {
  it('query returns nearby circles only', () => {
    const c = buildColliders([]);
    c.add({ x: 0, z: 0, r: 1 });
    c.add({ x: 200, z: 200, r: 1 });
    expect(c.query(1, 1).length).toBe(1);
    expect(c.query(100, 100).length).toBe(0);
  });

  it('a tree stops the player at its trunk', () => {
    const s = createPlayerState(0, 0, env);
    step(s, { mx: 0, mz: 1, run: true, jump: false }, 90);
    const d = Math.hypot(s.pos[0] - tree.x, s.pos[2] - tree.z);
    expect(d).toBeGreaterThanOrEqual(tree.r + PLAYER_RADIUS - 0.02);
    expect(s.pos[2]).toBeGreaterThan(tree.z); // never got past it
  });

  it('walking at an angle slides around the trunk', () => {
    const s = createPlayerState(0.3, 0, env);
    step(s, { mx: 0, mz: 1, run: false, jump: false }, 120);
    expect(s.pos[2]).toBeLessThan(tree.z - 1); // went past along its side
  });

  it('starting inside a trunk pushes the player out', () => {
    const s = createPlayerState(0.1, -6, env);
    step(s, { mx: 0, mz: 0, run: false, jump: false }, 5);
    expect(Math.hypot(s.pos[0] - tree.x, s.pos[2] - tree.z)).toBeGreaterThanOrEqual(tree.r + PLAYER_RADIUS - 0.02);
  });

  it('exact centre overlap never produces NaN', () => {
    const s = createPlayerState(0, -6, env);
    step(s, { mx: 0, mz: 0, run: false, jump: false }, 3);
    expect(Number.isFinite(s.pos[0] + s.pos[2])).toBe(true);
  });
});
