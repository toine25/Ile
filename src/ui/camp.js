// The survival and building HUD: the three gauges, the action button, the bag button and its
// panel (Sac · Fabriquer · Construire), the bar shown while placing a building, the little "+1"
// gains and the veil that falls while sleeping or fainting. Plain DOM; main.js wires it.
import { ITEMS, TOOLS, GOURD } from '../game/items.js';
import { BUILDINGS, BUILD_ORDER } from '../game/build.js';

const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
const tapOn = (e, f) => {
  const h = (ev) => { ev.preventDefault(); ev.stopPropagation(); f(ev); };
  e.addEventListener('touchstart', h, { passive: false });
  e.addEventListener('mousedown', h);
};
const pct = (v) => Math.round(v * 100);

/** Three round gauges (faim, soif, énergie) at the top left; tap them to open the bag. */
export function createNeeds(root, onTap) {
  const box = el('div', 'needs fade');
  box.id = 'needs';
  const defs = [['faim', '🍌', '#f0a43a', 'Faim'], ['soif', '💧', '#4fb4f0', 'Soif'], ['energie', '⚡', '#f2d14b', 'Énergie']];
  const rings = {};
  for (const [k, icon, color, name] of defs) {
    const r = el('div', 'need', `<span>${icon}</span>`);
    r.style.setProperty('--c', color);
    r.setAttribute('aria-label', name);
    box.appendChild(r);
    rings[k] = r;
  }
  tapOn(box, onTap);
  root.appendChild(box);
  const last = {};
  return {
    update(s) {
      box.classList.toggle('off', !s.enabled);
      if (!s.enabled) return;
      for (const [k] of defs) {
        const v = Math.round(s[k] * 100);
        if (last[k] === v) continue;
        last[k] = v;
        rings[k].style.setProperty('--v', `${v}%`);
        rings[k].classList.toggle('low', v < 20);
      }
    },
  };
}

/** The action button (left of the jump button) with its label. */
export function createActionButton(root, onPress) {
  const b = el('div', 'btn act', '<span class="ai"></span><b class="al"></b><i class="ap"></i>');
  b.id = 'bAct';
  tapOn(b, onPress);
  root.appendChild(b);
  const ai = b.querySelector('.ai'), al = b.querySelector('.al'), ap = b.querySelector('.ap');
  let key = '';
  return {
    /** a: {icon, label} or null; progress: 0–1 or null (a ring while working). */
    set(a, progress = null) {
      const k = a ? a.icon + a.label : '';
      if (k !== key) {
        key = k;
        b.classList.toggle('on', !!a);
        if (a) { ai.textContent = a.icon; al.textContent = a.label; }
      }
      ap.style.opacity = progress === null ? '0' : '1';
      if (progress !== null) ap.style.setProperty('--p', `${Math.round(progress * 100)}%`);
    },
  };
}

/**
 * The bar at the bottom: free hands, then the tools and weapons owned. Tap one to take it in hand,
 * tap it again to put it away. set(list, active, badges) redraws only when something changed.
 */
