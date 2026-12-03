// Touch + keyboard input: floating joystick (left part), drag-look (right part), keys and mouse for desktop.
// Touch uses Touch Events with preventDefault so iOS never turns two fingers into a zoom gesture
// (which would cancel the joystick). toGame maps screen coordinates to the (possibly rotated) game.

export function createInput(el, joyBase, joyKnob, toGame = (x, y) => ({ x, y }), gameSize = () => ({ w: window.innerWidth, h: window.innerHeight })) {
  const st = { move: { x: 0, y: 0 }, run: false, jumpQueued: false, lookDx: 0, lookDy: 0, lastTouch: 0 };
  const R = 60;
  let joyId = null, joyX = 0, joyY = 0;
  let lookId = null, lookX = 0, lookY = 0;
  const keys = new Set();

  const showJoy = (x, y) => { joyBase.style.transform = `translate(${x - 70}px, ${y - 70}px)`; joyBase.classList.add('on'); };
  const setKnob = (dx, dy) => { joyKnob.style.transform = `translate(${dx}px, ${dy}px)`; };
  const resetJoy = () => { joyId = null; st.move.x = 0; st.move.y = 0; st.run = false; joyBase.classList.remove('on'); };

  function down(id, cx, cy, mouse) {
    st.lastTouch = performance.now();
    const p = toGame(cx, cy);
    const left = p.x < gameSize().w * 0.45;
    if (!mouse && left && joyId === null) {
      joyId = id; joyX = p.x; joyY = p.y;
      showJoy(joyX, joyY); setKnob(0, 0);
    } else if (lookId === null && (!left || mouse || joyId !== null)) {
      lookId = id; lookX = p.x; lookY = p.y;
    }
  }
  function move(id, cx, cy) {
    const p = toGame(cx, cy);
    if (id === joyId) {
      let dx = p.x - joyX, dy = p.y - joyY;
      const l = Math.hypot(dx, dy);
      if (l > R) { dx = (dx / l) * R; dy = (dy / l) * R; }
      setKnob(dx, dy);
      st.move.x = dx / R; st.move.y = -dy / R;
      st.run = l > R * 0.85;
    } else if (id === lookId) {
      st.lookDx += p.x - lookX; st.lookDy += p.y - lookY;
      lookX = p.x; lookY = p.y;
    }
  }
  function up(id) {
    if (id === joyId) resetJoy();
    if (id === lookId) lookId = null;
  }

  const opts = { passive: false };
  el.addEventListener('touchstart', (e) => {
    e.preventDefault();
    for (const t of e.changedTouches) down('t' + t.identifier, t.clientX, t.clientY, false);
  }, opts);
  el.addEventListener('touchmove', (e) => {
    e.preventDefault();
    for (const t of e.changedTouches) move('t' + t.identifier, t.clientX, t.clientY);
  }, opts);
  const tend = (e) => {
    e.preventDefault();
    for (const t of e.changedTouches) up('t' + t.identifier);
    // If the system dropped every touch, make sure nothing stays stuck.
    if (e.touches.length === 0) { if (joyId !== null) resetJoy(); lookId = null; }
  };
  el.addEventListener('touchend', tend, opts);
  el.addEventListener('touchcancel', tend, opts);

  // Mouse (desktop testing): drag anywhere to look.
  el.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') { down('m', e.clientX, e.clientY, true); try { el.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ } } });
  el.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') move('m', e.clientX, e.clientY); });
  el.addEventListener('pointerup', (e) => { if (e.pointerType === 'mouse') up('m'); });

  window.addEventListener('keydown', (e) => { keys.add(e.code); if (e.code === 'Space') st.jumpQueued = true; });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('blur', () => { keys.clear(); resetJoy(); lookId = null; });
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('gesturechange', (e) => e.preventDefault());
  document.addEventListener('dblclick', (e) => e.preventDefault());

  return {
    get move() {
      if (joyId !== null) return st.move;
      const kx = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('KeyQ') || keys.has('ArrowLeft') ? 1 : 0);
      const ky = (keys.has('KeyW') || keys.has('KeyZ') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
      const l = Math.hypot(kx, ky) || 1;
      return { x: kx / l, y: ky / l };
    },
    get run() { return joyId !== null ? st.run : keys.has('ShiftLeft') || keys.has('ShiftRight'); },
    jump() { st.jumpQueued = true; },
    consumeJump() { const j = st.jumpQueued; st.jumpQueued = false; return j; },
    consumeLook() { const d = { dx: st.lookDx, dy: st.lookDy }; st.lookDx = 0; st.lookDy = 0; return d; },
    get lastTouch() { return st.lastTouch; },
  };
}
