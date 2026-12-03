import { describe, it, expect } from 'vitest';
import { WAVES, waveHeightAt } from '../src/world/ocean.js';

describe('waves', () => {
  const maxAmp = WAVES.reduce((s, w) => s + w.amp, 0);

  it('stays within the summed amplitude', () => {
    for (let i = 0; i < 5000; i++) {
      const h = waveHeightAt(Math.sin(i) * 800, Math.cos(i * 1.3) * 800, i * 0.07);
      expect(Math.abs(h)).toBeLessThanOrEqual(maxAmp + 1e-9);
    }
  });

  it('moves with time', () => {
    let diff = 0;
    for (let i = 0; i < 50; i++) diff += Math.abs(waveHeightAt(i * 3, 10, 0) - waveHeightAt(i * 3, 10, 1.3));
    expect(diff).toBeGreaterThan(1);
  });

  it('is calmer in shallow water', () => {
    let deep = 0, shallow = 0;
    for (let i = 0; i < 200; i++) {
      deep += Math.abs(waveHeightAt(i * 2.1, i * 0.7, i * 0.05, 40));
      shallow += Math.abs(waveHeightAt(i * 2.1, i * 0.7, i * 0.05, 1));
    }
    expect(shallow).toBeLessThan(deep * 0.5);
  });
});
