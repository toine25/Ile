# Une île réaliste : arbres, vent, eau, lumière, surfaces

## Pourquoi
Demande de l'utilisateur, mot pour mot : « Améliore le réalisme de l'eau des surface on ne doit pas voir les coins de chaque objet on ne doit pas voir les arêtes des objet etc ça dois être fluide et propre et on ne dois pas constater que les arbre sois mal fait fait des arbre qui bouge avec le vent des arbre réaliste ».

Style choisi : **« réaliste naturel »**. Les arbres sont faits de milliers de feuilles fines, l'écorce est texturée, le vent souffle par rafales, l'eau reflète et laisse voir le fond, la lumière est douce. Les couleurs tropicales restent vives. L'explorateur et les animaux sont affinés pour ne pas détonner.

Référence envoyée ensuite par l'utilisateur : une capture de Wuthering Waves, avec ce message : « Voilà le genre de graphisme poussé que je souhaite avoir ».
- **On vise son ambiance** :
  - une lumière dorée et contrastée ;
  - les ombres du soleil qui passent à travers les feuillages ;
  - un halo doux sur ce qui brille ;
  - des couleurs étalonnées comme au cinéma ;
  - un ciel avec des nuages ;
  - des feuillages denses et nets.
- **On ne vise pas son niveau exact.** Ce jeu est fait avec Unreal Engine pour consoles et PC, alors que l'île tourne dans un navigateur sur iPhone.

**Look choisi par l'utilisateur (5 déc.) : « façon Wuthering Waves »**, vu sur le prototype avec ces réglages :
- soleil bas et doré, ombres bleutées ;
- feuilles lumineuses à contre-jour ;
- halo ;
- étalonnage bleu-or ;
- image nette ;
- rochers sculptés et fleurs qui brillent.

Les valeurs sont dans le plan de l'étape 1 (`docs/superpowers/plans/2026-12-05-ile-realiste-etape1.md`).

Un prototype jetable a servi à valider l'aspect (`scratch/spike-tree/`, hors du jeu). Ses rendus et une vidéo du vent ont été envoyés à l'utilisateur. Il contient :
- un arbre feuillu : tronc à contreforts, deux niveaux de branches, 1 920 bouquets de feuilles ;
- un cocotier, de l'herbe et un ciel avec nuages ;
- les ombres du soleil, le halo, l'étalonnage et le vent.

Ce qu'on voit aujourd'hui :
- les feuillages sont des boules à facettes (icosaèdres de détail 0 à 1, plus quelques cartes de feuilles) ;
- les troncs et les rochers ont des faces marquées ;
- la lumière est en deux bandes (style dessin animé) ;
- l'eau est un aplat turquoise sans reflet ni transparence ;
- le vent balance tout le feuillage d'un bloc.

## Objectifs
- **Aucune facette, aucun coin, aucune arête visible** sur ce qui est naturel : arbres, plantes, rochers, terrain, eau.
- **Des arbres qui ont l'air vrais de près.** Tronc, branches, bouquets de feuilles découpées, lumière qui passe à travers. Les palmiers ont des palmes fines et souples.
- **Le vent se voit.**
  - Des rafales traversent l'île et on voit la vague passer sur la jungle et l'herbe.
  - Les troncs ploient, les branches oscillent, les feuilles frémissent, les palmes battent.
  - Le vent change doucement de force au fil du temps.
- **L'eau est réaliste.**
  - Elle est transparente dans les lagons, avec le sable et les rochers visibles au fond.
  - Sa couleur dépend de la profondeur : turquoise clair au-dessus du sable, bleu profond au large.
  - Elle reflète le ciel et le soleil, avec des vaguelettes fines par-dessus la houle.
  - Des reflets de lumière dansent sur le fond (caustiques). L'écume est douce et le sable est mouillé au rivage.
  - Mares, ruisseaux et cascade suivent le même rendu.
- **La lumière est naturelle.**
  - Ombre et lumière passent en douceur.
  - Le ciel éclaire par en haut et le sol renvoie un peu de lumière.
  - Les creux sont plus sombres (feuillages, pieds des arbres, rochers).
  - Le lointain est voilé par l'air, et les couleurs sont riches sans saturer.
- **Le jeu reste fluide sur iPhone 13.** Le réglage automatique de qualité (bas, moyen, haut) continue de choisir le niveau de détail.

