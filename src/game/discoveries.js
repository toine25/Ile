// What can be found on the island (the carnet's 52 entries) and the rules that find them.
import { LANDMARKS, COVE } from '../world/landmarks.js';
import { FLORA } from '../world/flora.js';
import { POOLS, VOLCANO } from '../config.js';

export const CATS = [
  { id: 'lieu', label: 'Lieux' },
  { id: 'animal', label: 'Animaux' },
  { id: 'plante', label: 'Plantes' },
  { id: 'merveille', label: 'Merveilles' },
];

const PLACES = {
  cascade: ['🏞️', 'Un ruisseau de la forêt plonge d’une falaise dans un bassin frais. Le matin et le soir, un arc-en-ciel danse dans la brume.'],
  crique: ['🏝️', 'Une petite baie cachée derrière de grands rochers. La nuit, l’eau s’illumine de plancton bleu dès qu’on la remue.'],
  cratere: ['🌋', 'Tout en haut du volcan, la vue embrasse l’île entière. Au fond, le lac de lave respire doucement.'],
  ruines: ['🏛️', 'Des marches de pierre envahies par la mousse et les lianes. Qui a bien pu les bâtir, et pourquoi ?'],
  baobabgeant: ['🌳', 'Le plus vieil arbre de l’île, il aurait mille ans. Ses racines sont si grosses qu’on pourrait s’y asseoir.'],
  epave: ['⛵', 'Un vieux voilier échoué sur le sable, couché sur le flanc. Les tonneaux sont vides depuis bien longtemps.'],
  pointe: ['🪺', 'Au bout des falaises du nord, les fous nichent sur les rochers et plongent dans la mer comme des flèches.'],
  sources: ['♨️', 'Trois bassins tièdes et laiteux en escalier sur le flanc du volcan. La vapeur sent un peu le soufre.'],
};

const ANIMALS = [
  ['mouette', '🕊️', 'Mouette', 'Elle tourne au-dessus des plages en criant, portée par le vent, sans presque battre des ailes.'],
  ['fou', '🐦', 'Fou brun', 'Il repère un poisson depuis le ciel, replie ses ailes et plonge tête la première.'],
  ['perroquet', '🦜', 'Ara', 'Les aras volent en couple au-dessus de la jungle et s’appellent avec de grands cris.'],
  ['tortue', '🐢', 'Tortue verte', 'Elle remonte sur la plage pour se reposer au soleil, puis repart glisser dans le lagon.'],
  ['crabe', '🦀', 'Crabe des sables', 'Il file de côté dès qu’on approche et disparaît en un clin d’œil.'],
  ['poissons', '🐠', 'Poissons du lagon', 'Un banc de petits poissons colorés qui tournent tous ensemble dans l’eau claire.'],
  ['gazelle', '🦌', 'Gazelle', 'Elles broutent en troupeau dans la savane. Approche doucement : si tu cours, elles détalent !'],
  ['flamant', '🦩', 'Flamant rose', 'Il pêche dans l’eau peu profonde, perché sur ses longues pattes, et s’envole si on le dérange.'],
  ['papillon', '🦋', 'Papillon', 'Des papillons de toutes les couleurs volettent au soleil, d’une fleur à l’autre.'],
  ['luciole', '✨', 'Luciole', 'La nuit, de petites lumières clignotent au-dessus de l’herbe : ce sont les lucioles.'],
  ['dauphin', '🐬', 'Dauphin', 'Un groupe de dauphins bondit au large. Regarde la mer depuis la plage, ils passent souvent.'],
  ['baleine', '🐋', 'Baleine à bosse', 'Très rare : on la voit souffler au loin, puis plonger en levant sa grande queue.'],
];

