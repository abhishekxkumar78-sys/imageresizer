---
title: "Comment recadrer une photo au ratio exact sans déformation"
slug: "recadrer-photo-ratio-exact"
groupId: "crop-photo-to-exact-aspect-ratio"
date: "2026-12-02"
author: "Équipe ImageResizer"
category: "Guides"
metaTitle: "Recadrer une photo au format exact en ligne (sans envoi)"
metaDescription: "Choisissez 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 ou 3:4 dans votre navigateur, saisissez vos pixels et allégez ensuite le PNG obtenu."
readingTime: "4"
---

Pour couper une photo selon un ratio précis sans écraser les visages ni l'arrière-plan, ouvrez [Rogner l'image](https://www.freeeimageresizer.com/fr/crop), cliquez sur Importer une image, choisissez une proportion sous FORMAT (Libre, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 ou 3:4), ajustez le cadre et cliquez sur Télécharger le recadrage. Tout s'exécute dans votre navigateur et enregistre un fichier cropped-image.png.

Contrairement à un étirement, le recadrage coupe simplement les bords extérieurs. Comme l'outil exporte toujours en PNG, une découpe issue d'une grande photo pèse souvent plusieurs mégaoctets tant que vous ne la passez pas en JPG ensuite.

## Étapes pour recadrer au bon ratio

1. Ouvrez [Rogner l'image](https://www.freeeimageresizer.com/fr/crop) et cliquez sur Importer une image.
2. Sous FORMAT, sélectionnez Libre, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 ou 3:4.
3. Déplacez les poignées sur l'aperçu ou saisissez des valeurs précises dans LARGEUR, HAUTEUR et POSITION X et Y sous ZONE DE CADRAGE.
4. Cliquez sur Télécharger le recadrage pour obtenir cropped-image.png.
5. Si le PNG est trop lourd pour votre usage, convertissez-le sur [PNG en JPG](https://www.freeeimageresizer.com/fr/png-to-jpg).

## Ce que nous avons mesuré sur les ratios

Nous avons testé notre photo JPG de 4000×3000 (1 453 802 octets) sous Chromium 158 pour chaque ratio verrouillé, un format libre saisi au clavier et le passage en JPG. Ces chiffres viennent d'un essai avec une image échantillon sur une version de navigateur et peuvent différer ailleurs :

- Ratio 1:1 : PNG 3000×3000 de 4 713 869 octets
- Ratio 4:3 : PNG 4000×3000 de 5 750 961 octets
- Ratio 3:2 : PNG 4000×2667 de 5 655 915 octets
- Ratio 16:9 : PNG 4000×2250 de 4 573 790 octets
- Ratio 9:16 : PNG 1688×3000 de 1 688 641 octets
- Ratio 2:3 : PNG 2000×3000 de 2 189 818 octets
- Ratio 3:4 : PNG 2250×3000 de 2 873 832 octets
- Mode Libre saisi manuellement (LARGEUR 1200, HAUTEUR 675) : PNG 1200×675 de 88 654 octets
- Passage du PNG 16:9 (4 573 790 octets) vers JPG sur PNG en JPG : réduit à 682 629 octets en gardant 4000×2250 pixels.

Notez le bond de taille sur le recadrage 16:9 en PNG (4 573 790 octets contre 1 453 802 octets pour le JPG de départ), qui retombe à 682 629 octets en JPG aux mêmes dimensions 4000×2250 (la compression JPG étant avec perte, la valeur des pixels peut varier légèrement).

## Bon à savoir après le recadrage

L'outil de recadrage enregistre un PNG, donc l'étape de recadrage elle-même n'ajoute pas de compression JPG. En cas de plafond strict en Ko, vérifiez la notice de votre formulaire puis convertissez cropped-image.png via [PNG en JPG](https://www.freeeimageresizer.com/fr/png-to-jpg). Pour d'autres cas courants de cadrage, lisez aussi notre guide sur les [problèmes de taille photo et signature en ligne](https://www.freeeimageresizer.com/fr/blog/problemes-de-taille-photo-et-signature-sur-les-formulaires-en-ligne).

## Foire aux questions

### Quels ratios prédéfinis figurent sous FORMAT ?

La liste propose Libre, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 et 3:4. Le mode Libre débloque la saisie manuelle de LARGEUR et HAUTEUR.

### Pourquoi le fichier recadré est-il bien plus lourd que mon JPG initial ?

L'outil enregistre systématiquement cropped-image.png au format PNG. Sur notre cliché 4000×3000, la découpe 16:9 atteint 4 573 790 octets en PNG avant de chuter à 682 629 octets une fois passée en JPG.

### Puis-je entrer une largeur, une hauteur et des coordonnées exactes ?

Oui. Les champs LARGEUR, HAUTEUR, X et Y acceptent vos valeurs exactes ; notre test 1200×675 a produit un PNG de 88 654 octets.

### Mes images quittent-elles mon navigateur pendant le recadrage ?

Non. Le chargement, le réglage du cadre et l'exportation restent entièrement locaux dans votre navigateur.
