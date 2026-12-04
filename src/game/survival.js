// Gentle survival: three gauges (hunger, thirst, energy, each 1 full … 0 empty) that go down slowly
// (thirst in about a day of play, hunger in two). Empty gauges slow the explorer down; after a while
// with one empty they faint and wake up safe at their last shelter, losing nothing.
// In « mode balade » nothing goes down at all. Pure: main.js feeds it the explorer's activity.
import { ITEMS } from './items.js';
import { DAY_LENGTH } from '../config.js';

export const NEEDS = ['faim', 'soif', 'energie'];
/** Loss per second of play while awake and walking calmly. */
export const RATES = { soif: 1 / DAY_LENGTH, faim: 1 / (2 * DAY_LENGTH), energie: 1 / (1.5 * DAY_LENGTH) };
export const LOW = 0.2;
export const FAINT_AFTER = 40; // seconds with an empty gauge before the explorer faints

const clamp01 = (v) => Math.min(1, Math.max(0, v));

export function createSurvival(saved = {}) {
  const s = { faim: 1, soif: 1, energie: 1, zeroT: 0, enabled: true };
  for (const k of NEEDS) if (Number.isFinite(saved[k])) s[k] = clamp01(saved[k]);
  if (saved.enabled === false) s.enabled = false;
  return {
    get faim() { return s.faim; },
    get soif() { return s.soif; },
    get energie() { return s.energie; },
    get enabled() { return s.enabled; },
    set enabled(v) { s.enabled = !!v; s.zeroT = 0; },
    /** The lowest gauge. */
    get lowest() { return Math.min(s.faim, s.soif, s.energie); },
    /** Seconds spent with an empty gauge (the faint comes at FAINT_AFTER). */
    get emptyFor() { return s.zeroT; },
    /**
     * Advance by dt seconds. a: {running, swimming, resting (by a fire), sitting}.
     * Returns 'faint' when the explorer faints, otherwise null.
     */
    step(dt, a = {}) {
      if (!s.enabled) return null;
      const effort = a.running ? 1.6 : a.swimming ? 1.4 : 1;
      s.soif = clamp01(s.soif - RATES.soif * dt * (a.running ? 1.4 : 1));
      s.faim = clamp01(s.faim - RATES.faim * dt * (a.running ? 1.25 : 1));
      if (a.resting) s.energie = clamp01(s.energie + dt / 90);
      else if (a.sitting) s.energie = clamp01(s.energie + dt / 200);
      else s.energie = clamp01(s.energie - RATES.energie * dt * effort);
      if (s.faim <= 0 || s.soif <= 0 || s.energie <= 0) s.zeroT += dt;
      else s.zeroT = Math.max(0, s.zeroT - dt * 2);
      if (s.zeroT >= FAINT_AFTER) { s.zeroT = 0; return 'faint'; }
      return null;
    },
    /** Walking speed factor: a little slower when a gauge is low, much slower when one is empty. */
    speedMul() {
      if (!s.enabled) return 1;
      const m = Math.min(s.faim, s.soif, s.energie);
      return m <= 0 ? 0.62 : m < LOW ? 0.88 : 1;
    },
    canRun() { return !s.enabled || (s.energie > 0.05 && s.faim > 0 && s.soif > 0); },
    /** Eat one food item; false if it is not food. */
    eat(id) {
      const f = ITEMS[id] && ITEMS[id].food;
      if (!f) return false;
      s.faim = clamp01(s.faim + f.faim);
      s.soif = clamp01(s.soif + f.soif);
      return true;
    },
    drink(amount) { s.soif = clamp01(s.soif + amount); },
    /** Set one gauge directly (tests, the menu). */
    set(k, v) { if (NEEDS.includes(k) && Number.isFinite(v)) s[k] = clamp01(v); },
    /** A night's sleep: rested, a little hungry and thirsty. */
    sleep() {
      s.energie = 1;
      s.faim = clamp01(Math.max(0.1, s.faim - 0.12));
      s.soif = clamp01(Math.max(0.1, s.soif - 0.15));
      s.zeroT = 0;
    },
    /** Waking up after fainting: back on their feet with nothing lost. */
    wake() {
      s.faim = Math.max(s.faim, 0.45);
      s.soif = Math.max(s.soif, 0.45);
      s.energie = Math.max(s.energie, 0.6);
      s.zeroT = 0;
    },
    toJSON() { return { faim: s.faim, soif: s.soif, energie: s.energie, enabled: s.enabled }; },
  };
}
