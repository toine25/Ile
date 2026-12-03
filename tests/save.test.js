import { describe, it, expect } from 'vitest';
import { loadSave, writeSave, packGrid, unpackGrid, SAVE_KEY } from '../src/game/save.js';

function memory() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), m };
}
const broken = { getItem() { throw new Error('SecurityError'); }, setItem() { throw new Error('QuotaExceeded'); }, removeItem() { throw new Error('x'); } };

describe('save', () => {
  const data = { found: ['cascade', 'tortue'], explored: packGrid(Uint8Array.from({ length: 4096 }, (_, i) => (i % 7 === 0 ? 1 : 0))), pos: [12.5, -40], tod: 0.61, settings: { quality: 'moyen', volume: 0.7 } };

  it('round-trips the carnet, explored map, position, time and settings', () => {
    const s = memory();
    expect(writeSave(data, s)).toBe(true);
    expect(loadSave(s)).toEqual(data);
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
