// Touch + keyboard input: floating joystick (left half), drag-look (right half), keys for desktop.

export function createInput(el, joyBase, joyKnob) {
  const st = {
    move: { x: 0, y: 0 },
    run: false,
    jumpQueued: false,
    lookDx: 0,
    lookDy: 0,
    lastTouch: 0,
  };
  const R = 60;
  let joyId = null, joyX = 0, joyY = 0;
  let lookId = null, lookX = 0, lookY = 0;
  const keys = new Set();

  function showJoy(x, y) {
    joyBase.style.transform = `translate(${x - 70}px, ${y - 70}px)`;
    joyBase.classList.add('on');
  }
  function setKnob(dx, dy) {
    joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  }

  el.addEventListener('pointerdown', (e) => {
    st.lastTouch = performance.now();
    const left = e.clientX < window.innerWidth * 0.5;
    if (e.pointerType !== 'mouse' && left && joyId === null) {
      joyId = e.pointerId; joyX = e.clientX; joyY = e.clientY;
      showJoy(joyX, joyY); setKnob(0, 0);
    } else if (lookId === null) {
      lookId = e.pointerId; lookX = e.clientX; lookY = e.clientY;
    }
    try { el.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    e.preventDefault();
  });
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId === joyId) {
      let dx = e.clientX - joyX, dy = e.clientY - joyY;
      const l = Math.hypot(dx, dy);
      if (l > R) { dx = (dx / l) * R; dy = (dy / l) * R; }
      setKnob(dx, dy);
      st.move.x = dx / R; st.move.y = -dy / R;
      st.run = l > R * 0.85;
    } else if (e.pointerId === lookId) {
      st.lookDx += e.clientX - lookX; st.lookDy += e.clientY - lookY;
      lookX = e.clientX; lookY = e.clientY;
    }
    e.preventDefault();
  });
  const end = (e) => {
    if (e.pointerId === joyId) {
      joyId = null; st.move.x = 0; st.move.y = 0; st.run = false;
      joyBase.classList.remove('on');
    }
    if (e.pointerId === lookId) lookId = null;
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('lostpointercapture', end);

  window.addEventListener('keydown', (e) => {
    keys.add(e.code);
    if (e.code === 'Space') st.jumpQueued = true;
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('blur', () => keys.clear());
  // iOS: block pinch-zoom and double-tap zoom gestures.
  document.addEventListener('gesturestart', (e) => e.preventDefault());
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
