import { describe, it, expect } from 'vitest';
import { snapCenter, shadowStrength } from '../src/world/sunShadow.js';
import { QUALITY } from '../src/config.js';

const sun = [-0.6, 0.6, 0.5];
describe('sun shadow', () => {
  it('is off on bas, wider and finer on haut', () => {
    expect(QUALITY.bas.shadow).toBeNull();
    expect(QUALITY.moyen.shadow).toEqual({ size: 1024, radius: 40 });
    expect(QUALITY.haut.shadow).toEqual({ size: 2048, radius: 60 });
  });
  it('keeps the box still while the explorer moves less than a texel', () => {
    const texel = (2 * 40) / 1024;
    const a = snapCenter([10, 3, 10], sun, 40, 1024), b = snapCenter([10 + texel * 0.3, 3, 10], sun, 40, 1024);
    expect(b).toEqual(a);
  });
  it('stays within one texel of the explorer', () => {
    const texel = (2 * 40) / 1024;
    for (const x of [0, 7.31, -123.9]) {
      const c = snapCenter([x, 5, 42.2], sun, 40, 1024);
      expect(Math.hypot(c[0] - x, c[1] - 5, c[2] - 42.2)).toBeLessThan(texel * 1.8);
    }
  });
  it('fades shadows at night and under a weak sun', () => {
    expect(shadowStrength([0.84, 0.82, 0.77], 0)).toBe(1);
    expect(shadowStrength([0.1, 0.12, 0.14], 1)).toBe(0);
    expect(shadowStrength([0.5, 0.3, 0.2], 0)).toBeCloseTo(0.7, 5);
  });
});
