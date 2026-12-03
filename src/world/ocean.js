// Ocean: Gerstner swells shared by CPU (swimming) and GPU, depth-tinted toon water with
// rolling shore foam, reef surf, crest glow, sky reflection and sun sparkles.
import * as THREE from 'three';
import { U, COMMON_GLSL } from './shading.js';

const G = 9.81;
const mk = (dx, dz, amp, len, steep, speedMul = 0.75) => {
  const l = Math.hypot(dx, dz);
  const k = (Math.PI * 2) / len;
  return { dir: [dx / l, dz / l], amp, len, steep, k, omega: Math.sqrt(G * k) * speedMul };
};

/** Swell components (direction, amplitude m, wavelength m, steepness). */
export const WAVES = [
  mk(1.0, 0.35, 0.50, 42, 0.55),
  mk(0.55, 0.85, 0.32, 23, 0.5),
  mk(-0.35, 1.0, 0.18, 13, 0.45),
  mk(0.9, -0.45, 0.10, 7.5, 0.4),
];

/** Water surface height at (x, z, t); calmer over shallow ground. */
export function waveHeightAt(x, z, t, depth = 40) {
  const shallow = Math.min(1, Math.max(0.25, depth / 12));
  let h = 0;
  for (const w of WAVES) h += w.amp * shallow * Math.sin(w.k * (w.dir[0] * x + w.dir[1] * z) - w.omega * t);
  return h;
}

