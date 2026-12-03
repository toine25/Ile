import { describe, it, expect } from 'vitest';
import { buildPlantGeometries, BLADE_TYPES, BLADE } from '../src/world/plants.js';

const geos = buildPlantGeometries();
const tris = (g) => g.attributes.position.count / 3;
const leafTris = (g) => { let n = 0; const l = g.attributes.aLeaf.array; for (let i = 0; i < l.length; i += 3) if (l[i] > 0.5) n++; return n; };
const uvKinds = (g) => {
  const u = g.attributes.aUV.array, kinds = new Set();
  for (let i = 0; i < u.length; i += 2) kinds.add(u[i] >= 0 ? Math.floor(u[i] / 2) * 2 : u[i]);
  return kinds;
};

describe('plant geometry', () => {
  it('gives every vertex a blade/bark coordinate', () => {
    for (const [type, { hi, lo }] of Object.entries(geos)) for (const g of [hi, lo]) {
      if (!g) continue;
      expect(g.attributes.aUV, type).toBeTruthy();
      expect(g.attributes.aUV.count, type).toBe(g.attributes.position.count);
    }
  });

  it('stays within the iPhone triangle budget', () => {
    for (const [type, { hi, lo }] of Object.entries(geos)) {
      expect(tris(hi), `${type} hi`).toBeLessThanOrEqual(1800);
      if (lo) expect(tris(lo), `${type} lo`).toBeLessThanOrEqual(280);
    }
  });

  it('builds the big canopies from many leafy clumps', () => {
    for (const type of ['feuillu', 'fromager', 'acacia', 'baobab']) expect(leafTris(geos[type].hi), type).toBeGreaterThanOrEqual(650);
  });

  it('cuts palm, banana and fern leaves into their own shapes, and only those use cut-out blades', () => {
    expect(uvKinds(geos.cocotier.hi)).toContain(BLADE.palm);
    expect(uvKinds(geos.bananier.hi)).toContain(BLADE.banana);
    expect(uvKinds(geos.fougere.hi)).toContain(BLADE.fern);
    for (const [type, { hi, lo }] of Object.entries(geos)) {
      const cut = [...uvKinds(hi), ...(lo ? uvKinds(lo) : [])].some((k) => k >= 0);
      expect(cut, type).toBe(BLADE_TYPES.has(type));
    }
  });

  it('marks rocks as stone so they get no bark', () => {
    expect([...uvKinds(geos.rocher.hi)]).toEqual([BLADE.stone]);
  });
});
