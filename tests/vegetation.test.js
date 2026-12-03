import { describe, it, expect } from 'vitest';
import { scatter, plantBase } from '../src/world/vegetation.js';
import { FLORA } from '../src/world/flora.js';
import { heightAt, biomeAt } from '../src/world/terrain.js';
import { LANDMARK_POS } from '../src/config.js';

const items = scatter(7, 0.8);

describe('vegetation scatter', () => {
  it('is deterministic for a seed', () => {
    const again = scatter(7, 0.8);
    expect(again.length).toBe(items.length);
    expect(again.slice(0, 50)).toEqual(items.slice(0, 50));
  });

  it('fits the Moyen budget', () => {
    expect(items.length).toBeGreaterThan(3000);
    expect(items.length).toBeLessThanOrEqual(14000);
  });

  it('puts every plant in a biome that allows it, above water', () => {
    for (const it of items) {
      if (it.giant) continue;
      const h = heightAt(it.x, it.z);
      expect(h).toBeGreaterThanOrEqual(0.3);
      expect(FLORA[it.type].biomes[biomeAt(it.x, it.z, h)] || 0, `${it.type} in ${biomeAt(it.x, it.z, h)}`).toBeGreaterThan(0);
    }
  });

  it('keeps plants off steep slopes (rocks excepted)', () => {
    for (const it of items) {
      if (it.type === 'rocher' || it.giant) continue;
      const e = 2;
      const gx = (heightAt(it.x + e, it.z) - heightAt(it.x - e, it.z)) / (2 * e);
      const gz = (heightAt(it.x, it.z + e) - heightAt(it.x, it.z - e)) / (2 * e);
      expect(Math.atan(Math.hypot(gx, gz)) * 180 / Math.PI).toBeLessThan(42);
    }
  });

  it('has the signature plants of each landscape', () => {
    const inBiome = (type, biome) => items.some((it) => it.type === type && biomeAt(it.x, it.z) === biome);
    expect(inBiome('acacia', 'savane')).toBe(true);
    expect(inBiome('fromager', 'jungle')).toBe(true);
    expect(inBiome('cocotier', 'plage')).toBe(true);
    expect(inBiome('pin', 'foret')).toBe(true);
  });

  it('leaves landmarks clear, except the giant baobab at its place', () => {
    for (const it of items) {
      for (const [id, l] of Object.entries(LANDMARK_POS)) {
        if (it.giant && id === 'baobabgeant') continue;
        expect(Math.hypot(it.x - l.x, it.z - l.z), `${it.type} near ${id}`).toBeGreaterThan(l.clear);
      }
    }
    const giant = items.filter((it) => it.giant);
    expect(giant.length).toBe(1);
    expect(giant[0].type).toBe('baobab');
  });

  it('stands the giant baobab on gentle ground', () => {
    const b = LANDMARK_POS.baobabgeant;
    let mn = Infinity, mx = -Infinity;
    for (let a = 0; a < 16; a++) for (const r of [0, 6, 12]) {
      const h = heightAt(b.x + Math.cos(a * 0.39) * r, b.z + Math.sin(a * 0.39) * r);
      mn = Math.min(mn, h); mx = Math.max(mx, h);
    }
    expect(mx - mn).toBeLessThan(1.5);
  });

  it('never leaves a trunk floating above a slope', () => {
    const ground = { sample: (x, z) => heightAt(x, z) };
    for (const it of items.filter((_, i) => i % 7 === 0)) {
      const r = (FLORA[it.type].collide || 0.2) * it.s * 0.8;
      const y = plantBase((x, z) => ground.sample(x, z), it);
      for (let a = 0; a < 4; a++) {
        expect(y).toBeLessThanOrEqual(heightAt(it.x + Math.cos(a * 1.57) * r, it.z + Math.sin(a * 1.57) * r) + 0.01);
      }
    }
  });
});
