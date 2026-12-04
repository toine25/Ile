// Painted island map with fog of war: a rotating minimap (up = where the camera looks)
// and a full north-up map. The explored grid is shared with the carnet and the save.
import { sampleHeight, biomeAt } from '../world/terrain.js';
import { VOLCANO } from '../config.js';

export const MAP_EXTENT = 700;   // map covers [-700, 700] metres
export const FOG_RES = 64;       // explored grid cells per side
const IMG = 320;                 // painted map resolution
const REVEAL = 70;               // metres revealed around the explorer

const COL = {
  ocean: [29, 95, 154], lagon: [74, 214, 200], plage: [241, 226, 176], savane: [216, 185, 96],
  jungle: [58, 132, 60], foret: [86, 136, 74], volcan: [92, 80, 76], falaises: [154, 149, 134],
};

function paintMap(hf) {
  const c = document.createElement('canvas');
  c.width = c.height = IMG;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(IMG, IMG);
  // A pencil sketch of the island (silhouette + coastline) that shows through the fog.
  const sketch = document.createElement('canvas');
  sketch.width = sketch.height = IMG;
  const sctx = sketch.getContext('2d');
  const simg = sctx.createImageData(IMG, IMG);
  const m = (2 * MAP_EXTENT) / IMG;
  for (let j = 0; j < IMG; j++) for (let i = 0; i < IMG; i++) {
    const x = -MAP_EXTENT + (i + 0.5) * m, z = -MAP_EXTENT + (j + 0.5) * m;
    const h = sampleHeight(hf, x, z);
    const b = biomeAt(x, z, h);
    let c3 = COL[b].slice();
    if (h < 0) {
      const deep = Math.min(1, -h / 30);
      const shallow = b === 'lagon' ? COL.lagon : [64, 178, 206];
      c3 = shallow.map((v, k) => v + (COL.ocean[k] - v) * deep);
      if (h > -0.7) c3 = c3.map((v) => v + (255 - v) * 0.55); // foam line
    } else {
      // Hill shading, light from the north-west.
      const gx = sampleHeight(hf, x + m, z) - sampleHeight(hf, x - m, z);
      const gz = sampleHeight(hf, x, z + m) - sampleHeight(hf, x, z - m);
      const shade = Math.max(0.62, Math.min(1.25, 1 + (gx + gz) * -0.05));
      c3 = c3.map((v) => v * shade);
      if (Math.hypot(x - VOLCANO.x, z - VOLCANO.z) < VOLCANO.craterRadius * 0.55) c3 = [236, 110, 40];
    }
    const k = (j * IMG + i) * 4;
    img.data[k] = c3[0]; img.data[k + 1] = c3[1]; img.data[k + 2] = c3[2]; img.data[k + 3] = 255;
    const land = h > 0;
    const coast = land !== (sampleHeight(hf, x + m, z) > 0) || land !== (sampleHeight(hf, x, z + m) > 0);
    simg.data[k] = 92; simg.data[k + 1] = 104; simg.data[k + 2] = 110;
    simg.data[k + 3] = coast ? 150 : land ? 34 : 0;
  }
  ctx.putImageData(img, 0, 0);
  sctx.putImageData(simg, 0, 0);
  return { map: c, sketch };
}