const PLANTS = {
  cocotier: ['🌴', 'Il penche vers la mer et se balance dans le vent. Ses noix de coco flottent jusqu’aux îles voisines.'],
  hibiscus: ['🌺', 'Un buisson aux grandes fleurs rouges, au bord des plages et dans les clairières.'],
  acacia: ['🌳', 'Son feuillage plat donne de l’ombre dans la savane, comme un grand parasol.'],
  baobab: ['🪵', 'Un tronc énorme qui garde l’eau pour la saison sèche, et des branches qui ressemblent à des racines.'],
  herbes: ['🌾', 'Les hautes herbes de la savane, qui ondulent comme des vagues sous le vent.'],
  fromager: ['🌳', 'Le géant de la jungle, avec des racines en ailes plus hautes qu’un homme.'],
  bananier: ['🍌', 'Ses grandes feuilles, déchirées par le vent, abritent des régimes de bananes.'],
  fougere: ['🌿', 'Une fougère haute comme un arbre, qui existait déjà au temps des dinosaures.'],
  heliconia: ['🌷', 'Des fleurs rouges et jaunes en forme de pinces de homard, cachées dans la jungle.'],
  pin: ['🌲', 'Il pousse sur les pentes fraîches du volcan et sur les falaises balayées par le vent.'],
  feuillu: ['🍃', 'L’arbre des forêts d’altitude, souvent pris dans la brume du matin.'],
  arbremort: ['🥀', 'Blanchi par le soleil et la cendre du volcan, il reste debout depuis des années.'],
  palmier: ['🌴', 'Un palmier élancé qui pousse en touffe à l’ombre des grands arbres. Ses palmes forment des arches au-dessus des sentiers.'],
  figuier: ['🪢', 'Il commence sa vie tout en haut d’un autre arbre, laisse pendre ses racines jusqu’au sol, puis l’enveloppe tout entier. Ses racines tressées forment son tronc.'],
  bambou: ['🎋', 'Une herbe géante ! Elle peut grandir de presque un mètre en un seul jour. Dans le vent, les tiges s’entrechoquent doucement.'],
  buisson: ['🫐', 'Un fouillis de feuilles et de petites baies qui borde les sentiers de la jungle. Les oiseaux adorent s’y cacher.'],
  alocasia: ['🐘', 'Ses feuilles en forme de cœur sont si grandes qu’on pourrait s’en servir de parapluie.'],
  tronc: ['🐞', 'Un vieil arbre tombé il y a bien longtemps. La mousse, les champignons et les insectes en ont fait leur maison.'],
  champignons: ['🍄', 'Le jour, on les remarque à peine. La nuit, leurs chapeaux brillent d’une douce lumière bleue dans le sous-bois.'],
  nepenthes: ['🏺', 'Une plante carnivore ! Au bout de ses vrilles pendent des urnes pleines d’un liquide sucré : les insectes qui s’y posent glissent au fond.'],
  dionee: ['🪤', 'Une plante carnivore géante. Ses pièges rouges bordés de dents se referment dès qu’on s’approche… Tout doux !'],
  sarracenie: ['🎺', 'Une plante carnivore en forme de trompette, qui aime les endroits humides. Les insectes attirés par son nectar tombent au fond du tube.'],
};
const PLANT_HINTS = {
  bambou: 'en bosquets dans la jungle, souvent près de l’eau.',
  alocasia: 'dans le sous-bois humide de la jungle.',
  champignons: 'dans le sous-bois ; la nuit, ils brillent.',
  nepenthes: 'dans le sous-bois de la jungle, parmi les fougères.',
  dionee: 'cachée dans la jungle, au bord des sentiers.',
  sarracenie: 'elle aime les endroits humides, près de l’eau.',
};