## Hors sujet
- Photos réelles, modèles téléchargés ou fichiers d'images : tout reste dessiné par le code (approche 1).
- Le gameplay. Les arbres gardent leurs emplacements, leurs espèces, leurs zones solides, la coupe à la hache, les fruits et la repousse. La jungle garde ses chemins.
- Les bâtiments construits gardent leurs formes. Ils profitent seulement de la nouvelle lumière.

## Ce qui serait un échec, même si « ça marche »
- Le jeu saccade sur l'iPhone 13, ou l'iPhone chauffe vite.
- Des arbres qui « sautent » quand on s'approche : changement de détail visible, apparition brutale.
- De près, des feuilles qui ressemblent à des panneaux plats, ou des bouquets qui se répètent à l'identique.
- L'île devient terne ou grise et perd ses couleurs tropicales.
- Le vent fait bouger tout pareil, comme une gelée, ou plie les troncs de façon irréelle.
- L'eau scintille ou montre des motifs qui se répètent (tuiles visibles), ou une grille.

## Contraintes
- three 0.187, un seul code construit par esbuild (`npm run build`), cible Safari 15. Jeu hors connexion (service de l'écran d'accueil).
- Pas de fichier d'image ni de modèle : feuilles, écorces et motifs d'eau sont peints par le code au démarrage, comme `leafTextures.js` aujourd'hui.
- Le démarrage ne doit pas devenir nettement plus long : tout ce qui est préparé au démarrage (images de feuilles, images des arbres lointains) doit rester rapide.
- Les 218 tests automatiques et les tests de démarrage (5 variantes) doivent toujours passer.
- Les niveaux de qualité existants (`QUALITY` dans `src/config.js` : bas, moyen, haut) gardent leur rôle, et le moniteur de fluidité continue de descendre de niveau si besoin.

## Les approches étudiées
- **1. Tout refaire en réaliste dans le moteur actuel, dessiné par le code (choisie).** Le jeu reste léger, hors connexion et cohérent partout. C'est un gros chantier, livré en 4 étapes publiées une par une.
- 2. Modèles 3D et photos téléchargés. Écartée : les arbres tropicaux réalistes gratuits sont rares, c'est lourd (dizaines de Mo sur le téléphone), et ça supporte mal le vent et une jungle de milliers d'arbres.
- 3. Seulement les arbres et l'eau. Écartée : des arbres réalistes sous une lumière de dessin animé sonnent faux.

## Ce qui sera fait, dans cet ordre (chaque étape publiée)

### Étape 1 : lumière naturelle et surfaces lisses
- **Nouvel éclairage partagé.** Il remplace les deux bandes de `toonLightK` (`src/world/shading.js`), donc tous les matériaux changent en même temps. Il comprend :
  - une ombre douce qui s'enroule (pas de bord net) ;
  - un ciel qui éclaire par le haut et un sol qui renvoie sa couleur ;
  - un léger reflet brillant sur ce qui est lisse ou mouillé ;
  - un rendu final « cinéma » qui garde les couleurs sans les brûler ;
  - un voile bleuté sur le lointain.
- **Jour, nuit et lumières.** Le cycle jour/nuit, les feux, la torche et les champignons lumineux gardent leur rôle.
- **Rochers et pierres** : formes plus fines, bosselées, aux normales lisses. Plus aucune facette.
- **Troncs, tiges et racines** : plus de côtés de près, normales lisses.
- **Terrain** : sable fin avec rides, terre et herbe détaillées de près, transitions douces. Plus aucune facette visible.
- **Ombres de contact** : creux plus sombres au pied des arbres, sous les rochers et dans les feuillages, mis dans les couleurs des sommets.
- **Ombres du soleil** (qualités moyen et haut).
  - De vraies ombres portées autour de l'explorateur, grâce à une carte d'ombre qui le suit.
  - Les feuilles y sont découpées, le bord est adouci et les ombres bougent avec le vent.
  - Plus loin, et en qualité bas, le sol reste assombri sous les feuillages.
- **Rendu final « cinéma »**.
  - Un halo doux (bloom) sur le soleil, l'eau et les reflets.
  - Un étalonnage : contraste, saturation mesurée, ombres un peu froides, lumières chaudes et léger vignettage.
  - En qualité bas : l'étalonnage seul, sans halo.
- **Ciel** : un dégradé, un soleil avec son halo et des nuages de beau temps qui défilent lentement.

