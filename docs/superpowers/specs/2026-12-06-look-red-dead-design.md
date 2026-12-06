# Look « façon Red Dead 2 » : couleurs, lumière et vraies matières

## Pourquoi
Demande de l'utilisateur (6 déc.), mot pour mot : « les couleurs il faut les revoir je veux vraiment avoir des couleurs type red dead 2 ».
Il a envoyé une capture du jeu en plein jour sur iPhone :
- un sable jaune vif ;
- une mer turquoise ;
- une jungle très verte.
Le look actuel vient d'un choix du 5 déc. (« façon Wuthering Waves »), qu'il remplace : saturation +30 %, contraste 1,32, étalonnage bleu-or, rendu « dessin animé ».

Ses réponses :
- jusqu'où aller : **« Aussi les matières »**, c'est-à-dire changer aussi le rendu des surfaces et pas seulement les couleurs ;
- comment : **B. « Photos partout »**, c'est-à-dire de vraies matières photographiées. Il accepte que le jeu passe d'environ 1 Mo à 10–20 Mo et que le premier chargement soit plus long ;
- l'ordre des chantiers : **look, puis survie, puis constructions**. Ce look sert donc de base aux animaux et aux constructions des chantiers suivants.

On vise **l'ambiance** de Red Dead Redemption 2, pas une copie :
- la lumière naturelle, souvent dorée ;
- des couleurs naturelles et un peu éteintes ;
- de la brume et de l'air visible au loin ;
- des ombres profondes mais lisibles ;
- des surfaces réalistes : sable, roche, écorce, terre.

On ne reprend ni ses images, ni ses lieux, ni ses personnages. Ce jeu-là tourne sur console ; l'île tourne dans un navigateur sur iPhone 13.

## Objectifs
1. **Matières photographiées partout.** Sol, roches, falaises, volcan, écorces, troncs couchés, feuilles, constructions et habits de l'explorateur prennent l'aspect de vraies matières :
   - couleur ;
   - relief fin (carte de normales) ;
   - mat ou brillant, comme le sable mouillé.
   Le sol mélange ses matières selon le terrain (plage, savane, jungle, forêt, falaises, volcan), comme aujourd'hui avec les couleurs peintes.
2. **Lumière réaliste.**
   - L'éclairage « toon » s'en va : contours lumineux, bande d'ombre nette, couleurs peintes saturées.
   - Il est remplacé par une lumière douce et naturelle : soleil, ciel et rebond du sol, ombres du soleil, reflets selon la matière.
3. **Étalonnage façon cinéma réaliste.**
   - Couleurs moins saturées.
   - Ombres moins bleues, hautes lumières chaudes sans brûler.
   - Contraste naturel avec des noirs profonds.
   - Brume qui bleuit et pâlit le lointain.
   - Ciel moins « bleu électrique ».
4. **Journée façon Red Dead.** Matins et soirs longs et dorés, midi plus doux, nuit au clair de lune lisible (déjà fait le 6 déc. : ne pas reperdre la lisibilité).
5. **Aucune répétition visible.** Une photo répétée sur le sol ne doit pas montrer de motif en damier ni de coutures, ni de près ni de loin.

## Non-objectifs (ce chantier)
- Changer les formes : arbres, plantes, explorateur, animaux et bâtiments gardent leur géométrie actuelle. On change ce qui les recouvre, pas leur silhouette.
- La survie (mort, prédateurs) et les nouvelles constructions : ce sont les chantiers 2 et 3.
- Le comportement des animaux.
- L'interface : boutons, jauges, carte et barre d'objets restent comme aujourd'hui.

## Calls de Claude, à vérifier par l'utilisateur
- **Brins d'herbe.** Ils gardent leur forme (trop fins pour une photo) mais prennent les couleurs naturelles du nouveau look : vert-olive, paille dorée en savane.
- **Animaux.** Ils gardent leur forme. Leurs couleurs deviennent naturelles, avec un grain de pelage, de plumes ou de carapace photographié par-dessus.
- **Explorateur.** Les habits prennent une vraie matière : toile, cuir. La peau garde une couleur unie naturelle, sans photo.
- **Ce qui ne change pas de nature.** La lave, le feu, les torches, les champignons lumineux et les lucioles gardent leur lueur. Seule leur couleur s'accorde au nouveau look.

## Anti-objectifs (échec même si « ça marche »)
- **Le jeu saccade sur iPhone 13.**
  - Au niveau haut, il doit rester au-dessus d'environ 30 images/s en se promenant.
  - S'il n'y arrive pas, le réglage automatique (seuil 32 i/s) baisse la qualité.
  - Chaque niveau doit avoir de quoi alléger : matières plus simples au loin, moins de relief fin.
- **Une image plus floue qu'aujourd'hui.** La résolution native du 6 déc. reste.
- **Une nuit de nouveau illisible.**
- **Une interface qui disparaît** sur un sol plus sombre : les boutons et jauges doivent rester lisibles.
- **Le jeu qui ne marche plus hors ligne,** ou une mise à jour qui casse une partie sauvegardée.
- **Un premier lancement qui reste bloqué** sans montrer d'avancement pendant le téléchargement des photos.
- **Des tuiles qui se voient** (damier, coutures, motif répété).
- **Un sol qui « clignote »** au loin (moirage) quand on bouge.

