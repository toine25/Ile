// The explorer: rounded, friendly proportions, animated procedurally (idle, walk, run, swim, jump).
import * as THREE from 'three';
import { paint, merge } from '../world/geo.js';
import { createToonMaterial, createBlobShadow } from '../world/shading.js';

const SKIN = 0xf2c39c, SHIRT = 0xe8715a, SHORTS = 0xc9b07c, BOOTS = 0x6b4a33, HAT = 0xeacb78, BAND = 0x7a4a2e, PACK = 0x8a5a3c, EYE = 0x2a211c;

function part(geos, mat) {
  const m = new THREE.Mesh(merge(geos), mat);
  return m;
}
const cap = (r, l, c, y = 0) => paint(new THREE.CapsuleGeometry(r, l, 4, 10).translate(0, y, 0), c);
const sph = (r, c, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => paint(new THREE.SphereGeometry(r, 14, 10).scale(sx, sy, sz).translate(x, y, z), c);

export function createPlayerModel() {
  const mat = createToonMaterial();
  const root = new THREE.Group();
  const body = new THREE.Group(); // pivot at hips
  body.position.y = 0.82;
  root.add(body);

  const torso = part([
    cap(0.2, 0.32, SHIRT, 0.28),
    sph(0.205, SHORTS, 0, 0.02, 0, 1, 0.55, 0.9),
    paint(new THREE.BoxGeometry(0.3, 0.36, 0.14, 2, 2, 1).translate(0, 0.33, -0.2), PACK),
    paint(new THREE.CylinderGeometry(0.07, 0.07, 0.3, 8).rotateZ(Math.PI / 2).translate(0, 0.53, -0.21), 0x5c7a4a),
  ], mat);
  body.add(torso);

  const head = new THREE.Group();
  head.position.y = 0.72;
  head.add(part([
    sph(0.19, SKIN, 0, 0.0, 0),
    sph(0.025, EYE, -0.07, 0.02, 0.17),
    sph(0.025, EYE, 0.07, 0.02, 0.17),
    sph(0.03, 0xe8a07c, 0, -0.03, 0.185),
    paint(new THREE.CylinderGeometry(0.17, 0.19, 0.13, 16).translate(0, 0.16, 0), HAT),
    paint(new THREE.CylinderGeometry(0.19, 0.19, 0.035, 16).translate(0, 0.11, 0), BAND),
    paint(new THREE.CylinderGeometry(0.34, 0.34, 0.02, 20).translate(0, 0.1, 0), HAT),
  ], mat));
  body.add(head);

  function limb(len, r, upper, lower, foot) {
    const g = new THREE.Group();
    const geos = [cap(r, len * 0.5, upper, -len * 0.3), cap(r * 0.9, len * 0.45, lower, -len * 0.72)];
    if (foot) geos.push(sph(r * 1.25, foot, 0, -len * 1.0, 0.04, 1, 0.7, 1.5));
    g.add(part(geos, mat));
    return g;
  }
  const legL = limb(0.78, 0.085, SHORTS, SKIN, BOOTS), legR = limb(0.78, 0.085, SHORTS, SKIN, BOOTS);
  legL.position.set(-0.1, 0.02, 0); legR.position.set(0.1, 0.02, 0);
  const armL = limb(0.55, 0.065, SHIRT, SKIN, SKIN), armR = limb(0.55, 0.065, SHIRT, SKIN, SKIN);
  armL.position.set(-0.27, 0.48, 0); armR.position.set(0.27, 0.48, 0);
  body.add(legL, legR, armL, armR);
  for (const m of [torso, head, legL, legR, armL, armR]) m.traverse((o) => { if (o.isMesh) o.frustumCulled = false; });

  const shadow = createBlobShadow(0.55, 0.38);
  let phase = 0, swimBlend = 0, airBlend = 0, t = 0;

  return {
    group: root,
    shadow,
    /** state: player state; ground: terrain height under the player. */
    animate(state, dt, ground) {
      t += dt;
      const sp = state.speed;
      const swim = state.mode === 'swim' ? 1 : 0;
      swimBlend += (swim - swimBlend) * Math.min(1, dt * 6);
      airBlend += ((state.mode === 'air' ? 1 : 0) - airBlend) * Math.min(1, dt * 10);
      phase += dt * (swim ? 3 + sp * 0.8 : 1.2 + sp * 1.55);
      const run = Math.min(1, Math.max(0, (sp - 4.5) / 4));
      const walkAmp = Math.min(1, sp / 3) * (0.55 + run * 0.35);
      const s = Math.sin(phase), c = Math.cos(phase);

      root.position.set(state.pos[0], state.pos[1], state.pos[2]);
      root.rotation.y = state.yaw;
      // Land pose
      let legA = s * walkAmp * 0.9, armA = -s * walkAmp * 0.8;
      let bob = Math.abs(s) * 0.06 * walkAmp + Math.sin(t * 2) * 0.008 * (1 - walkAmp);
      let lean = run * 0.18;
      // Air pose
      legA = legA * (1 - airBlend) + 0.5 * airBlend;
      armA = armA * (1 - airBlend) - 2.4 * airBlend;
      // Swim pose: lie forward, crawl arms, flutter legs, head above the water.
      body.rotation.x = lean * (1 - swimBlend) + 1.25 * swimBlend;
      body.position.y = 0.82 + bob * (1 - swimBlend) + swimBlend * (1.2 - 0.82 - 0.05 + Math.sin(t * 2.2) * 0.04);
      head.rotation.x = -1.0 * swimBlend;
      legL.rotation.x = legA * (1 - swimBlend) + Math.sin(t * 9) * 0.3 * swimBlend;
      legR.rotation.x = -legA * (1 - swimBlend) - Math.sin(t * 9) * 0.3 * swimBlend;
      armL.rotation.x = armA * (1 - swimBlend) + (phase % (Math.PI * 2)) * swimBlend * -1;
      armR.rotation.x = -armA * (1 - airBlend * 2) * (1 - swimBlend) + ((phase + Math.PI) % (Math.PI * 2)) * swimBlend * -1;
      armL.rotation.z = -0.12 - airBlend * 0.3;
      armR.rotation.z = 0.12 + airBlend * 0.3;

      shadow.visible = swimBlend < 0.5;
      shadow.position.set(state.pos[0], ground + 0.06, state.pos[2]);
      const lift = Math.max(0, state.pos[1] - ground);
      shadow.scale.setScalar(1 / (1 + lift * 0.25));
      shadow.material.uniforms.uOpacity.value = 0.38 / (1 + lift * 0.4);
      void c;
    },
  };
}
