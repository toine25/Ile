import { describe, it, expect } from 'vitest';
import { createNoise2D, fbm } from '../src/world/noise.js';

describe('noise', () => {
  it('is deterministic for a seed', () => {
    const a = createNoise2D(42), b = createNoise2D(42);
    for (let i = 0; i < 50; i++) expect(a(i * 0.37, i * 1.13)).toBe(b(i * 0.37, i * 1.13));
  });

  it('differs between seeds', () => {
    const a = createNoise2D(1), b = createNoise2D(2);
    let diff = 0;
    for (let i = 0; i < 50; i++) diff += Math.abs(a(i * 0.37, i * 1.13) - b(i * 0.37, i * 1.13));
    expect(diff).toBeGreaterThan(1);
  });

  it('stays within [-1, 1] and is not constant', () => {
    const n = createNoise2D(7);
    let min = Infinity, max = -Infinity;
    for (let i = 0; i < 10000; i++) {
      const v = n(Math.sin(i) * 500, Math.cos(i * 1.7) * 500);
      min = Math.min(min, v); max = Math.max(max, v);
    }
    expect(min).toBeGreaterThanOrEqual(-1);
    expect(max).toBeLessThanOrEqual(1);
    expect(max - min).toBeGreaterThan(1);
  });

  it('fbm stays roughly within [-1, 1]', () => {
    const n = createNoise2D(9);
    for (let i = 0; i < 2000; i++) {
      const v = fbm(n, i * 0.13, i * 0.07);
      expect(Math.abs(v)).toBeLessThanOrEqual(1.0001);
    }
  });
});
