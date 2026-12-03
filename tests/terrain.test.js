import { describe, it, expect } from 'vitest';
import { heightAt, biomeAt, moistureAt, buildHeightfield, sampleHeight } from '../src/world/terrain.js';
import { VOLCANO } from '../src/config.js';

describe('terrain heights', () => {
  it('island centre is dry land', () => {
    expect(heightAt(0, 0)).toBeGreaterThan(5);
  });

  it('far out is deep sea', () => {
    expect(heightAt(900, 0)).toBeLessThan(-10);
    expect(heightAt(0, -950)).toBeLessThan(-10);
  });

  it('volcano rim stands around 180 m', () => {
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
      const x = VOLCANO.x + Math.cos(a) * VOLCANO.craterRadius;
      const z = VOLCANO.z + Math.sin(a) * VOLCANO.craterRadius;
      const h = heightAt(x, z);
      expect(h).toBeGreaterThanOrEqual(165);
      expect(h).toBeLessThanOrEqual(195);
    }
  });

  it('crater centre is a bowl at least 20 m below the rim', () => {
    const rim = heightAt(VOLCANO.x + VOLCANO.craterRadius, VOLCANO.z);
    expect(rim - heightAt(VOLCANO.x, VOLCANO.z)).toBeGreaterThan(20);
    expect(heightAt(VOLCANO.x, VOLCANO.z)).toBeLessThan(VOLCANO.lavaLevel);
  });

  it('south lagoon is shallow water', () => {
    const h = heightAt(0, 520);
    expect(h).toBeGreaterThanOrEqual(-5);
    expect(h).toBeLessThanOrEqual(0);
  });
});

describe('biomes', () => {
  it('a grid over the island finds all 8 biomes', () => {
    const seen = new Set();
    for (let i = 0; i < 200; i++) for (let j = 0; j < 200; j++) {
      seen.add(biomeAt(-800 + i * 8, -800 + j * 8));
    }
    for (const b of ['ocean', 'plage', 'lagon', 'savane', 'jungle', 'foret', 'volcan', 'falaises']) {
      expect(seen.has(b), b).toBe(true);
    }
  });

  it('west is drier than east', () => {
    expect(moistureAt(-400, 0)).toBeLessThan(moistureAt(400, 0));
    for (let i = 0; i < 100; i++) {
      const m = moistureAt(i * 13 - 650, i * 7 - 350);
      expect(m).toBeGreaterThanOrEqual(0);
      expect(m).toBeLessThanOrEqual(1);
    }
  });
});

describe('heightfield', () => {
  it('bilinear sampling tracks the analytic height', () => {
    const hf = buildHeightfield();
    let bad = 0;
    const N = 2000;
    for (let i = 0; i < N; i++) {
      const x = Math.sin(i * 12.9898) * 650, z = Math.cos(i * 78.233) * 650;
      if (Math.abs(sampleHeight(hf, x, z) - heightAt(x, z)) > 0.5) bad++;
    }
    expect(bad / N).toBeLessThan(0.03);
  });

  it('sampling outside the field returns deep sea', () => {
    const hf = buildHeightfield();
    expect(sampleHeight(hf, 5000, 5000)).toBeLessThan(-10);
  });
});
