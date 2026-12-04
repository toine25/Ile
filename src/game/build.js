// What can be built, what it costs, and where it may stand. Pure: the meshes live in
// world/structures.js. Villages grow from whatever the explorer puts down.
//   r: footprint radius (m); work: hammer blows to finish it; tool: needed in the bag;
//   needs: a building that must already stand somewhere on the island;
//   shelter: one can sleep there; fire: lights the night; seat: one can sit and rest;
//   water: fresh water to drink and fill the gourd; stilts: may stand on a steeper slope.

export const BUILDINGS = {
  feu: { name: 'Feu de camp', icon: '🔥', cost: { branche: 4, pierre: 5 }, work: 3, r: 1.2, tool: null, fire: true, seat: true,
    text: 'S’asseoir près du feu redonne de l’énergie. Il éclaire et réchauffe la nuit.' },
  torche: { name: 'Torche plantée', icon: '🕯️', cost: { branche: 2, fibre: 1, palme: 1 }, work: 1, r: 0.4, tool: null, fire: true,
    text: 'Une flamme qui veille toute la nuit sur un chemin ou une porte.' },
  abri: { name: 'Abri de palmes', icon: '⛺', cost: { branche: 6, palme: 8, fibre: 4 }, work: 9, r: 2.4, tool: 'marteau', shelter: true,
    text: 'Un toit de palmes pour dormir à l’abri et passer la nuit.' },
  etabli: { name: 'Établi', icon: '🛠️', cost: { buche: 4, pierre: 2, fibre: 2 }, work: 9, r: 1.5, tool: 'marteau',
    text: 'Le premier vrai atelier : il permet les grandes constructions en bois.' },
  banc: { name: 'Banc', icon: '🪑', cost: { buche: 3 }, work: 4, r: 1.1, tool: 'marteau', seat: true,
    text: 'S’asseoir et regarder le paysage.' },
  cloture: { name: 'Clôture', icon: '🚧', cost: { branche: 3, fibre: 1 }, work: 2, r: 2.0, tool: 'marteau', fence: true,
    text: 'Quatre mètres de clôture en branches, pour dessiner son village.' },
  potager: { name: 'Potager', icon: '🍠', cost: { branche: 4, fibre: 2, buche: 2 }, work: 6, r: 2.0, tool: 'marteau', needs: 'etabli', garden: true,
    text: 'Des patates douces poussent ici : une récolte chaque jour.' },
  puits: { name: 'Puits', icon: '🪣', cost: { pierre: 12, buche: 2, fibre: 2 }, work: 15, r: 1.4, tool: 'marteau', needs: 'etabli', water: true,
    text: 'De l’eau douce au cœur du village, pour boire et remplir la gourde.' },
  cabane: { name: 'Cabane', icon: '🛖', cost: { buche: 10, palme: 6, fibre: 6 }, work: 18, r: 3.0, tool: 'marteau', needs: 'etabli', shelter: true, house: true,
    text: 'Une petite maison de rondins où l’on peut entrer et dormir.' },
  ponton: { name: 'Ponton', icon: '🛶', cost: { buche: 8, fibre: 4 }, work: 12, r: 1.4, tool: 'marteau', needs: 'etabli', pier: true,
    text: 'Une avancée de planches au-dessus de l’eau, depuis le rivage.' },
  maison: { name: 'Maison sur pilotis', icon: '🏠', cost: { buche: 20, palme: 10, fibre: 10, pierre: 6 }, work: 30, r: 4.0, tool: 'marteau', needs: 'etabli', shelter: true, house: true, stilts: true,
    text: 'Une grande maison perchée, avec son escalier et sa terrasse.' },
  tour: { name: 'Tour de guet', icon: '🪜', cost: { buche: 14, fibre: 6, palme: 4 }, work: 24, r: 2.2, tool: 'marteau', needs: 'etabli', stilts: true,
    text: 'On y monte par une échelle-escalier : la vue porte loin sur l’île.' },
};
export const BUILD_ORDER = Object.keys(BUILDINGS);
export const PIER = { length: 11, width: 2.2, deck: 0.7 }; // the pier runs from the shore out over the water

