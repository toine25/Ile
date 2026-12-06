// Small HUD pieces: the "Nouvelle découverte" toasts and the carnet button.

/** Toasts at the top of the screen, one after another. onTap(id) is called when one is touched. */
export function createToasts(root, onTap) {
  const box = document.createElement('div');
  box.id = 'toasts';
  root.appendChild(box);
  const queue = [];
  let busy = false;
  function next() {
    if (busy || !queue.length) return;
    busy = true;
    const e = queue.shift();
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span class="ti"></span><span class="tt"><span class="tm"></span> <b></b></span>`;
    el.querySelector('.ti').textContent = e.icon;
    el.querySelector('.tm').textContent = e.msg !== undefined ? e.msg : 'Nouvelle découverte :';
    el.querySelector('b').textContent = e.name;
    const tap = (ev) => { ev.preventDefault(); ev.stopPropagation(); if (e.id && onTap) onTap(e.id); };
    el.addEventListener('touchstart', tap, { passive: false });
    el.addEventListener('mousedown', tap);
    box.appendChild(el);
    requestAnimationFrame(() => el.classList.add('on'));
    setTimeout(() => {
      el.classList.remove('on');
      setTimeout(() => { el.remove(); busy = false; next(); }, 450);
    }, e.msg !== undefined ? 2600 : 3200);
  }
  return {
    push(entry) {
      // The same short message twice in a row is said once.
      if (entry.msg !== undefined && queue.some((q) => q.msg === entry.msg && q.name === entry.name)) return;
      queue.push(entry); next();
    },
    get pending() { return queue.length + (busy ? 1 : 0); },
  };
}

/** The round carnet button (top left), with a dot while there are unread discoveries. */
export function createBookButton(root, onTap) {
  const b = document.createElement('div');
  b.className = 'btn fade';
  b.id = 'bBook';
  b.setAttribute('aria-label', 'Carnet');
  b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 5.5C6.5 4 9.5 4 12 6c2.5-2 5.5-2 8-.5V19c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5z"/><path d="M12 6v13.5"/></svg><i class="dot"></i>';
  const tap = (e) => { e.preventDefault(); e.stopPropagation(); onTap(); };
  b.addEventListener('touchstart', tap, { passive: false });
  b.addEventListener('mousedown', tap);
  root.appendChild(b);
  return { setUnread(on) { b.classList.toggle('unread', !!on); } };
}

/** The sound switch (under the carnet): a speaker, crossed out when the island is silent. */
export function createSoundButton(root, on, onToggle) {
  const b = document.createElement('div');
  b.className = 'btn fade';
  b.id = 'bSound';
  const draw = () => {
    b.setAttribute('aria-label', on ? 'Couper le son' : 'Remettre le son');
    b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/>' +
      (on ? '<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>' : '<path d="M16 9.5l5 5M21 9.5l-5 5"/>') + '</svg>';
  };
  draw();
  const tap = (e) => { e.preventDefault(); e.stopPropagation(); on = !on; draw(); onToggle(on); };
  b.addEventListener('touchstart', tap, { passive: false });
  b.addEventListener('mousedown', tap);
  root.appendChild(b);
  return { set(v) { on = v; draw(); } };
}

/**
 * A note about a graphics problem on this device, with its technical detail in small print, so a
 * screenshot tells what went wrong. Touch it to close; it goes by itself after 40 s.
 */
export function createGpuNote(root) {
  const el = document.createElement('div');
  el.id = 'gpuNote';
  el.innerHTML = '<span class="gm"></span><span class="gd"></span>';
  root.appendChild(el);
  let timer = 0;
  const hide = () => el.classList.remove('on');
  el.addEventListener('pointerdown', (e) => { e.stopPropagation(); hide(); });
  return {
    /** step: the shadow mode the game falls back to ('manual', 'off'), or null if none is left. */
    show(problem, step) {
      el.querySelector('.gm').textContent = {
        manual: 'Souci d’affichage sur cet appareil : ombres du soleil passées en mode compatible.',
        off: 'Souci d’affichage sur cet appareil : ombres du soleil coupées pour que l’île s’affiche.',
      }[step] || 'Le souci d’affichage continue sur cet appareil :';
      el.querySelector('.gd').textContent = problem.detail || problem.kind;
      el.classList.add('on');
      clearTimeout(timer);
      timer = setTimeout(hide, 40000);
    },
    get text() { return el.textContent; },
  };
}
