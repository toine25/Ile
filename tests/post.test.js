import { describe, it, expect } from 'vitest';
import { postMode, GRADE, BLOOM, gradeAt } from '../src/world/post.js';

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
  it('uses the look chosen on the prototype, tuned on the island', () => {
    expect(GRADE).toEqual({ sharpen: 1.6, saturation: 1.3, contrast: 1.32, shadows: [-0.025, 0.0, 0.05], highlights: [0.06, 0.028, -0.045], vignette: 0.55 });
    expect(BLOOM).toEqual({ strength: 0.42, radius: 0.45, threshold: 1.0 });
  });
  it('lets the eyes get used to the night: brighter, softer contrast, lighter corners, paler colours', () => {
    const d = gradeAt(0), n = gradeAt(1);
    expect(d).toEqual({ exposure: 1, contrast: GRADE.contrast, vignette: GRADE.vignette, saturation: GRADE.saturation });
    expect(n.exposure).toBeGreaterThanOrEqual(1.35);
    // Colours fade in the dark, as they do for the eye: the night reads as night, not a blue day.
    expect(n.saturation).toBeLessThan(0.85);
    expect(n.contrast).toBeLessThanOrEqual(1.1);
    expect(n.vignette).toBeGreaterThanOrEqual(0.75);
    const h = gradeAt(0.5);
    expect(h.exposure).toBeGreaterThan(d.exposure);
    expect(h.exposure).toBeLessThan(n.exposure);
  });
});