const WONDERS = [
  ['aube', '🌅', 'L’aube', 'Le ciel rosit au-dessus de la mer et l’île se réveille doucement.'],
  ['coucher', '🌇', 'Coucher de soleil', 'Le soleil plonge dans la mer et dore toute l’île. Le plus beau moment de la journée.'],
  ['etoiles', '🌌', 'Nuit étoilée', 'Loin de toute ville, le ciel de la nuit est rempli d’étoiles.'],
  ['arcenciel', '🌈', 'Arc-en-ciel', 'Dans la brume de la cascade, quand le soleil est bas, un arc-en-ciel apparaît.'],
  ['eaulumineuse', '💫', 'Eau lumineuse', 'La nuit, dans la crique, chaque geste allume des milliers d’étincelles bleues.'],
  ['laverouge', '🔥', 'Lave rouge', 'La nuit, depuis le bord du cratère, la lave rougeoie et éclaire la fumée.'],
  ['panorama', '🔭', 'Le grand panorama', 'Du bord du cratère, on voit toute l’île : la jungle, la savane, le lagon et le large.'],
  ['fumerolles', '💨', 'Fumerolles', 'Le volcan respire : des panaches de vapeur s’échappent du sol près des sources chaudes.'],
  ['eruption', '🌋', 'Éruption', 'Le volcan gronde, le sol tremble et des fontaines de lave jaillissent du cratère. Il se rendort vite… jusqu’à la prochaine fois.'],
  ['village', '🏘️', 'Ton village', 'Trois constructions côte à côte, de la fumée qui monte du feu : un vrai petit village est né sur l’île, rien qu’à toi.'],
];

const HINTS = {
  cascade: 'on entend l’eau tomber dans la forêt, au pied du volcan.',
  crique: 'une plage cachée sur la côte ouest, derrière de grands rochers.',
  cratere: 'tout en haut du volcan.',
  ruines: 'quelque part dans la jungle, à l’est.',
  baobabgeant: 'un arbre immense veille sur la savane, à l’ouest.',
  epave: 'sur une plage du sud-ouest, quelque chose s’est échoué.',
  pointe: 'au bout des falaises du nord, là où tournent les oiseaux.',
  sources: 'de la vapeur monte sur le flanc est du volcan.',
  mouette: 'lève les yeux au-dessus des plages.',
  fou: 'il vit près des falaises du nord.',
  perroquet: 'regarde au-dessus de la jungle.',
  tortue: 'elle se repose sur le sable, près du lagon.',
  crabe: 'il court sur les plages, à tes pieds.',
  poissons: 'nage un peu dans le lagon, tout près du bord.',
  gazelle: 'dans la savane, en troupeau.',
  flamant: 'dans l’eau peu profonde du lagon, au sud.',
  papillon: 'il vole près du sol, quand il fait jour.',
  luciole: 'seulement la nuit, au-dessus de l’herbe.',
  dauphin: 'regarde le large depuis la plage.',
  baleine: 'très loin au large… il faut de la patience.',
  aube: 'sois réveillé quand le soleil se lève.',
  coucher: 'regarde la mer quand le soleil se couche.',
  etoiles: 'la nuit, loin des arbres, lève la tête.',
  arcenciel: 'à la cascade, le matin ou en fin d’après-midi.',
  eaulumineuse: 'nage dans la crique cachée, la nuit.',
  laverouge: 'monte au bord du cratère quand il fait nuit.',
  panorama: 'monte tout en haut du volcan, de jour.',
  fumerolles: 'approche-toi des sources chaudes.',
  eruption: 'reste un moment près du volcan : il se réveille de temps en temps.',
  village: 'construis trois bâtiments les uns près des autres (sac 🎒, onglet Construire).',
};
const WHERE = { plage: 'les plages', savane: 'la savane', jungle: 'la jungle', foret: 'la forêt d’altitude', volcan: 'les pentes du volcan', falaises: 'les falaises du nord' };
const plantHint = (id) => {
  if (PLANT_HINTS[id]) return PLANT_HINTS[id];
  const top = Object.entries(FLORA[id].biomes).sort((a, b) => b[1] - a[1])[0][0];
  return `il pousse surtout dans ${WHERE[top] || 'l’île'}.`;
};

