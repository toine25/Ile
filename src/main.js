import * as THREE from 'three';
import { QUALITY } from './config.js';
import { buildHeightfield } from './world/terrain.js';
import { createTerrainMesh } from './world/terrainMesh.js';
import { createSky, skyState, applySkyToUniforms } from './world/sky.js';
import { createDayCycle } from './game/daycycle.js';
import { U } from './world/shading.js';
import { createOcean, makeHeightTexture } from './world/ocean.js';

THREE.ColorManagement.enabled = false;

const canvas = document.getElementById('c');
const TEST = location.search.includes('test');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: TEST });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 0.3, 5000);
let quality = QUALITY.moyen;

const hf = buildHeightfield();
const terrain = createTerrainMesh(hf);
scene.add(terrain);
const sky = createSky();
scene.add(sky.group);
const day = createDayCycle(0.3);
const heightTex = makeHeightTexture(hf);
const ocean = createOcean(hf, heightTex, quality.oceanRes);
scene.add(ocean.mesh);
renderer.setClearColor(0x0b4f8a);

const view = { pos: new THREE.Vector3(-120, 140, 760), look: new THREE.Vector3(60, 40, 0) };

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality.pixelRatio));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

let last = performance.now(), t = 0;
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  t += dt;
  day.update(dt);
  const s = skyState(day.tod);
  applySkyToUniforms(s);
  U.uTime.value = t;
  camera.position.copy(view.pos);
  camera.lookAt(view.look);
  sky.update(s, camera.position, t);
  ocean.update(camera.position);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.__ile = {
  ready: true,
  hf,
  day,
  setView({ pos, look, tod }) {
    if (pos) view.pos.set(...pos);
    if (look) view.look.set(...look);
    if (tod !== undefined) day.tod = tod;
  },
};
