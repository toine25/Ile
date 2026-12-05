import { describe, it, expect } from 'vitest';
import { postMode, GRADE, BLOOM } from '../src/world/post.js';

const ok = { isWebGL2: true, halfFloat: true };
describe('cinema finish', () => {
  it('blooms on moyen and haut, grades only on bas', () => {
    expect(postMode('bas', ok)).toBe('grade');
    expect(postMode('moyen', ok)).toBe('bloom+grade');
    expect(postMode('haut', ok)).toBe('bloom+grade');
  });
  it('draws directly where float targets are missing', () => {
    expect(postMode('haut', { isWebGL2: false, halfFloat: false })).toBe('direct');
    expect(postMode('moyen', { isWebGL2: true, halfFloat: false })).toBe('direct');
  });
  it('uses the look chosen on the prototype', () => {
    expect(GRADE).toEqual({ sharpen: 1.0, saturation: 1.25, contrast: 1.2, shadows: [-0.05, 0.0, 0.1], highlights: [0.06, 0.028, -0.045], vignette: 0.55 });
    expect(BLOOM).toEqual({ strength: 0.42, radius: 0.45, threshold: 0.93 });
  });
});
