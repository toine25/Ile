// The explorer's carnet: tabs of fiches (unknown ones show "???" and a hint) and the island map.
import { CATALOG, CATS, entry } from '../game/discoveries.js';

const TABS = [...CATS, { id: 'carte', label: 'Carte' }];
const ONE = { lieu: 'Lieu', animal: 'Animal', plante: 'Plante', merveille: 'Merveille' };

export function createJournal(root, { discoveries, minimap, getPlayer, onToggle, onUnread }) {
  const el = document.createElement('div');
  el.id = 'journal';
  el.innerHTML = `<div class="jcard">
    <div class="jhead"><h2>Carnet de l’explorateur</h2>
      <div class="jcount"><span class="jnum"></span><div class="jbar"><i></i></div></div>
      <div class="jclose" aria-label="Fermer">✕</div></div>
    <div class="jtabs"></div>
    <div class="jbody"><div class="jgrid"></div><div class="jdetail"></div></div>
    <div class="jmap"><canvas></canvas><div class="jmapinfo"></div></div>
  </div>`;
  root.appendChild(el);
  const $ = (s) => el.querySelector(s);
  const tabsEl = $('.jtabs'), grid = $('.jgrid'), detail = $('.jdetail'), body = $('.jbody'), mapBox = $('.jmap'), mapCanvas = $('.jmap canvas');
  const unread = new Set();
  let open = false, tab = 'lieu', sel = null;

  const make = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };

  function setUnread(id, on) {
    if (on) unread.add(id); else unread.delete(id);
    onUnread && onUnread(unread.size > 0);
  }

  function renderTabs() {
    tabsEl.textContent = '';
    for (const t of TABS) {
      const b = make('div', 'jtab' + (t.id === tab ? ' on' : ''));
      b.dataset.tab = t.id;
      b.appendChild(make('span', '', t.label));
      if (t.id !== 'carte') {
        const all = CATALOG.filter((e) => e.cat === t.id);
        b.appendChild(make('small', '', ` ${all.filter((e) => discoveries.has(e.id)).length}/${all.length}`));
        if (all.some((e) => unread.has(e.id))) b.appendChild(make('i', 'dot'));
      }
      tabsEl.appendChild(b);
    }
  }

  function renderDetail() {
    detail.textContent = '';
    const e = entry(sel);
    if (!e) return;
    const known = discoveries.has(e.id);
    const ic = make('div', 'jbig' + (known ? '' : ' unknown'), known ? e.icon : '?');
    detail.appendChild(ic);
    detail.appendChild(make('h3', '', known ? e.name : '???'));
    detail.appendChild(make('p', 'jcat', ONE[e.cat]));
    detail.appendChild(make('p', 'jtext', known ? e.text : `Indice : ${e.hint}`));
  }

  function renderGrid() {
    grid.textContent = '';
    for (const e of CATALOG.filter((x) => x.cat === tab)) {
      const known = discoveries.has(e.id);
      const f = make('div', 'jfiche' + (known ? '' : ' unknown') + (e.id === sel ? ' on' : ''));
      f.dataset.id = e.id;
      f.appendChild(make('span', 'ji', known ? e.icon : '?'));
      f.appendChild(make('span', 'jn', known ? e.name : '???'));
      if (unread.has(e.id)) f.appendChild(make('i', 'dot'));
      grid.appendChild(f);
    }
  }

  function renderMap() {
    mapCanvas.style.width = mapCanvas.style.height = '10px';
    const w = mapBox.clientWidth, h = mapBox.clientHeight;
    const s = Math.max(120, Math.floor(Math.min(h - 4, w * 0.62)));
    mapCanvas.style.width = mapCanvas.style.height = `${s}px`;
    mapCanvas.width = mapCanvas.height = s * 2;
    minimap.drawFull(mapCanvas, getPlayer());
    const info = $('.jmapinfo');
    info.textContent = '';
    const places = CATALOG.filter((e) => e.cat === 'lieu');
    info.appendChild(make('p', 'jbigline', `Île explorée : ${Math.round(minimap.exploredLand() * 100)} %`));
    info.appendChild(make('p', '', `Lieux trouvés : ${places.filter((e) => discoveries.has(e.id)).length} / ${places.length}`));
    info.appendChild(make('p', 'jsmall', 'La carte se dessine au fil de tes pas.'));
  }

  function render() {
    const n = discoveries.count();
    $('.jnum').textContent = `${n} / ${discoveries.total} découvertes`;
    $('.jbar i').style.width = `${(100 * n) / discoveries.total}%`;
    const isMap = tab === 'carte';
    if (!isMap) {
      const inTab = CATALOG.filter((e) => e.cat === tab);
      if (!sel || entry(sel).cat !== tab) sel = (inTab.find((e) => unread.has(e.id)) || inTab.find((e) => discoveries.has(e.id)) || inTab[0]).id;
      if (unread.has(sel)) setUnread(sel, false); // reading a fiche clears its dot
    }
    renderTabs();
    body.style.display = isMap ? 'none' : '';
    mapBox.style.display = isMap ? '' : 'none';
    if (isMap) { renderMap(); return; }
    renderDetail();
    renderGrid();
  }

  function setOpen(on, id) {
    if (id && entry(id)) { tab = entry(id).cat; sel = id; } else if (TABS.some((t) => t.id === id)) { tab = id; sel = null; }
    open = on;
    el.classList.toggle('on', on);
    if (on) render();
    onToggle && onToggle(on);
  }

  const tap = (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    const t = ev.target.closest('[data-tab], [data-id], .jclose, .jcard');
    if (!t) return setOpen(false); // touched outside the card
    if (t.classList.contains('jclose')) return setOpen(false);
    if (t.dataset.tab) { tab = t.dataset.tab; sel = null; render(); }
    else if (t.dataset.id) { sel = t.dataset.id; render(); }
  };
  el.addEventListener('touchstart', tap, { passive: false });
  el.addEventListener('mousedown', tap);

  return {
    get isOpen() { return open; },
    /** Open on an entry or a tab ('lieu', 'animal', 'plante', 'merveille', 'carte'). */
    show(id) { setOpen(true, id); },
    hide() { setOpen(false); },
    toggle() { setOpen(!open); },
    /** A new discovery: mark it unread and refresh the open carnet. */
    found(id) { setUnread(id, true); if (open) render(); },
    refresh() { if (open) render(); },
  };
}
