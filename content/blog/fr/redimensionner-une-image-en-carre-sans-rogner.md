---
title: "Redimensionner une image en carré sans rogner : Ajuster, Remplir, Étirer"
slug: "redimensionner-une-image-en-carre-sans-rogner"
groupId: "resize-image-to-square-without-cropping"
date: "2026-12-10"
author: "Équipe ImageResizer"
category: "Guides"
metaTitle: "Redimensionner en carré sans rogner (Ajuster vs Remplir)"
metaDescription: "Passez une photo 4:3 en 1080×1080 sans couper les bords. Comparatif chiffré entre Ajuster avec bandes blanches, Remplir à 75%, Étirer et Rogner 1:1."
readingTime: "5"
---

Pour transformer une image rectangulaire en carré sans couper les bords ni écraser les proportions, ouvrez l'outil principal [Redimensionner](https://www.freeeimageresizer.com/fr/) d'ImageResizer, passez "Redimensionner par" sur "Dimensions", saisissez deux valeurs égales comme 1080 dans "Largeur" et "Hauteur" puis laissez "Mode d'ajustement" sur "Ajuster (redimensionner sans rogner)". L'image reste entière et les espaces libres prennent une couleur de fond blanche.

Le même panneau propose aussi "Remplir (rogner pour remplir)" et "Étirer (ignorer les proportions)", tandis que la page [Rogner](https://www.freeeimageresizer.com/fr/crop) permet de déplacer manuellement le cadrage 1:1.

## Étapes pour mettre une image au format carré sans rogner

1. Ouvrez [Redimensionner](https://www.freeeimageresizer.com/fr/) puis cliquez sur "Sélectionner des images".
2. Changez "Redimensionner par" de "Pourcentage" vers "Dimensions".
3. Tapez la même valeur dans "Largeur" et "Hauteur" (1080 et 1080 par exemple). Si vous voyez l'option "Ne jamais agrandir", lisez son libellé avant de la modifier.
4. Sélectionnez "Ajuster (redimensionner sans rogner)" sous "Mode d'ajustement" pour préserver les bords.
5. Choisissez "JPEG", "PNG" ou "WebP" sous "Format", gardez "Qualité" sur 85, cliquez sur "Traiter l'image" puis sur "Télécharger".

## Nos mesures sur 1080×1080 et sur Rogner 1:1

Nous avons traité notre photo JPG 4000×3000 (1 453 802 octets, ratio 4:3) à 1080×1080 en JPEG "Qualité" 85, contrôlé la zone coupée par "Remplir (rogner pour remplir)" grâce à un visuel 1600×1200 à 4 bandes verticales (200 px rouge, 600 px vert, 600 px bleu, 200 px jaune), puis effectué un recadrage 1:1 sur [Rogner](https://www.freeeimageresizer.com/fr/crop). Ces chiffres proviennent d'un test dans un navigateur (Chromium) et peuvent varier légèrement avec d'autres fichiers et navigateurs :

- "Ajuster (redimensionner sans rogner)" en 1080×1080 : 83 461 octets ; le coin (0,0), le haut (540,5) et le bas (540,1075) donnent du blanc pur RGB 255, 255, 255, gardant 100 % du cliché avec marges blanches.
- "Remplir (rogner pour remplir)" en 1080×1080 : 106 567 octets sans bandes blanches (coin RGB 173, 125, 163 ; haut RGB 236, 130, 222 ; bas RGB 254, 129, 246). Par géométrie (3000 sur 4000), ce mode garde 75 % de la largeur et 100 % de la hauteur.
- Test des bandes 1600×1200 en mode Remplir à 1080×1080 : le point gauche (5,540) lit vert RGB 40, 200, 40 et le droit (1075,540) lit bleu RGB 40, 41, 220, confirmant le rognage des 12,5 % rouges à gauche et 12,5 % jaunes à droite (25 % de largeur coupés).
- "Étirer (ignorer les proportions)" en 1080×1080 : 94 148 octets sans bandes blanches, conservant 100 % de la scène en comprimant les 4000 pixels de large par rapport aux 3000 de haut.
- [Rogner](https://www.freeeimageresizer.com/fr/crop) préréglage 1:1 : exporte un PNG (cropped-image.png) de 3000×3000 pixels pesant 4 713 869 octets.

## Choisir Ajuster, Remplir, Étirer ou Rogner

Gardez "Ajuster (redimensionner sans rogner)" si les bords contiennent du texte ou des sujets proches du cadre et que les bandes blanches conviennent. Passez sur "Remplir (rogner pour remplir)" si la vignette doit occuper tout le carré et que le sujet reste centré dans les 75 % du milieu.

Évitez "Étirer (ignorer les proportions)" sur les visages et logos sous peine de déformation. Si le sujet principal se trouve décalé sur un côté, utilisez [Rogner](https://www.freeeimageresizer.com/fr/crop) (qui exporte un PNG plus volumineux) et lisez [Recadrer ou redimensionner : lequel choisir](https://www.freeeimageresizer.com/fr/blog/recadrer-ou-redimensionner-lequel-choisir). Vérifiez la notice de votre formulaire si les bordures blanches sont refusées.

## Questions fréquentes

### "Ajuster (redimensionner sans rogner)" supprime-t-il des bords de la photo ?

Non. L'image entière reste intacte et seules les zones hautes et basses jusqu'à 1080×1080 reçoivent un fond blanc RGB 255, 255, 255.

### Quelle part d'une image 4:3 disparaît avec "Remplir (rogner pour remplir)" en carré ?

Ce mode conserve 100 % de la hauteur et 75 % de la largeur centrée, coupant donc 12,5 % à gauche et 12,5 % à droite.

### Pourquoi l'export Rogner 1:1 pèse-t-il 4 713 869 octets contre 106 567 octets en Remplir ?

Parce que Rogner sauvegarde en plein format 3000×3000 au format PNG sans perte, alors que Redimensionner réduit à 1080×1080 en JPG.

### Mes fichiers sont-ils envoyés sur un serveur lors du passage au carré ?

Non. Le traitement reste local dans votre navigateur sans transfert en ligne.