### Étape 2 : arbres réalistes et vent
- **Arbres feuillus** (feuillu, fromager, figuier, acacia, baobab, pin, hibiscus, laurier des nuages, buisson…) :
  - un tronc qui s'affine, deux ou trois niveaux de branches, une écorce texturée ;
  - un feuillage fait de bouquets de feuilles découpées au bout des branches, sans aucune boule visible ;
  - un éclairage du feuillage comme un volume doux ;
  - la lumière qui traverse les feuilles à contre-jour, et des variations de teinte d'une feuille à l'autre.
- **Palmiers, cocotiers, bananiers, fougères, bambous** : stipes lisses annelés, palmes fines qui retombent, folioles qui bougent.
- **Images de feuilles** peintes en plus grand et plus réalistes : formes de vraies feuilles, nervures, teintes variées.
- **Distance.** De près, l'arbre complet. À mi-distance, moins de bouquets mais plus grands. Au loin, une image de l'arbre préparée au démarrage sous plusieurs angles. Les changements se font en fondu progressif, pour ne jamais voir un arbre « sauter ».
- **Vent :**
  - une direction et une force globales qui varient lentement ;
  - un champ de rafales qui se déplace sur l'île ;
  - trois mouvements superposés : le tronc ploie (plus fort en haut), les branches se balancent chacune à son rythme, les feuilles frémissent vite ;
  - l'herbe suit les mêmes rafales ;
  - le bruit du vent dans les feuilles suit les rafales quand le son le permet.

### Étape 3 : l'eau
- **L'océan garde sa houle** (Gerstner, partagée avec la nage). Par-dessus :
  - **transparence** : on voit le fond, avec une couleur et une clarté qui dépendent de la profondeur, calculée depuis le relief ;
  - **reflets** du ciel et du soleil, plus forts quand on regarde l'eau de biais ;
  - **vaguelettes fines** qui défilent, peintes par le code, sans motif répété visible ;
  - **le rivage** : écume douce, vague qui lèche le sable, sable mouillé plus sombre ;
  - **le fond** : caustiques qui dansent sur le sable et les rochers sous l'eau.
- **Reflet de l'île dans l'eau** : en qualité « haut » seulement (il coûte un second rendu, en petit). En bas et moyen, l'eau reflète le ciel.
- **Mares, ruisseaux, sources chaudes et cascade** reçoivent le même rendu, à leur échelle.

### Étape 4 : explorateur et animaux affinés
- Normales lisses, un peu plus de détail sur les formes.
- Matières naturelles : peau, tissu, fourrure, plumes, carapaces, sous la nouvelle lumière.
- Les silhouettes et les animations restent les mêmes.

## Fluidité et vérification
- Chaque étape est mesurée avec `scratch/perf.mjs`, qui compare le coût d'une image entre l'ancien et le nouveau jeu sur les mêmes vues.
- **Règle** : en qualité « bas », chaque étape ne doit pas coûter plus que le niveau « moyen » d'aujourd'hui. Le moniteur de fluidité reste la sécurité sur l'iPhone.
- **Avant et après** : des captures (plage, lagon, jungle de près, palmier de près, au loin, nuit) sont prises avant et après chaque étape et envoyées à l'utilisateur.
- **Tests** : tests automatiques pour ce qui est calculable (vent, champ de rafales, géométrie sans facettes : normales lisses aux sommets partagés, nombre de côtés). Tests de démarrage à chaque étape.

## Mes choix (à corriger si besoin)
- Ordre des étapes : lumière, puis arbres, puis eau, puis personnages. La lumière vient d'abord, parce que tout le reste en dépend.
- Les ombres portées du soleil se limitent à une zone autour de l'explorateur, en qualités moyen et haut, pour rester fluide sur iPhone.
  - Au-delà, le sol sous les feuillages est assombri (carte de couvert existante) et les pieds d'arbres ont des ombres de contact.
  - La zone se fond sans bord visible.
- Reflet de l'île dans l'eau en qualité « haut » seulement.
- Les arbres lointains sont des images préparées au démarrage, invisibles en tant que telles grâce au fondu.
- La jungle garde le même nombre d'arbres (leurs emplacements comptent pour le jeu). Seul leur détail baisse avec la distance.
- Le vent va de la brise aux bonnes rafales tropicales, sans tempête.
- Pas de vue sous l'eau : l'explorateur nage en surface, comme aujourd'hui.

## Laissé au constructeur
- Les formules exactes de lumière et d'eau, les tailles des images peintes, les distances de changement de détail, le nombre de bouquets par arbre.
- Les budgets de triangles et d'appels de dessin, tenus par la règle de fluidité ci-dessus.
