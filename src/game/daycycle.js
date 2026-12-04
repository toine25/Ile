import { DAY_LENGTH } from '../config.js';

/**
 * Time of day: 0 = minuit, 0.25 = 6 h, 0.5 = midi, 0.75 = 18 h. n counts the days gone by, so
 * now() = n + tod is a clock in days (trees regrow, fruit comes back, the garden ripens).
 */
export function createDayCycle(start = 0.3, day = 0) {
  return {
    tod: start,
    n: day,
    speed: 1, // 1 = one day per DAY_LENGTH seconds, 0 = paused
    now() { return this.n + this.tod; },
    update(dt) {
      if (!this.speed) return;
      let t = this.tod + (dt * this.speed) / DAY_LENGTH;
      while (t >= 1) { t -= 1; this.n++; }
      while (t < 0) { t += 1; this.n = Math.max(0, this.n - 1); }
      this.tod = t;
    },
    /** Sleep until the morning: tod jumps to `to`, the next day when that is already past. */
    skipTo(to) {
      if (to <= this.tod) this.n++;
      this.tod = to;
    },
  };
}
