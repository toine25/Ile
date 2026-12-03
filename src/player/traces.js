// What the explorer leaves behind: footprints in the sand that fade away, droplets where a hand or a
// foot meets the water, and rings spreading on the surface around a swimmer or a wader.
import * as THREE from 'three';
import { createToonMaterial } from '../world/shading.js';

const PRINT_LIFE = 45, RIPPLE_LIFE = 1.8;

const PRINT_VS = /* glsl */ `
attribute float aBirth;
uniform float uNow;
varying vec2 vUv;
varying float vFade;
void main() {
  vUv = uv;
  float age = uNow - aBirth;
  vFade = (1.0 - smoothstep(PRINT_LIFE * 0.45, PRINT_LIFE, age)) * smoothstep(0.0, 0.15, age);
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
}`;
// A bare left foot drawn with distance fields: heel, arch, ball and five toes (mirrored for the right).
const PRINT_FS = /* glsl */ `
varying vec2 vUv;
varying float vFade;
float ell(vec2 p, vec2 c, vec2 r) { vec2 d = (p - c) / r; return length(d) - 1.0; }
void main() {
  vec2 p = vUv * vec2(0.13, 0.28);
  float d = ell(p, vec2(0.066, 0.05), vec2(0.03, 0.036));                 // heel
  d = min(d, ell(p, vec2(0.074, 0.115), vec2(0.022, 0.05)));               // outer arch
  d = min(d, ell(p, vec2(0.064, 0.175), vec2(0.04, 0.03)));                // ball
  d = min(d, ell(p, vec2(0.036, 0.222), vec2(0.0135, 0.016)));             // big toe
  d = min(d, ell(p, vec2(0.059, 0.229), vec2(0.009, 0.011)));
  d = min(d, ell(p, vec2(0.077, 0.225), vec2(0.008, 0.01)));
  d = min(d, ell(p, vec2(0.093, 0.217), vec2(0.0075, 0.009)));
  d = min(d, ell(p, vec2(0.106, 0.206), vec2(0.007, 0.008)));
  float inside = 1.0 - smoothstep(-0.25, 0.2, d);
  float rim = smoothstep(0.05, 0.3, d) * (1.0 - smoothstep(0.3, 0.8, d));  // pushed-up sand
  float a = vFade;
  vec3 c = mix(vec3(1.0), vec3(0.72, 0.66, 0.6), inside * a) + vec3(0.08) * rim * a;
  if (inside * a < 0.01 && rim * a < 0.01) discard;
  gl_FragColor = vec4(c, 1.0);
}`;

const RIPPLE_VS = /* glsl */ `
attribute vec2 aInfo; // birth, strength
uniform float uNow;
varying vec2 vUv;
varying float vAge;
varying float vStr;
void main() {
  vUv = uv * 2.0 - 1.0;
  vAge = (uNow - aInfo.x) / RIPPLE_LIFE;
  vStr = aInfo.y;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
}`;
const RIPPLE_FS = /* glsl */ `
varying vec2 vUv;
varying float vAge;
varying float vStr;
void main() {
  if (vAge < 0.0 || vAge > 1.0) discard;
  float r = length(vUv);
  float radius = mix(0.15, 1.0, sqrt(vAge));
  float w = mix(0.05, 0.12, vAge);
  float ring = 1.0 - smoothstep(0.0, w, abs(r - radius));
  float inner = (1.0 - smoothstep(0.0, w * 2.0, abs(r - radius * 0.62))) * 0.45;
  float a = (ring + inner) * (1.0 - vAge) * (1.0 - vAge) * vStr * 0.55;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vec3(0.92, 0.97, 1.0), a);
}`;

/**
 * scene: where to add the meshes; env: {height, wave, t}; isSand(x, z): whether prints stay there.
 * Returns {event(e, model, state), update(dt, state, model)}.
 */
