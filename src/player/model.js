// The explorer: one skinned body (see body.js) animated by the procedural animator (see anim.js),
// plus a soft blob shadow and the object held in the right hand.
import * as THREE from 'three';
import { createBody } from './body.js';
import { createAnimator } from './anim.js';
import { paint, merge } from '../world/geo.js';
import { createToonMaterial, createBlobShadow } from '../world/shading.js';

let propMat = null;
const PROPS = {
  axe: () => merge([
    paint(new THREE.CylinderGeometry(0.018, 0.022, 0.5, 6).translate(0, -0.12, 0), 0x8a5f3a),
    paint(new THREE.BoxGeometry(0.03, 0.1, 0.13).translate(0, -0.34, 0.06), 0x9aa3a8),
    paint(new THREE.BoxGeometry(0.036, 0.04, 0.04).translate(0, -0.3, 0.0), 0x5d3d24),
  ]),
  hammer: () => merge([
    paint(new THREE.CylinderGeometry(0.016, 0.02, 0.36, 6).translate(0, -0.08, 0), 0x8a5f3a),
    paint(new THREE.BoxGeometry(0.06, 0.06, 0.15).translate(0, -0.25, 0.02), 0x7d7368),
  ]),
  fruit: () => paint(new THREE.SphereGeometry(0.04, 10, 8).scale(1, 1.1, 1).translate(0, -0.03, 0.035), 0xe8a23a),
  coconut: () => paint(new THREE.SphereGeometry(0.075, 10, 8).translate(0, -0.05, 0.06), 0x6b4a2e),
  torch: () => merge([
    paint(new THREE.CylinderGeometry(0.018, 0.024, 0.5, 6).translate(0, 0.1, 0.0), 0x6e4a2c),
    paint(new THREE.CylinderGeometry(0.04, 0.03, 0.08, 7).translate(0, 0.36, 0), 0x3d2b1c),
  ]),
  wood: () => paint(new THREE.CylinderGeometry(0.045, 0.05, 0.6, 7).rotateZ(Math.PI / 2).translate(0, -0.05, 0.05), 0x9a6b40),
};

export function createPlayerModel() {
  const group = new THREE.Group();
  const { mesh, rig } = createBody();
  group.add(mesh);
  const anim = createAnimator(rig, group);
  const shadow = createBlobShadow(0.55, 0.38);
  const holder = new THREE.Group();
  holder.position.set(-0.01, -0.08, 0.02);
  rig.byName.handR.add(holder);
  let held = null;

  function animate(state, dt, ctx) {
    if (typeof ctx === 'number') {
      const g = ctx;
      ctx = { ground: () => g, water: () => -1e3, t: 0, look: null };
    }
    anim.update(state, dt, ctx);
    mesh.material.uniforms.uWet.value = anim.wet;
    const ground = ctx.ground(state.pos[0], state.pos[2]);
    const sea = ctx.water(state.pos[0], state.pos[2]);
    shadow.visible = state.mode !== 'swim' && ground > sea - 0.3;
    shadow.position.set(state.pos[0], Math.max(ground, sea) + 0.06, state.pos[2]);
    const lift = Math.max(0, state.pos[1] - ground);
    shadow.scale.setScalar(1 / (1 + lift * 0.25));
    shadow.material.uniforms.uOpacity.value = 0.38 / (1 + lift * 0.4);
  }

  return {
    group, shadow, mesh, rig, anim,
    animate,
    act: (name) => anim.act(name),
    cancel: () => anim.cancel(),
    get busy() { return anim.busy; },
    get action() { return anim.action; },
    get events() { return anim.events; },
    get wet() { return anim.wet; },
    /** Put an object in the right hand ('axe', 'hammer', 'fruit', 'coconut', 'torch', 'wood') or null. */
    hold(name) {
      if (held) { holder.remove(held); held.geometry.dispose(); held = null; }
      if (!name || !PROPS[name]) return;
      propMat = propMat || createToonMaterial();
      held = new THREE.Mesh(PROPS[name](), propMat);
      held.frustumCulled = false;
      held.name = name;
      holder.add(held);
    },
    get held() { return held ? held.name : null; },
    /** Where the held torch's flame burns, in the world (from the last drawn frame). */
    torchTip(out) {
      holder.updateWorldMatrix(true, false);
      return out.set(0, 0.43, 0).applyMatrix4(holder.matrixWorld);
    },
  };
}