/** Why a building cannot be started yet: null if it can, else a short French reason. */
export function lockReason(type, inv, built) {
  const b = BUILDINGS[type];
  if (b.needs && !built.some((s) => s.type === b.needs && s.done)) return `Il faut d’abord un ${BUILDINGS[b.needs].name.toLowerCase()}`;
  if (b.tool && !inv.count(b.tool)) return 'Il faut un marteau';
  if (!inv.has(b.cost)) return 'Pas assez de ressources';
  return null;
}

/** Points covering a building's footprint (to sample the ground and look for obstacles). */
export function footprint(type, x, z, rot) {
  const b = BUILDINGS[type], pts = [[x, z]];
  if (b.pier) {
    // Along the heading, from the shore end (x, z) out to sea.
    const dx = Math.sin(rot), dz = Math.cos(rot);
    for (let u = 0; u <= PIER.length; u += 1.5) for (const w of [-PIER.width / 2, PIER.width / 2]) pts.push([x + dx * u + dz * w, z + dz * u - dx * w]);
    return pts;
  }
  if (b.fence) {
    const dx = Math.cos(rot), dz = -Math.sin(rot);
    for (let u = -2; u <= 2; u += 1) pts.push([x + dx * u, z + dz * u]);
    return pts;
  }
  for (const k of [0.5, 1]) for (let a = 0; a < 8; a++) pts.push([x + Math.cos(a * Math.PI / 4 + rot) * b.r * k, z + Math.sin(a * Math.PI / 4 + rot) * b.r * k]);
  return pts;
}

/**
 * Can `type` stand at (x, z) turned by rot? world: {height(x, z), colliders: {query(x, z)},
 * structures: [{type, x, z, rot}], blocked(x, z) → true near a landmark or the crater}.
 * Returns {ok, reason, base} with base the floor height it will stand on.
 */
export function canPlace(type, x, z, rot, world) {
  const b = BUILDINGS[type], pts = footprint(type, x, z, rot);
  const hs = pts.map(([px, pz]) => world.height(px, pz));
  const lo = Math.min(...hs), hi = Math.max(...hs);
  if (pts.some(([px, pz]) => world.blocked(px, pz))) return { ok: false, reason: 'Trop près d’un lieu de l’île' };
  if (b.pier) {
    const shore = world.height(x, z), end = hs[hs.length - 1];
    if (shore < -0.4 || shore > 1.2) return { ok: false, reason: 'Le ponton part du bord de l’eau' };
    if (end > -0.6) return { ok: false, reason: 'Le bout du ponton doit être dans l’eau' };
    if (end < -6) return { ok: false, reason: 'L’eau est trop profonde ici' };
  } else {
    if (lo < 0.35) return { ok: false, reason: 'Les pieds dans l’eau…' };
    if (hi - lo > (b.stilts ? 2.6 : b.r < 1.5 ? 1.1 : 1.6)) return { ok: false, reason: 'Le sol est trop en pente' };
  }
  // Trunks, rocks and other pieces in the way (a pier may pass over sea rocks' feet only).
  const seen = new Set();
  for (const [px, pz] of pts) for (const c of world.colliders.query(px, pz)) {
    if (seen.has(c)) continue;
    seen.add(c);
    if (c.structure) continue; // handled below with the footprints
    const d = b.pier || b.fence ? Math.min(...pts.map(([qx, qz]) => Math.hypot(qx - c.x, qz - c.z))) - 0.4 : Math.hypot(c.x - x, c.z - z) - b.r;
    if (d < c.r - 0.15) return { ok: false, reason: c.landmark ? 'Un rocher gêne' : 'Un arbre ou un rocher gêne' };
  }
  for (const s of world.structures) {
    const o = BUILDINGS[s.type];
    const gap = Math.hypot(s.x - x, s.z - z) - (b.pier ? 0 : b.r) - (o.pier ? 0 : o.r);
    if (b.fence && o.fence ? gap < -1.2 : gap < 0.3) return { ok: false, reason: 'Trop près d’une autre construction' };
  }
  // A pier stands at sea level (its deck is PIER.deck above it); stilts reach the highest ground.
  const base = b.pier ? 0 : b.stilts ? hi : (lo + hi) / 2;
  return { ok: true, reason: null, base };
}
