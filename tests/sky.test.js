import { describe, it, expect } from 'vitest';
import { skyState, createSky } from '../src/world/sky.js';
import { createDayCycle } from '../src/game/daycycle.js';
import { DAY_LENGTH } from '../src/config.js';

describe('skyState', () => {
  it('sun is below the horizon at midnight and high at noon', () => {
    expect(skyState(0).sunDir[1]).toBeLessThan(0);
    expect(skyState(0.5).sunDir[1]).toBeGreaterThan(0.8);
  });

  it('sunset horizon is warm', () => {
    const s = skyState(0.75);
    expect(s.skyHorizon[0]).toBeGreaterThan(s.skyHorizon[2]);
  });

  it('stars show at night only', () => {
    expect(skyState(0).starAlpha).toBeCloseTo(1, 2);
    expect(skyState(0.5).starAlpha).toBeCloseTo(0, 2);
  });

  it('is continuous over the day', () => {
    for (let t = 0; t < 1; t += 0.01) {
      const a = skyState(t), b = skyState(t + 0.001);
      for (let k = 0; k < 3; k++) {
        expect(Math.abs(a.skyHorizon[k] - b.skyHorizon[k])).toBeLessThan(0.05);
        expect(Math.abs(a.lightDir[k] - b.lightDir[k])).toBeLessThan(0.08);
      }
      expect(Math.abs(a.sunIntensity - b.sunIntensity)).toBeLessThan(0.05);
    }
  });

  it('main light always comes from above the horizon', () => {
    for (let t = 0; t < 1; t += 0.005) expect(skyState(t).lightDir[1]).toBeGreaterThan(0.05);
  });
});

describe('sky dome', () => {
  it('draws its clouds in the dome, with no cloud meshes', () => {
    const sky = createSky();
    const meshes = []; sky.group.traverse((o) => { if (o.isMesh) meshes.push(o); });
    expect(meshes).toHaveLength(1);
    expect(meshes[0].material.fragmentShader).toContain('float cloudLayer(');
  });
});

describe('day cycle', () => {
  it('advances one full day in DAY_LENGTH seconds and wraps', () => {
    const d = createDayCycle(0.3);
    for (let i = 0; i < DAY_LENGTH; i++) d.update(1);
    expect(d.tod).toBeCloseTo(0.3, 5);
  });

  it('speed 0 pauses time', () => {
    const d = createDayCycle(0.6);
    d.speed = 0;
    d.update(100);
    expect(d.tod).toBe(0.6);
  });
});
