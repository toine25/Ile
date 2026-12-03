import { describe, it, expect } from 'vitest';
import { createPlayerState, stepPlayer } from '../src/player/movement.js';
import { buildHeightfield, sampleHeight } from '../src/world/terrain.js';
import { waveHeightAt } from '../src/world/ocean.js';
import { VOLCANO, WORLD_LIMIT } from '../src/config.js';

const flat = { height: () => 5, wave: () => 0, t: 0 };
const hf = buildHeightfield();
const island = { height: (x, z) => sampleHeight(hf, x, z), wave: (x, z, t) => waveHeightAt(x, z, t), t: 0 };
const idle = { mx: 0, mz: 0, run: false, jump: false };
const fwd = { mx: 0, mz: 1, run: false, jump: false };

describe('player movement', () => {
  it('walks about 4.5 m per second once up to speed', () => {
    const s = createPlayerState(0, 0, flat);
    for (let i = 0; i < 60; i++) stepPlayer(s, fwd, 0, 1 / 60, flat);
    const z0 = s.pos[2];
    for (let i = 0; i < 60; i++) stepPlayer(s, fwd, 0, 1 / 60, flat);
    expect(Math.abs(s.pos[2] - z0)).toBeGreaterThan(4.2);
    expect(Math.abs(s.pos[2] - z0)).toBeLessThan(4.8);
    expect(s.pos[2]).toBeLessThan(z0); // camera yaw 0 looks north (-z)
  });

  it('runs about twice as fast', () => {
    const s = createPlayerState(0, 0, flat);
    const run = { ...fwd, run: true };
    for (let i = 0; i < 60; i++) stepPlayer(s, run, 0, 1 / 60, flat);
    const z0 = s.pos[2];
    for (let i = 0; i < 60; i++) stepPlayer(s, run, 0, 1 / 60, flat);
    expect(Math.abs(s.pos[2] - z0)).toBeGreaterThan(8.4);
  });

  it('never produces NaN and never sinks into the ground while walking', () => {
    let seed = 1;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const s = createPlayerState(-200, 100, island);
    for (let i = 0; i < 10000; i++) {
      const inp = { mx: rnd() * 2 - 1, mz: rnd() * 2 - 1, run: rnd() > 0.5, jump: rnd() > 0.97 };
      island.t = i / 30;
      stepPlayer(s, inp, rnd() * 6.28, 1 / 30, island);
      expect(Number.isFinite(s.pos[0] + s.pos[1] + s.pos[2])).toBe(true);
      if (s.mode === 'walk') expect(s.pos[1]).toBeGreaterThanOrEqual(island.height(s.pos[0], s.pos[2]) - 0.05);
    }
  });

  it('swims in deep water at the surface', () => {
    const s = createPlayerState(900, 0, island);
    stepPlayer(s, idle, 0, 1 / 30, island);
    expect(s.mode).toBe('swim');
    expect(Math.abs(s.pos[1] - (island.wave(s.pos[0], s.pos[2], island.t) - 1.2))).toBeLessThan(0.6);
  });

  it('a current brings a far swimmer back', () => {
    const s = createPlayerState(1200, 0, island);
    for (let i = 0; i < 60 * 30; i++) stepPlayer(s, idle, 0, 1 / 30, island);
    expect(Math.hypot(s.pos[0], s.pos[2])).toBeLessThan(WORLD_LIMIT + 50);
  });

  it('pushes the player out of the lava lake', () => {
    const s = createPlayerState(VOLCANO.x + 2, VOLCANO.z, island);
    for (let i = 0; i < 5 * 30; i++) stepPlayer(s, idle, 0, 1 / 30, island);
    expect(Math.hypot(s.pos[0] - VOLCANO.x, s.pos[2] - VOLCANO.z)).toBeGreaterThan(VOLCANO.craterRadius * 0.55);
  });

  it('can always climb out of the crater', () => {
    const s = createPlayerState(VOLCANO.x + 30, VOLCANO.z, island);
    for (let i = 0; i < 20 * 30; i++) stepPlayer(s, { mx: 1, mz: 0, run: true, jump: false }, 0, 1 / 30, island);
    expect(Math.hypot(s.pos[0] - VOLCANO.x, s.pos[2] - VOLCANO.z)).toBeGreaterThan(VOLCANO.craterRadius + 5);
  });

  it('clamps huge time steps', () => {
    const a = createPlayerState(0, 0, flat), b = createPlayerState(0, 0, flat);
    stepPlayer(a, fwd, 0, 5, flat);
    stepPlayer(b, fwd, 0, 0.1, flat);
    expect(a.pos).toEqual(b.pos);
  });
});
