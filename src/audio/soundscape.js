// Everything the island makes heard, synthesised with Web Audio (no sound files): the music's
// instruments, the ambient layers (sea, wind, leaves, waterfall, volcano), the creatures (birds,
// gulls, parrots, cicadas, crickets, frogs, owls) and the explorer's sounds (steps on each surface,
// landings, strokes, splashes, breath, tool knocks).
//
// createSoundscape(ctx, destination) works on a live AudioContext or an OfflineAudioContext: every
// call takes an explicit time, so a preview can be rendered offline.
import { createComposer, rng } from './theory.js';
import { ambienceLevels, panFor } from './mix.js';

const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function noiseBuffer(ctx, kind, secs, seed) {
  const n = Math.floor(ctx.sampleRate * secs);
  const buf = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = buf.getChannelData(0);
  const r = rng(seed);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
  for (let i = 0; i < n; i++) {
    const w = r() * 2 - 1;
    if (kind === 'white') d[i] = w * 0.5;
    else if (kind === 'pink') {
      b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
      d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.09; b6 = w * 0.115926;
    } else { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
  }
  // Cross-fade the ends so the loop has no click.
  const f = Math.min(2000, n >> 3);
  for (let i = 0; i < f; i++) { const k = i / f; d[i] = d[i] * k + d[n - f + i] * (1 - k); }
  return buf;
}

/** Reverb impulse: stereo noise decaying over `secs`, darker as it fades. */
function impulse(ctx, secs, seed) {
  const n = Math.floor(ctx.sampleRate * secs);
  const buf = ctx.createBuffer(2, n, ctx.sampleRate);
  const r = rng(seed);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const k = 0.55 - 0.45 * t; // one-pole low-pass closing over time
      lp += ((r() * 2 - 1) - lp) * k;
      d[i] = lp * Math.pow(1 - t, 2.6) * (i < 90 ? i / 90 : 1);
    }
  }
  return buf;
}

/** Baked loops for the night chorus and the cicadas. */
function cricketBuffer(ctx, seed) {
  const sr = ctx.sampleRate, n = Math.floor(sr * 2.4), buf = ctx.createBuffer(1, n, sr), d = buf.getChannelData(0);
  const r = rng(seed);
  const f = 4300 + r() * 500;
  for (let chirp = 0; chirp < 4; chirp++) {
    const t0 = chirp * 0.6 + r() * 0.05;
    for (let p = 0; p < 3; p++) {
      const s0 = Math.floor((t0 + p * 0.034) * sr), len = Math.floor(0.02 * sr);
      for (let i = 0; i < len && s0 + i < n; i++) d[s0 + i] += Math.sin((2 * Math.PI * f * i) / sr) * Math.sin((Math.PI * i) / len) * 0.4;
    }
  }
  return buf;
}
function frogBuffer(ctx, seed) {
  const sr = ctx.sampleRate, n = Math.floor(sr * 0.75), buf = ctx.createBuffer(1, n, sr), d = buf.getChannelData(0);
  const r = rng(seed);
  const f0 = 150 + r() * 70;
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const env = Math.sin(Math.PI * Math.min(1, t / 0.7)) ** 0.6 * (t < 0.7 ? 1 : 0);
    const f = f0 * (1 + 0.18 * Math.sin(Math.PI * t / 0.7)); // "rib-bit": a rise and fall
    ph += (2 * Math.PI * f) / sr;
    const pulse = 0.5 + 0.5 * Math.sign(Math.sin(2 * Math.PI * 28 * t)); // vocal-sac pulses
    d[i] = env * pulse * (Math.sin(ph) + 0.5 * Math.sin(2 * ph) + 0.25 * Math.sin(3 * ph)) * 0.3;
  }
  return buf;
}
function cicadaBuffer(ctx, seed) {
  const sr = ctx.sampleRate, n = Math.floor(sr * 5), buf = ctx.createBuffer(1, n, sr), d = buf.getChannelData(0);
  const r = rng(seed);
  let a = 0, b = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const w = r() * 2 - 1;
    a += (w - a) * 0.75; b += (a - b) * 0.75; // crude band around 6–7 kHz: noise minus its smoothed self
    const band = a - b;
    const swell = Math.sin(Math.PI * t) ** 1.5;
    const am = 0.55 + 0.45 * Math.sin(2 * Math.PI * 170 * (i / sr));
    d[i] = band * swell * am * 0.5;
  }
  return buf;
}

