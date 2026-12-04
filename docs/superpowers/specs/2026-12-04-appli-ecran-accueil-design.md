# Le jeu en appli sur l'écran d'accueil de l'iPhone

## Pourquoi
Par le lien claude.ai, le jeu tourne dans une page claude.ai. Résultat : des barres noires et l'interface du navigateur quand on tourne le téléphone, et une sauvegarde qui n'est pas garantie. L'utilisateur veut un vrai plein écran, une progression qui reste sauvegardée et une icône comme une appli.

## Les voies étudiées
- **A. Appli sur l'écran d'accueil (choisie).** Le jeu est en ligne sur une page à l'utilisateur, puis ajouté depuis Safari avec « Sur l'écran d'accueil ». On obtient une icône, le plein écran sans barres, le jeu hors connexion, une sauvegarde gardée sur le téléphone et les mises à jour automatiques. C'est gratuit, sans Mac. Limites : ce n'est pas sur l'App Store, et ça reste du web en dessous.
- B. Vraie appli compilée avec Xcode. Écartée pour l'instant : il n'y a pas de Mac.
- C. Appli fabriquée en ligne puis installée depuis le PC Windows avec Sideloadly. Écartée : il faut la réinstaller tous les 7 jours, et c'est plus technique. On pourra la reprendre plus tard si l'utilisateur veut une « vraie » appli.

## Ce qui sera fait
1. **Icône et fiche d'appli (manifest).**
   - Nom « Île » et icône dessinée par le code : une île avec un palmier sur une mer turquoise.
   - Trois tailles d'icône : 180, 192 et 512 px.
   - Ouverture en plein écran, barre d'état transparente, couleur de fond du jeu au lancement.
2. **Hors connexion.**
   - Un petit service garde le jeu (page, code, icônes) sur le téléphone, donc l'appli s'ouvre sans réseau.
   - Une nouvelle version publiée se télécharge en arrière-plan. Elle s'applique au lancement suivant, avec le message « Mise à jour installée ».
3. **Sauvegarde.**
   - Le jeu sauvegarde déjà toutes les 10 s et quand on quitte. Dans l'appli de l'écran d'accueil, cette sauvegarde reste sur le téléphone.
   - On demande au téléphone de la garder durablement (stockage persistant).
   - La progression du lien claude.ai ne passe pas dans l'appli : l'appli démarre une nouvelle partie.
4. **Plein écran.**
   - En paysage, l'image va jusqu'aux bords, encoche comprise. Les boutons restent hors de l'encoche (c'est déjà géré).
   - Tenu en portrait, le jeu continue de se tourner tout seul.
5. **Hébergement sur GitHub.**
   - Dépôt public `ile` sur le compte GitHub de l'utilisateur.
   - Branche `main` : le code source du jeu. Aujourd'hui, ce code n'existe que sur la machine cloud temporaire de cette session. Le pousser sur GitHub le met à l'abri.
   - Branche `gh-pages` : le jeu construit, servi par GitHub Pages.
   - Une commande `npm run pages` construit le jeu et le publie. Le lien claude.ai continue d'être mis à jour aussi.

## Ce que l'utilisateur fait (une fois)
1. Sur github.com, créer un dépôt vide nommé `ile`, public.
2. Si besoin : Réglages du dépôt → Pages → source « gh-pages ». Je dirai si c'est nécessaire après le premier envoi.
3. Ouvrir l'adresse du jeu dans Safari, puis Partager → « Sur l'écran d'accueil ».

## Hors sujet ici
- App Store, et appli native avec Xcode ou Sideloadly.
- Exporter ou importer une sauvegarde. Ce sera dans le menu (Task 12).

## Laissé au constructeur
- Le dessin exact de l'icône.
- La stratégie de cache du service. Contrainte : ne jamais rester bloqué sur une vieille version.
- Les tests : vérifier le manifest, le service (hors connexion) et l'affichage plein écran simulé dans Chromium. Les tests automatiques et les tests de démarrage existants doivent toujours passer.
