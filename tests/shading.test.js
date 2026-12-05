import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { COMMON_GLSL } from '../src/world/shading.js';
import { QUALITY } from '../src/config.js';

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
  it('lets the sun shine through leaves seen against it, in trees and grass alike', () => {
    expect(COMMON_GLSL).toContain('vec3 leafTransmit(vec3 albedo, vec3 V, float sunLit)');
    expect(COMMON_GLSL).toContain('vec3 natLightSh(vec3 albedo, vec3 n, vec3 p, float occl, float shift, float sunK, float ambK, float sh)');
    const s = readFileSync('src/world/vegetation.js', 'utf8');
    const fs = s.slice(s.indexOf('const VEG_FS'), s.indexOf('// Textures are painted once'));
    const grass = s.slice(s.indexOf('const GRASS_FS'));
    expect(fs).toContain('leafTransmit(');
    expect(grass).toContain('leafTransmit(');
    // The leaf pixel looks the sun shadow up once and shares it.
    expect(fs.match(/sunShadowAt\(/g)).toHaveLength(1);
    expect(fs).toContain('natLightSh(');
  });
  it('keeps the glowing leaves off on bas, where the game must stay fluid', () => {
    expect([QUALITY.bas.leafFx, QUALITY.moyen.leafFx, QUALITY.haut.leafFx]).toEqual([0, 1, 1]);
    const s = readFileSync('src/world/vegetation.js', 'utf8');
    expect(s.slice(s.indexOf('const VEG_FS'), s.indexOf('// Textures are painted once'))).toMatch(/if \(uLeafFx > 0\.5[^)]*\)[\s\S]*leafTransmit\(/);
    expect(readFileSync('src/main.js', 'utf8')).toContain('U.uLeafFx.value = quality.leafFx');
  });
  it('frays the outline of the leafy balls with leaf shapes, so no smooth ball shows', () => {
    const s = readFileSync('src/world/vegetation.js', 'utf8');
    const canopy = s.slice(s.indexOf('} else if (canopy) {'), s.indexOf('// Other wood (buttress roots'));
    expect(canopy).toMatch(/float rim2 = [^;]*dFdx\(vWorld\)[\s\S]*discard/);
  });
});
