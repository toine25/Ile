import * as THREE from 'three';
import { QUALITY } from './config.js';
import { buildHeightfield, sampleHeight, findSpawn } from './world/terrain.js';
import { createTerrainMesh } from './world/terrainMesh.js';
import { createSky, skyState, applySkyToUniforms } from './world/sky.js';
import { createDayCycle } from './game/daycycle.js';
import { U } from './world/shading.js';
import { createOcean, makeHeightTexture, waveHeightAt } from './world/ocean.js';
import { createPlayerState, stepPlayer } from './player/movement.js';
import { createPlayerModel } from './player/model.js';
import { createFollowCamera } from './player/camera.js';
import { createInput } from './input.js';
import { scatter, createVegetation, createGrass, makeGrassMask } from './world/vegetation.js';
import { SEED } from './config.js';

THREE.ColorManagement.enabled = false;

const $ = (id) => document.getElementById(id);
const canvas = $('c');
const TEST = location.search.includes('test');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: TEST });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setClearColor(0x0b4f8a);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 0.3, 5000);
let quality = QUALITY.moyen;

// World
const hf = buildHeightfield();
scene.add(createTerrainMesh(hf));
const sky = createSky();
scene.add(sky.group);
const day = createDayCycle(0.3);
const heightTex = makeHeightTexture(hf);
const ocean = createOcean(hf, heightTex, quality.oceanRes);
scene.add(ocean.mesh);
const vegetation = createVegetation(scatter(SEED, quality.densityMul), hf, quality);
scene.add(vegetation.group);
const grass = createGrass(hf, heightTex, makeGrassMask(hf), quality);
scene.add(grass.group);

// Player
const env = {
  height: (x, z) => sampleHeight(hf, x, z),
  wave: (x, z, t) => waveHeightAt(x, z, t, Math.max(0, -sampleHeight(hf, x, z))),
  t: 0,
};
const spawn = findSpawn(env.height);
const player = createPlayerState(spawn.x, spawn.z, env);
const model = createPlayerModel();
scene.add(model.group, model.shadow);
const follow = createFollowCamera(camera);
follow.yaw = spawn.yaw;
player.yaw = spawn.yaw + Math.PI;
const input = createInput(canvas, $('joy'), $('knob'));
const bJump = $('bJump');
bJump.addEventListener('pointerdown', (e) => { input.jump(); e.preventDefault(); e.stopPropagation(); });

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality.pixelRatio));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = w > h ? 55 : 68;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

const free = { on: false, pos: new THREE.Vector3(), look: new THREE.Vector3() };
const hud = $('hud'), hint = $('hint');
let last = performance.now(), t = 0, hintTimer = 0;

function frame(now) {
  const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
  last = now;
  t += dt;
  env.t = t;
  day.update(dt);
  const s = skyState(day.tod);
  applySkyToUniforms(s);
  U.uTime.value = t;

  const mv = input.move;
  const inp = { mx: mv.x, mz: mv.y, run: input.run, jump: input.consumeJump() };
  const look = input.consumeLook();
  follow.look(look.dx, look.dy);
  stepPlayer(player, inp, follow.yaw, dt, env);
  model.animate(player, dt, env.height(player.pos[0], player.pos[2]));
  if (free.on) { camera.position.copy(free.pos); camera.lookAt(free.look); }
  else follow.update(player, inp, dt, env);

  if (Math.hypot(mv.x, mv.y) > 0.1) { hintTimer += dt; if (hintTimer > 2) hint.style.opacity = '0'; }
  hud.classList.toggle('idle', now - input.lastTouch > 6000 && !TEST);

  sky.update(s, camera.position, t);
  ocean.update(camera.position);
  vegetation.update(dt, camera.position);
  grass.update(camera.position, follow.yaw);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.__ile = {
  ready: true,
  hf, day, player, follow,
  setView(v) {
    if (v.pos) { free.on = true; free.pos.set(...v.pos); free.look.set(...(v.look || [0, 0, 0])); }
    if (v.player) {
      free.on = false;
      const p = createPlayerState(v.player[0], v.player[1], env);
      Object.assign(player, p);
    }
    if (v.yaw !== undefined) { follow.yaw = v.yaw; player.yaw = v.yaw + Math.PI; }
    if (v.pitch !== undefined) follow.pitch = v.pitch;
    if (v.tod !== undefined) day.tod = v.tod;
  },
};
