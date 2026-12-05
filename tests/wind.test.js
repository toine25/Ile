import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { windStrength, windGust } from '../src/world/wind.js';
import { ambienceLevels } from '../src/audio/mix.js';
import { COMMON_GLSL } from '../src/world/shading.js';

describe('wind', () => {
  it('changes strength slowly over time, within calm and strong', () => {
    let lo = 9, hi = -9, prev = windStrength(0), maxStep = 0;
    for (let t = 0; t <= 20000; t += 1) {
      const w = windStrength(t);
      lo = Math.min(lo, w); hi = Math.max(hi, w);
      maxStep = Math.max(maxStep, Math.abs(w - prev)); prev = w;
    }
    expect(lo).toBeGreaterThanOrEqual(0.45);
    expect(hi).toBeLessThanOrEqual(1.15);
    expect(hi - lo).toBeGreaterThan(0.3);
    expect(maxStep).toBeLessThan(0.02);
  });
  it('rolls gusts across the island, in trees and grass alike', () => {
    expect(COMMON_GLSL).toContain('float windGust(vec2 xz)');
    const s = readFileSync('src/world/vegetation.js', 'utf8');
    expect(s.slice(s.indexOf('const VEG_VS'), s.indexOf('const VEG_FS'))).toContain('windGust(');
    expect(s.slice(s.indexOf('const GRASS_VS'), s.indexOf('const GRASS_FS'))).toContain('windGust(');
    expect(readFileSync('src/main.js', 'utf8')).toMatch(/U\.uWindK\.value = windStrength\(/);
  });
  it('moves a gust downwind, about 20 m per second', () => {
    const wd = [0.8, 0.3], l = Math.hypot(...wd), d = [wd[0] / l, wd[1] / l];
    // The strongest point along the wind line at t = 0 and t = 1.
    const peak = (t) => { let best = -1, at = 0; for (let s = 0; s < 140; s += 0.5) { const g = windGust(d[0] * s, d[1] * s, t, wd, 1); if (g > best) { best = g; at = s; } } return at; };
    const step = peak(1) - peak(0);
    expect(step).toBeGreaterThan(15);
    expect(step).toBeLessThan(25);
    expect(windGust(0, 0, 0, wd, 0)).toBe(0);
  });
  it('makes the leaves rustle louder in a gust', () => {
    const env = { shoreDist: 200, altitude: 20, biome: 'jungle', night: 0, tod: 0.4, volcanoDist: 999, craterDist: 999, cascadeDist: 999, springsDist: 999, swimming: false, wading: 0 };
    const calm = ambienceLevels({ ...env, gust: 0.2 }), strong = ambienceLevels({ ...env, gust: 1 });
    expect(strong.leaves).toBeGreaterThan(calm.leaves * 1.3);
    expect(strong.wind).toBeGreaterThan(calm.wind);
    expect(ambienceLevels(env).leaves).toBeGreaterThan(0);  // no gust given: as before
  });
});
