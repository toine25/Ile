// The island's music, composed while you play: an original, slow and airy piece for felt piano,
// pads and a few bells. Pure logic (no Web Audio) so it can be tested: the composer returns note
// events that the synth plays.
//
// One pitch set (D major / B minor without G, so no note ever clashes): by day the chords lean on
// D, G and A in a higher register; at night on B minor and E minor, lower, slower and sparser.
// A piece lasts about a minute and a half, then the music rests and leaves the island to be heard.

export const SCALE = [1, 2, 4, 6, 9, 11]; // C# D E F# A B (pitch classes)

/** Chords: root pitch class and the tones a pad or an arpeggio may use. */
export const CHORDS = {
  Dmaj9: { root: 2, tones: [2, 6, 9, 1, 4] },
  Gmaj9s11: { root: 7, tones: [7, 11, 2, 6, 1] },
  Bm11: { root: 11, tones: [11, 2, 6, 9, 4] },
  Asus: { root: 9, tones: [9, 11, 4, 6, 1] },
  Em9: { root: 4, tones: [4, 7, 11, 2, 6] },
  Fsm7: { root: 6, tones: [6, 9, 1, 4, 11] },
};
const DAY_MOVES = {
  Dmaj9: [['Gmaj9s11', 3.5], ['Bm11', 2.5], ['Asus', 2], ['Em9', 2]],
  Gmaj9s11: [['Dmaj9', 4], ['Em9', 2], ['Bm11', 2], ['Asus', 2]],
  Bm11: [['Gmaj9s11', 4], ['Em9', 3], ['Dmaj9', 3]],
  Asus: [['Dmaj9', 5], ['Bm11', 3], ['Gmaj9s11', 2]],
  Em9: [['Asus', 4], ['Gmaj9s11', 3], ['Dmaj9', 3]],
  Fsm7: [['Gmaj9s11', 5], ['Bm11', 5]],
};
const NIGHT_MOVES = {
  Bm11: [['Em9', 3.5], ['Gmaj9s11', 3.5], ['Fsm7', 2], ['Asus', 1]],
  Em9: [['Bm11', 4], ['Fsm7', 2.5], ['Gmaj9s11', 2.5]],
  Gmaj9s11: [['Bm11', 4], ['Em9', 3], ['Dmaj9', 1.5]],
  Fsm7: [['Bm11', 5], ['Gmaj9s11', 3]],
  Dmaj9: [['Bm11', 4], ['Em9', 3], ['Gmaj9s11', 3]],
  Asus: [['Bm11', 5], ['Em9', 3]],
};

export function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
function pick(rand, list) {
  let total = 0;
  for (const [, w] of list) total += w;
  let r = rand() * total;
  for (const [v, w] of list) { if ((r -= w) <= 0) return v; }
  return list[list.length - 1][0];
}
const pc = (m) => ((m % 12) + 12) % 12;
/** The nearest MIDI note at or above lo whose pitch class is p. */
const noteAbove = (p, lo) => lo + ((p - pc(lo)) + 12) % 12;
/** Scale notes between lo and hi (inclusive). */
export function scaleNotes(lo, hi) {
  const out = [];
  for (let m = lo; m <= hi; m++) if (SCALE.includes(pc(m))) out.push(m);
  return out;
}

/**
 * createComposer(seed) → {next(now, horizon, mood), motif(t), state}
 * next returns the note events starting in [scheduled, now + horizon): {t, kind, midi, vel, dur}
 * with kind 'piano' | 'pad' (midi is an array of notes) | 'bell' | 'bass' | 'harp' | 'drone'.
 * mood: {night 0..1, water 0|1, volcano 0..1}.
 */
