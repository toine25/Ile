// Everything the explorer can carry: what it is called, how it looks in the bag, what it does when
// eaten or drunk, the tools and weapons made from what the island gives, and what the fire cooks.

/** id → {name, icon, kind: 'res' | 'food' | 'tool' | 'ammo', food?: {faim, soif}, raw?} */
export const ITEMS = {
  branche: { name: 'Branche', icon: '🌿', kind: 'res' },
  pierre: { name: 'Pierre', icon: '🪨', kind: 'res' },
  fibre: { name: 'Fibres', icon: '🌾', kind: 'res' },
  palme: { name: 'Feuille de palme', icon: '🌴', kind: 'res' },
  buche: { name: 'Bûche', icon: '🪵', kind: 'res' },
  coco: { name: 'Noix de coco', icon: '🥥', kind: 'food', food: { faim: 0.15, soif: 0.35 } },
  banane: { name: 'Banane', icon: '🍌', kind: 'food', food: { faim: 0.3, soif: 0.02 } },
  baies: { name: 'Baies', icon: '🫐', kind: 'food', food: { faim: 0.12, soif: 0.06 } },
  figue: { name: 'Figue', icon: '🟣', kind: 'food', food: { faim: 0.2, soif: 0.04 } },
  patate: { name: 'Patate douce', icon: '🍠', kind: 'food', food: { faim: 0.35, soif: 0 } },
  viande: { name: 'Viande crue', icon: '🥩', kind: 'food', raw: true, food: { faim: 0.08, soif: 0 } },
  poisson: { name: 'Poisson cru', icon: '🐟', kind: 'food', raw: true, food: { faim: 0.08, soif: 0.02 } },
  crabe: { name: 'Crabe cru', icon: '🦀', kind: 'food', raw: true, food: { faim: 0.06, soif: 0.02 } },
  viande_grillee: { name: 'Viande grillée', icon: '🍖', kind: 'food', food: { faim: 0.55, soif: 0 } },
  poisson_grille: { name: 'Poisson grillé', icon: '🍢', kind: 'food', food: { faim: 0.4, soif: 0.04 } },
  crabe_grille: { name: 'Crabe grillé', icon: '🦞', kind: 'food', food: { faim: 0.3, soif: 0.04 } },
  hache: { name: 'Hache de pierre', icon: '🪓', kind: 'tool' },
  marteau: { name: 'Marteau', icon: '🔨', kind: 'tool' },
  gourde: { name: 'Gourde', icon: '🧉', kind: 'tool' },
  torche: { name: 'Torche', icon: '🔥', kind: 'tool' },
  couteau: { name: 'Couteau de pierre', icon: '🔪', kind: 'tool' },
  lance: { name: 'Lance', icon: '🔱', kind: 'tool' },
  arc: { name: 'Arc', icon: '🏹', kind: 'tool' },
  fleche: { name: 'Flèches', icon: '🪶', kind: 'ammo' },
};

/**
 * Things made by hand: id → {cost, text, needs?, gives?}. A tool is made once (one is enough);
 * with gives, it is made again and again, that many at a time. needs: a tool required to make it.
 */
export const TOOLS = {
  hache: { cost: { branche: 2, pierre: 1, fibre: 2 }, text: 'Pour couper les arbres et récolter des bûches.' },
  marteau: { cost: { branche: 1, pierre: 2, fibre: 1 }, text: 'Pour construire abris, cabanes et maisons.' },
  gourde: { cost: { coco: 1, fibre: 2 }, text: 'Se remplit à l’eau douce : trois gorgées à emporter.' },
  torche: { cost: { branche: 1, fibre: 1, palme: 1 }, text: 'Éclaire la nuit autour de toi.' },
  couteau: { cost: { pierre: 2, branche: 1, fibre: 1 }, text: 'Pour dépecer le gibier et tailler un arc et des flèches.' },
  lance: { cost: { branche: 2, pierre: 1, fibre: 2 }, text: 'Se lance sur le gibier proche et pêche les poissons du lagon. Va la ramasser après.' },
  arc: { cost: { branche: 2, fibre: 4 }, needs: 'couteau', text: 'Tire des flèches loin sur les gazelles et les crabes.' },
  fleche: { cost: { branche: 1, pierre: 1, fibre: 1 }, needs: 'couteau', gives: 5, text: 'Cinq flèches pour l’arc. Celles qui manquent leur cible se ramassent.' },
};

/** What the campfire turns raw food into. */
export const COOK = { viande: 'viande_grillee', poisson: 'poisson_grille', crabe: 'crabe_grille' };

/** Sips a full gourd holds, and how much thirst one sip quenches. */
export const GOURD = { sips: 3, soif: 0.35 };
/** Thirst quenched by one drink of fresh water in the hands. */
export const DRINK = 0.5;

export const isFood = (id) => !!(ITEMS[id] && ITEMS[id].food);
