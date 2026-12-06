// Sky: pure time-of-day palette + dome with sun, moon, stars and soft clouds painted in it.
import * as THREE from 'three';
import { U, COMMON_GLSL } from './shading.js';

// Keyframes over the day. Colours are display (sRGB) values 0–1. The night is moonlit: cool and
// dim, but the island stays readable on a phone screen.
const KEYS = [
  { t: 0.00, top: [0.04, 0.07, 0.17], hor: [0.13, 0.18, 0.33], sun: [0.62, 0.72, 0.98], int: 0.55, amb: [0.32, 0.39, 0.60], fog: [0.11, 0.15, 0.28], stars: 1 },
  { t: 0.19, top: [0.06, 0.08, 0.20], hor: [0.16, 0.19, 0.35], sun: [0.62, 0.72, 0.98], int: 0.56, amb: [0.42, 0.46, 0.68], fog: [0.14, 0.16, 0.29], stars: 0.9 },
  { t: 0.23, top: [0.20, 0.28, 0.55], hor: [0.85, 0.52, 0.52], sun: [1.00, 0.55, 0.45], int: 0.55, amb: [0.38, 0.34, 0.45], fog: [0.62, 0.46, 0.52], stars: 0.25 },
  { t: 0.27, top: [0.30, 0.50, 0.85], hor: [1.00, 0.72, 0.55], sun: [1.00, 0.72, 0.48], int: 1.05, amb: [0.50, 0.48, 0.52], fog: [0.86, 0.72, 0.64], stars: 0 },
  { t: 0.34, top: [0.24, 0.55, 0.96], hor: [0.74, 0.86, 0.96], sun: [1.00, 0.93, 0.76], int: 1.35, amb: [0.55, 0.60, 0.70], fog: [0.72, 0.84, 0.94], stars: 0 },
  { t: 0.50, top: [0.16, 0.50, 0.97], hor: [0.68, 0.85, 0.98], sun: [1.00, 0.98, 0.92], int: 1.50, amb: [0.58, 0.64, 0.74], fog: [0.68, 0.83, 0.96], stars: 0 },
  { t: 0.66, top: [0.22, 0.50, 0.92], hor: [0.86, 0.86, 0.84], sun: [1.00, 0.88, 0.66], int: 1.35, amb: [0.58, 0.58, 0.64], fog: [0.80, 0.82, 0.84], stars: 0 },
  { t: 0.73, top: [0.30, 0.36, 0.70], hor: [1.00, 0.58, 0.34], sun: [1.00, 0.58, 0.30], int: 1.00, amb: [0.52, 0.42, 0.46], fog: [0.92, 0.62, 0.46], stars: 0 },
  { t: 0.77, top: [0.16, 0.16, 0.42], hor: [0.80, 0.36, 0.38], sun: [0.95, 0.45, 0.45], int: 0.50, amb: [0.32, 0.26, 0.38], fog: [0.55, 0.30, 0.38], stars: 0.2 },
  { t: 0.82, top: [0.06, 0.08, 0.20], hor: [0.18, 0.19, 0.37], sun: [0.62, 0.72, 0.98], int: 0.58, amb: [0.42, 0.46, 0.68], fog: [0.14, 0.16, 0.30], stars: 0.85 },
  { t: 1.00, top: [0.04, 0.07, 0.17], hor: [0.13, 0.18, 0.33], sun: [0.62, 0.72, 0.98], int: 0.55, amb: [0.32, 0.39, 0.60], fog: [0.11, 0.15, 0.28], stars: 1 },
];

const mix3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const norm = (v) => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };

/** Pure palette and light directions for a time of day in [0, 1). */
export function skyState(tod) {
  tod = ((tod % 1) + 1) % 1;
  let k = 0;
  while (k < KEYS.length - 2 && KEYS[k + 1].t <= tod) k++;
  const A = KEYS[k], B = KEYS[k + 1];
  let f = (tod - A.t) / (B.t - A.t);
  f = f * f * (3 - 2 * f);
  const a = (tod - 0.25) * Math.PI * 2; // sunrise east (+x), noon high, sunset west
  const sunDir = norm([Math.cos(a), Math.sin(a), 0.35]);
  // The moon is the sun mirrored above the horizon: continuous key light all day.
  const moonDir = [sunDir[0], Math.abs(sunDir[1]), sunDir[2]];
  const ld = [sunDir[0], Math.max(Math.abs(sunDir[1]), 0.15), sunDir[2]];
  return {
    sunDir,
    moonDir,
    lightDir: norm(ld),
    sunColor: mix3(A.sun, B.sun, f),
    sunIntensity: A.int + (B.int - A.int) * f,
    ambient: mix3(A.amb, B.amb, f),
    skyTop: mix3(A.top, B.top, f),
    skyHorizon: mix3(A.hor, B.hor, f),
    fog: mix3(A.fog, B.fog, f),
    starAlpha: A.stars + (B.stars - A.stars) * f,
    night: Math.min(1, Math.max(0, -sunDir[1] * 4 + 0.2)),
  };
}

