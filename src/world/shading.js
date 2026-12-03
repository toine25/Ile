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
// Two soft light bands + hemisphere ambient: painterly, not flat.
vec3 toonLight(vec3 albedo, vec3 n, float occl) {
  float ndl = dot(n, uLightDir);
  float d = smoothstep(-0.08, 0.22, ndl) * 0.62 + smoothstep(0.35, 0.65, ndl) * 0.38;
  vec3 hemi = mix(uAmbient * 0.5, uAmbient * 0.78 + uSkyTop * 0.1, n.y * 0.5 + 0.5);
  return albedo * (hemi * occl + uSunColor * d * mix(0.75, 1.0, occl));
}
// Gentle highlight shoulder so bright sand and sky never clip harshly.
vec3 shoulder(vec3 c) {
  vec3 x = max(c - 0.78, 0.0);
  return min(c, 0.78 + x / (1.0 + x * 1.8));
}
vec3 applyFog(vec3 col, float dist) {
  float f = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
  return shoulder(mix(col, uFogColor, clamp(f, 0.0, 1.0)));
}
`;
