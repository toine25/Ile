import { describe, it, expect } from 'vitest';
import { CATALOG, CATS, createDiscoveries, nearby, createPlantIndex, wondersAt } from '../src/game/discoveries.js';
import { LANDMARKS, COVE } from '../src/world/landmarks.js';
import { FAUNA_IDS } from '../src/fauna/index.js';
import { FLORA } from '../src/world/flora.js';
import { POOLS, VOLCANO } from '../src/config.js';

const WONDERS = ['aube', 'coucher', 'etoiles', 'arcenciel', 'eaulumineuse', 'laverouge', 'panorama', 'fumerolles'];

describe('catalog', () => {
  it('holds 52 unique entries: 8 places, 12 animals, 22 plants, 10 wonders', () => {
    expect(CATALOG.length).toBe(52);
    expect(new Set(CATALOG.map((e) => e.id)).size).toBe(52);
    const count = (c) => CATALOG.filter((e) => e.cat === c).length;
    expect([count('lieu'), count('animal'), count('plante'), count('merveille')]).toEqual([8, 12, 22, 10]);
    expect(CATS.map((c) => c.id)).toEqual(['lieu', 'animal', 'plante', 'merveille']);
  });

  it('names every place, animal, plant and wonder of the island', () => {
    const ids = CATALOG.map((e) => e.id);
    for (const l of LANDMARKS) expect(ids).toContain(l.id);
    for (const a of FAUNA_IDS) expect(ids).toContain(a);
    for (const p of Object.keys(FLORA).filter((k) => k !== 'rocher')) expect(ids).toContain(p);
    for (const w of WONDERS) expect(ids).toContain(w);
  });

  it('gives each entry a French name, a few lines and an icon', () => {
    for (const e of CATALOG) {
      expect(e.name.length, e.id).toBeGreaterThan(2);
      expect(e.text.length, e.id).toBeGreaterThan(30);
      expect(e.icon, e.id).toBeTruthy();
      expect(e.hint.length, e.id).toBeGreaterThan(10);
    }
  });
});

describe('discoveries', () => {
  it('unlocks an entry once', () => {
    const d = createDiscoveries();
    expect(d.unlock('tortue')).toBe(true);
    expect(d.unlock('tortue')).toBe(false);
    expect(d.has('tortue')).toBe(true);
    expect(d.count()).toBe(1);
    expect(d.total).toBe(52);
  });

  it('starts from saved ids and ignores unknown ones', () => {
    const d = createDiscoveries(['cascade', 'crabe', 'licorne', 'crabe']);
    expect(d.count()).toBe(2);
    expect(d.list()).toEqual(['cascade', 'crabe']);
    expect(d.unlock('licorne')).toBe(false);
  });

  it('finds what is within each target radius, once per id', () => {
    const t = [{ id: 'crabe', x: 3, y: 0, z: 4, r: 6 }, { id: 'crabe', x: 1, y: 0, z: 0, r: 6 }, { id: 'tortue', x: 30, y: 0, z: 0, r: 10 }];
    expect(nearby([0, 0, 0], t)).toEqual(['crabe']);
    expect(nearby([25, 0, 0], t)).toEqual(['tortue']);
  });

  it('finds plants of each kind near the explorer', () => {
    const idx = createPlantIndex([
      { type: 'cocotier', x: 5, z: 2, s: 1 }, { type: 'rocher', x: 1, z: 1, s: 1 }, { type: 'pin', x: 40, z: 0, s: 1 }, { type: 'cocotier', x: 3, z: 0, s: 1 },
    ]);
    expect(idx.near(0, 0, 8)).toEqual(['cocotier']);
    expect(idx.near(38, 0, 8)).toEqual(['pin']);
    expect(idx.near(-200, 300, 8)).toEqual([]);
  });
});

describe('wonders', () => {
  const base = { tod: 0.5, night: 0, pos: [0, 10, 0], biome: 'savane', seaAhead: false, rainbow: 0 };
  const w = (o) => wondersAt({ ...base, ...o });

  it('sees nothing special at noon in the savanna', () => {
    expect(w({})).toEqual([]);
  });
  it('catches dawn, and the sunset only with the sea in view', () => {
    expect(w({ tod: 0.25 })).toContain('aube');
    expect(w({ tod: 0.75 })).not.toContain('coucher');
    expect(w({ tod: 0.75, seaAhead: true })).toContain('coucher');
  });
  it('shows the stars under an open night sky, not under the canopy', () => {
    expect(w({ tod: 0.95, night: 1 })).toContain('etoiles');
    expect(w({ tod: 0.95, night: 1, biome: 'jungle' })).not.toContain('etoiles');
  });
  it('ties the rainbow, glowing water, red lava, view and fumaroles to their places', () => {
    const pool = POOLS.find((p) => p.id === 'cascade');
    expect(w({ pos: [pool.x + 5, pool.level, pool.z], rainbow: 0.8 })).toContain('arcenciel');
    expect(w({ rainbow: 0.8 })).not.toContain('arcenciel');
    expect(w({ pos: [COVE.x, 0, COVE.z], night: 1, tod: 0.95, biome: 'lagon' })).toContain('eaulumineuse');
    expect(w({ pos: [COVE.x, 0, COVE.z] })).not.toContain('eaulumineuse');
    const rim = [VOLCANO.x + VOLCANO.craterRadius, 179, VOLCANO.z];
    expect(w({ pos: rim, night: 1, tod: 0.02, biome: 'volcan' })).toContain('laverouge');
    expect(w({ pos: rim, biome: 'volcan' })).toContain('panorama');
    expect(w({ pos: rim, biome: 'volcan' })).not.toContain('laverouge');
    const s = POOLS.find((p) => p.id === 'source2');
    expect(w({ pos: [s.x + 6, s.level, s.z], biome: 'volcan' })).toContain('fumerolles');
  });
  it('witnesses an eruption only near the volcano while it erupts', () => {
    const flank = [VOLCANO.x + 200, 90, VOLCANO.z + 150];
    expect(w({ pos: flank, erupt: 0.9 })).toContain('eruption');
    expect(w({ pos: flank, erupt: 0.2 })).not.toContain('eruption');
    expect(w({ pos: [-350, 5, 400], erupt: 0.9 })).not.toContain('eruption');
  });
});
