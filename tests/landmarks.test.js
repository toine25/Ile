import { describe, it, expect } from 'vitest';
import { buildHeightfield, sampleHeight } from '../src/world/terrain.js';
import { createLandmarks, lavaRadius, RUIN_YAW, LANDMARKS } from '../src/world/landmarks.js';
import { ruinFloor, RUIN_TIERS, RUIN_STEP } from '../src/world/places.js';
import { POOLS, TERRACES, VOLCANO } from '../src/config.js';
import { stepPlayer, createPlayerState, LAVA_RADIUS } from '../src/player/movement.js';

const hf = buildHeightfield();
const L = createLandmarks(hf);
const terrace = TERRACES.find((t) => t.id === 'ruines');
const ground = (x, z) => Math.max(sampleHeight(hf, x, z), L.floor(x, z));

describe('landmarks', () => {
  it('builds every place as its own group', () => {
    const names = L.group.children.map((c) => c.name);
    for (const l of LANDMARKS) expect(names, l.id).toContain(l.id);
  });

  it('lets the explorer climb the ruins stairs one low step at a time', () => {
    const c = Math.cos(RUIN_YAW), s = Math.sin(RUIN_YAW);
    let prev = ground(terrace.x + s * 9, terrace.z + c * 9);
    for (let lz = 9; lz >= 0; lz -= 0.1) {
      const y = ground(terrace.x + s * lz, terrace.z + c * lz);
      expect(y - prev, `lz ${lz.toFixed(1)}`).toBeLessThan(0.2);
      prev = y;
    }
    expect(prev).toBeCloseTo(terrace.level + RUIN_STEP * RUIN_TIERS.length, 5);
  });

  it('keeps the ruins floor off the rest of the island', () => {
    expect(ruinFloor(terrace, RUIN_YAW, terrace.x + 12, terrace.z)).toBe(-Infinity);
    expect(ruinFloor(terrace, RUIN_YAW, 0, 0)).toBe(-Infinity);
  });

  it('leaves the ruins stairs free of pillars', () => {
    const c = Math.cos(RUIN_YAW), s = Math.sin(RUIN_YAW);
    for (let lz = 8; lz >= 0; lz -= 0.25) for (const lx of [-0.6, 0, 0.6]) {
      const x = terrace.x + c * lx + s * lz, z = terrace.z - s * lx + c * lz;
      for (const k of L.colliders) {
        if (Math.hypot(k.x - terrace.x, k.z - terrace.z) < 0.1) continue; // the altar on top
        expect(Math.hypot(x - k.x, z - k.z), `${lx},${lz}`).toBeGreaterThan(k.r + 0.35);
      }
    }
  });

  it('fills the lava lake right up to the crater wall, inside the push-back ring', () => {
    const r = lavaRadius();
    expect(r).toBeGreaterThan(18);
    expect(r).toBeLessThan(LAVA_RADIUS);
    expect(Math.abs(sampleHeight(hf, VOLCANO.x + r, VOLCANO.z) - VOLCANO.lavaLevel)).toBeLessThan(2.5);
  });

  it('lets a jump clear the wreck barrels and crate, the fallen pillar and the low rocks of the pool', () => {
    const low = L.colliders.filter((c) => c.h > 0);
    expect(low.length).toBeGreaterThanOrEqual(8);
    for (const c of low) { expect(c.h).toBeLessThan(1.3); expect(c.sea).toBe(false); }
  });

  it('keeps a swimmer out of the sea stacks', () => {
    const stack = L.colliders.find((c) => c.sea && sampleHeight(hf, c.x, c.z) < -3);
    expect(stack).toBeTruthy();
    const env = { height: ground, wave: () => 0, t: 0, colliders: () => [stack] };
    const p = createPlayerState(stack.x - stack.r - 3, stack.z, env);
    expect(p.mode).toBe('swim');
    let closest = Infinity;
    for (let i = 0; i < 240; i++) {
      stepPlayer(p, { mx: 1, mz: 0.15, run: false, jump: false }, 0, 1 / 30, env);
      closest = Math.min(closest, Math.hypot(p.pos[0] - stack.x, p.pos[2] - stack.z));
    }
    expect(closest).toBeGreaterThan(stack.r);
  });

  it('pours the waterfall into its pool without cutting through the cliff', () => {
    const fall = L.group.getObjectByName('cascade').children.find((m) => m.geometry.attributes.aLen);
    const pos = fall.geometry.attributes.position, pool = POOLS.find((p) => p.id === 'cascade');
    for (let i = 1; i < pos.count; i += 3) {
      expect(pos.getY(i) - sampleHeight(hf, pos.getX(i), pos.getZ(i)), `vertex ${i}`).toBeGreaterThan(-0.05);
    }
    const end = pos.count - 2;
    expect(Math.hypot(pos.getX(end) - pool.x, pos.getZ(end) - pool.z)).toBeLessThan(pool.r - 1);
  });
});
