import { describe, it, expect } from 'vitest';
import { paintFeet } from '../src/world/feet.js';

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
});
