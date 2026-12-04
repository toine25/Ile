import { describe, it, expect } from 'vitest';
import { VOLCANO, POOLS, LANDMARK_POS, CASCADE } from '../src/config.js';
import { heightAt, biomeAt, buildHeightfield, sampleHeight } from '../src/world/terrain.js';
import { LAVA_FLOWS, lavaFlowAt, flowHeading, flowRidge, lavaRadius, FUMAROLES } from '../src/world/volcanoShape.js';
import {
  ERUPTION, eruptionSchedule, eruptionPower, shakeAmount, createEruptionClock, lavaParticles, createVolcanoFx,
} from '../src/world/volcano.js';
import { createLandmarks } from '../src/world/landmarks.js';
import { cragGaps } from '../src/world/places.js';

const along = (f, d) => {
  const dv = VOLCANO.craterRadius + d, a = flowHeading(f, dv);
  return [VOLCANO.x + Math.cos(a) * dv, VOLCANO.z + Math.sin(a) * dv];
};

describe('lava flows', () => {
  it('run from the crater rim down to the forest below', () => {
    for (const f of LAVA_FLOWS) {
      const [x0, z0] = along(f, 2), [x1, z1] = along(f, f.len - 2);
      expect(lavaFlowAt(x0, z0).m, `top of ${f.a}`).toBeGreaterThan(0.9);
      expect(lavaFlowAt(x0, z0).u).toBeLessThan(0.05);
      expect(lavaFlowAt(x1, z1).m, `end of ${f.a}`).toBeGreaterThan(0.9);
      expect(heightAt(x0, z0)).toBeGreaterThan(165);
      const end = heightAt(x1, z1);
      expect(end, `end height of ${f.a}`).toBeGreaterThan(5);
      expect(end).toBeLessThan(110);
      expect(['foret', 'jungle', 'savane']).toContain(biomeAt(x1, z1, end));
    }
  });

  it('stop in a rounded lobe and stay narrow', () => {
    for (const f of LAVA_FLOWS) {
      const [x, z] = along(f, f.len + f.w1 * 1.6);
      expect(lavaFlowAt(x, z).m).toBe(0);
      const [mx, mz] = along(f, f.len / 2), a = flowHeading(f, VOLCANO.craterRadius + f.len / 2);
      const side = f.w1 * 1.4;
      expect(lavaFlowAt(mx - Math.sin(a) * side, mz + Math.cos(a) * side).m).toBe(0);
    }
  });

  it('keep clear of the springs, the waterfall and the crater viewpoint', () => {
    const keep = [
      ...POOLS.map((p) => [p.x, p.z, p.r + 12]),
      [CASCADE.x, CASCADE.z, 40],
      [LANDMARK_POS.cratere.x, LANDMARK_POS.cratere.z, 12],
    ];
    for (const [x, z, r] of keep) {
      for (let a = 0; a < Math.PI * 2; a += 0.2) for (let d = 0; d <= r; d += 2) {
        expect(lavaFlowAt(x + Math.cos(a) * d, z + Math.sin(a) * d).m, `${x},${z}`).toBe(0);
      }
    }
  });

  it('raise a low ridge with levees along the edges', () => {
    const f = LAVA_FLOWS[0], [x, z] = along(f, 80);
    expect(flowRidge(x, z)).toBeGreaterThan(0.6);
    expect(flowRidge(x, z)).toBeLessThan(2);
    expect(flowRidge(VOLCANO.x - 600, VOLCANO.z)).toBe(0);
  });

  it('puts the fumaroles on the crater wall, above the lava lake', () => {
    const lr = lavaRadius();
    expect(lr).toBeGreaterThan(18);
    expect(lr).toBeLessThan(26);
    for (const p of FUMAROLES) {
      const d = Math.hypot(p.x - VOLCANO.x, p.z - VOLCANO.z);
      expect(d).toBeGreaterThan(lr + 3);
      expect(d).toBeLessThan(VOLCANO.craterRadius - 5);
      expect(heightAt(p.x, p.z)).toBeGreaterThan(VOLCANO.lavaLevel + 1);
    }
  });
});