export function createHotbar(root, onPick) {
  const bar = el('div', 'fade');
  bar.id = 'hotbar';
  root.appendChild(bar);
  let key = '', slots = [], lastW = -1;
  const fit = (n) => {
    // Fit between the joystick's corner and the action button, at most 46 px a slot.
    const w = root.clientWidth || 700, room = w - 150 - 206, gap = 5;
    const s = Math.max(34, Math.min(46, Math.floor((room - gap * (n - 1)) / n)));
    bar.style.setProperty('--slot', `${s}px`);
  };
  return {
    /** list: [null | id], active: id or null, badges: {id: text}, off: {id: true} (greyed), hint: the slot that glows (undefined: none). */
    set(list, active, badges = {}, off = {}, hint = undefined) {
      const k = list.map((id) => `${id}:${badges[id] || ''}:${off[id] ? 1 : 0}`).join('|') + '#' + active + '#' + hint + '#' + (root.clientWidth || 0);
      if (k === key) return;
      const rebuild = list.length !== slots.length || list.some((id, i) => slots[i].id !== id);
      key = k;
      root.classList.toggle('hasbar', list.length > 1);
      if (rebuild) {
        bar.innerHTML = '';
        slots = list.map((id) => {
          const d = el('div', 'hslot', `<span class="hi">${id ? ITEMS[id].icon : '✋'}</span><i class="hb"></i>`);
          d.setAttribute('aria-label', id ? ITEMS[id].name : 'Mains libres');
          tapOn(d, () => onPick(id));
          bar.appendChild(d);
          return { id, d, b: d.querySelector('.hb') };
        });
      }
      if (rebuild || root.clientWidth !== lastW) { lastW = root.clientWidth; fit(list.length); }
      for (const sl of slots) {
        sl.d.classList.toggle('on', sl.id === active);
        sl.d.classList.toggle('off', !!off[sl.id]);
        sl.d.classList.toggle('hint', hint !== undefined && sl.id === hint && sl.id !== active);
        const t = badges[sl.id] || '';
        if (sl.b.textContent !== t) sl.b.textContent = t;
        sl.b.style.display = t ? '' : 'none';
      }
      bar.style.display = list.length > 1 ? '' : 'none';
    },
    /** A short glow on a slot (a new tool just made). */
    flash(id) { const sl = slots.find((x) => x.id === id); if (sl) { sl.d.classList.remove('new'); void sl.d.offsetWidth; sl.d.classList.add('new'); } },
  };
}

/** The hunting reticle over the animal in the aim: green when the shot is easy, orange, then red. */
export function createAim(root) {
  const a = el('div', '', '<i class="ar"></i><b class="ad"></b>');
  a.id = 'aim';
  root.appendChild(a);
  const d = a.querySelector('.ad');
  let shown = false, txt = '', tone = '';
  return {
    set(x, y, chance, label, locked) {
      if (!shown) { shown = true; a.classList.add('on'); }
      a.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      const t = chance >= 0.7 ? 'good' : chance >= 0.45 ? 'mid' : 'far';
      if (t !== tone) { a.classList.remove(tone || 'x'); a.classList.add(t); tone = t; }
      a.classList.toggle('lock', !!locked);
      if (label !== txt) { txt = label; d.textContent = label; }
    },
    hide() { if (shown) { shown = false; a.classList.remove('on'); } },
  };
}

/** The bag button (above the jump button). */
export function createBagButton(root, onTap) {
  const b = el('div', 'btn fade', '<span class="bgi">🎒</span><i class="dot"></i>');
  b.id = 'bBag';
  b.setAttribute('aria-label', 'Sac');
  tapOn(b, onTap);
  root.appendChild(b);
  return { setDot(on) { b.classList.toggle('unread', !!on); } };
}

/** Small "+1 Branche" lines rising above the action button. */
export function createGains(root) {
  const box = el('div');
  box.id = 'gains';
  root.appendChild(box);
  return {
    push(text, icon) {
      const g = el('div', 'gain');
      g.textContent = `${icon} ${text}`;
      box.appendChild(g);
      requestAnimationFrame(() => g.classList.add('on'));
      setTimeout(() => { g.classList.add('out'); setTimeout(() => g.remove(), 500); }, 1700);
      while (box.children.length > 4) box.firstChild.remove();
    },
  };
}

/** A soft black veil with a line of text (sleep, fainting). */
export function createVeil(root) {
  const v = el('div', '', '<div class="vi"></div><div class="vt"></div>');
  v.id = 'veil';
  root.appendChild(v);
  return {
    show(text, icon) { v.querySelector('.vt').textContent = text; v.querySelector('.vi').textContent = icon || ''; v.classList.add('on'); },
    hide() { v.classList.remove('on'); },
    get on() { return v.classList.contains('on'); },
  };
}

/** The bar shown while choosing where a building goes. */
export function createBuildBar(root, { onTurn, onOk, onCancel }) {
  const bar = el('div', '', `<div class="bbinfo"><b></b><span></span></div>
    <div class="bbbtns"><div class="bbb turn">⟲<small>Tourner</small></div><div class="bbb ok">✔<small>Construire ici</small></div><div class="bbb no">✖<small>Annuler</small></div></div>`);
  bar.id = 'buildBar';
  tapOn(bar.querySelector('.turn'), onTurn);
  tapOn(bar.querySelector('.ok'), onOk);
  tapOn(bar.querySelector('.no'), onCancel);
  root.appendChild(bar);
  const name = bar.querySelector('.bbinfo b'), why = bar.querySelector('.bbinfo span'), ok = bar.querySelector('.ok');
  return {
    show(type) { name.textContent = `${BUILDINGS[type].icon} ${BUILDINGS[type].name}`; bar.classList.add('on'); },
    hide() { bar.classList.remove('on'); },
    set(check) {
      const good = !!(check && check.ok);
      ok.classList.toggle('dis', !good);
      why.textContent = good ? 'Avance ou tourne pour choisir la place' : (check && check.reason) || '';
      why.classList.toggle('bad', !good);
    },
  };
}