export function createMinimap(hf, explored = new Uint8Array(FOG_RES * FOG_RES)) {
  const { map, sketch } = paintMap(hf);
  const fog = document.createElement('canvas');
  fog.width = fog.height = IMG;
  const fctx = fog.getContext('2d');
  fctx.fillStyle = '#c9d6dc';
  fctx.fillRect(0, 0, IMG, IMG);
  fctx.drawImage(sketch, 0, 0);
  // A soft paper grain so the unexplored part reads as "not yet drawn".
  for (let i = 0; i < 1800; i++) {
    fctx.fillStyle = `rgba(120,140,150,${Math.random() * 0.12})`;
    fctx.fillRect(Math.random() * IMG, Math.random() * IMG, 2, 2);
  }
  const cellPx = IMG / FOG_RES;
  function erase(i, j) {
    const cx = (i + 0.5) * cellPx, cy = (j + 0.5) * cellPx, r = cellPx * 1.6;
    const g = fctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.6, 'rgba(0,0,0,0.85)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    fctx.globalCompositeOperation = 'destination-out';
    fctx.fillStyle = g;
    fctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    fctx.globalCompositeOperation = 'source-over';
  }
  for (let j = 0; j < FOG_RES; j++) for (let i = 0; i < FOG_RES; i++) if (explored[j * FOG_RES + i]) erase(i, j);

  const toCell = (v) => Math.floor(((v + MAP_EXTENT) / (2 * MAP_EXTENT)) * FOG_RES);
  const cellW = (i) => -MAP_EXTENT + (i + 0.5) * (2 * MAP_EXTENT) / FOG_RES;
  const land = [];
  for (let j = 0; j < FOG_RES; j++) for (let i = 0; i < FOG_RES; i++) if (sampleHeight(hf, cellW(i), cellW(j)) > 0) land.push(j * FOG_RES + i);
  const markers = []; // {x, z, color} landmarks shown once discovered

  function drawArrow(ctx, size) {
    ctx.beginPath();
    ctx.moveTo(0, -size); ctx.lineTo(size * 0.72, size * 0.75); ctx.lineTo(0, size * 0.35); ctx.lineTo(-size * 0.72, size * 0.75);
    ctx.closePath();
    ctx.fillStyle = '#ff6b4a'; ctx.strokeStyle = '#fff'; ctx.lineWidth = size * 0.28; ctx.lineJoin = 'round';
    ctx.stroke(); ctx.fill();
  }
  function drawWorld(ctx) {
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(map, -MAP_EXTENT, -MAP_EXTENT, 2 * MAP_EXTENT, 2 * MAP_EXTENT);
    ctx.drawImage(fog, -MAP_EXTENT, -MAP_EXTENT, 2 * MAP_EXTENT, 2 * MAP_EXTENT);
  }

  return {
    explored,
    markers,
    /** Share of the island's land cells already explored (0–1). */
    exploredLand() { let n = 0; for (const k of land) n += explored[k]; return land.length ? n / land.length : 0; },
    /** Reveal the fog around (x, z). Returns true if anything new was revealed. */
    reveal(x, z, radius = REVEAL) {
      let changed = false;
      const r = Math.ceil(radius / ((2 * MAP_EXTENT) / FOG_RES));
      const ci = toCell(x), cj = toCell(z);
      for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
        if (i < 0 || j < 0 || i >= FOG_RES || j >= FOG_RES) continue;
        const wx = -MAP_EXTENT + (i + 0.5) * (2 * MAP_EXTENT) / FOG_RES, wz = -MAP_EXTENT + (j + 0.5) * (2 * MAP_EXTENT) / FOG_RES;
        if (Math.hypot(wx - x, wz - z) > radius) continue;
        const k = j * FOG_RES + i;
        if (!explored[k]) { explored[k] = 1; erase(i, j); changed = true; }
      }
      return changed;
    },
    /** Rotating minimap: up on the map = where the camera looks. */
    draw(canvas, player, camYaw, radiusM = 240) {
      const ctx = canvas.getContext('2d');
      const W = canvas.width, R = W / 2;
      ctx.clearRect(0, 0, W, W);
      ctx.save();
      ctx.beginPath(); ctx.arc(R, R, R - 2, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#1d5f9a'; ctx.fillRect(0, 0, W, W);
      const k = R / radiusM;
      ctx.translate(R, R); ctx.rotate(camYaw); ctx.scale(k, k); ctx.translate(-player.pos[0], -player.pos[2]);
      drawWorld(ctx);
      for (const mk of markers) {
        ctx.beginPath(); ctx.arc(mk.x, mk.z, 7 / k, 0, Math.PI * 2);
        ctx.fillStyle = mk.color || '#ffd34a'; ctx.fill();
        ctx.lineWidth = 2 / k; ctx.strokeStyle = '#fff'; ctx.stroke();
      }
      ctx.translate(player.pos[0], player.pos[2]);
      ctx.rotate(Math.PI - player.yaw);
      drawArrow(ctx, 11 / k);
      ctx.restore();
      // Rim and north marker.
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.85)';
      ctx.beginPath(); ctx.arc(R, R, R - 2, 0, Math.PI * 2); ctx.stroke();
      const nx = R + Math.sin(camYaw) * (R - 17), ny = R - Math.cos(camYaw) * (R - 17);
      ctx.fillStyle = 'rgba(20,40,60,.8)'; ctx.beginPath(); ctx.arc(nx, ny, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '600 19px Fredoka, ui-rounded, system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('N', nx, ny + 1);
    },
    /** Full north-up map of the island. */
    drawFull(canvas, player) {
      const ctx = canvas.getContext('2d');
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      const k = Math.min(W, H) / (2 * MAP_EXTENT);
      ctx.save();
      ctx.translate(W / 2, H / 2); ctx.scale(k, k);
      drawWorld(ctx);
      for (const mk of markers) {
        ctx.beginPath(); ctx.arc(mk.x, mk.z, 9 / k, 0, Math.PI * 2);
        ctx.fillStyle = mk.color || '#ffd34a'; ctx.fill(); ctx.lineWidth = 2.5 / k; ctx.strokeStyle = '#fff'; ctx.stroke();
        if (mk.label) {
          ctx.save(); ctx.translate(mk.x, mk.z); ctx.scale(1 / k, 1 / k);
          ctx.font = '600 14px Fredoka, ui-rounded, system-ui, sans-serif'; ctx.textAlign = 'center';
          ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(10,40,60,.7)'; ctx.strokeText(mk.label, 0, -14);
          ctx.fillStyle = '#fff'; ctx.fillText(mk.label, 0, -14); ctx.restore();
        }
      }
      ctx.translate(player.pos[0], player.pos[2]);
      ctx.rotate(Math.PI - player.yaw);
      drawArrow(ctx, 13 / k);
      ctx.restore();
    },
  };
}
