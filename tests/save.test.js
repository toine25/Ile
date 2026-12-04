import { describe, it, expect } from 'vitest';
import { loadSave, writeSave, packGrid, unpackGrid, SAVE_KEY } from '../src/game/save.js';

function memory() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), m };
}
const broken = { getItem() { throw new Error('SecurityError'); }, setItem() { throw new Error('QuotaExceeded'); }, removeItem() { throw new Error('x'); } };

describe('save', () => {
  const data = {
    found: ['cascade', 'tortue'], explored: packGrid(Uint8Array.from({ length: 4096 }, (_, i) => (i % 7 === 0 ? 1 : 0))), pos: [12.5, -40], tod: 0.61, settings: { quality: 'moyen', volume: 0.7 },
    day: 3, bag: { branche: 4, hache: 1 }, needs: { faim: 0.5, soif: 0.7, energie: 0.9, enabled: true },
    builds: [{ type: 'feu', x: 1, z: 2, rot: 0, base: 3, progress: 3 }],
    land: { taken: { '1:2:0': 2.5 }, picked: { 'cocotier@10,20': 2.1 }, cut: { 'pin@30,-40': 1.2 } },
    hands: { gourd: 2, shelter: { x: 1, z: 2, type: 'abri' } },
  };

  it('round-trips the carnet, explored map, position, time, settings, bag, gauges and buildings', () => {
    const s = memory();
    expect(writeSave(data, s)).toBe(true);
    expect(loadSave(s)).toEqual(data);
  });

  it('reads an older save without the bag and the buildings', () => {
    const s = memory();
    s.setItem(SAVE_KEY, JSON.stringify({ v: 1, found: ['cascade'], explored: '', pos: [1, 2], tod: 0.4, settings: {} }));
    const d = loadSave(s);
    expect(d.found).toEqual(['cascade']);
    expect(d).toMatchObject({ day: 0, bag: {}, needs: {}, builds: [], land: { taken: {}, picked: {}, cut: {} }, hands: {} });
  });

  it('ignores parts of the save that have the wrong shape', () => {
    const s = memory();
    s.setItem(SAVE_KEY, JSON.stringify({ v: 1, found: [], day: -2, bag: [1, 2], needs: 'full', builds: [null, 3, { type: 'feu' }], land: { taken: 5 }, hands: null }));
    const d = loadSave(s);
    expect(d).toMatchObject({ day: 0, bag: {}, needs: {}, builds: [{ type: 'feu' }], land: { taken: {}, picked: {}, cut: {} }, hands: {} });
  });

  it('returns null when nothing is saved or the save is unreadable', () => {
    const s = memory();
    expect(loadSave(s)).toBe(null);
    s.setItem(SAVE_KEY, '{oops');
    expect(loadSave(s)).toBe(null);
    s.setItem(SAVE_KEY, JSON.stringify({ v: 1, found: 'not a list' }));
    expect(loadSave(s)).toBe(null);
  });

  it('never throws when storage is forbidden (private mode, sandboxed frame)', () => {
    expect(loadSave(broken)).toBe(null);
    expect(() => writeSave(data, broken)).not.toThrow();
    expect(writeSave(data, broken)).toBe(false);
    expect(loadSave(null)).toBe(null);
    expect(writeSave(data, null)).toBe(false);
  });

  it('drops a saved position that is not two finite numbers', () => {
    const s = memory();
    writeSave({ ...data, pos: [NaN, 3] }, s);
    expect(loadSave(s).pos).toBe(null);
  });

  it('packs the 64×64 explored grid into a short string and back', () => {
    const g = Uint8Array.from({ length: 4096 }, (_, i) => (i * 13) % 5 === 0 ? 1 : 0);
    const p = packGrid(g);
    expect(p.length).toBeLessThan(1000);
    expect(Array.from(unpackGrid(p, 4096))).toEqual(Array.from(g));
    expect(Array.from(unpackGrid('garbage!!', 4096))).toEqual(new Array(4096).fill(0));
  });
});