## Contraintes
- **Navigateur et appareil.** Three.js 0.187 dans un navigateur, sur iPhone 13 (WebKit, dans Brave). WebGL2 est disponible.
- **Images autorisées.**
  - Le jeu cesse d'être « un seul fichier sans images » : leafTextures.js le disait, cette règle tombe.
  - Les photos sont livrées à côté du jeu, dans dist/, sur GitHub Pages et dans l'artefact claude.ai.
  - Le service worker les met en cache pour le hors-ligne.
  - tests/update.mjs doit toujours afficher UPDATE OK.
- **Sources.**
  - Uniquement des matières CC0 de Poly Haven et d'ambientCG. L'accès est ouvert dans l'environnement « Ile ».
  - Une ligne de crédits les cite (CC0 ne l'exige pas, c'est une politesse).
- **Poids.**
  - Total ajouté visé : 20 Mo au plus.
  - La mémoire graphique ajoutée reste raisonnable pour un iPhone (ordre de grandeur : 150 Mo au plus).
- **Repli.** Si les photos ne se chargent pas, ou sur un appareil trop faible, le jeu garde un rendu correct avec des couleurs unies réglées sur le nouveau look. Il ne doit jamais rester noir ni bloqué.
- **Une seule île.** Même île, même graine, mêmes sauvegardes.
- **Outils et tests.**
  - On garde la chaîne actuelle : esbuild, vitest, tests de fumée Playwright avec SwiftShader.
  - Les variantes de fumée (niveaux, iPhone SE, sans stockage, hors ligne) restent vertes.

## Approches considérées
- **A. Matières calculées par le jeu** : rien à télécharger, mais réalisme limité de près.
- **B. Photos partout (choisie par l'utilisateur)** : le plus réaliste. En contrepartie :
  - le jeu pèse plus lourd ;
  - le premier chargement est plus long ;
  - l'iPhone travaille plus ;
  - il faut un accès réseau aux sites de matières, accordé le 6 déc.
- **C. Mélange** (photos pour le sol et les roches, calcul pour les plantes) : plus léger. Recommandé par Claude, non retenu.

## Ce qui est décidé
- **Matières à photographier**, au minimum :
  - sable sec ;
  - sable mouillé ou de plage ;
  - herbe ou sol de savane ;
  - sol de jungle (feuilles mortes, terre) ;
  - sol de forêt ;
  - roche ;
  - falaise ;
  - roche volcanique sombre et cendre ;
  - écorce, une ou deux selon les arbres ;
  - bois de construction (planches, rondins) ;
  - feuilles ;
  - un tissu pour les habits.
- **Feuilles.** Les feuillages prennent des feuilles photographiées (atlas de feuilles avec transparence, par exemple les « LeafSet » d'ambientCG) quand une photo convient à l'espèce. Les espèces tropicales sans photo adaptée (palmes, bananier, oreille d'éléphant, plantes carnivores) gardent leur forme peinte, mais avec :
  - des couleurs naturelles ;
  - un grain de feuille photographié par-dessus (nervures, surface).
- **Mer réaliste** (réponse du 6 déc.) : turquoise clair seulement en eau peu profonde sur le sable, bleu profond et plus sombre au large. Les reflets du ciel et l'écume deviennent plus vrais.
- **Le chargement montre l'avancement** du téléchargement des photos dans la barre existante (« Les forêts poussent… », etc.).

## Laissé au constructeur (décisions de Claude, à noter dans le plan)
- **Choix des photos.** Le choix exact de chaque photo, sa taille (512 à 2048 px), son format et sa compression : JPEG/WebP, ou KTX2/Basis si le gain en mémoire le justifie.
- **Application au sol.** La façon de poser les photos sans coutures sur une géométrie sans UV adaptées :
  - projection selon les trois axes (triplanaire) ;
  - mélange à deux tirages ;
  - échelles multiples ;
  - rotation par zone ;
  - tableaux de textures.
  Le sol ne mélange que les deux ou trois matières dominantes d'un point.
- **Valeurs et paliers.**
  - Les valeurs de l'étalonnage, de la brume et de la palette du ciel, réglées à l'œil sur des captures de l'île.
  - Ce que chaque niveau de qualité garde ou retire.
- **Repli.** La forme exacte du repli en couleurs unies.
- **Crédits.** Où placer la ligne de crédits : carnet, écran titre ou fichier.

## Vérification attendue
- **Tests et smoke.** Les tests vitest existants restent verts ; on ajoute des tests pour le chargement des photos, le repli, le cache hors ligne et les nouvelles valeurs de l'étalonnage. Toutes les variantes de smoke sont vertes, et tests/update.mjs affiche UPDATE OK.
- **Captures avant/après** envoyées à l'utilisateur :
  - plage ;
  - jungle ;
  - savane ;
  - falaises ;
  - volcan ;
  - village ;
  - gros plan sur l'explorateur ;
  - matin doré, midi, soir et nuit.
- **Mesure de l'impact.** Une mesure sur le simulateur ; sur l'iPhone de l'utilisateur, on demande un retour : fps et niveau, en touchant trois fois le haut de l'écran.
