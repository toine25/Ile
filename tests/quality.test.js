import { describe, it, expect } from 'vitest';
import { createQualityMonitor } from '../src/game/quality.js';

const run = (mon, fps, seconds) => { for (let t = 0; t < seconds; t += 1 / fps) mon.sample(1 / fps); };

describe('quality monitor', () => {
  it('steps down one level after sustained low fps, then again', () => {
    const changes = [];
    const mon = createQualityMonitor('haut', (l) => changes.push(l));
    run(mon, 25, 5);
    expect(changes).toEqual(['moyen']);
    run(mon, 25, 5);
    expect(changes).toEqual(['moyen', 'bas']);
    run(mon, 25, 10);
    expect(changes).toEqual(['moyen', 'bas']);
    expect(mon.level).toBe('bas');
  });

  it('never changes at 60 fps', () => {
    const changes = [];
    const mon = createQualityMonitor('moyen', (l) => changes.push(l));
    run(mon, 60, 30);
    expect(changes).toEqual([]);
  });

  it('ignores long pauses (tab hidden, phone locked)', () => {
    const changes = [];
    const mon = createQualityMonitor('moyen', (l) => changes.push(l));
    for (let i = 0; i < 20; i++) mon.sample(2.0);
    run(mon, 60, 2);
    expect(changes).toEqual([]);
  });
});
