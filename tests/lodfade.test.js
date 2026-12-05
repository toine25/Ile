import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { lodBand, lodLists } from '../src/world/vegetation.js';
import { QUALITY } from '../src/config.js';

describe('near and far trees', () => {
  it('cross-fades the near model into the far one over a band, never swapping at once', () => {
    const [a, b] = lodBand(75);
    expect(a).toBeCloseTo(60, 5);
    expect(b).toBe(75);
    expect(lodLists(10, 75)).toEqual({ hi: true, lo: false });
    expect(lodLists(68, 75)).toEqual({ hi: true, lo: true });
    expect(lodLists(120, 75)).toEqual({ hi: false, lo: true });
    // A margin around the band: the camera moves a little between two refreshes of the lists.
    expect(lodLists(77, 75).hi).toBe(true);
    expect(lodLists(57, 75).lo).toBe(true);
  });
  it('blends the two models inside each pixel, the far one first around the near one, never showing what is behind', () => {
    const s = readFileSync('src/world/vegetation.js', 'utf8');
    const fs = s.slice(s.indexOf('const VEG_FS'), s.indexOf('// Textures are painted once'));
    expect(fs).toMatch(/uniform vec3 uLodFade;/);
    // Not in the sun's shadow pass; the far model comes in over the first half, the near one goes over the second.
    expect(fs).toMatch(/#ifndef DEPTH[\s\S]*1\.0 - smoothstep\(lm, uLodFade\.y, ld\) : smoothstep\(uLodFade\.x, lm, ld\)[\s\S]*#endif/);
    expect(fs).toMatch(/gl_FragColor = vec4\(applyFog\([^;]*, lodA\);/);
    expect(s).toMatch(/alphaToCoverage: !opts\.depth/);
  });
  it('cross-fades on moyen and haut; bas swaps at once, to stay fluid', () => {
    expect(QUALITY.bas.lodFade).toBe(false);
    expect(QUALITY.moyen.lodFade).not.toBe(false);
    expect(QUALITY.haut.lodFade).not.toBe(false);
  });
});