export function createSoundscape(ctx, destination, { seed = 7 } = {}) {
  const rand = rng(seed);
  const B = {
    white: noiseBuffer(ctx, 'white', 3, seed + 1),
    pink: noiseBuffer(ctx, 'pink', 4, seed + 2),
    brown: noiseBuffer(ctx, 'brown', 4, seed + 3),
    cricket: [cricketBuffer(ctx, seed + 4), cricketBuffer(ctx, seed + 5)],
    frog: frogBuffer(ctx, seed + 6),
    cicada: cicadaBuffer(ctx, seed + 7),
  };

  // ---- Buses ----------------------------------------------------------------------------------
  // Phone speakers give nothing below ~100 Hz: the deep end is trimmed so it does not eat the
  // headroom, then a gentle compressor keeps the loud moments (a dive, a rumble) in check.
  const master = ctx.createGain();
  master.gain.value = 1.6;
  const lowCut = ctx.createBiquadFilter();
  lowCut.type = 'highpass'; lowCut.frequency.value = 45; lowCut.Q.value = 0.6;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.3;
  master.connect(lowCut).connect(comp).connect(destination);
  const bus = (v, hp = 0) => {
    const g = ctx.createGain(); g.gain.value = v;
    if (hp) { const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; f.Q.value = 0.5; g.connect(f).connect(master); } else g.connect(master);
    return g;
  };
  const music = bus(0.55, 70), amb = bus(0.7, 60), sfx = bus(0.75);
  const verb = ctx.createConvolver();
  verb.buffer = impulse(ctx, 3.2, seed + 8);
  const verbOut = ctx.createGain();
  verbOut.gain.value = 0.55;
  verb.connect(verbOut).connect(master);
  const musicVerb = ctx.createGain(); musicVerb.gain.value = 0.6; musicVerb.connect(verb);
  const ambVerb = ctx.createGain(); ambVerb.gain.value = 0.3; ambVerb.connect(verb);
  const sfxVerb = ctx.createGain(); sfxVerb.gain.value = 0.35; sfxVerb.connect(verb);
  // The music reverb follows the music volume.
  const musicVerbLevel = ctx.createGain(); musicVerbLevel.gain.value = 0.55; musicVerbLevel.connect(musicVerb);

  const panner = (p, dest) => {
    if (!ctx.createStereoPanner) return dest;
    const s = ctx.createStereoPanner();
    s.pan.value = clamp(p, -1, 1);
    s.connect(dest);
    return s;
  };
  /** A gain with a two-stage envelope; returns the node. */
  const env = (t, a, peak, d, dest) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.setTargetAtTime(0, t + a, d / 4);
    g.connect(dest);
    return g;
  };
  const noise = (buf, t, dur, dest, rate = 1) => {
    const s = ctx.createBufferSource();
    s.buffer = buf; s.loop = true; s.playbackRate.value = rate;
    s.connect(dest);
    s.start(t, rand() * (buf.duration - 0.2));
    s.stop(t + dur + 0.4); // well after its envelope has faded: no click
    return s;
  };
  const filter = (type, f, q, dest) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(dest); return b; };
  let voices = 0;
  const track = (node, end) => { voices++; node.onended = () => { voices--; }; void end; };

  // ---- Music instruments ------------------------------------------------------------------------
  const soft = ctx.createPeriodicWave(new Float32Array([0, 1, 0.5, 0.3, 0.16, 0.09, 0.05, 0.03, 0.02]), new Float32Array(9));
  const padWave = ctx.createPeriodicWave(new Float32Array([0, 1, 0.25, 0.11, 0.06, 0.04, 0.025]), new Float32Array(7));
  const out = (pan, wet) => {
    const g = ctx.createGain();
    g.connect(panner(pan, music));
    const s = ctx.createGain(); s.gain.value = wet; g.connect(s); s.connect(musicVerbLevel);
    return g;
  };
  /** Felt piano: a bright tone whose filter closes as it rings, plus a pure fundamental. */
  function piano(t, midi, vel, dur, { pluck = false } = {}) {
    const f = mtof(midi);
    const ring = clamp(6.5 - (midi - 48) * 0.07, 2.2, 6.5) * (pluck ? 0.5 : 1);
    const end = t + Math.min(dur + 1.2, ring);
    const o = out(clamp((midi - 66) / 30, -0.5, 0.5), pluck ? 0.5 : 0.7);
    const lp = filter('lowpass', 0, 0.4, o);
    const top = Math.min(9000, f * (2.5 + 5 * vel) + 400);
    lp.frequency.setValueAtTime(top, t);
    lp.frequency.setTargetAtTime(Math.max(f * 1.2, 300), t + 0.01, ring * 0.18);
    const g = ctx.createGain();
    g.connect(lp);
    const a = vel * 0.22;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(a, t + (pluck ? 0.004 : 0.008));
    g.gain.setTargetAtTime(a * 0.35, t + 0.01, 0.25);
    g.gain.setTargetAtTime(0, t + 0.3, ring / 5);
    g.gain.setTargetAtTime(0, Math.min(end - 0.3, t + dur), 0.18); // damper
    const o1 = ctx.createOscillator(); o1.setPeriodicWave(soft); o1.frequency.value = f; o1.detune.value = (rand() - 0.5) * 6;
    const o2 = ctx.createOscillator(); o2.frequency.value = f; o2.detune.value = (rand() - 0.5) * 4;
    const g2 = ctx.createGain(); g2.gain.value = 0.6; o2.connect(g2).connect(g);
    o1.connect(g);
    o1.start(t); o2.start(t); o1.stop(end); o2.stop(end);
    track(o1, end);
  }
  /** Pad: detuned soft saws through a slowly breathing low-pass. */
  function pad(t, notes, vel, dur, night) {
    const o = out(0, 0.8);
    const lp = filter('lowpass', night ? 650 : 1100, 0.5, o);
    lp.frequency.setValueAtTime(night ? 420 : 700, t);
    lp.frequency.linearRampToValueAtTime(night ? 760 : 1400, t + dur * 0.5);
    lp.frequency.linearRampToValueAtTime(night ? 450 : 800, t + dur);
    const g = ctx.createGain();
    g.connect(lp);
    const a = vel * 0.05;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(a, t + Math.min(3.5, dur * 0.35));
    g.gain.setValueAtTime(a, t + dur - 3);
    g.gain.linearRampToValueAtTime(0, t + dur);
    notes.forEach((m, k) => {
      // The root is a single voice (detuning low notes only muddies them); the others chorus.
      for (const d of k === 0 ? [0] : [-5, 5]) {
        const os = ctx.createOscillator();
        os.setPeriodicWave(padWave);
        os.frequency.value = mtof(m);
        os.detune.value = d + (rand() - 0.5) * 3;
        if (k === 0) { const r = ctx.createGain(); r.gain.value = 0.7; os.connect(r).connect(g); } else os.connect(g);
        os.start(t); os.stop(t + dur + 0.05);
        track(os);
      }
    });
  }
  /** Bell: two-operator FM with an inharmonic ratio, long shimmering decay. */
  function bell(t, midi, vel, dur) {
    const f = mtof(midi), end = t + dur + 2.5;
    const o = out((rand() - 0.5) * 0.6, 0.9);
    const g = env(t, 0.004, vel * 0.09, dur + 1.5, o);
    const car = ctx.createOscillator(); car.frequency.value = f;
    const mod = ctx.createOscillator(); mod.frequency.value = f * 3.5;
    const idx = ctx.createGain();
    idx.gain.setValueAtTime(f * 1.4, t);
    idx.gain.setTargetAtTime(f * 0.15, t, 0.4);
    mod.connect(idx).connect(car.frequency);
    car.connect(g);
    car.start(t); mod.start(t); car.stop(end); mod.stop(end);
    track(car);
  }
  function drone(t, notes, vel, dur) {
    const o = out(0, 0.4);
    const lp = filter('lowpass', 180, 0.7, o);
    const g = ctx.createGain(); g.connect(lp);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel * 0.12, t + 4); g.gain.setValueAtTime(vel * 0.12, t + dur - 3); g.gain.linearRampToValueAtTime(0, t + dur);
    for (const m of notes) { const os = ctx.createOscillator(); os.type = 'triangle'; os.frequency.value = mtof(m); os.connect(g); os.start(t); os.stop(t + dur + 0.05); track(os); }
  }
  function playEvent(e, mood) {
    if (e.kind === 'piano') piano(e.t, e.midi, e.vel, e.dur);
    else if (e.kind === 'bass') piano(e.t, e.midi, e.vel * 0.6, e.dur);
    else if (e.kind === 'harp') piano(e.t, e.midi, e.vel, e.dur, { pluck: true });
    else if (e.kind === 'pad') pad(e.t, e.midi, e.vel, e.dur, mood.night > 0.5);
    else if (e.kind === 'bell') bell(e.t, e.midi, e.vel, e.dur);
    else if (e.kind === 'drone') drone(e.t, e.midi, e.vel, e.dur);
  }

  // ---- Ambient layers (looping noise, levels set every tick) -----------------------------------
  function layer(buf, chain, rate = 1) {
    const src = ctx.createBufferSource();
    src.buffer = buf; src.loop = true; src.playbackRate.value = rate;
    const g = ctx.createGain(); g.gain.value = 0;
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    let node = src;
    for (const f of chain) { node.connect(f); node = f; }
    node.connect(g);
    if (p) { g.connect(p); p.connect(amb); } else g.connect(amb);
    src.start(0, rand() * buf.duration);
    return { src, g, p, f: chain };
  }
  const bq = (type, f, q) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
  const L = {
    surfLow: layer(B.brown, [bq('highpass', 90, 0.5), bq('lowpass', 500, 0.5)]),
    surfHiss: layer(B.white, [bq('bandpass', 2600, 0.6), bq('lowpass', 6000, 0.3)]),
    wind: layer(B.pink, [bq('bandpass', 420, 0.8)]),
    leaves: layer(B.white, [bq('highpass', 2800, 0.5), bq('lowpass', 8000, 0.4)], 0.9),
    volcano: layer(B.brown, [bq('lowpass', 95, 0.8)], 0.8),
    waterfall: layer(B.pink, [bq('highpass', 140, 0.5), bq('lowpass', 2600, 0.4), bq('peaking', 700, 0.8)]),
    swim: layer(B.brown, [bq('bandpass', 520, 0.9)], 1.3),
    breath: layer(B.pink, [bq('bandpass', 1150, 1.4)]),
    crickets: [0, 1, 2].map((i) => layer(B.cricket[i % 2], [], 0.94 + i * 0.05)),
  };
  L.waterfall.f[2].gain.value = 4;
  const set = (param, v, t, tc = 0.25) => param.setTargetAtTime(v, t, tc);
  const panTo = (lay, p, t) => { if (lay.p) lay.p.pan.setTargetAtTime(clamp(p, -1, 1), t, 0.3); };

  // Sea swell: each wave rises, breaks and draws back over 6–10 s.
  const wave = { start: 0, len: 7, power: 1 };
  const waveShape = (u) => (u < 0.55 ? Math.pow(u / 0.55, 1.6) * 0.75 : u < 0.62 ? 0.75 + 0.25 * ((u - 0.55) / 0.07) : Math.exp(-(u - 0.62) * 5));
  const timers = { birds: 2, gulls: 4, parrots: 8, cicadas: 10, frogs: 3, owls: 20, lava: 1, springs: 0.5 };

  // ---- Creatures ---------------------------------------------------------------------------------
  function creatureOut(pan, gain, wet = 0.5) {
    const g = ctx.createGain(); g.gain.value = gain;
    g.connect(panner(pan, amb));
    const s = ctx.createGain(); s.gain.value = wet; g.connect(s); s.connect(ambVerb);
    return g;
  }
  function tone(t, dest, type, f0, f1, dur, peak, a = 0.01) {
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.setTargetAtTime(0, t + Math.max(a, dur - 0.04), 0.02);
    o.connect(g).connect(dest);
    o.start(t); o.stop(t + dur + 0.15);
    track(o);
    return o;
  }
  const birdSongs = [
    // A trill of quick rising notes.
    (t, d) => { const n = 4 + Math.floor(rand() * 7), f = 2600 + rand() * 1400, s = 0.06 + rand() * 0.03; for (let i = 0; i < n; i++) tone(t + i * s, d, 'sine', f * (0.9 + 0.03 * i), f * (1.15 + 0.03 * i), s * 0.8, 0.5, 0.006); },
    // A two-note whistle, sliding up.
    (t, d) => { const f = 1500 + rand() * 700; tone(t, d, 'sine', f, f * 1.18, 0.28, 0.6, 0.04); tone(t + 0.36, d, 'sine', f * 1.25, f * 1.33, 0.36, 0.55, 0.04); },
    // A soft dove coo.
    (t, d) => { const f = 420 + rand() * 120; tone(t, d, 'sine', f, f * 0.92, 0.35, 0.8, 0.08); tone(t + 0.5, d, 'sine', f * 1.05, f * 0.9, 0.55, 0.7, 0.1); },
    // Falling notes, like a tiny laugh.
    (t, d) => { const f = 3200 + rand() * 800; for (let i = 0; i < 5; i++) tone(t + i * 0.09, d, 'sine', f * (1 - i * 0.07), f * (0.92 - i * 0.07), 0.07, 0.45, 0.005); },
    // A warbling phrase.
    (t, d) => { const f = 2200 + rand() * 900; const o = tone(t, d, 'sine', f, f * 1.1, 0.7, 0.45, 0.03); const lfo = ctx.createOscillator(); lfo.frequency.value = 22 + rand() * 10; const lg = ctx.createGain(); lg.gain.value = f * 0.06; lfo.connect(lg).connect(o.frequency); lfo.start(t); lfo.stop(t + 0.8); },
  ];
  function bird(t, pan, near) { birdSongs[Math.floor(rand() * birdSongs.length)](t, creatureOut(pan, 0.05 * near)); }
  function gull(t, pan, near) {
    const d = creatureOut(pan, 0.04 * near, 0.6);
    const bp = filter('bandpass', 1600, 1.2, d);
    const n = 2 + Math.floor(rand() * 3), f = 1700 + rand() * 300;
    for (let i = 0; i < n; i++) tone(t + i * 0.38, bp, 'sawtooth', f, f * 0.62, 0.32, 0.6, 0.02);
  }
  function parrot(t, pan, near) {
    const d = creatureOut(pan, 0.025 * near, 0.4);
    const bp = filter('bandpass', 1400, 2, d);
    const o = tone(t, bp, 'sawtooth', 820, 700, 0.22, 0.7, 0.01);
    const m = ctx.createOscillator(); m.frequency.value = 95; const mg = ctx.createGain(); mg.gain.value = 260;
    m.connect(mg).connect(o.frequency); m.start(t); m.stop(t + 0.3);
  }
  function oneShot(buf, t, pan, gain, rate = 1, wet = 0.4) {
    const s = ctx.createBufferSource(); s.buffer = buf; s.playbackRate.value = rate;
    s.connect(creatureOut(pan, gain, wet));
    s.start(t); track(s);
  }
  function owl(t, pan) {
    const d = creatureOut(pan, 0.05, 0.8);
    tone(t, d, 'sine', 380, 360, 0.5, 0.8, 0.08);
    tone(t + 0.75, d, 'sine', 390, 350, 0.3, 0.6, 0.05);
    tone(t + 1.1, d, 'sine', 395, 340, 0.75, 0.75, 0.08);
  }
  function bubble(t, dest, f0, f1, dur, peak) { tone(t, dest, 'sine', f0, f1, dur, peak, 0.004); }

  // ---- The explorer ------------------------------------------------------------------------------
  function step(t, surface, power) {
    const p = clamp(power, 0.2, 1.6) * 2.4, r = 0.9 + rand() * 0.2;
    const d = ctx.createGain(); d.gain.value = 1; d.connect(sfx);
    if (surface === 'water') {
      noise(B.white, t, 0.3, env(t, 0.01, 0.16 * p, 0.25, filter('bandpass', 1100 * r, 0.8, d)));
      bubble(t + 0.03, d, 300 * r, 650 * r, 0.09, 0.1 * p);
      return;
    }
    const spec = {
      sand: [['lowpass', 900, 0.6], 0.02, 0.18, 0.16],
      grass: [['bandpass', 3000, 0.7], 0.008, 0.12, 0.09],
      leaves: [['bandpass', 2400, 0.6], 0.006, 0.14, 0.1],
      rock: [['highpass', 1600, 0.6], 0.002, 0.11, 0.05],
      stone: [['highpass', 1200, 0.6], 0.002, 0.1, 0.06],
      wood: [['bandpass', 700, 1.2], 0.002, 0.16, 0.08],
    }[surface] || [['lowpass', 1200, 0.6], 0.01, 0.12, 0.1];
    const [[ft, ff, fq], a, peak, dur] = spec;
    noise(B.white, t, dur + 0.2, env(t, a, peak * p, dur, filter(ft, ff * r, fq, d)));
    if (surface === 'leaves' || surface === 'grass') noise(B.white, t + 0.03, 0.12, env(t + 0.03, 0.003, 0.05 * p, 0.04, filter('highpass', 4500, 0.7, d)));
    if (surface === 'rock' || surface === 'stone') tone(t, d, 'sine', 210 * r, 120 * r, 0.05, 0.12 * p, 0.002);
    if (surface === 'wood') tone(t, d, 'triangle', 160 * r, 110 * r, 0.09, 0.2 * p, 0.002);
    if (surface === 'sand') noise(B.brown, t, 0.2, env(t, 0.01, 0.12 * p, 0.12, d));
  }
  function splash(t, power) {
    const d = ctx.createGain(); d.gain.value = 1.6; d.connect(sfx); d.connect(sfxVerb);
    noise(B.white, t, 0.9, env(t, 0.01, 0.3 * power, 0.5 + 0.4 * power, filter('bandpass', 1300, 0.6, d)));
    noise(B.brown, t, 0.6, env(t, 0.01, 0.25 * power, 0.3, d));
    const n = Math.round(2 + 4 * power);
    for (let i = 0; i < n; i++) bubble(t + 0.05 + rand() * 0.4 * power, d, 400 + rand() * 500, 900 + rand() * 900, 0.05 + rand() * 0.05, 0.06);
  }
  const SFX = {
    step: (t, o) => step(t, o.surface, o.power ?? 1),
    land: (t, o) => { tone(t, sfx, 'sine', 95, 45, 0.18, 0.35 * (o.power ?? 1), 0.004); step(t, o.surface, 1.2 * (o.power ?? 1)); },
    jump: (t) => noise(B.pink, t, 0.25, env(t, 0.02, 0.07, 0.12, filter('bandpass', 1300, 1.2, sfx))),
    stroke: (t, o) => splash(t, o.power ?? 0.35),
    splash: (t, o) => splash(t, o.power ?? 1),
    chop: (t) => { tone(t, sfx, 'triangle', 170, 110, 0.12, 0.4, 0.002); noise(B.white, t, 0.2, env(t, 0.002, 0.2, 0.08, filter('bandpass', 700, 1, sfx))); },
    hammer: (t) => { tone(t, sfx, 'triangle', 420, 380, 0.08, 0.3, 0.001); tone(t, sfx, 'sine', 1250, 1200, 0.15, 0.06, 0.001); noise(B.white, t, 0.08, env(t, 0.001, 0.15, 0.03, filter('highpass', 2000, 0.7, sfx))); },
    rustle: (t) => noise(B.white, t, 0.5, env(t, 0.05, 0.08, 0.3, filter('bandpass', 3500, 0.5, sfx))),
    pick: (t) => { noise(B.white, t, 0.3, env(t, 0.02, 0.06, 0.15, filter('bandpass', 2800, 0.7, sfx))); tone(t + 0.12, sfx, 'sine', 600, 900, 0.05, 0.05, 0.003); },
    drink: (t) => { for (let i = 0; i < 3; i++) bubble(t + i * 0.32, sfx, 260, 520, 0.12, 0.12); },
    eat: (t) => { for (let i = 0; i < 3; i++) noise(B.white, t + i * 0.22, 0.12, env(t + i * 0.22, 0.003, 0.08, 0.05, filter('bandpass', 2000, 0.9, sfx))); },
    fire: (t, o) => {
      const p = o.power ?? 1;
      for (let i = 0; i < 4; i++) { const u = t + rand() * 0.6; noise(B.white, u, 0.05, env(u, 0.001, (0.03 + rand() * 0.05) * p, 0.015, filter('highpass', 2200 + rand() * 1500, 0.7, sfx))); }
      noise(B.brown, t, 0.7, env(t, 0.2, 0.05 * p, 0.4, filter('lowpass', 300, 0.6, sfx)));
    },
    ui: (t) => tone(t, sfx, 'sine', 1180, 1250, 0.09, 0.05, 0.004),
    eruption: (t, o) => eruption(t, o.power ?? 1),
    // A tree comes down: creaking wood, the swish of the crown, then the thud on the ground.
    creak: (t) => { tone(t, sfx, 'sawtooth', 95, 70, 0.5, 0.05, 0.08); tone(t + 0.25, sfx, 'sawtooth', 120, 80, 0.45, 0.04, 0.06); noise(B.white, t + 0.5, 1.2, env(t + 0.5, 0.4, 0.07, 0.7, filter('bandpass', 2600, 0.4, sfx))); },
    thud: (t) => { const d = ctx.createGain(); d.gain.value = 1.2; d.connect(sfx); d.connect(sfxVerb); tone(t, d, 'sine', 70, 34, 0.5, 0.6, 0.004); noise(B.brown, t, 0.7, env(t, 0.004, 0.45, 0.45, filter('lowpass', 380, 0.7, d))); noise(B.white, t + 0.05, 0.8, env(t + 0.05, 0.05, 0.08, 0.6, filter('bandpass', 3000, 0.4, d))); },
    // A new tool or the last blow of a building: a small bright fanfare of plucked notes.
    craft: (t) => { for (const [k, f] of [[0, 523], [1, 659], [2, 784]]) tone(t + k * 0.09, sfx, 'triangle', f, f, 0.35, 0.09, 0.004); },
    built: (t) => { const d = ctx.createGain(); d.gain.value = 1; d.connect(sfx); d.connect(sfxVerb); for (const [k, f] of [[0, 392], [1, 523], [2, 659], [3, 784], [4, 1046]]) tone(t + k * 0.11, d, 'triangle', f, f, 0.6, 0.1, 0.004); },
    place: (t) => { tone(t, sfx, 'triangle', 220, 160, 0.14, 0.2, 0.003); noise(B.brown, t, 0.25, env(t, 0.005, 0.2, 0.15, filter('lowpass', 600, 0.7, sfx))); },
    // A low, soft "hm": hungry, thirsty or tired.
    need: (t) => { tone(t, sfx, 'sine', 330, 300, 0.25, 0.06, 0.03); tone(t + 0.22, sfx, 'sine', 262, 250, 0.35, 0.05, 0.03); },
    // The hunt: the bowstring, the spear cutting the air, a point biting into wood or earth.
    twang: (t) => {
      tone(t, sfx, 'triangle', 196, 150, 0.32, 0.22, 0.001); tone(t, sfx, 'sine', 392, 300, 0.18, 0.06, 0.001);
      noise(B.white, t + 0.02, 0.35, env(t + 0.02, 0.03, 0.05, 0.2, filter('bandpass', 2400, 0.8, sfx)));
    },
    whoosh: (t) => noise(B.pink, t, 0.6, env(t, 0.08, 0.14, 0.35, filter('bandpass', 900, 0.9, sfx))),
    thunk: (t, o) => { const p = o.power ?? 1; tone(t, sfx, 'triangle', 240, 130, 0.09, 0.3 * p, 0.001); noise(B.brown, t, 0.15, env(t, 0.002, 0.25 * p, 0.08, filter('lowpass', 900, 0.8, sfx))); },
    slice: (t) => { for (let i = 0; i < 3; i++) noise(B.white, t + i * 0.2, 0.15, env(t + i * 0.2, 0.01, 0.05, 0.1, filter('highpass', 3000, 0.7, sfx))); },
    sizzle: (t) => {
      noise(B.white, t, 1.6, env(t, 0.1, 0.06, 1.2, filter('highpass', 4200, 0.5, sfx)));
      for (let i = 0; i < 8; i++) { const u = t + rand() * 1.3; noise(B.white, u, 0.04, env(u, 0.001, 0.05, 0.012, filter('highpass', 3000, 0.7, sfx))); }
    },
  };
  // An eruption: the deep rumble swells, a muffled boom as the lava leaps, then the crackle and
  // hiss of the spatter (heard only up close). power: 0 far away … 1 at the rim.
  function eruption(t, power) {
    const p = clamp(power, 0, 1);
    const d = ctx.createGain(); d.gain.value = 1; d.connect(amb); d.connect(ambVerb);
    noise(B.brown, t, 10, filter('lowpass', 75, 0.9, env(t, 1.6, 0.7 * p, 7, d)), 0.6);
    noise(B.brown, t + 0.6, 6, filter('lowpass', 160, 0.7, env(t + 0.6, 0.8, 0.25 * p, 4, d)), 0.6);
    tone(t + 1.2, d, 'sine', 62, 28, 1.6, 0.6 * p, 0.03);
    noise(B.pink, t + 1.2, 1.5, env(t + 1.2, 0.02, 0.22 * p, 0.9, filter('lowpass', 420, 0.6, d)));
    const near = clamp((p - 0.45) / 0.55, 0, 1);
    if (near > 0) {
      for (let i = 0; i < 40; i++) {
        const at = t + 1.4 + rand() * 6;
        noise(B.white, at, 0.06, env(at, 0.001, (0.02 + rand() * 0.05) * near, 0.02 + rand() * 0.03, filter('highpass', 1400 + rand() * 2500, 0.7, d)));
      }
      noise(B.white, t + 1.3, 7, env(t + 1.3, 1.2, 0.035 * near, 4.5, filter('bandpass', 3800, 0.4, d)));
    }
  }

  // ---- Tick ----------------------------------------------------------------------------------
  const composer = createComposer(seed);
  let gust = 0, scheduled = 0;
  const levels = { music: 1, sfx: 1, amb: 1 };
  return {
    composer,
    get voices() { return voices; },
    setVolumes(v, t = ctx.currentTime) {
      Object.assign(levels, v);
      set(music.gain, 0.55 * levels.music, t, 0.2);
      set(musicVerbLevel.gain, 0.55 * levels.music, t, 0.2);
      set(sfx.gain, 0.75 * levels.sfx, t, 0.2);
      set(amb.gain, 0.7 * levels.amb, t, 0.2);
      set(ambVerb.gain, 0.3 * levels.amb, t, 0.2);
      set(sfxVerb.gain, 0.35 * levels.sfx, t, 0.2);
    },
    /** A one-shot sound: step, land, jump, stroke, splash, chop, hammer, rustle, pick, drink, eat, fire, ui, eruption. */
    sfx(name, opts = {}, t = ctx.currentTime) { if (SFX[name]) SFX[name](t, opts); },
    discovery(t = ctx.currentTime, mood = { night: 0 }) { for (const e of composer.motif(t + 0.05, mood)) playEvent(e, mood); },
    /**
     * now: audio time; e: {shoreDist, shoreDir:[x,z]|null, altitude, biome, night, tod, volcanoDist,
     * volcanoDir, craterDist, cascadeDist, cascadeDir, springsDist, swimming, wading, speed,
     * fatigue, breath, camYaw}.
     */
    tick(now, dt, e) {
      const lv = ambienceLevels(e);
      const yaw = e.camYaw || 0;
      // Music.
      const mood = { night: e.night, water: e.swimming ? 1 : 0, volcano: lv.volcano };
      if (now + 0.3 > scheduled) {
        for (const ev of composer.next(now, 0.35, mood)) playEvent(ev, mood);
        scheduled = now + 0.3;
      }
      // Sea.
      if (now - wave.start > wave.len) { wave.start = now; wave.len = 6 + rand() * 4; wave.power = 0.7 + rand() * 0.5; }
      const wu = (now - wave.start) / wave.len, ws = waveShape(wu) * wave.power;
      const surfPan = e.shoreDir ? panFor(yaw, e.shoreDir[0], e.shoreDir[1]) * 0.7 : 0;
      set(L.surfLow.g.gain, lv.surf * (0.11 + 0.22 * ws), now, 0.12);
      set(L.surfLow.f[1].frequency, 300 + 700 * ws, now, 0.15);
      set(L.surfHiss.g.gain, lv.surf * 0.12 * Math.max(0, ws - 0.55) * 2.2, now, 0.1);
      panTo(L.surfLow, surfPan, now); panTo(L.surfHiss, surfPan, now);
      // Wind and leaves move together in gusts.
      gust = 0.5 + 0.3 * Math.sin(now * 0.21) + 0.2 * Math.sin(now * 0.57 + 1.3) * Math.sin(now * 0.13);
      set(L.wind.g.gain, lv.wind * (0.12 + 0.16 * gust), now, 0.5);
      set(L.wind.f[0].frequency, 300 + 380 * gust, now, 0.6);
      set(L.leaves.g.gain, lv.leaves * 0.035 * (0.3 + gust * gust), now, 0.4);
      // Volcano, lava, waterfall, springs.
      set(L.volcano.g.gain, lv.volcano * 0.5, now, 0.5);
      if (e.volcanoDir) panTo(L.volcano, panFor(yaw, e.volcanoDir[0], e.volcanoDir[1]) * 0.5, now);
      set(L.waterfall.g.gain, lv.waterfall * 0.24, now, 0.4);
      if (e.cascadeDir) panTo(L.waterfall, panFor(yaw, e.cascadeDir[0], e.cascadeDir[1]) * 0.8, now);
      set(L.swim.g.gain, lv.swim * 0.07 * (0.4 + Math.min(1, (e.speed || 0) / 3)), now, 0.2);
      set(L.breath.g.gain, clamp((e.fatigue || 0) - 0.15, 0, 1) * 0.12 * Math.max(0, Math.abs(e.breath || 0)), now, 0.08);
      L.crickets.forEach((c, i) => {
        set(c.g.gain, lv.crickets * 0.05 * (0.7 + 0.3 * Math.sin(now * (0.05 + i * 0.03) + i * 2)), now, 0.8);
        if (c.p) c.p.pan.value = [-0.6, 0.55, 0.05][i];
      });
      // Creatures: random calls at their rates, around the explorer.
      const around = () => (rand() * 2 - 1);
      const due = (k, rate, fn) => {
        if (rate <= 0) { timers[k] = Math.max(timers[k], 1); return; }
        timers[k] -= dt;
        if (timers[k] <= 0) { timers[k] = (0.4 + rand() * 1.2) / rate; fn(now + 0.05 + rand() * 0.2); }
      };
      due('birds', lv.birds, (t) => bird(t, around(), 0.4 + rand() * 0.6));
      due('gulls', lv.gulls, (t) => gull(t, surfPan + around() * 0.4, 0.4 + rand() * 0.6));
      due('parrots', lv.parrots, (t) => parrot(t, around(), 0.5 + rand() * 0.5));
      due('cicadas', lv.cicadas, (t) => oneShot(B.cicada, t, around() * 0.8, 0.05 + rand() * 0.04, 0.9 + rand() * 0.2, 0.3));
      due('frogs', lv.frogs, (t) => { const p = around(), r = 0.8 + rand() * 0.5, n = 1 + Math.floor(rand() * 3); for (let i = 0; i < n; i++) oneShot(B.frog, t + i * 0.55, p, 0.06 + rand() * 0.04, r); });
      due('owls', lv.owls, (t) => owl(t, around()));
      due('lava', lv.lava * 2.5, (t) => { const d = creatureOut(around() * 0.6, 0.12 * lv.lava, 0.3); bubble(t, filter('lowpass', 400, 0.7, d), 70 + rand() * 60, 140 + rand() * 120, 0.12 + rand() * 0.1, 0.8); });
      due('springs', lv.springs * 6, (t) => bubble(t, creatureOut(around() * 0.4, 0.03 * lv.springs, 0.2), 500 + rand() * 600, 1100 + rand() * 900, 0.03 + rand() * 0.03, 0.8));
    },
  };
}
