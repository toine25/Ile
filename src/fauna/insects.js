// Insects around the explorer: butterflies by day, blinking fireflies at night.
import * as THREE from 'three';
import { Parts, G, merge, pose, joint, around, TAU } from './common.js';

const PALETTE = [[0.25, 0.55, 1], [1, 0.55, 0.15], [1, 0.88, 0.3], [0.98, 0.98, 0.95], [0.95, 0.35, 0.55]];

function butterflyGeo() {
  return {
    body: G.sph(0.012, 0x2a2420, 0, 0, 0, 1, 1, 5),
    wing: merge([G.sph(0.06, 0xffffff, 0.062, 0, 0.02, 1, 0.1, 0.85), G.sph(0.045, 0xd9d9d9, 0.045, 0, -0.04, 1, 0.1, 0.8)]),
  };
}

const FF_VS = /* glsl */ `
uniform float uTime;
uniform float uFade;
uniform float uScale;
attribute float aPhase;
varying float vA;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  float b = pow(max(0.0, sin(uTime * (1.3 + fract(aPhase * 7.0) * 1.6) + aPhase * 6.2832)), 3.0);
  vA = (0.15 + 0.85 * b) * uFade;
  gl_PointSize = uScale * (0.45 + 0.55 * b) / max(0.5, -mv.z);
}`;
const FF_FS = /* glsl */ `
varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = 1.0 - smoothstep(0.0, 1.0, d);
  a *= a;
  gl_FragColor = vec4(vec3(0.9, 1.0, 0.45) * (a + 0.6 * smoothstep(0.35, 0.0, d)) * vA * 1.8, 1.0);
}`;

export function createInsects(group, mats, ctx) {
  const { env, rand } = ctx;
  const bP = new Parts(group, { body: mats.solid, wing: mats.thin }, butterflyGeo(), 32, true);
  const flies = Array.from({ length: 14 }, (_, i) => ({ on: false, ax: 0, az: 0, ph: rand() * TAU, col: PALETTE[i % PALETTE.length], x: 0, y: 0, z: 0 }));

  // Fireflies: one Points cloud, positions updated on the CPU, blinking in the shader.
  const N = 64;
  const pos = new Float32Array(N * 3), phase = new Float32Array(N);
  for (let i = 0; i < N; i++) phase[i] = rand();
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
  const ffU = { uTime: { value: 0 }, uFade: { value: 0 }, uScale: { value: 160 } };
  const points = new THREE.Points(geo, new THREE.ShaderMaterial({
    uniforms: ffU, vertexShader: FF_VS, fragmentShader: FF_FS,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  points.frustumCulled = false;
  points.renderOrder = 3;
  group.add(points);
  const ff = Array.from({ length: N }, (_, i) => ({ on: false, ax: 0, az: 0, h: 1, ph: phase[i] * TAU, x: 0, y: -50, z: 0 }));

  /** A land anchor rmin–rmax metres from the explorer (land all around within `clear` m). */
  function anchor(o, rmin, rmax, clear, avoidBeach) {
    for (let k = 0; k < 14; k++) {
      const a = rand() * TAU, r = rmin + rand() * (rmax - rmin);
      const x = ctx.px + Math.sin(a) * r, z = ctx.pz + Math.cos(a) * r;
      if (avoidBeach && k < 9 && env.height(x, z) < 2.5) continue;
      if (around(env, x, z, clear, (g) => g > 0.15)) { o.ax = x; o.az = z; o.on = true; return; }
    }
    o.on = false;
  }
  const far = (o, D) => (o.ax - ctx.px) ** 2 + (o.az - ctx.pz) ** 2 > D * D;
  let fade = 0, M = new THREE.Matrix4(), L = new THREE.Matrix4();

  return {
    points,
    /** Point size scale for the fireflies: pixels per metre at 1 m. */
    setScale(pxPerMetre) { ffU.uScale.value = 0.55 * pxPerMetre; },
    update(dt) {
      const t = ctx.t;
      bP.begin();
      for (const b of flies) {
        if (!ctx.day) { b.on = false; continue; }
        if (!b.on || far(b, 26)) anchor(b, 4, 18, 3, false);
        if (!b.on) continue;
        b.x = b.ax + 1.8 * Math.sin(t * 0.6 + b.ph);
        b.z = b.az + 1.8 * Math.sin(t * 0.47 + b.ph * 1.7);
        b.y = env.height(b.x, b.z) + 0.9 + 0.5 * Math.sin(t * 1.1 + b.ph) + 0.12 * Math.sin(t * 8 + b.ph);
        const yaw = Math.atan2(1.08 * Math.cos(t * 0.6 + b.ph), 0.846 * Math.cos(t * 0.47 + b.ph * 1.7));
        const flap = 0.15 + 1.15 * Math.abs(Math.sin(t * 13 + b.ph));
        pose(M, b.x, b.y, b.z, yaw, 0.2, 0, 2.2);
        bP.put('body', M);
        bP.put('wing', M, joint(L, 0.01, 0, 0, 0, 0, flap), b.col);
        bP.put('wing', M, joint(L, -0.01, 0, 0, 0, 0, -flap, -1, 1, 1), b.col);
      }
      bP.end();

      fade += ((ctx.day ? 0 : 1) - fade) * Math.min(1, dt * 0.8);
      ffU.uFade.value = fade;
      ffU.uTime.value = t;
      if (fade < 0.01) { for (const f of ff) f.on = false; points.visible = false; return; }
      points.visible = true;
      for (let i = 0; i < N; i++) {
        const f = ff[i];
        if (!f.on || far(f, 32)) { anchor(f, 3, 24, 2, true); f.h = 0.4 + rand() * 2.2; }
        if (f.on) {
          f.x = f.ax + 1.2 * Math.sin(t * 0.21 + f.ph);
          f.z = f.az + 1.2 * Math.cos(t * 0.17 + f.ph * 1.3);
          f.y = env.height(f.x, f.z) + f.h + 0.3 * Math.sin(t * 0.5 + f.ph);
        } else f.y = -50;
        pos[i * 3] = f.x; pos[i * 3 + 1] = f.y; pos[i * 3 + 2] = f.z;
      }
      geo.attributes.position.needsUpdate = true;
    },
    targets(out) {
      for (const b of flies) if (b.on && ctx.day) out.push({ id: 'papillon', x: b.x, y: b.y, z: b.z, r: 7 });
      if (fade > 0.3) for (const f of ff) if (f.on) out.push({ id: 'luciole', x: f.x, y: f.y, z: f.z, r: 8 });
    },
  };
}
