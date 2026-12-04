import { describe, it, expect } from 'vitest';
import { createComposer, SCALE, CHORDS } from '../src/audio/theory.js';
import { ambienceLevels, surfaceAt, panFor } from '../src/audio/mix.js';
import { shoreAround } from '../src/audio/audio.js';

const pc = (m) => ((m % 12) + 12) % 12;
function compose(secs, mood, seed = 3) {
  const c = createComposer(seed);
  const ev = [];
  for (let t = 0; t < secs; t += 1 / 15) for (const e of c.next(t, 0.35, mood)) ev.push({ ...e, midi: Array.isArray(e.midi) ? [...e.midi] : e.midi });
  return { c, ev };
}
const DAY = { night: 0, water: 0, volcano: 0 }, NIGHT = { night: 1, water: 0, volcano: 0 };

describe('composer', () => {
  it('keeps every melody note in the scale and every pad note in its chord', () => {
    const { ev } = compose(400, DAY);
    const tones = new Set(Object.values(CHORDS).flatMap((c) => c.tones));
    for (const e of ev) {
      if (e.kind === 'piano' || e.kind === 'bell' || e.kind === 'harp') expect(SCALE.includes(pc(e.midi)) || tones.has(pc(e.midi)), `${e.kind} ${e.midi}`).toBe(true);
      if (e.kind === 'pad') for (const m of e.midi) expect(tones.has(pc(m))).toBe(true);
    }
    expect(ev.filter((e) => e.kind === 'piano').length).toBeGreaterThan(80);
  });

  it('is the same piece for the same seed', () => {
    const a = compose(200, DAY, 9).ev, b = compose(200, DAY, 9).ev;
    expect(a.length).toBe(b.length);
    expect(a.map((e) => e.t.toFixed(3) + e.midi)).toEqual(b.map((e) => e.t.toFixed(3) + e.midi));
  });

  it('plays pieces of a minute or two separated by long silences', () => {
    const { ev, c } = compose(900, DAY);
    const times = ev.map((e) => e.t).sort((x, y) => x - y);
    let gaps = 0;
    for (let i = 1; i < times.length; i++) if (times[i] - times[i - 1] > 18) gaps++;
    expect(gaps).toBeGreaterThanOrEqual(3);
    expect(c.state.pieces).toBeGreaterThanOrEqual(4);
    expect(times[0]).toBeLessThan(8);
  });

  it('is sparser, slower and lower at night', () => {
    const per = (ev) => ev.filter((e) => e.kind === 'piano' && e.midi >= 60).length;
    const day = compose(600, DAY).ev, night = compose(600, NIGHT).ev;
    const mean = (ev) => { const m = ev.filter((e) => e.kind === 'piano' && e.midi >= 60).map((e) => e.midi); return m.reduce((a, b) => a + b, 0) / m.length; };
    expect(per(night)).toBeLessThan(per(day) * 0.8);
    expect(mean(night)).toBeLessThan(mean(day) - 2);
  });

  it('never stacks more than a handful of piano notes', () => {
    const { ev } = compose(600, DAY);
    const notes = ev.filter((e) => e.kind === 'piano' || e.kind === 'bass' || e.kind === 'harp');
    let max = 0;
    for (const n of notes) max = Math.max(max, notes.filter((o) => o.t <= n.t && o.t + Math.min(o.dur, 5) > n.t).length);
    expect(max).toBeLessThanOrEqual(9);
  });

  it('adds a harp arpeggio in the water and a drone near the volcano', () => {
    expect(compose(200, { night: 0, water: 1, volcano: 0 }).ev.some((e) => e.kind === 'harp')).toBe(true);
    expect(compose(200, { night: 0, water: 0, volcano: 0.8 }).ev.some((e) => e.kind === 'drone')).toBe(true);
    expect(compose(200, DAY).ev.some((e) => e.kind === 'harp' || e.kind === 'drone')).toBe(false);
  });

  it('greets a discovery with a rising bell figure and brings the music back', () => {
    const c = createComposer(1);
    c.state.nextPiece = 500;
    const m = c.motif(10).filter((e) => e.kind === 'bell');
    expect(m.length).toBe(5);
    for (let i = 1; i < m.length; i++) { expect(m[i].midi).toBeGreaterThan(m[i - 1].midi); expect(m[i].t).toBeGreaterThan(m[i - 1].t); }
    expect(c.state.nextPiece).toBeLessThanOrEqual(14);
  });
});