describe('eruptions', () => {
  it('follow a fixed schedule, 30 to 70 s apart', () => {
    const s = eruptionSchedule(40);
    expect(eruptionSchedule(40)).toEqual(s);
    expect(s[0]).toBe(ERUPTION.first);
    for (let k = 1; k < s.length; k++) {
      expect(s[k] - s[k - 1]).toBeGreaterThanOrEqual(ERUPTION.min);
      expect(s[k] - s[k - 1]).toBeLessThanOrEqual(ERUPTION.max);
    }
  });

  it('the clock steps through the same schedule', () => {
    const s = eruptionSchedule(10), c = createEruptionClock();
    expect(c.at(5).age).toBe(-1);
    for (let k = 0; k < 9; k++) {
      const r = c.at(s[k] + 3);
      expect(r.k).toBe(k);
      expect(r.age).toBeCloseTo(3, 6);
    }
    expect(c.at(1).age).toBe(-1); // a new game starts over
  });

  it('swells and dies down within its duration', () => {
    expect(eruptionPower(-1)).toBe(0);
    expect(eruptionPower(0)).toBe(0);
    expect(eruptionPower(4)).toBe(1);
    expect(eruptionPower(ERUPTION.dur)).toBe(0);
    expect(eruptionPower(ERUPTION.dur + 5)).toBe(0);
  });

  it('shakes the camera most near the crater, and the tremble fades out', () => {
    let peak = 0, at = 0;
    for (let a = 0; a <= 9; a += 0.1) { const s = shakeAmount(a, 40); if (s > peak) { peak = s; at = a; } }
    expect(peak).toBeGreaterThan(0.1);
    expect(peak).toBeLessThan(0.2);
    for (let a = at; a < 8; a += 0.25) expect(shakeAmount(a + 0.25, 40)).toBeLessThanOrEqual(shakeAmount(a, 40));
    expect(shakeAmount(7.9, 40)).toBeLessThan(peak * 0.05);
    expect(shakeAmount(9, 40)).toBe(0);
    expect(shakeAmount(at, 300)).toBeLessThan(0.04);
    expect(shakeAmount(at, 300)).toBeGreaterThan(0.02);
  });
});

describe('lava fountains', () => {
  const hf = buildHeightfield();
  const ground = (x, z) => sampleHeight(hf, x, z);
  const lr = lavaRadius();
  const ps = lavaParticles(VOLCANO, lr, ground);

  it('throws blobs back into the crater and bombs high over the rim, never outside', () => {
    const bombs = ps.filter((p) => p.bomb && !p.lag), blobs = ps.filter((p) => !p.bomb);
    expect(blobs.length).toBeGreaterThan(80);
    expect(bombs.length).toBeGreaterThanOrEqual(5);
    for (const p of ps) {
      const x = p.x + p.vx * p.T, z = p.z + p.vz * p.T, y = p.y + p.vy * p.T - 4.9 * p.T * p.T;
      const d = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
      expect(d).toBeLessThan(VOLCANO.craterRadius - 2);
      expect(y).toBeLessThan(Math.max(VOLCANO.lavaLevel, ground(x, z)) + 0.5);
      expect(p.T).toBeGreaterThan(1);
      expect(p.delay + p.lag).toBeLessThan(ERUPTION.dur - 2);
    }
    const apex = (p) => p.y + (p.vy * p.vy) / 19.6 - VOLCANO.height;
    expect(Math.max(...bombs.map(apex))).toBeGreaterThan(70);
    expect(Math.max(...blobs.map(apex))).toBeGreaterThan(10);
  });

  it('hides everything between eruptions and lights the crater while one rages', () => {
    const fx = createVolcanoFx(VOLCANO, lr, ground);
    const s = eruptionSchedule(2);
    let r = fx.update(3, [0, 5, 400]);
    expect(fx.group.visible).toBe(false);
    expect(r.power).toBe(0);
    r = fx.update(s[0] + 0.05, [VOLCANO.x, 180, VOLCANO.z + 45]);
    expect(r.started).toBe(true);
    r = fx.update(s[0] + 4, [VOLCANO.x, 180, VOLCANO.z + 45]);
    expect(r.started).toBe(false);
    expect(fx.group.visible).toBe(true);
    expect(r.power).toBe(1);
    r = fx.update(s[0] + 30, [0, 5, 400]);
    expect(fx.group.visible).toBe(false);
  });
});

describe('the crater rim', () => {
  const hf = buildHeightfield();
  const L = createLandmarks(hf);
  const look = LANDMARK_POS.cratere;

  it('bristles with tall crags all around, the tallest ones solid', () => {
    expect(L.crags.length).toBeGreaterThan(20);
    expect(Math.max(...L.crags.map((c) => c.h))).toBeGreaterThan(7);
    for (const c of L.crags.filter((k) => k.h > 4)) {
      expect(L.colliders.some((k) => Math.hypot(k.x - c.x, k.z - c.z) < 0.01)).toBe(true);
    }
  });

  it('leaves the viewpoint and the flow mouths open', () => {
    for (const c of L.crags) expect(Math.hypot(c.x - look.x, c.z - look.z)).toBeGreaterThan(12);
    const gaps = cragGaps(VOLCANO, look, LAVA_FLOWS);
    for (const c of L.crags) {
      const a = Math.atan2(c.z - VOLCANO.z, c.x - VOLCANO.x);
      for (const g of gaps) expect(Math.abs(Math.atan2(Math.sin(a - g.a), Math.cos(a - g.a)))).toBeGreaterThanOrEqual(g.w * 0.98);
    }
  });

  it('can be walked around: no two solid crags close the way', () => {
    const solid = L.crags.filter((k) => k.h > 4);
    for (const a of solid) for (const b of solid) {
      if (a === b) continue;
      expect(Math.hypot(a.x - b.x, a.z - b.z) - a.r - b.r).toBeGreaterThan(1.2);
    }
  });
});
