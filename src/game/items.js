// Everything the explorer can carry: what it is called, how it looks in the bag, what it does when
// eaten or drunk, and the tools made from what the island gives.

/** id → {name, icon, kind: 'res' | 'food' | 'tool', food?: {faim, soif}} */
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
  hache: { name: 'Hache de pierre', icon: '🪓', kind: 'tool' },
  marteau: { name: 'Marteau', icon: '🔨', kind: 'tool' },
  gourde: { name: 'Gourde', icon: '🧉', kind: 'tool' },
  torche: { name: 'Torche', icon: '🔥', kind: 'tool' },
};

/** Tools made by hand: id → {cost, text}. One of each is enough. */
export const TOOLS = {
  hache: { cost: { branche: 2, pierre: 1, fibre: 2 }, text: 'Pour couper les arbres et récolter des bûches.' },
  marteau: { cost: { branche: 1, pierre: 2, fibre: 1 }, text: 'Pour construire abris, cabanes et maisons.' },
  gourde: { cost: { coco: 1, fibre: 2 }, text: 'Se remplit à l’eau douce : trois gorgées à emporter.' },
  torche: { cost: { branche: 1, fibre: 1, palme: 1 }, text: 'Éclaire la nuit autour de toi.' },
};

/** Sips a full gourd holds, and how much thirst one sip quenches. */
export const GOURD = { sips: 3, soif: 0.35 };
/** Thirst quenched by one drink of fresh water in the hands. */
export const DRINK = 0.5;

export const isFood = (id) => !!(ITEMS[id] && ITEMS[id].food);