describe('ambience', () => {
  const base = { shoreDist: 999, altitude: 20, biome: 'savane', night: 0, tod: 0.5, volcanoDist: 900, craterDist: 900, cascadeDist: 900, springsDist: 900, swimming: false, wading: 0 };
  it('brings the sea up near the shore and lets it go inland', () => {
    expect(ambienceLevels({ ...base, shoreDist: 5, biome: 'plage' }).surf).toBeGreaterThan(0.9);
    expect(ambienceLevels({ ...base, shoreDist: 999 }).surf).toBe(0);
  });
  it('has birds by day and crickets and frogs by night', () => {
    const day = ambienceLevels({ ...base, biome: 'jungle' }), night = ambienceLevels({ ...base, biome: 'jungle', night: 1, tod: 0.95 });
    expect(day.birds).toBeGreaterThan(0.3);
    expect(day.crickets).toBe(0);
    expect(night.birds).toBe(0);
    expect(night.crickets).toBeGreaterThan(0.8);
    expect(night.frogs).toBeGreaterThan(0.2);
  });
  it('sings louder at dawn than at noon', () => {
    expect(ambienceLevels({ ...base, biome: 'foret', tod: 0.26 }).birds).toBeGreaterThan(ambienceLevels({ ...base, biome: 'foret', tod: 0.5 }).birds * 1.8);
  });
  it('rumbles near the volcano, roars by the waterfall, bubbles at the springs', () => {
    expect(ambienceLevels({ ...base, volcanoDist: 100, craterDist: 50 }).volcano).toBeGreaterThan(0.9);
    expect(ambienceLevels({ ...base, volcanoDist: 100, craterDist: 50 }).lava).toBeGreaterThan(0.8);
    expect(ambienceLevels({ ...base, cascadeDist: 15 }).waterfall).toBeGreaterThan(0.9);
    expect(ambienceLevels({ ...base, springsDist: 8 }).springs).toBeGreaterThan(0.9);
    const far = ambienceLevels(base);
    expect(far.volcano + far.lava + far.waterfall + far.springs).toBe(0);
  });
  it('wind grows with altitude', () => {
    expect(ambienceLevels({ ...base, altitude: 160, biome: 'volcan' }).wind).toBeGreaterThan(ambienceLevels({ ...base, altitude: 5 }).wind + 0.3);
  });
});

describe('surfaces and space', () => {
  it('names the ground under a foot', () => {
    expect(surfaceAt({ biome: 'plage', wading: 0 })).toBe('sand');
    expect(surfaceAt({ biome: 'plage', wading: 0.5 })).toBe('water');
    expect(surfaceAt({ biome: 'jungle', wading: 0 })).toBe('leaves');
    expect(surfaceAt({ biome: 'savane', wading: 0 })).toBe('grass');
    expect(surfaceAt({ biome: 'volcan', wading: 0 })).toBe('rock');
    expect(surfaceAt({ biome: 'jungle', wading: 0, onFloor: 'wood' })).toBe('wood');
  });
  it('pans a sound to the side it comes from', () => {
    expect(panFor(0, 10, 0)).toBeCloseTo(1, 5);   // camera looks north (−z): +x is on the right
    expect(panFor(0, -10, 0)).toBeCloseTo(-1, 5);
    expect(panFor(0, 0, -10)).toBeCloseTo(0, 5);
    expect(panFor(Math.PI / 2, 0, 10)).toBeCloseTo(-1, 5); // looking west (−x): south is on the left
  });
  it('finds the nearest shore and its direction', () => {
    const island = (x, z) => 30 - Math.hypot(x - 40, z); // sea beyond 30 m from (40, 0)
    const s = shoreAround(island, 60, 0);
    expect(s.dist).toBeGreaterThan(5);
    expect(s.dist).toBeLessThanOrEqual(24);
    expect(s.dir[0]).toBeGreaterThan(0.7);
    expect(shoreAround(island, 200, 0).dist).toBe(0);
    expect(shoreAround(() => 10, 0, 0).dist).toBe(Infinity);
  });
});