export const CATALOG = [
  ...LANDMARKS.map((l) => ({ id: l.id, cat: 'lieu', name: l.name, icon: PLACES[l.id][0], text: PLACES[l.id][1], hint: HINTS[l.id] })),
  ...ANIMALS.map(([id, icon, name, text]) => ({ id, cat: 'animal', name, icon, text, hint: HINTS[id] })),
  ...Object.keys(PLANTS).map((id) => ({ id, cat: 'plante', name: FLORA[id].name, icon: PLANTS[id][0], text: PLANTS[id][1], hint: plantHint(id) })),
  ...WONDERS.map(([id, icon, name, text]) => ({ id, cat: 'merveille', name, icon, text, hint: HINTS[id] })),
];
const BY_ID = new Map(CATALOG.map((e) => [e.id, e]));
export const entry = (id) => BY_ID.get(id);

/** The explorer's carnet: which entries are found, in the order they were found. */
export function createDiscoveries(savedIds = []) {
  const found = new Set();
  for (const id of savedIds) if (BY_ID.has(id)) found.add(id);
  return {
    total: CATALOG.length,
    has: (id) => found.has(id),
    /** True the first time an entry is found. */
    unlock(id) {
      if (!BY_ID.has(id) || found.has(id)) return false;
      found.add(id);
      return true;
    },
    count: () => found.size,
    list: () => [...found],
    reset() { found.clear(); },
  };
}

/** Ids of the targets {id, x, y, z, r} within their radius r of p = [x, y, z], each id once. */
export function nearby(p, targets) {
  const out = [];
  for (const t of targets) {
    if (out.includes(t.id)) continue;
    const dy = t.y === undefined ? 0 : t.y - p[1];
    if ((t.x - p[0]) ** 2 + dy * dy + (t.z - p[2]) ** 2 <= t.r * t.r) out.push(t.id);
  }
  return out;
}

/** Plants by 16 m cell: near(x, z, r) gives the kinds of plant within r metres (rocks excluded). */
export function createPlantIndex(items) {
  const CELL = 16, grid = new Map();
  const key = (i, j) => i * 100003 + j;
  for (const it of items) {
    if (!PLANTS[it.type]) continue;
    const k = key(Math.floor(it.x / CELL), Math.floor(it.z / CELL));
    if (!grid.has(k)) grid.set(k, []);
    grid.get(k).push(it);
  }
  return {
    near(x, z, r) {
      const out = [];
      const i0 = Math.floor((x - r) / CELL), i1 = Math.floor((x + r) / CELL), j0 = Math.floor((z - r) / CELL), j1 = Math.floor((z + r) / CELL);
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
        for (const it of grid.get(key(i, j)) || []) {
          if (!out.includes(it.type) && (it.x - x) ** 2 + (it.z - z) ** 2 <= r * r) out.push(it.type);
        }
      }
      return out;
    },
  };
}

const CASCADE_POOL = POOLS.find((p) => p.id === 'cascade');
const SPRINGS = POOLS.filter((p) => p.id.startsWith('source'));
const UNDER_CANOPY = ['jungle', 'foret'];

/**
 * The wonders seen right now. s = {tod, night (0–1), pos [x, y, z], biome, seaAhead (sea in front of
 * the camera), rainbow (0–1 visibility of the waterfall's rainbow)}.
 */
export function wondersAt(s) {
  const [x, y, z] = s.pos, out = [];
  const near = (p, r) => Math.hypot(x - p.x, z - p.z) < r;
  if (s.tod >= 0.21 && s.tod <= 0.29) out.push('aube');
  if (s.tod >= 0.71 && s.tod <= 0.79 && s.seaAhead) out.push('coucher');
  if (s.night > 0.85 && !UNDER_CANOPY.includes(s.biome)) out.push('etoiles');
  if (s.rainbow > 0.5 && near(CASCADE_POOL, 40)) out.push('arcenciel');
  if (s.night > 0.6 && near(COVE, COVE.r)) out.push('eaulumineuse');
  const rim = near(VOLCANO, VOLCANO.craterRadius + 25) && y > 160;
  if (rim && s.night > 0.6) out.push('laverouge');
  if (y > 172 && s.night < 0.3) out.push('panorama');
  if (SPRINGS.some((p) => near(p, 25))) out.push('fumerolles');
  if (s.erupt > 0.5 && near(VOLCANO, 450)) out.push('eruption');
  return out;
}
