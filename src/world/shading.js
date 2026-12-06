// Shared lighting uniforms and GLSL for the "animated film" look.
import * as THREE from 'three';

export const U = {
  uTime: { value: 0 },
  uLightDir: { value: new THREE.Vector3(0.3, 0.8, 0.3).normalize() },
  uSunDir: { value: new THREE.Vector3(0.3, 0.8, 0.3).normalize() },
  uSunColor: { value: new THREE.Color(1, 1, 1) },
  uAmbient: { value: new THREE.Color(0.5, 0.55, 0.65) },
  uSkyTop: { value: new THREE.Color(0.2, 0.5, 0.95) },
  uHorizon: { value: new THREE.Color(0.7, 0.85, 0.95) },
  uFogColor: { value: new THREE.Color(0.7, 0.82, 0.95) },
  uFogDensity: { value: 1 / 1150 },
  uNight: { value: 0 },
  uWind: { value: new THREE.Vector2(0.8, 0.3) },
  uWindK: { value: 0.8 },                       // the wind's strength, slowly changing (wind.js)
  uPlayer: { value: new THREE.Vector3(0, 0, 0) },
  uCove: { value: new THREE.Vector4(0, 0, 1, 0) },  // x, z, radius, strength of the night glow
  uLava: { value: new THREE.Vector4(0, 0, 0, 0) },  // x, y, z, radius of the lava lake (0 = none)
  uHaze: { value: new THREE.Vector4(0.6, 0.7, 0.6, 0) }, // colour and strength of the jungle mist
  uErupt: { value: 0 },      // 0 calm … 1 at the height of an eruption (volcano.js)
  uFire: { value: new THREE.Vector4(0, 0, 0, 0) },  // the closest camp fire: x, y, z, strength (fire.js)
  uTorch: { value: new THREE.Vector4(0, 0, 0, 0) }, // the torch in the explorer's hand
  uCanopy: { value: null },  // canopy cover map (see canopy.js)
  // Sun shadows around the explorer (sunShadow.js).
  uShadowMap: { value: null },
  uShadowMat: { value: new THREE.Matrix4() },
  uShadowOn: { value: 0 },
  uShadowFocus: { value: new THREE.Vector4(0, 0, 40, 0) }, // x, z, radius, strength
  uShadowTexel: { value: 1 / 1024 },
  uLeafFx: { value: 1 },                        // leaves glow against the sun (off on bas)
  uFoot: { value: null },                       // shade at the plants' feet (feet.js)
  uFootBox: { value: new THREE.Vector3(0, 0, 0) }, // its corner x, z (half a texel in) and half-size
  uFootFocus: { value: new THREE.Vector4(0, 0, 0, 0) }, // explorer x, z; the shade fades out between z and w metres
};

/**
 * How the sun shadows are looked up (see app/gpucheck.js): 'hw' compared in hardware (the default),
 * 'manual' compared by hand on a plain sampler, for a device that refuses the first, 'off' none at
 * all, lit as on « bas ». The shadow sampler never goes in a vertex shader (IS_VERTEX), as in three.js.
 * setShadowMode rebuilds the materials already built.
 */
export const SAFE = { shadow: 'hw' };
const MODE_DEFINE = { hw: '', manual: '#define SHADOW_MANUAL\n', off: '#define NO_SUN_SHADOW\n' };
export function nextShadowMode(mode) { return { hw: 'manual', manual: 'off' }[mode] || null; }
const lookups = (m) => typeof m.fragmentShader === 'string' && m.fragmentShader.includes('sunShadowAt(');
// The materials built so far that look the sun shadow up: the ones to rebuild when the mode changes.
const built = new Set();
const forget = (e) => built.delete(e.target);
export function setShadowMode(mode) {
  if (!(mode in MODE_DEFINE) || SAFE.shadow === mode) return;
  SAFE.shadow = mode;
  for (const m of built) m.needsUpdate = true;
}
THREE.ShaderMaterial.prototype.onBeforeCompile = function (shader) {
  if (typeof shader.vertexShader === 'string' && shader.vertexShader.includes('sunShadowAt(')) shader.vertexShader = '#define IS_VERTEX\n' + shader.vertexShader;
  if (!lookups(this)) return;
  if (!built.has(this)) { built.add(this); this.addEventListener('dispose', forget); }
  const d = MODE_DEFINE[SAFE.shadow];
  shader.vertexShader = d + shader.vertexShader;
  shader.fragmentShader = d + shader.fragmentShader;
};
THREE.ShaderMaterial.prototype.customProgramCacheKey = function () {
  return lookups(this) && SAFE.shadow !== 'hw' ? `sun-shadow-${SAFE.shadow}` : THREE.Material.prototype.customProgramCacheKey.call(this);
};

