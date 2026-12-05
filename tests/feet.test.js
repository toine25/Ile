import { describe, it, expect } from 'vitest';
import { paintFeet, createFootMap } from '../src/world/feet.js';
import { U, COMMON_GLSL } from '../src/world/shading.js';

describe('shade at plant feet', () => {
  it('darkens the ground at a trunk and nowhere else', () => {
    const d = paintFeet([{ type: 'feuillu', x: 10, z: 10, s: 1 }], 10, 10, 128, 32);
    const at = (x, z) => d[Math.floor((z - 10 + 32) / 64 * 128) * 128 + Math.floor((x - 10 + 32) / 64 * 128)];
    expect(at(10, 10)).toBeGreaterThan(128);
    expect(at(16, 10)).toBe(0);
  });
  it('ignores plants outside the map', () => {
    const d = paintFeet([{ type: 'feuillu', x: 100, z: 10, s: 1 }], 0, 0, 128, 32);
    expect(d.every((v) => v === 0)).toBe(true);
  });
  it('fades the shade before the edge of the map, so it never pops in while walking', () => {
    const map = createFootMap([], 128, 32);
    for (let t = 0; t < 400; t++) {
      const x = 3 + t * 0.37, z = -5 + Math.sin(t * 0.05) * 30;
      map.update(x, z);
      const f = U.uFootFocus.value, b = U.uFootBox.value;
      expect([f.x, f.y]).toEqual([x, z]);
      expect(f.z).toBeGreaterThanOrEqual(12);
      expect(f.w).toBeGreaterThan(f.z);
      // Every point where the shade still shows (closer than the fade end) lies inside the painted box.
      expect(x - f.w).toBeGreaterThanOrEqual(b.x - b.z);
      expect(x + f.w).toBeLessThanOrEqual(b.x + b.z);
      expect(z - f.w).toBeGreaterThanOrEqual(b.y - b.z);
      expect(z + f.w).toBeLessThanOrEqual(b.y + b.z);
    }
    expect(COMMON_GLSL).toMatch(/float footShade[\s\S]*uFootFocus[\s\S]*\n\}/);
  });
});