export function createComposer(seed = 1) {
  const rand = rng(seed);
  const S = {
    playing: false, nextPiece: 5, pieceEnd: 0, cursor: 0, beat: 0.9,
    chord: 'Dmaj9', chordBeats: 8, beatInChord: 0, step: 0,
    melody: 74, phrase: 0, rest: 0, lastNight: 0, pieces: 0,
  };
  const out = [];

  function startPiece(now, mood) {
    S.playing = true;
    S.pieces++;
    const night = mood.night > 0.5;
    S.beat = 60 / (night ? 52 + rand() * 6 : 62 + rand() * 8);
    S.pieceEnd = now + (70 + rand() * 40) * (night ? 0.85 : 1);
    S.cursor = Math.max(S.cursor, now);
    S.chord = night ? (rand() < 0.6 ? 'Bm11' : 'Em9') : (rand() < 0.55 ? 'Dmaj9' : 'Gmaj9s11');
    S.beatInChord = 0;
    S.step = 0;
    S.chordBeats = rand() < 0.5 ? 8 : 12;
    S.melody = night ? 69 : 74;
    S.phrase = 0;
    S.rest = 2 + Math.floor(rand() * 3); // half-beats of silence before the first note
  }

  function chordEvents(t, mood) {
    const c = CHORDS[S.chord];
    const night = mood.night;
    const base = night > 0.5 ? 45 : 50;
    // Pad: root low, the other tones spread over the octave above middle C.
    const pad = [noteAbove(c.root, base - 10)];
    const upper = c.tones.slice(1, 4 + (rand() < 0.5 ? 1 : 0));
    for (const p of upper) pad.push(noteAbove(p, 55 + (night > 0.5 ? -3 : 0)));
    const len = S.chordBeats * S.beat;
    out.push({ t, kind: 'pad', midi: pad, vel: 0.5 - 0.15 * night, dur: len + 2.5 });
    // Left hand: a low root, then sometimes a fifth or a tenth.
    if (rand() < 0.8) out.push({ t: t + 0.02, kind: 'bass', midi: noteAbove(c.root, 38), vel: 0.42, dur: len * 0.9 });
    if (rand() < 0.45) out.push({ t: t + S.beat * 2, kind: 'piano', midi: noteAbove(c.tones[2], 50), vel: 0.22, dur: S.beat * 4 });
    if (mood.volcano > 0.3) out.push({ t, kind: 'drone', midi: [noteAbove(c.root, 26), noteAbove(c.root, 26) + 7], vel: 0.5 * mood.volcano, dur: len + 3 });
  }

  function melodyStep(t, mood, half) {
    const c = CHORDS[S.chord];
    const night = mood.night > 0.5;
    const lo = night ? 60 : 64, hi = night ? 79 : 88;
    // Water: a slow harp arpeggio over the chord, under the melody.
    if (mood.water > 0.5 && half % 2 === 0 && rand() < 0.75) {
      const tones = c.tones.map((p) => noteAbove(p, 57)).sort((a, b) => a - b);
      out.push({ t, kind: 'harp', midi: tones[(S.step / 2) % tones.length | 0], vel: 0.2, dur: S.beat * 2 });
    }
    if (S.rest > 0) { S.rest--; return; }
    // Phrases of a few notes separated by breaths; denser in daylight, sparse at night.
    const density = (night ? 0.3 : 0.46) * (1 - 0.4 * mood.volcano);
    const strong = half % 2 === 0;
    if (rand() > density * (strong ? 1.25 : 0.6)) return;
    const notes = scaleNotes(lo, hi);
    let i = notes.indexOf(S.melody);
    if (i < 0) i = notes.findIndex((m) => m >= S.melody);
    if (i < 0) i = notes.length - 1;
    // Mostly steps, sometimes a leap; lean back toward the middle of the range.
    const mid = (lo + hi) / 2;
    const r = rand();
    let move = r < 0.35 ? 1 : r < 0.7 ? -1 : r < 0.82 ? 2 : r < 0.94 ? -2 : (rand() < 0.5 ? 4 : -3);
    if (S.melody > mid + 6 && move > 0 && rand() < 0.6) move = -move;
    if (S.melody < mid - 6 && move < 0 && rand() < 0.6) move = -move;
    i = Math.max(0, Math.min(notes.length - 1, i + move));
    let m = notes[i];
    // On strong beats prefer a chord tone.
    if (strong && !c.tones.includes(pc(m))) {
      const up = notes[Math.min(notes.length - 1, i + 1)], dn = notes[Math.max(0, i - 1)];
      m = c.tones.includes(pc(up)) ? up : c.tones.includes(pc(dn)) ? dn : m;
    }
    S.melody = m;
    const vel = (night ? 0.26 : 0.34) + rand() * 0.16 + (strong ? 0.05 : 0);
    const dur = S.beat * (strong ? 2 + Math.floor(rand() * 3) : 1.5);
    out.push({ t, kind: 'piano', midi: m, vel, dur });
    // A soft echo an octave up now and then: the "sparkle".
    if (m + 12 <= 93 && rand() < (night ? 0.12 : 0.08)) out.push({ t: t + S.beat * 1.5, kind: night ? 'bell' : 'piano', midi: m + 12, vel: vel * 0.45, dur: S.beat * 2 });
    S.phrase++;
    if (S.phrase >= 3 + Math.floor(rand() * 5)) { S.phrase = 0; S.rest = 3 + Math.floor(rand() * 6); }
  }

  return {
    state: S,
    /** Events for [cursor, now + horizon). */
    next(now, horizon, mood) {
      out.length = 0;
      const end = now + horizon;
      if (!S.playing) {
        S.cursor = Math.max(S.cursor, now);
        if (now >= S.nextPiece) startPiece(now, mood);
        else return out;
      }
      while (S.cursor < end) {
        const t = S.cursor;
        if (t >= S.pieceEnd && S.beatInChord === 0 && S.step % 2 === 0) {
          // The piece ends on a chord change: rest, then the island alone for a while.
          S.playing = false;
          S.nextPiece = t + 22 + rand() * 30;
          break;
        }
        if (S.step % 2 === 0 && S.beatInChord === 0) chordEvents(t, mood);
        melodyStep(t, mood, S.step);
        S.step++;
        S.cursor += S.beat / 2;
        if (S.step % 2 === 0) {
          S.beatInChord++;
          if (S.beatInChord >= S.chordBeats) {
            S.beatInChord = 0;
            const moves = mood.night > 0.5 ? NIGHT_MOVES : DAY_MOVES;
            S.chord = pick(rand, moves[S.chord] || moves[Object.keys(moves)[0]]);
            S.chordBeats = rand() < 0.6 ? 8 : 12;
          }
        }
      }
      return out;
    },
    /**
     * A discovery: a rising bell figure over the current chord; if the music was resting, a new
     * piece starts a few seconds later.
     */
    motif(t, mood = { night: 0 }) {
      const c = CHORDS[S.chord];
      const base = mood.night > 0.5 ? 69 : 74;
      const tones = [...new Set(c.tones.map((p) => noteAbove(p, base)))].sort((a, b) => a - b);
      const ev = [];
      const seq = [tones[0], tones[1], tones[2], tones[Math.min(3, tones.length - 1)] + (tones.length > 3 ? 0 : 12), tones[0] + 12];
      seq.forEach((m, i) => ev.push({ t: t + i * 0.32, kind: 'bell', midi: m, vel: 0.5 - i * 0.04, dur: 2.5 }));
      ev.push({ t, kind: 'pad', midi: [noteAbove(c.root, 45), ...tones.slice(0, 3)], vel: 0.45, dur: 6 });
      if (!S.playing) S.nextPiece = Math.min(S.nextPiece, t + 4);
      return ev;
    },
  };
}
