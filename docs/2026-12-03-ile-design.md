# Île — jeu d'exploration 3D pour iPhone (web)

*Document de conception — 3 décembre 2026*

## 1. L'intention

Une île déserte en pleine mer, à explorer **pour le plaisir** : se balader, découvrir,
s'épanouir. Pas de survie, pas de combat, pas de pression. Ce qui compte avant tout,
c'est la **beauté** : les vagues, la forêt, la savane, la jungle, le volcan, la lumière.
Le joueur doit avoir envie de s'arrêter pour regarder un coucher de soleil sur la mer.

Joué sur **iPhone 13**, dans Safari (ou l'app Claude), au doigt.

## 2. Objectifs, non-objectifs, anti-objectifs

**Objectifs**
- Une île 3D unique, d'un seul tenant, avec 6 ambiances nettement différentes.
- Une mer magnifique : vagues animées, écume au rivage, lagon turquoise, récif où les vagues se brisent.
- Une faune vivante qui réagit au joueur, une flore variée qui bouge au vent.
- Des lieux remarquables à découvrir, et un carnet qui se remplit.
- Un cycle jour/nuit complet, des sons d'ambiance par zone.
- Fluide sur iPhone 13 : 60 images/s visées, jamais en dessous de 30.

**Non-objectifs (pas dans cette version)**
- Survie, faim, artisanat, inventaire, combat, ennemis, mort.
- Quêtes, histoire, dialogues.
- Multijoueur. Publication sur l'App Store.
- Graphismes réalistes. Météo (pluie, orage). Bateau / navigation.

**Anti-objectifs (échec même si « ça marche »)**
- Le téléphone chauffe ou le jeu saccade au point de gâcher la balade.
- L'île a l'air « cheap » : cubes plats, couleurs génériques, zones qui se ressemblent.
- Des contrôles frustrants (caméra qui se bloque, personnage coincé).
- Des écrans de texte qui cassent l'immersion.

**Réussi si** : tu ouvres le lien sur ton iPhone 13, tu te balades 20 minutes sans
saccade ni chauffe gênante, chaque zone a sa personnalité, et tu as envie de revenir
compléter le carnet.

## 3. Contraintes

- **Appareil cible** : iPhone 13 (puce A15, 4 Go de RAM, écran 2532×1170). Safari / WebKit, WebGL 2.
- **Hébergement** : page « artifact » sur claude.ai (lien privé, partageable plus tard).
  Conséquences : cadre isolé ; son et plein écran seulement après un toucher ; la sauvegarde
  locale (localStorage) peut être absente → le jeu doit fonctionner sans.
- **Aucun fichier d'image ni de son externe** : tout est généré par le code (formes, couleurs, sons).
- Le développement se fait sous Linux : tests dans Chromium avec émulation iPhone 13 ;
  le test de performance réel se fait sur ton téléphone.

## 4. Les approches envisagées

| Approche | Avantages | Inconvénients | Décision |
|---|---|---|---|
| **Jeu web 3D (Three.js) dans Safari** | Un lien et on joue ; pas de Mac ; mises à jour immédiates | Un peu moins puissant qu'une app native | **Choisie** |
| App native (Godot) installée sur iPhone | Un peu plus fluide | Mac + Xcode obligatoires ; réinstaller tous les 7 jours ou 99 €/an ; je ne peux pas compiler pour iPhone ici | Écartée |
| Jeu web dans une coquille d'app | — | Même moteur que Safari, donc aucun gain | Écartée |

Choix fait ensemble : **le web**, en commençant par une première version jouable pour
vérifier la fluidité sur ton iPhone 13 avant d'ajouter tout le reste.

## 5. Ce que tu as décidé

- Jeu de **balade, d'exploration et de découverte**, pour s'épanouir.
- Style **film d'animation** : couleurs riches, formes douces, lumière chaude, écume dessinée.
- Île avec **mer, volcan, arbres, faune et flore**, et un soin particulier pour les
  **vagues, la forêt, la savane et la jungle**.
- **Web**, sur **iPhone 13**.

## 6. La conception (mes choix, à corriger si besoin)

### 6.1 L'île
- Environ **1,2 km de large** : la traverser à pied prend environ 3 minutes, en courant
  moins de 2. Assez grand pour se perdre un peu, assez petit pour rester dense.
- Le **volcan** au nord-est (≈ 180 m), avec un cratère et un lac de lave au fond, et un panache de fumée visible de partout.
- La mer s'étend jusqu'à l'horizon ; un courant doux ramène le nageur vers l'île s'il s'éloigne trop.

### 6.2 Les six ambiances
| Zone | Où | Couleurs et sensation | Végétation |
|---|---|---|---|
| **Plage et lagon** | Tout le tour, grand lagon au sud | Sable clair, eau turquoise transparente, récif où l'écume se brise | Cocotiers penchés, buissons fleuris |
| **Savane** | Ouest, sec | Herbes hautes dorées qui ondulent, lumière chaude | Acacias parasols, un baobab géant, rochers, termitières |
| **Jungle** | Est et sud-est, humide | Verts profonds, rayons de lumière, brume légère | Arbres immenses, fougères, bananiers, lianes, fleurs vives |
| **Forêt des pentes** | Flancs du volcan, 60–120 m | Plus fraîche, mousse, sous-bois | Grands feuillus et conifères |
| **Volcan** | Au-dessus de 120 m | Roche noire, cendre, fumerolles, lueur orange la nuit | Quelques arbres morts |
| **Falaises du nord** | Côte nord | Roche, embruns, vent | Herbes rases, oiseaux marins |

### 6.3 La mer (point fort n°1)
- Vagues animées en continu (plusieurs houles superposées), qui grossissent au large.
- Couleur selon la profondeur : turquoise lumineux au-dessus du sable, bleu profond au large.
- **Écume dessinée** qui roule vers le rivage et se retire, comme dans un film d'animation.
- Vagues qui se brisent sur le récif du lagon ; reflets et paillettes du soleil.
- Le personnage peut **nager** (pas de noyade).

### 6.4 La végétation (point fort n°2)
- Tous les arbres et herbes **bougent au vent**, plus fort en altitude et sur la côte.
- Herbe dense près du joueur, qui s'efface en douceur au loin pour garder la fluidité.
- Couleurs légèrement variées d'un arbre à l'autre pour que rien ne paraisse copié-collé.

### 6.5 La faune
Oiseaux marins qui planent, perroquets en vol dans la jungle, tortues sur la plage et dans
le lagon, crabes qui détalent, bancs de poissons tropicaux, gazelles en troupeau dans la
savane (elles fuient si on court vers elles), flamants roses dans les eaux peu profondes,
papillons, lucioles la nuit, dauphins qui sautent au large, et une **baleine rare** au loin.

### 6.6 Les lieux à découvrir
La Cascade · La Crique cachée (eau qui brille la nuit) · Le Bord du cratère · Les Ruines
de la jungle · Le Baobab géant · L'Épave · La Pointe aux oiseaux · Les Sources chaudes.

### 6.7 Le carnet de découvertes
- S'approcher d'un animal, d'une plante ou d'un lieu l'ajoute au carnet, avec une petite
  notification discrète (« Nouvelle découverte : Tortue verte »).
- Le carnet : fiches courtes avec un dessin simple et quelques lignes, plus une **carte de
  l'île** qui se dévoile au fil de l'exploration.
- Compteur « 23 / 40 découvertes ». Rien n'oblige à le compléter.

### 6.8 Jour, nuit et son
- Une journée complète dure environ **16 minutes** : aube rose, midi lumineux, coucher de
  soleil doré, nuit étoilée avec la lune, la lave qui rougeoie et les lucioles.
- Réglage pour ralentir ou arrêter le temps (pour rester au coucher du soleil).
- Sons générés par le code, qui changent selon la zone : vagues, vent, oiseaux, insectes
  de la savane, jungle la nuit, grondement du volcan, pas sur le sable ou l'herbe.

### 6.9 Contrôles et caméra
- **Vue à la 3ᵉ personne** : on voit un petit explorateur stylisé dans le paysage.
- **Joystick** qui apparaît sous le pouce gauche ; le pousser à fond = courir.
- **Glisser à droite** pour tourner la caméra. Bouton **saut**. Bouton **carnet**. Bouton **menu**.
- Sur ordinateur (pour les tests) : clavier ZQSD/WASD + souris.

### 6.10 Interface
- Écran d'accueil : l'île vue de la mer, le titre, « Toucher pour entrer sur l'île »
  (ce toucher active le son et le plein écran).
- Interface minimale et transparente, qui s'efface quand on ne touche à rien.
- Tout en français.

### 6.11 Fluidité sur iPhone 13
- Trois niveaux de qualité (**Bas / Moyen / Haut**), Moyen par défaut, réglage automatique
  si le jeu détecte des saccades.
- Pas d'ombres temps réel coûteuses par défaut : ombres douces sous le personnage et les
  animaux, ombrage intégré au terrain.
- Le brouillard lointain cache la limite des détails ; les éléments lointains sont simplifiés.

### 6.12 Sauvegarde
- Le carnet, la position, l'heure et les réglages sont gardés dans le navigateur quand
  c'est possible. Sinon, le jeu fonctionne quand même (on repart de zéro).

## 7. Les étapes de livraison
1. **Première version jouable** : l'île, la mer, le ciel, le personnage et les contrôles →
   tu testes la fluidité sur ton iPhone 13.
2. Les six ambiances et la végétation.
3. La faune.
4. Les lieux et le carnet.
5. Jour/nuit, son, finitions et réglages de performance.

## 8. Laissé au constructeur
- Algorithmes exacts (génération du relief, vagues, déplacement des animaux).
- Les textes des fiches du carnet.
- Placement précis des lieux et des espèces, tant qu'il respecte les zones ci-dessus.
- Organisation du code et outils de construction.

## 9. Deuxième version (demande du 3 décembre, « je te laisse toutes les permissions »)

Tu as demandé : plus de détails sur le volcan ; des mouvements détaillés pour la marche, la
nage et le corps humain (doigts, mains, pieds, tête, corps) ; une survie ; de quoi construire
des villages (maison, cabane, feu de camp…). Les « non-objectifs » survie, artisanat et
inventaire de la section 2 sont donc levés. Restent exclus : combat, ennemis, mort.

**Mes choix (à corriger si besoin)**
- **Personnage** : un explorateur aux proportions de film d'animation, un seul maillage animé
  par un squelette d'environ 50 os : visage (yeux qui clignent et regardent, mâchoire),
  mains à cinq doigts articulés, pieds avec orteils, queue de cheval et sac qui suivent les
  mouvements. Pieds posés au sol par cinématique inverse (pentes, marches), cycle de marche
  et de course avec talon-pointe, balancier des bras, rotation du bassin, respiration au
  repos, regard qui suit ce qui l'entoure, saut avec appel et réception, traces de pas dans
  le sable, éclaboussures. Trois nages : sur place (bras qui godillent), brasse, crawl avec
  respiration sur le côté. Gestes pour la survie : ramasser, cueillir en hauteur, couper,
  boire dans ses mains, manger, construire au marteau, s'asseoir près du feu, dormir.
- **Volcan** : coulées de lave refroidie qui rougeoient la nuit, roche basaltique et scories
  peintes, strates dans le cratère, crête déchiquetée, lac de lave qui bouillonne avec des
  fontaines et des bombes, panache plus épais éclairé par-dessous la nuit, fumerolles
  soufrées, et de petits grondements qui font trembler la caméra près du cratère.
- **Survie douce** : trois jauges (faim, soif, énergie) qui baissent lentement (environ une
  journée de jeu pour la soif, deux pour la faim). Vides, l'explorateur ralentit puis
  s'évanouit et se réveille à son dernier abri ou sur la plage, sans rien perdre. On mange des
  fruits (noix de coco, bananes, mangues, baies), on boit à la cascade, au ruisseau ou dans
  une noix de coco, on dort dans un abri pour passer la nuit. Un « mode balade » dans le menu
  coupe la survie pour ceux qui veulent seulement explorer.
- **Ressources et artisanat** : branches, pierres, fibres, feuilles de palme au sol ; bûches
  en coupant un arbre (il tombe, puis repousse quelques jours plus tard). Outils : hache de
  pierre, gourde, torche, marteau.
- **Construction** : un mode construction avec un aperçu fantôme vert ou rouge devant
  l'explorateur, rotation, puis le bâtiment monte en quelques étapes pendant qu'il martèle.
  Feu de camp, abri de palmes, cabane, maison sur pilotis, établi, potager, puits, clôture,
  ponton, banc, torche plantée, tour de guet. Tout est sauvegardé ; les bâtiments arrêtent
  l'explorateur et on peut entrer dans les maisons. Les villages naissent de ce qu'on pose.
- **Arbres, 3e passe** (tes priorités) : plusieurs formes par espèce (jeune, vieux, penché),
  un sous-bois de jungle plus dense (grandes feuilles, racines, lianes, fleurs), des feuilles
  plus grandes et plus nettes de près.
- **Son et musique** (ajout) : une musique originale douce et contemplative, composée en direct
  par le jeu (piano et nappes, notes espacées, silences ; plus sombre et feutrée la nuit,
  quelques notes de plus quand on découvre un lieu), jamais une reprise d'un jeu existant. Des
  bruitages pour tout : pas selon le sol (sable, herbe, roche, bois, eau), nage, saut et
  réception, souffle après la course, vagues, vent dans les arbres, oiseaux le jour, insectes et
  grenouilles la nuit, grondement du volcan, cascade, crépitement du feu, coups de hache et de
  marteau, cueillette.
