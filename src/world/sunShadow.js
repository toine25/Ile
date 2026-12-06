// Sun shadows around the explorer (moyen and haut): a depth map seen from the sun, in a box that
// follows them and moves only in whole texels, so the shadows never crawl while they walk.
import * as THREE from 'three';
import { U } from './shading.js';

/** The layer the shadow pass draws: only what casts a shadow (no sky, sea, ground or grass). */
export const CASTER_LAYER = 5;

function basis(sunDir) {
  const s = new THREE.Vector3(...sunDir).normalize();
  const fwd = s.clone().negate();
  const up = Math.abs(s.y) > 0.99 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3().crossVectors(fwd, up).normalize();
  const upL = new THREE.Vector3().crossVectors(right, fwd);
  return { s, fwd, up, right, upL };
}

/**
 * The shadow box centre for an explorer at focus: moved only in whole texels of the light's view
 * plane, so a texel stays on the same ground while they walk.
 */
export function snapCenter(focus, sunDir, radius, size) {
  const { fwd, right, upL } = basis(sunDir);
  const f = new THREE.Vector3(...focus);
  const texel = (2 * radius) / size;
  // Whole texels on all three axes (along the sun too, so the box is still while they barely move).
  const a = Math.floor(f.dot(right) / texel) * texel;
  const b = Math.floor(f.dot(upL) / texel) * texel;
  const c = Math.floor(f.dot(fwd) / texel) * texel;
  const p = right.multiplyScalar(a).addScaledVector(upL, b).addScaledVector(fwd, c);
  return [p.x, p.y, p.z];
}

/** How dark the shadows are (0 none … 1 full): they fade under a weak sun and at night. */
export function shadowStrength(sunColor, night) {
  const k = Math.min(1, Math.max(0, (Math.max(sunColor[0], sunColor[1], sunColor[2]) - 0.15) / 0.5));
  return k * (1 - 0.7 * night);
}

/**
 * level: QUALITY[x].shadow ({size, radius}) or null (off). Casters are meshes or groups: each mesh
 * in them is drawn with the given depth material, or else its material's userData.depth.
 */
export function createSunShadow(renderer, level) {
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 400);
  cam.layers.set(CASTER_LAYER);
  const casters = [];
  const swapped = [];
  let target = null, cfg = null, strength = 0;

  /** lv: {size, radius} or null; manual: raw depths, compared by hand in the shader (SHADOW_MANUAL). */
  function setLevel(lv, manual = false) {
    if (target) { target.depthTexture.dispose(); target.dispose(); target = null; }
    cfg = lv || null;
    U.uShadowOn.value = 0;
    U.uShadowMap.value = null;
    if (!cfg) return;
    const depthTexture = new THREE.DepthTexture(cfg.size, cfg.size);
    if (manual) {
      depthTexture.compareFunction = null;
      depthTexture.minFilter = depthTexture.magFilter = THREE.NearestFilter;
    } else {
      // Compared in hardware with bilinear filtering: smooth shadow edges.
      depthTexture.compareFunction = THREE.LessEqualCompare;
      depthTexture.minFilter = depthTexture.magFilter = THREE.LinearFilter;
    }
    target = new THREE.WebGLRenderTarget(cfg.size, cfg.size, { depthTexture, depthBuffer: true });
    cam.left = cam.bottom = -cfg.radius;
    cam.right = cam.top = cfg.radius;
    cam.updateProjectionMatrix();
    U.uShadowMap.value = depthTexture;
    U.uShadowTexel.value = 1 / cfg.size;
  }

  function update(focus, sunDir, sunColor, night) {
    strength = cfg ? shadowStrength(sunColor, night) : 0;
    if (!cfg || strength <= 0) return;
    const c = snapCenter(focus, sunDir, cfg.radius, cfg.size);
    const { s, up } = basis(sunDir);
    cam.up.copy(up);
    cam.position.set(c[0] + s.x * 200, c[1] + s.y * 200, c[2] + s.z * 200);
    cam.lookAt(c[0], c[1], c[2]);
    cam.updateMatrixWorld();
    U.uShadowMat.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    U.uShadowFocus.value.set(focus[0], focus[2], cfg.radius, strength);
  }

  function swapIn(mesh, depth) {
    const d = depth || (mesh.material && mesh.material.userData && mesh.material.userData.depth);
    if (!d || !mesh.visible) return;
    swapped.push(mesh, mesh.material, mesh.layers.mask);
    mesh.material = d;
    mesh.layers.enable(CASTER_LAYER);
  }

  function render(scene) {
    if (!cfg || !target || strength <= 0) { U.uShadowOn.value = 0; return; }
    for (const [obj, depth] of casters) {
      if (!obj.visible) continue;
      if (obj.isMesh) swapIn(obj, depth);
      else obj.traverseVisible((o) => { if (o.isMesh) swapIn(o, depth); });
    }
    const prev = renderer.getRenderTarget();
    // The shadow pass must not see the shadow it is drawing.
    U.uShadowOn.value = 0;
    renderer.setRenderTarget(target);
    renderer.clear(true, true, false);
    renderer.render(scene, cam);
    renderer.setRenderTarget(prev);
    for (let i = 0; i < swapped.length; i += 3) { swapped[i].material = swapped[i + 1]; swapped[i].layers.mask = swapped[i + 2]; }
    swapped.length = 0;
    U.uShadowOn.value = 1;
  }

  setLevel(level);
  return {
    camera: cam,
    addCaster(obj, depthMaterial = null) { casters.push([obj, depthMaterial]); },
    update,
    render,
    setLevel,
    get on() { return !!cfg && strength > 0; },
    dispose() { setLevel(null); },
  };
}
