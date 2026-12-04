// Flames for camp fires, planted torches and the torch in the explorer's hand: soft animated
// billboards with a warm halo, all in one draw call. The closest fire also lights its
// surroundings (uFire), the held torch lights the explorer's way (uTorch).
import * as THREE from 'three';
import { U, COMMON_GLSL } from './shading.js';

const MAX = 40;
const VS = /* glsl */ `
${COMMON_GLSL}
attribute vec4 aF;    // x, y, z, size
attribute float aKind; // 0 halo, 1 flame
attribute float aSeed;
varying vec2 vUv;
varying float vKind;
varying float vSeed;
varying float vDist;
void main() {
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  float s = aF.w * (aKind > 0.5 ? 1.0 : 3.2);
  // Flames stand upright and turn to face the camera; halos are plain discs.
  vec3 up = aKind > 0.5 ? vec3(0.0, 1.0, 0.0) : vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 c = aF.xyz + (aKind > 0.5 ? vec3(0.0, s * 0.45, 0.0) : vec3(0.0));
  vec3 wp = c + right * position.x * s * (aKind > 0.5 ? 0.7 : 1.0) + up * position.y * s * (aKind > 0.5 ? 1.25 : 1.0);
  vUv = uv; vKind = aKind; vSeed = aSeed;
  vDist = length(wp - cameraPosition);
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`;
const FS = /* glsl */ `
${COMMON_GLSL}
varying vec2 vUv;
varying float vKind;
varying float vSeed;
varying float vDist;
void main() {
  float fog = exp(-pow(vDist * uFogDensity, 2.0));
  if (vKind < 0.5) {
    float d = length(vUv - 0.5) * 2.0;
    float a = exp(-d * d * 3.5) * (1.0 - smoothstep(0.8, 1.0, d)) * (0.25 + 0.45 * uNight);
    gl_FragColor = vec4(vec3(1.0, 0.5, 0.18) * a * fog, 1.0);
    return;
  }
  vec2 p = vUv;
  float t = uTime * 2.2 + vSeed * 17.0;
  // A teardrop that licks upward: noise pushes it sideways and nibbles its edges.
  float n = vnoise(vec2(p.x * 3.0 + vSeed * 9.0, p.y * 4.0 - t * 1.6)) * 0.6 + vnoise(vec2(p.x * 7.0, p.y * 9.0 - t * 2.4)) * 0.4;
  float x = (p.x - 0.5) * 2.0 + (n - 0.5) * 0.7 * p.y;
  float w = pow(max(0.0, 1.0 - p.y), 0.7) * (0.55 + 0.45 * smoothstep(0.0, 0.25, p.y));
  float body = 1.0 - smoothstep(w * 0.55, w, abs(x) + (n - 0.5) * 0.25 * p.y);
  body *= smoothstep(0.0, 0.08, p.y) * (1.0 - smoothstep(0.75 - 0.2 * n, 1.0, p.y));
  float core = 1.0 - smoothstep(0.0, w * 0.5, abs(x));
  core *= 1.0 - smoothstep(0.1, 0.6, p.y);
  vec3 col = mix(vec3(0.95, 0.25, 0.05), vec3(1.0, 0.62, 0.15), smoothstep(0.0, 0.6, body));
  col = mix(col, vec3(1.0, 0.93, 0.7), core);
  float a = body * (0.85 + 0.15 * sin(t * 3.0));
  if (a < 0.01) discard;
  gl_FragColor = vec4(col * a * fog * 1.15, 1.0);
}`;

export function createFire() {
  const base = new THREE.PlaneGeometry(1, 1).translate(0, 0, 0);
  const g = new THREE.InstancedBufferGeometry();
  g.index = base.index;
  g.setAttribute('position', base.attributes.position);
  g.setAttribute('uv', base.attributes.uv);
  const F = new Float32Array(MAX * 2 * 4), K = new Float32Array(MAX * 2), S = new Float32Array(MAX * 2);
  for (let i = 0; i < MAX; i++) { K[i * 2] = 0; K[i * 2 + 1] = 1; S[i * 2] = S[i * 2 + 1] = (i * 0.618) % 1; }
  const aF = new THREE.InstancedBufferAttribute(F, 4);
  aF.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute('aF', aF);
  g.setAttribute('aKind', new THREE.InstancedBufferAttribute(K, 1));
  g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(S, 1));
  g.instanceCount = 0;
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: U, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 6;
  return {
    mesh,
    /**
     * flames: [{x, y, z, s}] in the world; torch: the held torch's flame point or null;
     * near: the point the light is chosen for (the explorer). Sets uFire and uTorch.
     */
    update(flames, torch, near, t) {
      const all = torch ? [...flames, torch] : flames;
      const n = Math.min(MAX, all.length);
      for (let i = 0; i < n; i++) {
        const f = all[i];
        for (let k = 0; k < 2; k++) F.set([f.x, f.y, f.z, f.s], (i * 2 + k) * 4);
      }
      g.instanceCount = n * 2;
      aF.clearUpdateRanges();
      aF.addUpdateRange(0, Math.max(1, n * 2) * 4);
      aF.needsUpdate = true;
      // The nearest fire lights the ground, the plants, the buildings and the explorer.
      let best = null, bd = 60 * 60;
      for (const f of flames) {
        const d = (f.x - near[0]) ** 2 + (f.z - near[2]) ** 2;
        if (d < bd) { bd = d; best = f; }
      }
      const flick = 0.85 + 0.1 * Math.sin(t * 13.1) + 0.05 * Math.sin(t * 29.7);
      if (best) U.uFire.value.set(best.x, best.y + 0.3, best.z, best.s * 2.2 * flick);
      else U.uFire.value.w = 0;
      if (torch) U.uTorch.value.set(torch.x, torch.y, torch.z, 0.9 * flick);
      else U.uTorch.value.w = 0;
    },
  };
}
