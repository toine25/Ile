import { describe, it, expect, vi } from 'vitest';
import * as THREE from 'three';
import { createGpuCheck } from '../src/app/gpucheck.js';
import { SAFE, setShadowMode, nextShadowMode } from '../src/world/shading.js';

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
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    createGpuCheck(r, (p) => seen.push(p));
    const vs = { log: '', src: 'void main(){}' }, fs = { log: 'ERROR: 0:12: sampler', src: 'float sunShadowAt(vec3 p, vec3 n) {}' };
    r.debug.onShaderError(r.gl, {}, vs, fs);
    r.debug.onShaderError(r.gl, {}, vs, fs);
    expect(seen).toHaveLength(1);
    expect(seen[0].kind).toBe('shader');
    expect(seen[0].detail).toContain('ERROR: 0:12: sampler');
    expect(seen[0].sunShadow).toBe(true);
    // Still in the console too, where the smoke tests look for errors.
    expect(err).toHaveBeenCalled();
    expect(String(err.mock.calls[0])).toContain('ERROR: 0:12: sampler');
    err.mockRestore();
  });
  it('hears the same problem again after a reset (a new shadow mode)', () => {
    const r = fakeRenderer(), seen = [];
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    const check = createGpuCheck(r, (p) => seen.push(p));
    const vs = { log: '', src: '' }, fs = { log: 'bad', src: 'sunShadowAt(' };
    r.debug.onShaderError(r.gl, {}, vs, fs);
    check.reset();
    r.debug.onShaderError(r.gl, {}, vs, fs);
    expect(seen).toHaveLength(2);
    err.mockRestore();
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

describe('sun shadow modes', () => {
  const litMat = () => new THREE.ShaderMaterial({ vertexShader: 'float sunShadowAt(vec3 p, vec3 n);\nvoid main(){}', fragmentShader: 'float sunShadowAt(vec3 p, vec3 n);\nvoid main(){}' });
  const plainMat = () => new THREE.ShaderMaterial({ vertexShader: 'void main(){}', fragmentShader: 'void main(){}' });
  const build = (m) => { const s = { vertexShader: m.vertexShader, fragmentShader: m.fragmentShader }; m.onBeforeCompile(s); return s; };

  it('keeps the shadow sampler out of the vertex shaders, as three.js does', async () => {
    const { COMMON_GLSL } = await import('../src/world/shading.js');
    expect(COMMON_GLSL).toMatch(/#if defined\(NO_SUN_SHADOW\) \|\| defined\(IS_VERTEX\)\s*\n#elif defined\(SHADOW_MANUAL\)\s*\nuniform sampler2D uShadowMap;\s*\n#else\s*\nuniform sampler2DShadow uShadowMap;\s*\n#endif/);
    const fn = COMMON_GLSL.slice(COMMON_GLSL.indexOf('float sunShadowAt('));
    expect(fn.slice(0, fn.indexOf('\n}'))).toMatch(/#if defined\(NO_SUN_SHADOW\) \|\| defined\(IS_VERTEX\)\s*\n\s*return 1\.0;/);
    const near = COMMON_GLSL.slice(COMMON_GLSL.indexOf('float shadowNear('));
    expect(near.slice(0, near.indexOf('\n}'))).toMatch(/#ifdef NO_SUN_SHADOW\s*\n\s*return 0\.0;/);
    const m = litMat(), s = build(m);
    expect(s.vertexShader.startsWith('#define IS_VERTEX\n')).toBe(true);
    expect(s.fragmentShader).not.toContain('IS_VERTEX');
  });
  it('can compare the depths by hand, with a plain sampler', async () => {
    const { COMMON_GLSL } = await import('../src/world/shading.js');
    const fn = COMMON_GLSL.slice(COMMON_GLSL.indexOf('float sunShadowAt('));
    const body = fn.slice(0, fn.indexOf('\n}'));
    expect(body).toMatch(/#(?:el)?if defined\(SHADOW_MANUAL\)[\s\S]*step\(z, texture\(uShadowMap, [^)]*\)\.r\)[\s\S]*#else/);
  });
  it('rebuilds every material that looks the sun shadow up in the new mode, and only those', () => {
    const lit = litMat(), plain = plainMat();
    const key0 = lit.customProgramCacheKey();
    expect(SAFE.shadow).toBe('hw');
    build(lit); build(plain);
    const v = lit.version, w = plain.version;
    try {
      setShadowMode('manual');
      expect(lit.version).toBeGreaterThan(v);
      expect(plain.version).toBe(w);
      const km = lit.customProgramCacheKey();
      expect(km).not.toBe(key0);
      let s = build(lit);
      expect(s.fragmentShader.startsWith('#define SHADOW_MANUAL\n')).toBe(true);
      expect(s.vertexShader).toContain('#define SHADOW_MANUAL\n');
      setShadowMode('off');
      expect(lit.customProgramCacheKey()).not.toBe(km);
      s = build(lit);
      expect(s.fragmentShader.startsWith('#define NO_SUN_SHADOW\n')).toBe(true);
      const p = build(plain);
      expect(p.fragmentShader).toBe(plain.fragmentShader);
      expect(p.vertexShader).toBe(plain.vertexShader);
      expect(plain.customProgramCacheKey()).toBe(new THREE.ShaderMaterial().customProgramCacheKey());
    } finally { setShadowMode('hw'); }
    expect(lit.customProgramCacheKey()).toBe(key0);
    expect(build(lit).fragmentShader).toBe(lit.fragmentShader);
  });
  it('steps down one mode at a time after a problem', () => {
    expect(nextShadowMode('hw')).toBe('manual');
    expect(nextShadowMode('manual')).toBe('off');
    expect(nextShadowMode('off')).toBe(null);
  });
});