const SKY_VS = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`;

const SKY_FS = /* glsl */ `
${COMMON_GLSL}
uniform vec3 uMoonDir;
uniform float uStars;
varying vec3 vDir;
float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
float fbm4(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 7.1; a *= 0.5; }
  return s;
}
// The 6-octave cover, from the first four octaves (shared with the lighting) plus two finer ones.
float fbm6From4(vec2 p, float b4) {
  for (int i = 0; i < 4; i++) p = p * 2.03 + 7.1;
  return b4 + 0.03125 * vnoise(p) + 0.015625 * vnoise(p * 2.03 + 7.1);
}
// Fair-weather clouds: a layer seen in perspective, drifting with the wind, lit on the sun side and
// thinning toward the horizon. Returns the cover (0 clear … 1 cloud); col gets the cloud colour.
float cloudLayer(vec3 d, out vec3 col) {
  col = vec3(0.0);
  if (d.y <= 0.0) return 0.0;
  vec2 q = d.xz / (d.y + 0.08) * 0.9 + uWind * uTime * 0.004;
  float b4 = fbm4(q);
  float cov = fbm6From4(q, b4);
  float cl = smoothstep(0.54, 0.8, cov) * smoothstep(0.0, 0.18, d.y);
  if (cl <= 0.0) return 0.0;
  // The sun side of each cloud: the broad shape is enough (fewer octaves).
  float lit = b4 - fbm4(q + uSunDir.xz * 0.12);
  // Both capped below the halo threshold, so a cloud never blooms into a white blob.
  vec3 light = min(mix(vec3(1.0), uSunColor, 0.45), vec3(0.97));
  vec3 shade = min(mix(uSkyTop, uHorizon, 0.5) * 0.8, vec3(0.97));
  col = mix(shade, light, clamp(0.55 + lit * 6.0, 0.0, 1.0));
  col = mix(col, uSkyTop * 0.5, uNight);
  return cl * 0.85;
}
void main() {
  vec3 d = normalize(vDir);
  float y = d.y;
  vec3 col = mix(uHorizon, uSkyTop, pow(smoothstep(-0.02, 0.55, y), 0.7));
  col = mix(col, uFogColor, smoothstep(0.02, -0.12, y));
  float sunVis = smoothstep(-0.12, 0.02, uSunDir.y);
  float sd = max(dot(d, uSunDir), 0.0);
  col += uSunColor * (pow(sd, 10.0) * 0.22 + pow(sd, 90.0) * 0.4) * sunVis;
  col = mix(col, vec3(1.0, 0.97, 0.86), smoothstep(0.99925, 0.9996, sd) * sunVis);
  float moonVis = smoothstep(0.0, -0.08, uSunDir.y);
  float md = max(dot(d, uMoonDir), 0.0);
  col += vec3(0.5, 0.6, 0.9) * pow(md, 40.0) * 0.18 * moonVis;
  col = mix(col, vec3(0.92, 0.94, 1.0), smoothstep(0.99955, 0.99975, md) * moonVis);
  vec3 cc;
  float cl = cloudLayer(d, cc);
  col = mix(col, cc, cl);
  if (uStars > 0.01) {
    vec3 p = d * 260.0;
    vec3 c = floor(p);
    float h = hash13(c);
    float s = step(0.988, h) * smoothstep(0.32, 0.0, length(fract(p) - 0.5));
    float tw = 0.6 + 0.4 * sin(uTime * (1.5 + h * 3.0) + h * 40.0);
    col += vec3(1.0, 0.97, 0.9) * s * tw * uStars * smoothstep(0.02, 0.25, y) * (1.0 - cl);
  }
  gl_FragColor = vec4(col, 1.0);
}`;

export function createSky() {
  const group = new THREE.Group();
  const skyU = { ...U, uMoonDir: { value: new THREE.Vector3(0, 1, 0) }, uStars: { value: 0 } };
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(3000, 40, 20),
    new THREE.ShaderMaterial({ uniforms: skyU, vertexShader: SKY_VS, fragmentShader: SKY_FS, side: THREE.BackSide, depthWrite: false })
  );
  dome.frustumCulled = false;
  dome.renderOrder = -10;
  group.add(dome);

  return {
    group,
    update(state, camPos) {
      dome.position.copy(camPos);
      skyU.uMoonDir.value.set(...state.moonDir);
      skyU.uStars.value = state.starAlpha;
    },
  };
}

/** Push a skyState into the shared uniforms. */
export function applySkyToUniforms(s) {
  U.uLightDir.value.set(...s.lightDir);
  U.uSunDir.value.set(...s.sunDir);
  const k = s.sunIntensity * 0.56;
  U.uSunColor.value.setRGB(s.sunColor[0] * k, s.sunColor[1] * k, s.sunColor[2] * k);
  U.uAmbient.value.setRGB(...s.ambient);
  U.uSkyTop.value.setRGB(...s.skyTop);
  U.uHorizon.value.setRGB(...s.skyHorizon);
  U.uFogColor.value.setRGB(...s.fog);
  U.uNight.value = s.night;
}
