// Spots a graphics failure on the player's own device, which the test browser cannot show: a shader
// that will not build there, an error from the draws, a lost context. onProblem({kind, detail, …})
// is called once per kind of problem, so the game can fall back to a simpler look and say why.

export function createGpuCheck(renderer, onProblem) {
  const gl = renderer.getContext();
  const seen = new Set();
  let frames = 0;
  const report = (p) => {
    const key = `${p.kind}:${p.code || ''}:${p.sunShadow || ''}`;
    if (seen.has(key)) return;
    seen.add(key);
    onProblem(p);
  };
  renderer.debug.onShaderError = (g, program, vs, fs) => {
    const log = [g.getProgramInfoLog(program), g.getShaderInfoLog(vs), g.getShaderInfoLog(fs)]
      .map((s) => (s || '').trim()).filter(Boolean).join(' | ');
    console.error('THREE.WebGLProgram: Shader Error', log);
    const src = (g.getShaderSource(fs) || '') + (g.getShaderSource(vs) || '');
    report({ kind: 'shader', detail: log.slice(0, 400) || 'link failed', sunShadow: src.includes('sunShadowAt(') });
  };
  return {
    /** Forget the problems heard so far: after a change of look, the same failure counts again. */
    reset() { seen.clear(); },
    /** Once per frame: looks for errors every 30 frames for the first minute, then every 10 s. */
    poll() {
      frames++;
      if (frames % (frames > 1800 ? 600 : 30)) return;
      if (gl.isContextLost()) { report({ kind: 'lost', detail: 'context lost' }); return; }
      const code = gl.getError();
      if (code) report({ kind: 'gl', code, detail: `GL 0x${code.toString(16)}` });
    },
  };
}