export const COMMON_GLSL = /* glsl */ `
uniform float uTime;
uniform vec3 uLightDir;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uAmbient;
uniform vec3 uSkyTop;
uniform vec3 uHorizon;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uNight;
uniform vec2 uWind;
uniform float uWindK;
uniform vec3 uPlayer;
uniform vec4 uCove;
uniform vec4 uLava;
uniform vec4 uHaze;
uniform float uErupt;
uniform vec4 uFire;
uniform vec4 uTorch;
uniform sampler2D uCanopy;
#if defined(NO_SUN_SHADOW) || defined(IS_VERTEX)
#elif defined(SHADOW_MANUAL)
uniform sampler2D uShadowMap;
#else
uniform sampler2DShadow uShadowMap;
#endif
uniform mat4 uShadowMat;
uniform float uShadowOn;
uniform vec4 uShadowFocus;
uniform float uShadowTexel;
uniform float uLeafFx;
uniform sampler2D uFoot;
uniform vec3 uFootBox;
uniform vec4 uFootFocus;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x),
             mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
// How much the real sun shadows count at a point: full near the explorer, fading out toward the
// edge of the shadow box, and with the sun's strength (none at night).
float shadowNear(vec3 p) {
#ifdef NO_SUN_SHADOW
  return 0.0;
#else
  if (uShadowOn < 0.5) return 0.0;
  float d = distance(p.xz, uShadowFocus.xy);
  return (1.0 - smoothstep(0.8 * uShadowFocus.z, uShadowFocus.z, d)) * uShadowFocus.w;
#endif
}
// How much sun reaches a point (1 = full sun, 0 = in a shadow): 2×2 filtered depth comparisons
// (each one bilinear, so the shadow edges are soft with no stair steps).
float sunShadowAt(vec3 p, vec3 n) {
#if defined(NO_SUN_SHADOW) || defined(IS_VERTEX)
  return 1.0;
#else
  float k = shadowNear(p);
  if (k <= 0.0) return 1.0;
  vec4 sc = uShadowMat * vec4(p + n * 0.08, 1.0);
  vec3 q = sc.xyz / sc.w * 0.5 + 0.5;
  if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0 || q.z > 1.0) return 1.0;
  float z = q.z - 0.0015;
#if defined(SHADOW_MANUAL)
  // By hand: the 4×4 texels around, weighted as three bilinear taps a texel apart would be.
  vec2 tc = q.xy / uShadowTexel - 0.5, b = floor(tc), f = tc - b;
  vec4 wx = vec4(1.0 - f.x, 1.0, 1.0, f.x), wy = vec4(1.0 - f.y, 1.0, 1.0, f.y);
  float lit = 0.0;
  for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) {
    vec2 uv = (b + vec2(float(i) - 0.5, float(j) - 0.5)) * uShadowTexel;
    lit += wx[i] * wy[j] * step(z, texture(uShadowMap, uv).r);
  }
  return mix(1.0, lit / 9.0, k);
#else
  float st = uShadowTexel * 0.9;
  float lit = texture(uShadowMap, vec3(q.xy + vec2(-st, -st), z)) + texture(uShadowMap, vec3(q.xy + vec2(st, -st), z))
            + texture(uShadowMap, vec3(q.xy + vec2(-st, st), z)) + texture(uShadowMap, vec3(q.xy + vec2(st, st), z));
  return mix(1.0, lit * 0.25, k);
#endif
#endif
}
// Natural light: a soft wrapped sun with no band edge, a cool sky from above and a warm bounce
// from the ground. sunK and ambK dim the sun and the sky light (shade under the leaves); shift
// moves the terminator so leaf clusters catch the sun in patches.
// The same light, with the sun shadow already looked up (sh = sunShadowAt(p, n)), so a pixel that
// also needs it for its sheen or its glow looks it up only once.
vec3 natLightSh(vec3 albedo, vec3 n, vec3 p, float occl, float shift, float sunK, float ambK, float sh) {
  float ndl = dot(n, uLightDir) + shift;
  float wrap = clamp((ndl + 0.3) / 1.3, 0.0, 1.0);
  vec3 sky = uAmbient * 0.72 + uSkyTop * 0.28;
  vec3 bounce = uAmbient * vec3(0.62, 0.54, 0.44);
  vec3 hemi = mix(bounce, sky, n.y * 0.5 + 0.5);
  // Near the explorer the real shadows take over from the drifting flecks under the leaves.
  float sun = mix(sunK, 1.0, shadowNear(p)) * sh;
  return albedo * (hemi * occl * ambK + uSunColor * wrap * mix(0.7, 1.0, occl) * sun);
}
vec3 natLightShift(vec3 albedo, vec3 n, vec3 p, float occl, float shift, float sunK, float ambK) {
  return natLightSh(albedo, n, p, occl, shift, sunK, ambK, sunShadowAt(p, n));
}
vec3 natLight(vec3 albedo, vec3 n, vec3 p, float occl, float sunK, float ambK) {
  return natLightShift(albedo, n, p, occl, 0.0, sunK, ambK);
}
// A light shiny reflection on what is smooth or wet (gloss 0 dull … 1 glossy).
vec3 natSpecSh(vec3 n, vec3 p, float gloss, float sh) {
  vec3 h = normalize(uLightDir + normalize(cameraPosition - p));
  return uSunColor * pow(max(dot(n, h), 0.0), 8.0 + 56.0 * gloss) * gloss * 0.35 * sh;
}
vec3 natSpec(vec3 n, vec3 p, float gloss) { return natSpecSh(n, p, gloss, sunShadowAt(p, n)); }
// The sun through a leaf seen against it: the leaf lights up yellow-green, a tight bright glow
// around the sun and a wider soft one. sunLit: how much sun reaches the leaf (flecks × shadow).
vec3 leafTransmit(vec3 albedo, vec3 V, float sunLit) {
  float c = max(dot(-V, uLightDir), 0.0);
  float lobe = pow(c, 5.0) * 1.3 + c * c * 0.4;
  return (albedo * vec3(1.35, 1.45, 0.55) + vec3(0.03, 0.04, 0.0)) * uSunColor * lobe * sunLit;
}
// Warm light from the closest fire and the held torch, strongest at night (multiply by the albedo).
float fireOne(vec4 f, vec3 p, vec3 n) {
  vec3 d = f.xyz - p;
  float l = length(d);
  return f.w * (0.35 + 0.65 * max(dot(n, d / max(l, 0.001)), 0.0)) / (1.0 + l * l * 0.09);
}
vec3 fireGlow(vec3 p, vec3 n) {
  float g = 0.0;
  if (uFire.w > 0.0) g += fireOne(uFire, p, n);
  if (uTorch.w > 0.0) g += fireOne(uTorch, p, n);
  return vec3(1.0, 0.58, 0.26) * g * (0.12 + 0.88 * uNight);
}
// Gusts: bands of stronger wind, about 140 m apart, rolling across the island along the wind at
// 20 m/s with a slow sideways wobble, times the wind's overall strength (0 still … ~1 strong).
float windGust(vec2 xz) {
  vec2 wd = normalize(uWind), pd = vec2(-wd.y, wd.x);
  float a = dot(xz, wd) * 0.045 - uTime * 0.9 + sin(dot(xz, pd) * 0.021 + uTime * 0.07) * 1.8;
  float g = 0.5 + 0.5 * sin(a);
  return uWindK * (0.35 + 0.65 * g * g);
}
// Shade where a trunk or a rock meets the ground (0 none … 1 full), near the explorer only.
float footShade(vec2 xz) {
  if (uFootBox.z <= 0.0) return 0.0;
  vec2 uv = (xz - (uFootBox.xy - uFootBox.z)) / (2.0 * uFootBox.z);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 0.0;
  // Faded around the explorer, inside the painted box: nothing pops in when the map is repainted.
  return texture2D(uFoot, uv).r * (1.0 - smoothstep(uFootFocus.z, uFootFocus.w, distance(xz, uFootFocus.xy)));
}
// How closed the leaf roof is over a ground spot (0 open sky … 1 jungle canopy).
float canopyAt(vec2 xz) { return texture2D(uCanopy, xz / 1536.0 + 0.5).r; }
// Sunlight under the leaves: deep shade pierced by flecks of sun that drift with the wind.
float leafSun(vec3 p, float cover) {
  vec2 q = p.xz * 0.27 + p.y * 0.11 + uWind * uTime * 0.06;
  float f = smoothstep(0.6, 0.71, vnoise(q) * 0.62 + vnoise(q * 2.7 + 5.3) * 0.38);
  return mix(1.0, 0.15 + 0.85 * f, cover);
}
float leafSky(float cover) { return mix(1.0, 0.66, cover); }
// Gentle highlight shoulder so bright sand and sky never clip harshly.
vec3 shoulder(vec3 c) {
  vec3 x = max(c - 0.78, 0.0);
  return min(c, 0.78 + x / (1.0 + x * 1.8));
}
vec3 applyFog(vec3 col, float dist) {
  float f = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
  col = mix(col, uFogColor, clamp(f, 0.0, 1.0));
  // Jungle mist: soft green-gold layers between the trunks while the explorer walks in the forest.
  col = mix(col, uHaze.rgb, uHaze.a * (1.0 - exp(-dist / 55.0)));
  return shoulder(col);
}
`;