export function createTraces(scene, env, isSand) {
  const group = new THREE.Group();
  scene.add(group);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  let now = 0;

  // Footprints.
  const NP = 96;
  const pGeo = new THREE.PlaneGeometry(0.13, 0.28).rotateX(-Math.PI / 2);
  // The plane's uv v grows toward -z after the rotation; flip so the toes point +z.
  { const uv = pGeo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i)); }
  const pBirth = new THREE.InstancedBufferAttribute(new Float32Array(NP).fill(-1e4), 1);
  pGeo.setAttribute('aBirth', pBirth);
  const pMat = new THREE.ShaderMaterial({
    uniforms: { uNow: { value: 0 } }, vertexShader: PRINT_VS, fragmentShader: PRINT_FS,
    defines: { PRINT_LIFE: PRINT_LIFE.toFixed(1) },
    depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, blendEquation: THREE.AddEquation,
  });
  const prints = new THREE.InstancedMesh(pGeo, pMat, NP);
  prints.frustumCulled = false;
  prints.renderOrder = 1;
  for (let i = 0; i < NP; i++) prints.setMatrixAt(i, M.makeScale(0, 0, 0));
  group.add(prints);
  let pNext = 0;
  function footprint(x, z, yaw, left) {
    const g = env.height(x, z);
    // Slope under the foot so the print lies on the sand.
    const dx = env.height(x + 0.2, z) - env.height(x - 0.2, z), dz = env.height(x, z + 0.2) - env.height(x, z - 0.2);
    const n = V.set(-dx / 0.4, 1, -dz / 0.4).normalize();
    Q.setFromUnitVectors(UP, n).multiply(new THREE.Quaternion().setFromAxisAngle(UP, yaw));
    M.compose(S.set(x, g + 0.015, z), Q, new THREE.Vector3(left ? 1 : -1, 1, 1)); // drawn as a left foot
    prints.setMatrixAt(pNext, M);
    pBirth.setX(pNext, now);
    pBirth.needsUpdate = true;
    prints.instanceMatrix.needsUpdate = true;
    pNext = (pNext + 1) % NP;
  }

  // Ripples.
  const NR = 40;
  const rGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const rInfo = new THREE.InstancedBufferAttribute(new Float32Array(NR * 2).fill(-1e4), 2);
  rGeo.setAttribute('aInfo', rInfo);
  const rMat = new THREE.ShaderMaterial({
    uniforms: { uNow: { value: 0 } }, vertexShader: RIPPLE_VS, fragmentShader: RIPPLE_FS,
    defines: { RIPPLE_LIFE: RIPPLE_LIFE.toFixed(1) }, transparent: true, depthWrite: false,
  });
  const ripples = new THREE.InstancedMesh(rGeo, rMat, NR);
  ripples.frustumCulled = false;
  ripples.renderOrder = 2;
  for (let i = 0; i < NR; i++) ripples.setMatrixAt(i, M.makeScale(0, 0, 0));
  group.add(ripples);
  const rList = []; // {i, x, z, size}
  let rNext = 0;
  function ripple(x, z, size, strength = 1) {
    const i = rNext;
    rNext = (rNext + 1) % NR;
    rInfo.setXY(i, now, strength);
    rInfo.needsUpdate = true;
    const old = rList.findIndex((r) => r.i === i);
    if (old >= 0) rList.splice(old, 1);
    rList.push({ i, x, z, size });
  }

  // Droplets: small beads thrown up and falling back, many for a dive, a few for a step.
  const ND = 220;
  const dGeo = new THREE.IcosahedronGeometry(1, 0);
  dGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(dGeo.attributes.position.count * 3).fill(0.93), 3));
  const drops = new THREE.InstancedMesh(dGeo, createToonMaterial({ emissive: 0.6 }), ND);
  drops.frustumCulled = false;
  drops.count = 0;
  group.add(drops);
  const D = [];
  let seed = 1;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  function splash(x, z, power) {
    const y = env.wave(x, z, env.t) + 0.03;
    const n = Math.round(8 + 22 * power);
    for (let i = 0; i < n; i++) {
      if (D.length >= ND) D.shift();
      const a = rnd() * Math.PI * 2, out = (0.4 + rnd() * 1.1) * (0.6 + 0.6 * power), up = (1.4 + rnd() * 2.4) * (0.55 + 0.6 * power);
      D.push({ x: x + Math.cos(a) * 0.08, y, z: z + Math.sin(a) * 0.08, vx: Math.cos(a) * out, vy: up, vz: Math.sin(a) * out, r: (0.014 + rnd() * 0.022) * (0.8 + 0.4 * power), floor: y - 0.05, age: 0 });
    }
  }

  const wp = (model, name) => model.rig.byName[name].getWorldPosition(new THREE.Vector3());
  let lastMode = null, rippleT = 0;

  return {
    group,
    get printCount() { let n = 0; for (let i = 0; i < NP; i++) if (now - pBirth.getX(i) < PRINT_LIFE) n++; return n; },
    get splashCount() { return D.length; },
    /** An animator event: step, land, stroke. */
    event(e, model, state) {
      if (e.type === 'step') {
        const f = wp(model, e.foot ? 'footR' : 'footL');
        const sea = env.wave(f.x, f.z, env.t);
        if (e.wade > 0.12 || f.y < sea + 0.05) {
          splash(f.x, f.z, 0.22 + 0.25 * e.run + 0.2 * e.wade);
          ripple(f.x, f.z, 1.2 + 0.6 * e.run, 0.8);
        } else if (isSand(f.x, f.z)) {
          const fw = Math.sin(state.yaw) * 0.07, fz = Math.cos(state.yaw) * 0.07;
          footprint(f.x + fw, f.z + fz, state.yaw, e.foot === 0);
        }
      } else if (e.type === 'land') {
        const sea = env.wave(e.x, e.z, env.t);
        if (e.y < sea + 0.1) { splash(e.x, e.z, 0.5 + e.impact); ripple(e.x, e.z, 2.6, 1); }
        else if (isSand(e.x, e.z)) {
          for (const [s, left] of [[1, true], [-1, false]]) {
            const cx = Math.cos(state.yaw) * 0.11 * s, cz = -Math.sin(state.yaw) * 0.11 * s;
            footprint(e.x + cx, e.z + cz, state.yaw, left);
          }
        }
      } else if (e.type === 'stroke') {
        if (e.style === 'crawl') {
          const h = wp(model, e.side === 'L' ? 'handL' : 'handR');
          splash(h.x, h.z, 0.32);
          ripple(h.x, h.z, 1.4, 0.7);
        } else {
          ripple(state.pos[0] + Math.sin(state.yaw) * 0.6, state.pos[2] + Math.cos(state.yaw) * 0.6, 2.2, 0.8);
        }
      }
    },
    update(dt, state, model) {
      now += dt;
      pMat.uniforms.uNow.value = now;
      rMat.uniforms.uNow.value = now;
      // Diving in from a jump.
      if (lastMode === 'air' && state.mode === 'swim') {
        splash(state.pos[0], state.pos[2], 1.3);
        ripple(state.pos[0], state.pos[2], 3.2, 1);
      }
      lastMode = state.mode;
      // Rings around a swimmer or someone wading.
      const wading = state.mode === 'walk' && state.wading > 0.15;
      if (state.mode === 'swim' || wading) {
        rippleT -= dt * (state.mode === 'swim' ? 1 + state.speed * 0.4 : (state.speed > 0.5 ? 2.2 : 0.6));
        if (rippleT <= 0) {
          rippleT = 1;
          const c = model ? wp(model, 'chest') : V.set(state.pos[0], 0, state.pos[2]);
          ripple(c.x, c.z, state.mode === 'swim' ? 2.0 : 1.5, 0.75);
        }
      }
      for (const r of rList) {
        const y = env.wave(r.x, r.z, env.t) + 0.04;
        ripples.setMatrixAt(r.i, M.makeScale(r.size * 2, 1, r.size * 2).setPosition(r.x, y, r.z));
      }
      if (rList.length) ripples.instanceMatrix.needsUpdate = true;
      let k = 0;
      for (let i = D.length - 1; i >= 0; i--) {
        const d = D[i];
        d.age += dt;
        d.vy -= 9.8 * dt;
        d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt;
        if (d.y < d.floor || d.age > 1.5) { D.splice(i, 1); continue; }
        const r = d.r * (1 - 0.4 * Math.min(1, d.age / 1.2));
        drops.setMatrixAt(k++, M.makeScale(r, r * (1 + Math.min(1.5, Math.abs(d.vy) * 0.25)), r).setPosition(d.x, d.y, d.z));
      }
      drops.count = k;
      if (k) drops.instanceMatrix.needsUpdate = true;
    },
  };
}