/** Heightfield as a half-float texture (linear filtering is core in WebGL 2). */
export function makeHeightTexture(hf) {
  const data = new Uint16Array(hf.data.length);
  for (let i = 0; i < data.length; i++) data[i] = THREE.DataUtils.toHalfFloat(hf.data[i]);
  const tex = new THREE.DataTexture(data, hf.res, hf.res, THREE.RedFormat, THREE.HalfFloatType);
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

const VS = /* glsl */ `
${COMMON_GLSL}
uniform sampler2D uHeight;
uniform float uHSize;
uniform vec3 uCenter;
uniform vec4 uW[4];
uniform vec2 uWA[4];
varying vec3 vWorld;
varying vec3 vN;
varying float vCrest;
varying float vDist;
void main() {
  vec3 p = position + vec3(uCenter.x, 0.0, uCenter.z);
  float dist = length(p.xz - cameraPosition.xz);
  float depth = max(-texture2D(uHeight, p.xz / uHSize + 0.5).r, 0.0);
  float shallow = clamp(depth / 12.0, 0.25, 1.0);
  float fade = 1.0 - smoothstep(260.0, 1000.0, dist);
  vec3 disp = vec3(0.0);
  float dhdx = 0.0, dhdz = 0.0, crest = 0.0;
  for (int i = 0; i < 4; i++) {
    vec2 d = uW[i].xy;
    float k = uW[i].z, w = uW[i].w;
    float a = uWA[i].x * shallow * fade;
    float q = uWA[i].y;
    float th = k * dot(d, p.xz) - w * uTime;
    float s = sin(th), c = cos(th);
    disp.x += q * a * d.x * c;
    disp.z += q * a * d.y * c;
    disp.y += a * s;
    dhdx += a * k * d.x * c;
    dhdz += a * k * d.y * c;
    crest += a * s;
  }
  p += disp;
  vN = normalize(vec3(-dhdx, 1.0, -dhdz));
  vCrest = crest;
  vWorld = p;
  vDist = dist;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;

const FS = /* glsl */ `
${COMMON_GLSL}
uniform sampler2D uHeight;
uniform float uHSize;
varying vec3 vWorld;
varying vec3 vN;
varying float vCrest;
varying float vDist;
void main() {
  float depth = max(-texture2D(uHeight, vWorld.xz / uHSize + 0.5).r, 0.0);
  vec3 V = normalize(cameraPosition - vWorld);
  vec2 rp = vWorld.xz * 0.35;
  float r1 = vnoise(rp + vec2(uTime * 0.6, uTime * 0.3));
  float r2 = vnoise(rp * 2.3 - vec2(uTime * 0.4, -uTime * 0.7));
  float near = 1.0 - smoothstep(60.0, 420.0, vDist);
  vec3 N = normalize(vN + vec3((r1 - 0.5) * 0.16 + (r2 - 0.5) * 0.08, 0.0, (r2 - 0.5) * 0.16 - (r1 - 0.5) * 0.07) * near);

  vec3 shallowC = vec3(0.24, 0.90, 0.82);
  vec3 midC = vec3(0.09, 0.63, 0.80);
  vec3 deepC = vec3(0.03, 0.29, 0.56);
  vec3 body = mix(shallowC, midC, smoothstep(0.6, 6.0, depth));
  body = mix(body, deepC, smoothstep(6.0, 32.0, depth));
  float ndl = max(dot(N, uLightDir), 0.0);
  vec3 lit = body * (uAmbient * 0.8 + uSunColor * (0.45 + 0.5 * ndl));
  float crest = smoothstep(0.12, 0.7, vCrest);
  lit += vec3(0.05, 0.36, 0.30) * crest * (uSunColor.g * 0.9 + 0.12) * smoothstep(1.5, 10.0, depth);

  vec3 R = reflect(-V, N);
  vec3 skyC = mix(uHorizon, uSkyTop, smoothstep(0.0, 0.5, R.y));
  float fres = 0.03 + 0.97 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
  fres = min(fres, 0.7);
  vec3 col = mix(lit, skyC, fres);

  // Glints follow the real sun by day and the moon (sun mirrored) at night.
  vec3 specDir = normalize(vec3(uSunDir.x, abs(uSunDir.y), uSunDir.z));
  float sd = max(dot(R, specDir), 0.0);
  float low = 1.0 - smoothstep(0.05, 0.4, specDir.y);
  col += uSunColor * (pow(sd, 70.0) * 0.9 + pow(sd, 12.0) * 0.25 * low);
  float spark = step(mix(0.9955, 0.985, low), sd) * step(0.55, vnoise(vWorld.xz * 1.8 + uTime * 1.7));
  col += vec3(1.0) * spark * 0.9 * min(1.0, uSunColor.r * 1.8);

  // Foam: solid at the waterline, bands rolling toward the shore, reef surf, whitecaps.
  float nf = vnoise(vWorld.xz * 0.45 + vec2(uTime * 0.2, 0.0));
  float nf2 = vnoise(vWorld.xz * 1.6 - vec2(0.0, uTime * 0.3));
  float edge = 1.0 - smoothstep(0.05, 0.45, depth + (nf2 - 0.5) * 0.25);
  float band = fract(depth * 1.05 - uTime * 0.32 + nf * 0.7);
  float lines = smoothstep(0.0, 0.05, band) * (1.0 - smoothstep(0.11, 0.19, band));
  float shoreMask = 1.0 - smoothstep(0.5, 2.4, depth);
  float foam = max(edge, lines * shoreMask * step(0.32, nf2));
  float cap = smoothstep(0.6, 0.85, vCrest) * step(0.62, vnoise(vWorld.xz * 0.22 + uTime * 0.08));
  foam = max(foam, cap * 0.8 * near);
  vec3 foamC = vec3(0.96, 0.99, 1.0) * (uAmbient * 0.65 + uSunColor * 0.8);
  col = mix(col, foamC, foam);

  float alpha = mix(0.38, 0.96, smoothstep(0.2, 7.0, depth));
  alpha = max(max(alpha, foam), fres);

  // Hidden cove: plankton glow at night, brighter in the surf and where the explorer stirs the water.
  float inCove = (1.0 - smoothstep(uCove.z * 0.55, uCove.z, length(vWorld.xz - uCove.xy))) * uCove.w * uNight;
  if (inCove > 0.001) {
    vec2 q = mat2(0.8, -0.6, 0.6, 0.8) * vWorld.xz;
    float sp = smoothstep(0.62, 0.86, vnoise(q * 1.7 + vec2(uTime * 0.5, -uTime * 0.35)) * 0.6 + vnoise(q * 4.3 - uTime * 0.3) * 0.4)
      * (0.55 + 0.45 * sin(uTime * 3.0 + vWorld.x * 4.0));
    float stir = exp(-pow(length(vWorld.xz - uPlayer.xz) / 3.2, 2.0)) * step(uPlayer.y, 1.6);
    vec3 glow = vec3(0.12, 0.85, 1.0) * (0.22 + sp * 0.9 + stir * 1.8 + foam * 1.2);
    col += glow * inCove;
    alpha = max(alpha, min(1.0, inCove * (0.55 + stir)));
  }
  float fogA = 1.0 - exp(-pow(vDist * uFogDensity, 2.0));
  gl_FragColor = vec4(applyFog(col, vDist), max(alpha, fogA));
}`;

/** Concentric grid: dense under the camera, sparse toward the horizon. */
function ringGrid(rings, segs, outer = 3200) {
  const a = 12, b = Math.log(outer / a + 1) / rings;
  const pos = [0, 0, 0];
  for (let i = 1; i <= rings; i++) {
    const r = a * (Math.exp(b * i) - 1);
    for (let s = 0; s < segs; s++) {
      const t = (s / segs) * Math.PI * 2;
      pos.push(Math.cos(t) * r, 0, Math.sin(t) * r);
    }
  }
  const idx = [];
  for (let s = 0; s < segs; s++) idx.push(0, 1 + ((s + 1) % segs), 1 + s);
  for (let i = 1; i < rings; i++) {
    const o = 1 + (i - 1) * segs, o2 = o + segs;
    for (let s = 0; s < segs; s++) {
      const s2 = (s + 1) % segs;
      idx.push(o + s, o + s2, o2 + s, o + s2, o2 + s2, o2 + s);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}

export function createOcean(hf, heightTex, res = 192) {
  const uniforms = {
    ...U,
    uHeight: { value: heightTex },
    uHSize: { value: hf.size },
    uCenter: { value: new THREE.Vector3() },
    uW: { value: WAVES.map((w) => new THREE.Vector4(w.dir[0], w.dir[1], w.k, w.omega)) },
    uWA: { value: WAVES.map((w) => new THREE.Vector2(w.amp, w.steep)) },
  };
  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: VS, fragmentShader: FS, transparent: true });
  let mesh = new THREE.Mesh(ringGrid(Math.round(res / 2), res), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;
  return {
    get mesh() { return mesh; },
    setResolution(r) { mesh.geometry.dispose(); mesh.geometry = ringGrid(Math.round(r / 2), r); },
    update(camPos) {
      uniforms.uCenter.value.set(Math.round(camPos.x / 4) * 4, 0, Math.round(camPos.z / 4) * 4);
    },
  };
}
