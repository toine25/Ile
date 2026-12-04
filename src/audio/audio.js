// The game's sound: starts on the first touch (iOS only lets sound start inside a gesture), pauses
// when the page is hidden, can be switched off, and knows what surrounds the explorer.
import { createSoundscape } from './soundscape.js';
import { surfaceAt } from './mix.js';

const TICK = 1 / 15; // ambient levels and the music scheduler run 15 times a second

/**
 * createAudio({on, levels}) → {unlock(), setOn(v), update(dt, env), sfx(name, opts), surface(...),
 * discovery(night), renderPreview(secs, envAt), state}
 */
export function createAudio({ on = true, levels = { music: 1, sfx: 1, amb: 1 } } = {}) {
  let ctx = null, sc = null, acc = 0, hidden = false;
  const AC = typeof window !== 'undefined' ? window.AudioContext || window.webkitAudioContext : null;

  function ensure() {
    if (ctx || !AC) return !!ctx;
    // Play through the silent switch, like a music app: the player turns the island's sound off
    // with the button instead.
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (_) { /* older iOS */ }
    ctx = new AC({ latencyHint: 'interactive' });
    sc = createSoundscape(ctx, ctx.destination);
    sc.setVolumes(levels, ctx.currentTime);
    return true;
  }
  const running = () => !!ctx && ctx.state === 'running' && on && !hidden;

  return {
    get state() { return ctx ? ctx.state : 'none'; },
    get on() { return on; },
    get voices() { return sc ? sc.voices : 0; },
    get soundscape() { return sc; },
    /** Call from a touch, click or key handler. */
    unlock() {
      if (!on || !ensure()) return;
      if (ctx.state !== 'running') ctx.resume().catch(() => {});
      // The old iOS trick: a one-sample buffer played inside the gesture opens the output.
      const b = ctx.createBuffer(1, 1, ctx.sampleRate), s = ctx.createBufferSource();
      s.buffer = b; s.connect(ctx.destination); s.start(0);
    },
    setOn(v) {
      on = v;
      if (!ctx) { if (v) this.unlock(); return; }
      if (v) ctx.resume().catch(() => {}); else ctx.suspend().catch(() => {});
    },
    setHidden(h) {
      hidden = h;
      if (!ctx) return;
      if (h) ctx.suspend().catch(() => {}); else if (on) ctx.resume().catch(() => {});
    },
    setVolumes(v) { Object.assign(levels, v); if (sc) sc.setVolumes(levels, ctx.currentTime); },
    /** env: see soundscape tick. Returns {rumble} or null. */
    update(dt, env) {
      if (!running()) return null;
      acc += dt;
      if (acc < TICK) return null;
      const r = sc.tick(ctx.currentTime, Math.min(acc, 0.5), env);
      acc = 0;
      return r;
    },
    sfx(name, opts) { if (running()) sc.sfx(name, opts, ctx.currentTime + 0.01); },
    discovery(night) { if (running()) sc.discovery(ctx.currentTime, { night }); },
    surface: surfaceAt,
    /**
     * Render `secs` of the island offline (no speakers needed) and return {wav (base64), peak,
     * rms}. envAt(t) gives the surroundings at time t; events: [{t, name, opts}] one-shots.
     */
    async renderPreview(secs, envAt, { events = [], discoveries = [], sampleRate = 44100, seed = 7 } = {}) {
      const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      const oc = new OAC(2, Math.ceil(secs * sampleRate), sampleRate);
      const s = createSoundscape(oc, oc.destination, { seed });
      s.setVolumes(levels, 0);
      for (const d of discoveries) s.discovery(d.t, { night: d.night || 0 });
      let ei = 0;
      const evs = [...events].sort((a, b) => a.t - b.t);
      for (let t = 0; t < secs; t += TICK) {
        while (ei < evs.length && evs[ei].t < t + TICK) { s.sfx(evs[ei].name, evs[ei].opts || {}, evs[ei].t); ei++; }
        s.tick(t, TICK, envAt(t));
      }
      const buf = await oc.startRendering();
      const L = buf.getChannelData(0), R = buf.getChannelData(1);
      let peak = 0, sum = 0;
      const pcm = new Int16Array(L.length * 2);
      for (let i = 0; i < L.length; i++) {
        const l = L[i], r = R[i];
        peak = Math.max(peak, Math.abs(l), Math.abs(r));
        sum += l * l + r * r;
        pcm[i * 2] = Math.max(-1, Math.min(1, l)) * 32767;
        pcm[i * 2 + 1] = Math.max(-1, Math.min(1, r)) * 32767;
      }
      const head = new DataView(new ArrayBuffer(44));
      const w = (o, str) => { for (let i = 0; i < 4; i++) head.setUint8(o + i, str.charCodeAt(i)); };
      w(0, 'RIFF'); head.setUint32(4, 36 + pcm.byteLength, true); w(8, 'WAVE'); w(12, 'fmt ');
      head.setUint32(16, 16, true); head.setUint16(20, 1, true); head.setUint16(22, 2, true);
      head.setUint32(24, sampleRate, true); head.setUint32(28, sampleRate * 4, true); head.setUint16(32, 4, true); head.setUint16(34, 16, true);
      w(36, 'data'); head.setUint32(40, pcm.byteLength, true);
      const bytes = new Uint8Array(44 + pcm.byteLength);
      bytes.set(new Uint8Array(head.buffer), 0);
      bytes.set(new Uint8Array(pcm.buffer), 44);
      let bin = '';
      for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
      return { wav: btoa(bin), peak, rms: Math.sqrt(sum / (L.length * 2)) };
    },
  };
}

/**
 * The shore around a point: distance to the nearest sea within 130 m and the direction it lies in.
 * height(x, z) < 0 is sea.
 */
export function shoreAround(height, x, z) {
  const R = [5, 12, 24, 40, 64, 95, 130];
  let best = Infinity, dx = 0, dz = 0;
  if (height(x, z) < 0) return { dist: 0, dir: null };
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2, cx = Math.sin(a), cz = Math.cos(a);
    for (const r of R) {
      if (height(x + cx * r, z + cz * r) < 0) {
        best = Math.min(best, r);
        dx += cx / r; dz += cz / r;
        break;
      }
    }
  }
  const l = Math.hypot(dx, dz);
  return { dist: best, dir: l > 1e-6 ? [dx / l, dz / l] : null };
}
