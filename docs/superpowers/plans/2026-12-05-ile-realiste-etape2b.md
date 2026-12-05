# Île réaliste, étape 2b : arbres en vraies feuilles — notes d'exécution

**Spec:** `docs/superpowers/specs/2026-12-05-ile-realiste-design.md` (Étape 2 : « un feuillage fait de bouquets de feuilles découpées au bout des branches, sans aucune boule visible », « images de feuilles peintes en plus grand », « changements en fondu progressif »).
**User (5 Dec):** "Oui" to the rest of step 2, after "Maximal" (beauty first on moyen/haut).

Done, test-first:
1. Leaf atlas 1024 px (cells of 512), drawn in cell units; the broad spray is a rounded bunch of leaves fanning every way (`tests/leafTextures.test.js`).
2. Crowns with boughs (feuillu, fromager, figuier, acacia): branches from the trunk top to each clump, 4 twigs per clump, 5–6 leaf sprays per twig; only the crown's heart stays a leafy ball, smaller and darker, its outline frayed with leaf shapes (`tests/plants.test.js`, `tests/shading.test.js`). Leaf-card cap per tree 300 → 480 triangles.
3. Near/far cross-fade over [0.8·hi, hi]: the far model comes in around the near one over the first half, the near one goes over the second, blended per pixel by alpha to coverage; bas swaps at once (`QUALITY.bas.lodFade = false`) to stay as fast as step 1 (`tests/lodfade.test.js`).

Rulings: card cap raised (perf measured); dithered cross-fade (bayer) replaced by alpha to coverage after captures showed a screen-door pattern; complementary alpha would leave holes, hence the two halves; bas without cross-fade (the band draws both models: +10–27 % on bas otherwise).
Perf (SwiftShader): bas = step 1; moyen +14–24 %.
Deferred: far-tree images under several angles (impostors) — the far model stays clumps, now with frayed outlines; palms/bananas/ferns/bamboo unchanged in this pass; baobab, buisson, hibiscus, pin keep their clumps.