/**
 * The bag panel. api: {inv, surv, play, structures, onClose(), onBalade(on), onBuild(type)}.
 * Tabs: the bag's contents (eat, drink), the workshop (tools) and the buildings.
 */
export function createBag(root, api) {
  const wrap = el('div');
  wrap.id = 'bag';
  wrap.innerHTML = `<div class="bcard">
    <div class="bhead"><div class="btabs"></div><div class="bday"></div><div class="bbal"><span>Mode balade</span><i class="sw"></i></div><div class="jclose" aria-label="Fermer">✕</div></div>
    <div class="bbody"><div class="bgrid"></div><div class="bdetail"></div></div></div>`;
  root.appendChild(wrap);
  const tabs = wrap.querySelector('.btabs'), grid = wrap.querySelector('.bgrid'), detail = wrap.querySelector('.bdetail');
  const bal = wrap.querySelector('.bbal');
  const TABS = [['sac', '🎒 Sac'], ['fabriquer', '🔧 Fabriquer'], ['construire', '🏗️ Construire']];
  let tab = 'sac', sel = null, open = false;
  for (const [id, label] of TABS) {
    const t = el('div', 'jtab', label);
    t.dataset.tab = id;
    tapOn(t, () => { tab = id; sel = null; draw(); });
    tabs.appendChild(t);
  }
  tapOn(wrap.querySelector('.jclose'), () => api.onClose());
  tapOn(wrap, (e) => { if (e.target === wrap) api.onClose(); });
  tapOn(bal, () => { api.onBalade(!api.surv.enabled); draw(); });
  // Let the grid scroll with a finger.
  grid.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });

  const chips = (cost) => Object.entries(cost).map(([id, k]) => {
    const have = api.inv.count(id);
    return have >= k ? `<span class="chip ok">${ITEMS[id].icon} ${k} ✓</span>` : `<span class="chip no">${ITEMS[id].icon} ${have}/${k}</span>`;
  }).join('');
  function tile(id, icon, name, badge, cls = '') {
    const t = el('div', `btile ${cls}${sel === id ? ' on' : ''}`, `<span class="bi">${icon}</span><span class="bn">${name}</span>${badge ? `<span class="bc">${badge}</span>` : ''}`);
    tapOn(t, () => { sel = id; draw(); });
    grid.appendChild(t);
  }
  function button(label, enabled, f) {
    const b = el('div', `bgo${enabled ? '' : ' dis'}`, label);
    if (enabled) tapOn(b, f);
    detail.appendChild(b);
  }
  function foodLine(f) {
    const parts = [];
    if (f.faim) parts.push(`🍌 +${pct(f.faim)}`);
    if (f.soif) parts.push(`💧 +${pct(f.soif)}`);
    return parts.join(' · ');
  }

  function drawSac() {
    const list = api.inv.list();
    if (!list.length) {
      grid.innerHTML = '<div class="bempty">Ton sac est vide.<br>Approche-toi d’une branche, d’une pierre ou de fibres au sol et touche ✋ pour les ramasser.</div>';
      detail.innerHTML = '<div class="bbig">🎒</div><h3>Le sac</h3><p class="btext">Tout ce que tu ramasses arrive ici. Avec, tu fabriques des outils puis tu construis ton village.</p>';
      return;
    }
    if (!sel || !api.inv.count(sel)) sel = list[0][0];
    for (const [id, n] of list) tile(id, ITEMS[id].icon, ITEMS[id].name, id === 'gourde' ? `${api.play.gourd}/${GOURD.sips}` : ITEMS[id].kind === 'tool' ? '' : n);
    const it = ITEMS[sel];
    detail.innerHTML = `<div class="bbig">${it.icon}</div><h3>${it.name}</h3>`;
    const p = el('p', 'btext');
    if (it.kind === 'food') p.textContent = `Se mange : ${foodLine(it.food)}${it.raw ? '. Bien meilleur grillé au feu de camp !' : ''}`;
    else if (it.kind === 'tool' || it.kind === 'ammo') p.textContent = TOOLS[sel].text;
    else p.textContent = 'Sert à fabriquer des outils et à construire.';
    detail.appendChild(p);
    if (it.kind === 'food') button('Manger', true, () => { if (api.play.eat(sel)) api.onClose(); });
    if (sel === 'gourde') button(`Boire une gorgée (${api.play.gourd}/${GOURD.sips})`, api.play.gourd > 0, () => { if (api.play.sip()) api.onClose(); });
  }
  function drawCraft() {
    const ids = Object.keys(TOOLS);
    if (!sel || !TOOLS[sel]) sel = ids.find((id) => !TOOLS[id].gives && !api.play.craftLock(id)) || ids[0];
    for (const id of ids) {
      const t = TOOLS[id], n = api.inv.count(id), why = api.play.craftLock(id);
      const owned = !t.gives && n > 0, can = !why;
      const badge = t.gives ? (n ? `${n}` : can ? '✦' : '') : owned ? '✓' : can ? '✦' : '';
      tile(id, ITEMS[id].icon, ITEMS[id].name, badge, owned ? 'owned' : can ? 'can' : 'locked');
    }
    const t = TOOLS[sel], why = api.play.craftLock(sel), owned = !t.gives && api.inv.count(sel) > 0;
    const need = t.needs ? `<span class="chip ${api.inv.count(t.needs) ? 'ok' : 'no'}">${ITEMS[t.needs].icon} outil</span>` : '';
    detail.innerHTML = `<div class="bbig">${ITEMS[sel].icon}</div><h3>${ITEMS[sel].name}</h3><p class="btext">${t.text}</p><div class="chips">${chips(t.cost)}${need}</div>`;
    if (why && !owned && why.startsWith('Il faut')) detail.appendChild(el('p', 'bwhy', why));
    button(owned ? 'Déjà dans ton sac' : t.gives ? `Fabriquer ×${t.gives}` : 'Fabriquer', !why, () => { if (api.play.craft(sel)) api.onClose(); });
  }
  function drawBuild() {
    if (!sel || !BUILDINGS[sel]) sel = BUILD_ORDER.find((id) => !api.play.canBuild(id)) || BUILD_ORDER[0];
    for (const id of BUILD_ORDER) {
      const why = api.play.canBuild(id);
      const n = api.structures.list.filter((s) => s.type === id && s.done).length;
      tile(id, BUILDINGS[id].icon, BUILDINGS[id].name, n ? `×${n}` : why ? '' : '✦', why ? (why.startsWith('Il faut d') ? 'locked deep' : 'locked') : 'can');
    }
    const b = BUILDINGS[sel], why = api.play.canBuild(sel);
    detail.innerHTML = `<div class="bbig">${b.icon}</div><h3>${b.name}</h3><p class="btext">${b.text}</p><div class="chips">${chips(b.cost)}${b.tool ? `<span class="chip ${api.inv.count(b.tool) ? 'ok' : 'no'}">${ITEMS[b.tool].icon} outil</span>` : ''}</div>`;
    if (why) detail.appendChild(el('p', 'bwhy', why));
    button('Choisir l’emplacement', !why, () => api.onBuild(sel));
  }
  function draw() {
    if (!open) return;
    grid.innerHTML = '';
    for (const t of tabs.children) t.classList.toggle('on', t.dataset.tab === tab);
    bal.classList.toggle('on', !api.surv.enabled);
    if (api.day) wrap.querySelector('.bday').textContent = `☀️ Jour ${api.day.n + 1}`;
    if (tab === 'sac') drawSac(); else if (tab === 'fabriquer') drawCraft(); else drawBuild();
  }
  api.inv.onChange(() => draw());
  return {
    get isOpen() { return open; },
    show(t) { if (t) { tab = t; sel = null; } open = true; wrap.classList.add('on'); draw(); },
    hide() { open = false; wrap.classList.remove('on'); },
    refresh: draw,
  };
}
