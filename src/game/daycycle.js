import { DAY_LENGTH } from '../config.js';

/** Time of day: 0 = minuit, 0.25 = 6 h, 0.5 = midi, 0.75 = 18 h. */
export function createDayCycle(start = 0.3) {
  return {
    tod: start,
    speed: 1, // 1 = one day per DAY_LENGTH seconds, 0 = paused
    update(dt) {
      if (!this.speed) return;
      this.tod = (this.tod + (dt * this.speed) / DAY_LENGTH) % 1;
      if (this.tod < 0) this.tod += 1;
    },
  };
}
