// Watches the frame rate and steps quality down (never up on its own) when it stays low.
import { QUALITY_ORDER } from '../config.js';

const WINDOW = 4;      // seconds averaged
const WARMUP = 0.5;    // ignored after a change (shader compiles, buffer uploads)
const MIN_FPS = 32;   // beauty first (user, 6 Dec: « tout au maximum »): only a choppy picture steps down

export function createQualityMonitor(level, onChange) {
  let time = 0, frames = 0, warm = WARMUP;
  const mon = {
    level,
    reset() { time = 0; frames = 0; warm = WARMUP; },
    sample(dt) {
      if (dt > 0.5) { mon.reset(); return; } // a pause, not slowness
      if (warm > 0) { warm -= dt; return; }
      time += dt; frames++;
      if (time < WINDOW) return;
      const fps = frames / time;
      mon.reset();
      const i = QUALITY_ORDER.indexOf(mon.level);
      if (fps < MIN_FPS && i > 0) {
        mon.level = QUALITY_ORDER[i - 1];
        onChange(mon.level);
      }
    },
  };
  return mon;
}
