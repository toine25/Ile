// The cinema finish: the frame is drawn into a soft-HDR target, bright parts get a halo (moyen and
// haut), then one grade pass sharpens it, tints the shadows blue and the lights gold, rounds the
// highlights off and adds a light vignette. Where float targets are missing, the game draws directly.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

/** The look chosen on the prototype (« façon Wuthering Waves »). */
export const GRADE = { sharpen: 1.6, saturation: 1.3, contrast: 1.32, shadows: [-0.025, 0.0, 0.05], highlights: [0.06, 0.028, -0.045], vignette: 0.55 };
export const BLOOM = { strength: 0.42, radius: 0.45, threshold: 1.0 };
/** At night the eyes get used to the dark: more exposure, a softer contrast, lighter corners, and the
 * colours fade as they do for the eye. */
export const NIGHT_GRADE = { exposure: 1.45, contrast: 1.05, vignette: 0.8, saturation: 0.72 };
const mix = (a, b, t) => a + (b - a) * t;
/** The grade for a night amount (0 day … 1 deep night). */
export function gradeAt(night) {
  const t = Math.min(1, Math.max(0, night));
  if (t === 0) return { exposure: 1, contrast: GRADE.contrast, vignette: GRADE.vignette, saturation: GRADE.saturation };
  return { exposure: mix(1, NIGHT_GRADE.exposure, t), contrast: mix(GRADE.contrast, NIGHT_GRADE.contrast, t), vignette: mix(GRADE.vignette, NIGHT_GRADE.vignette, t), saturation: mix(GRADE.saturation, NIGHT_GRADE.saturation, t) };
}

/** 'direct' (no float targets), 'grade' (bas) or 'bloom+grade' (moyen, haut). */
export function postMode(levelName, caps) {
  if (!caps.isWebGL2 || !caps.halfFloat) return 'direct';
  return levelName === 'bas' ? 'grade' : 'bloom+grade';
}

const GRADE_FS = /* glsl */ `
uniform sampler2D tDiffuse;
uniform vec2 uRes;
uniform float uSharp, uSat, uCon, uVig, uExpo;
uniform vec3 uLo, uHi;
varying vec2 vUv;
vec3 shoulder(vec3 c) {
  vec3 x = max(c - 0.78, 0.0);
  return min(c, 0.78 + x / (1.0 + x * 1.8));
}
void main() {
  vec2 px = 1.0 / uRes;
  vec3 c = texture2D(tDiffuse, vUv).rgb;
#ifdef SHARPEN
  vec3 b = (texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb
    + texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb) * 0.25;
  c += (c - b) * uSharp;
#endif
  c = max(c, 0.0) * uExpo;
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(l), c, uSat);
  // Contrast as a soft S around mid-grey: slope uCon in the middle, black and white stay put, so
  // the bright sand never clips and the shade never crushes to black.
  c = clamp(c, 0.0, 1.0);
  c += (uCon - 1.0) * (c - 0.5) * 4.0 * c * (1.0 - c);
  c += mix(uLo, uHi, smoothstep(0.15, 0.85, l));
  // The same highlight shoulder as the materials: the gold tint and the halo roll off, never clip.
  c = shoulder(max(c, 0.0));
  c *= mix(uVig, 1.0, smoothstep(0.95, 0.3, length((vUv - 0.5) * vec2(1.2, 1.0))));
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}`;

export function createPost(renderer, scene, camera, levelName) {
  const caps = {
    isWebGL2: !!renderer.capabilities.isWebGL2,
    halfFloat: renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float'),
  };
  const size = new THREE.Vector2(1, 1);
  let dpr = 1, mode = 'direct', composer = null, bloom = null, grade = null;

  function build() {
    if (composer) {
      if (bloom) bloom.dispose();
      if (grade) grade.dispose();
      composer.dispose();
      composer = bloom = grade = null;
    }
    if (mode === 'direct') return;
    const w = Math.max(1, Math.round(size.x * dpr)), h = Math.max(1, Math.round(size.y * dpr));
    // Soft HDR only where the halo needs it; on bas an 8-bit frame is enough (and half the bandwidth).
    const type = mode === 'bloom+grade' ? THREE.HalfFloatType : THREE.UnsignedByteType;
    composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(w, h, { samples: 4, type }));
    composer.setPixelRatio(dpr);
    composer.setSize(size.x, size.y);
    composer.addPass(new RenderPass(scene, camera));
    if (mode === 'bloom+grade') {
      bloom = new UnrealBloomPass(new THREE.Vector2(w, h), BLOOM.strength, BLOOM.radius, BLOOM.threshold);
      composer.addPass(bloom);
    }
    grade = new ShaderPass({
      // No sharpening on bas: four texture reads fewer per pixel.
      defines: mode === 'bloom+grade' ? { SHARPEN: '' } : {},
      uniforms: {
        tDiffuse: { value: null },
        uRes: { value: new THREE.Vector2(w, h) },
        uSharp: { value: GRADE.sharpen },
        uSat: { value: GRADE.saturation },
        uCon: { value: GRADE.contrast },
        uLo: { value: new THREE.Vector3(...GRADE.shadows) },
        uHi: { value: new THREE.Vector3(...GRADE.highlights) },
        uVig: { value: GRADE.vignette },
        uExpo: { value: 1 },
      },
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: GRADE_FS,
    });
    composer.addPass(grade);
  }

  function setLevel(name) {
    const m = postMode(name, caps);
    if (m === mode && (composer || m === 'direct')) return;
    mode = m;
    build();
  }

  mode = postMode(levelName, caps);
  build();
  return {
    get mode() { return mode; },
    render() {
      if (composer) composer.render();
      else renderer.render(scene, camera);
    },
    setSize(w, h, ratio) {
      size.set(w, h);
      dpr = ratio;
      if (!composer) return;
      composer.setPixelRatio(dpr);
      composer.setSize(w, h);
      grade.uniforms.uRes.value.set(Math.round(w * dpr), Math.round(h * dpr));
    },
    setLevel,
    /** The night amount (0 day … 1 deep night): the grade follows the eyes getting used to it. */
    setNight(night) {
      if (!grade) return;
      const g = gradeAt(night), u = grade.uniforms;
      u.uExpo.value = g.exposure; u.uCon.value = g.contrast; u.uVig.value = g.vignette; u.uSat.value = g.saturation;
    },
  };
}
