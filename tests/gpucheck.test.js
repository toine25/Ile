import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import { createGpuCheck } from '../src/app/gpucheck.js';
import { SAFE, setSafeShadows } from '../src/world/shading.js';

// A WebGL context stand-in: info logs, shader sources and a queue of pending errors.
function fakeRenderer({ errors = [], lost = false } = {}) {
  const gl = {
    calls: 0,
    getProgramInfoLog: () => 'link failed',
    getShaderInfoLog: (s) => s.log,
    getShaderSource: (s) => s.src,
    getError() { this.calls++; return errors.shift() || 0; },
    isContextLost: () => lost,
  };
  return { debug: {}, getContext: () => gl, gl };
}

describe('graphics check on the player device', () => {
  it('reports a shader that will not build there, with its log, once', () => {
    const r = fakeRenderer(), seen = [];
    createGpuCheck(r, (p) => seen.push(p));
    const vs = { log: '', src: 'void main(){}' }, fs = { log: 'ERROR: 0:12: sampler', src: 'float sunShadowAt(vec3 p, vec3 n) {}' };
    r.debug.onShaderError(r.gl, {}, vs, fs);
    r.debug.onShaderError(r.gl, {}, vs, fs);
    expect(seen).toHaveLength(1);
    expect(seen[0].kind).toBe('shader');
    expect(seen[0].detail).toContain('ERROR: 0:12: sampler');
    expect(seen[0].sunShadow).toBe(true);
  });
  it('tells apart a shader without the sun shadows', () => {
    const r = fakeRenderer(), seen = [];
    createGpuCheck(r, (p) => seen.push(p));
    r.debug.onShaderError(r.gl, {}, { log: '', src: '' }, { log: 'bad', src: 'void main(){}' });
    expect(seen[0].sunShadow).toBe(false);
  });
  it('catches a GL error from the draws, looking only now and then', () => {
    const r = fakeRenderer({ errors: [0x502] }), seen = [];
    const check = createGpuCheck(r, (p) => seen.push(p));
    for (let i = 0; i < 29; i++) check.poll();
    expect(r.gl.calls).toBe(0);
    check.poll();
    expect(r.gl.calls).toBe(1);
    expect(seen).toEqual([{ kind: 'gl', code: 0x502, detail: 'GL 0x502' }]);
  });
  it('reports a lost context', () => {
    const r = fakeRenderer({ lost: true }), seen = [];
    const check = createGpuCheck(r, (p) => seen.push(p));
    for (let i = 0; i < 30; i++) check.poll();
    expect(seen.map((p) => p.kind)).toEqual(['lost']);
  });
});

describe('shaders without the sun shadows', () => {
  it('build the sun shadow lookup out when NO_SUN_SHADOW is defined', async () => {
    const { COMMON_GLSL } = await import('../src/world/shading.js');
    expect(COMMON_GLSL).toMatch(/#ifndef NO_SUN_SHADOW\s*\nuniform sampler2DShadow uShadowMap;\s*\n#endif/);
    const fn = COMMON_GLSL.slice(COMMON_GLSL.indexOf('float sunShadowAt('));
    expect(fn.slice(0, fn.indexOf('\n}'))).toMatch(/#ifdef NO_SUN_SHADOW\s*\n\s*return 1\.0;/);
    const near = COMMON_GLSL.slice(COMMON_GLSL.indexOf('float shadowNear('));
    expect(near.slice(0, near.indexOf('\n}'))).toMatch(/#ifdef NO_SUN_SHADOW\s*\n\s*return 0\.0;/);
  });
  it('rebuild every material that looks the sun shadow up, and only those', () => {
    const lit = new THREE.ShaderMaterial({ vertexShader: 'void main(){}', fragmentShader: 'float sunShadowAt(vec3 p, vec3 n);\nvoid main(){}' });
    const plain = new THREE.ShaderMaterial({ vertexShader: 'void main(){}', fragmentShader: 'void main(){}' });
    const key0 = lit.customProgramCacheKey();
    const shader = () => ({ vertexShader: 'void main(){}', fragmentShader: lit.fragmentShader });
    expect(SAFE.noSunShadow).toBe(false);
    setSafeShadows(true);
    try {
      expect(lit.customProgramCacheKey()).not.toBe(key0);
      expect(plain.customProgramCacheKey()).toBe(new THREE.ShaderMaterial().customProgramCacheKey());
      const s = shader(); lit.onBeforeCompile(s);
      expect(s.fragmentShader.startsWith('#define NO_SUN_SHADOW\n')).toBe(true);
      expect(s.vertexShader.startsWith('#define NO_SUN_SHADOW\n')).toBe(true);
      const p = { vertexShader: 'a', fragmentShader: plain.fragmentShader }; plain.onBeforeCompile(p);
      expect(p.fragmentShader).toBe(plain.fragmentShader);
    } finally { setSafeShadows(false); }
    const s = shader(); lit.onBeforeCompile(s);
    expect(s.fragmentShader).toBe(lit.fragmentShader);
    expect(lit.customProgramCacheKey()).toBe(key0);
  });
  it('marks the materials already built for rebuilding when it turns on', () => {
    const lit = new THREE.ShaderMaterial({ vertexShader: 'void main(){}', fragmentShader: 'float sunShadowAt(vec3 p, vec3 n);\nvoid main(){}' });
    const plain = new THREE.ShaderMaterial({ vertexShader: 'void main(){}', fragmentShader: 'void main(){}' });
    lit.onBeforeCompile({ vertexShader: lit.vertexShader, fragmentShader: lit.fragmentShader });
    plain.onBeforeCompile({ vertexShader: plain.vertexShader, fragmentShader: plain.fragmentShader });
    const v = lit.version, w = plain.version;
    setSafeShadows(true);
    setSafeShadows(false);
    expect(lit.version).toBeGreaterThan(v);
    expect(plain.version).toBe(w);
  });
});
