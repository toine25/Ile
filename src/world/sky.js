// Sky: pure time-of-day palette + dome with sun, moon, stars and drifting toon clouds.
import * as THREE from 'three';
import { U, COMMON_GLSL } from './shading.js';
import { mulberry32 } from './noise.js';

// Keyframes over the day. Colours are display (sRGB) values 0–1.
const KEYS = [
  { t: 0.00, top: [0.02, 0.04, 0.12], hor: [0.07, 0.10, 0.22], sun: [0.45, 0.55, 0.85], int: 0.32, amb: [0.16, 0.20, 0.36], fog: [0.06, 0.09, 0.19], stars: 1 },
  { t: 0.19, top: [0.04, 0.06, 0.18], hor: [0.12, 0.13, 0.28], sun: [0.45, 0.55, 0.85], int: 0.28, amb: [0.18, 0.20, 0.36], fog: [0.10, 0.11, 0.22], stars: 0.9 },
  { t: 0.23, top: [0.20, 0.28, 0.55], hor: [0.85, 0.52, 0.52], sun: [1.00, 0.55, 0.45], int: 0.55, amb: [0.38, 0.34, 0.45], fog: [0.62, 0.46, 0.52], stars: 0.25 },
  { t: 0.27, top: [0.30, 0.50, 0.85], hor: [1.00, 0.72, 0.55], sun: [1.00, 0.72, 0.48], int: 1.05, amb: [0.50, 0.48, 0.52], fog: [0.86, 0.72, 0.64], stars: 0 },
  { t: 0.34, top: [0.24, 0.55, 0.96], hor: [0.74, 0.86, 0.96], sun: [1.00, 0.93, 0.80], int: 1.35, amb: [0.55, 0.60, 0.70], fog: [0.72, 0.84, 0.94], stars: 0 },
  { t: 0.50, top: [0.16, 0.50, 0.97], hor: [0.68, 0.85, 0.98], sun: [1.00, 0.98, 0.92], int: 1.50, amb: [0.58, 0.64, 0.74], fog: [0.68, 0.83, 0.96], stars: 0 },
  { t: 0.66, top: [0.22, 0.50, 0.92], hor: [0.86, 0.86, 0.84], sun: [1.00, 0.88, 0.70], int: 1.35, amb: [0.58, 0.58, 0.64], fog: [0.80, 0.82, 0.84], stars: 0 },
  { t: 0.73, top: [0.30, 0.36, 0.70], hor: [1.00, 0.58, 0.34], sun: [1.00, 0.58, 0.30], int: 1.00, amb: [0.52, 0.42, 0.46], fog: [0.92, 0.62, 0.46], stars: 0 },
  { t: 0.77, top: [0.16, 0.16, 0.42], hor: [0.80, 0.36, 0.38], sun: [0.95, 0.45, 0.45], int: 0.50, amb: [0.32, 0.26, 0.38], fog: [0.55, 0.30, 0.38], stars: 0.2 },
  { t: 0.82, top: [0.04, 0.06, 0.18], hor: [0.14, 0.13, 0.30], sun: [0.45, 0.55, 0.85], int: 0.30, amb: [0.18, 0.20, 0.36], fog: [0.10, 0.11, 0.23], stars: 0.85 },
  { t: 1.00, top: [0.02, 0.04, 0.12], hor: [0.07, 0.10, 0.22], sun: [0.45, 0.55, 0.85], int: 0.32, amb: [0.16, 0.20, 0.36], fog: [0.06, 0.09, 0.19], stars: 1 },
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
void main() {
  vec3 d = normalize(vDir);
  float y = d.y;
  vec3 col = mix(uHorizon, uSkyTop, pow(smoothstep(-0.02, 0.55, y), 0.7));
  col = mix(col, uFogColor, smoothstep(0.02, -0.12, y));
  float sunVis = smoothstep(-0.12, 0.02, uSunDir.y);
  float sd = max(dot(d, uSunDir), 0.0);
  col += uSunColor * (pow(sd, 90.0) * 0.55 + pow(sd, 7.0) * 0.22) * sunVis;
  col = mix(col, vec3(1.0, 0.97, 0.86), smoothstep(0.99925, 0.9996, sd) * sunVis);
  float moonVis = smoothstep(0.0, -0.08, uSunDir.y);
  float md = max(dot(d, uMoonDir), 0.0);
  col += vec3(0.5, 0.6, 0.9) * pow(md, 40.0) * 0.18 * moonVis;
  col = mix(col, vec3(0.92, 0.94, 1.0), smoothstep(0.99955, 0.99975, md) * moonVis);
  if (uStars > 0.01) {
    vec3 p = d * 260.0;
    vec3 c = floor(p);
    float h = hash13(c);
    float s = step(0.988, h) * smoothstep(0.32, 0.0, length(fract(p) - 0.5));
    float tw = 0.6 + 0.4 * sin(uTime * (1.5 + h * 3.0) + h * 40.0);
    col += vec3(1.0, 0.97, 0.9) * s * tw * uStars * smoothstep(0.02, 0.25, y);
  }
  gl_FragColor = vec4(col, 1.0);
}`;

const CLOUD_VS = /* glsl */ `
${COMMON_GLSL}
attribute float aShade;
varying vec3 vN;
varying float vShade;
varying float vDist;
void main() {
  vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix * instanceMatrix) * normal);
  vShade = aShade;
  vDist = length(wp.xz - cameraPosition.xz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const CLOUD_FS = /* glsl */ `
${COMMON_GLSL}
varying vec3 vN;
varying float vShade;
varying float vDist;
void main() {
  vec3 n = normalize(vN);
  float ndl = dot(n, uLightDir);
  float lit = smoothstep(-0.1, 0.35, ndl);
  vec3 shadow = mix(uSkyTop, uHorizon, 0.55) * 0.82 + uAmbient * 0.2;
  vec3 light = mix(vec3(1.0), uSunColor, 0.55) * (0.75 + 0.35 * min(uSunColor.r, 1.0));
  vec3 col = mix(shadow, light, lit) * (0.9 + 0.1 * vShade);
  col = mix(col, uSkyTop * 0.6 + vec3(0.02, 0.03, 0.06), uNight * 0.75);
  float rim = pow(1.0 - abs(dot(n, normalize(cameraPosition))), 3.0);
  col += uSunColor * rim * 0.08;
  col = mix(col, uHorizon, smoothstep(1200.0, 2600.0, vDist));
  gl_FragColor = vec4(col, 1.0);
}`;

function cloudGeometry(rand) {
  const parts = [];
  const n = 5 + Math.floor(rand() * 4);
  for (let i = 0; i < n; i++) {
    const g = new THREE.IcosahedronGeometry(1, 2);
    const r = 18 + rand() * 22;
    const x = (i - n / 2) * 22 + rand() * 12;
    const y = Math.max(0, 10 - Math.abs(i - n / 2) * 3) + rand() * 8;
    const z = (rand() - 0.5) * 25;
    g.scale(r * 1.25, r * 0.85, r);
    g.translate(x, y, z);
    parts.push(g);
  }
  const merged = mergeSimple(parts);
  const shade = new Float32Array(merged.attributes.position.count);
  for (let i = 0; i < shade.length; i++) shade[i] = rand();
  merged.setAttribute('aShade', new THREE.BufferAttribute(shade, 1));
  return merged;
}

/** Merge non-indexed-compatible geometries (position + normal only). */
export function mergeSimple(geos) {
  let vCount = 0, iCount = 0;
  const parts = geos; // indexed and non-indexed pieces are both handled below
  for (const g of parts) { vCount += g.attributes.position.count; iCount += g.index ? g.index.count : g.attributes.position.count; }
  const pos = new Float32Array(vCount * 3), nor = new Float32Array(vCount * 3);
  const idx = new Uint32Array(iCount);
  let vo = 0, io = 0;
  for (const g of parts) {
    if (!g.attributes.normal) g.computeVertexNormals();
    pos.set(g.attributes.position.array, vo * 3);
    nor.set(g.attributes.normal.array, vo * 3);
    if (g.index) { for (let i = 0; i < g.index.count; i++) idx[io + i] = g.index.array[i] + vo; io += g.index.count; }
    else { for (let i = 0; i < g.attributes.position.count; i++) idx[io + i] = vo + i; io += g.attributes.position.count; }
    vo += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}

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

  const rand = mulberry32(99);
  const cloudMat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: CLOUD_VS, fragmentShader: CLOUD_FS });
  const geos = [cloudGeometry(rand), cloudGeometry(rand), cloudGeometry(rand)];
  const clouds = [];
  const dummy = new THREE.Object3D();
  for (let k = 0; k < geos.length; k++) {
    const count = 9;
    const mesh = new THREE.InstancedMesh(geos[k], cloudMat, count);
    mesh.frustumCulled = false;
    const items = [];
    for (let i = 0; i < count; i++) {
      const a = rand() * Math.PI * 2, r = 500 + rand() * 1900;
      items.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, y: 260 + rand() * 180, s: 0.8 + rand() * 1.3, rot: rand() * Math.PI });
    }
    clouds.push({ mesh, items });
    group.add(mesh);
  }

  function placeClouds(t) {
    for (const c of clouds) {
      c.items.forEach((it, i) => {
        let x = it.x + t * 3.0;
        x = ((x + 2600) % 5200 + 5200) % 5200 - 2600;
        dummy.position.set(x, it.y, it.z);
        dummy.rotation.set(0, it.rot, 0);
        dummy.scale.setScalar(it.s);
        dummy.updateMatrix();
        c.mesh.setMatrixAt(i, dummy.matrix);
      });
      c.mesh.instanceMatrix.needsUpdate = true;
    }
  }

  return {
    group,
    update(state, camPos, t) {
      dome.position.copy(camPos);
      skyU.uMoonDir.value.set(...state.moonDir);
      skyU.uStars.value = state.starAlpha;
      placeClouds(t);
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
