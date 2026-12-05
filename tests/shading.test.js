import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { COMMON_GLSL } from '../src/world/shading.js';

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });

describe('natural light', () => {
  it('shares one natural light function and a sun shadow lookup', () => {
    expect(COMMON_GLSL).toContain('vec3 natLight(vec3 albedo, vec3 n, vec3 p, float occl, float sunK, float ambK)');
    expect(COMMON_GLSL).toContain('float sunShadowAt(vec3 p, vec3 n)');
    expect(COMMON_GLSL).toContain('vec3 natSpec(vec3 n, vec3 p, float gloss)');
  });
  it('leaves no cartoon light bands anywhere', () => {
    for (const f of walk('src').filter((f) => f.endsWith('.js'))) {
      const s = readFileSync(f, 'utf8');
      expect(s, f).not.toMatch(/toonLightK|toonLight\(|vegLight\(/);
    }
  });
  it('filters the shadow edges in hardware, with no stair steps', () => {
    expect(COMMON_GLSL).toContain('uniform sampler2DShadow uShadowMap;');
    expect(readFileSync('src/world/sunShadow.js', 'utf8')).toMatch(/compareFunction = THREE\.LessEqualCompare[\s\S]*LinearFilter/);
  });
  it('skips the camera dither in the shadow pass', async () => {
    const s = readFileSync('src/world/vegetation.js', 'utf8');
    expect(s).toMatch(/#ifndef DEPTH[\s\S]*bayer4\(gl_FragCoord\.xy\)[\s\S]*#endif/);
  });
});