const TOON_VS = /* glsl */ `
${COMMON_GLSL}
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  mat4 m = modelMatrix;
  #ifdef USE_INSTANCING
  m = m * instanceMatrix;
  #endif
  vec4 wp = m * vec4(position, 1.0);
  vN = normalize(mat3(m) * normal);
  vColor = color;
  #ifdef USE_INSTANCING_COLOR
  vColor *= instanceColor;
  #endif
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const TOON_FS = /* glsl */ `
${COMMON_GLSL}
uniform float uEmissive;
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 col = natLight(vColor, n, vWorld, 1.0, 1.0, 1.0) + vColor * fireGlow(vWorld, n);
  float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0);
  col += (uSunColor * 0.35 + uSkyTop * 0.1) * rim * 0.45;
  col = mix(col, vColor * 1.4, uEmissive);
  gl_FragColor = vec4(applyFog(col, length(vWorld - cameraPosition)), 1.0);
}`;

/** Soft toon material for props, characters and animals (vertex colours, instancing-ready). */
export function createToonMaterial(opts = {}) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...U, uEmissive: { value: opts.emissive || 0 } },
    vertexShader: TOON_VS,
    fragmentShader: TOON_FS,
    vertexColors: true,
    side: opts.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
  });
  mat.userData.depth = toonDepth();
  return mat;
}

const DEPTH_VS = /* glsl */ `
void main() {
  mat4 m = modelMatrix;
  #ifdef USE_INSTANCING
  m = m * instanceMatrix;
  #endif
  gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.0);
}`;
const DEPTH_FS = /* glsl */ `void main() { gl_FragColor = vec4(1.0); }`;
let TOON_DEPTH = null;
const toonDepth = () => TOON_DEPTH || (TOON_DEPTH = createToonDepthMaterial());

/** What toon meshes (props, buildings, animals) draw in the sun's shadow pass: depth only. */
export function createToonDepthMaterial() {
  return new THREE.ShaderMaterial({ vertexShader: DEPTH_VS, fragmentShader: DEPTH_FS, side: THREE.DoubleSide });
}

const BLOB_FS = /* glsl */ `
varying vec2 vUv;
uniform float uOpacity;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  gl_FragColor = vec4(0.05, 0.08, 0.06, (1.0 - smoothstep(0.35, 1.0, d)) * uOpacity);
}`;

/** Soft round contact shadow. */
export function createBlobShadow(radius = 0.6, opacity = 0.35) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { uOpacity: { value: opacity } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: BLOB_FS,
    transparent: true,
    depthWrite: false,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2, radius * 2).rotateX(-Math.PI / 2), mat);
  m.renderOrder = 2;
  return m;
}
