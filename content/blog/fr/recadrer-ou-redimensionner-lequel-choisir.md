---
title: "Recadrer ou redimensionner : lequel choisir et quel mode utiliser"
slug: "recadrer-ou-redimensionner-lequel-choisir"
groupId: "crop-vs-resize-which-to-use"
date: "2026-12-02"
author: "Équipe ImageResizer"
category: "Guides"
metaTitle: "Recadrer ou redimensionner : Ajuster, Remplir et Étirer"
metaDescription: "Comparez recadrage PNG et redimensionnement JPG avec des tests réels à 1200×900 et 1080×1080 selon les modes Ajuster, Remplir et Étirer."
readingTime: "5"
---

Recadrer consiste à couper les bords extérieurs d'une photo pour ajuster sa composition sans la déformer, alors que redimensionner met l'image entière à l'échelle vers une nouvelle taille ou un fichier plus léger. Dans ImageResizer, passez par [Rogner l'image](https://www.freeeimageresizer.com/fr/crop) pour choisir manuellement la zone à garder, ou ouvrez [Redimensionner l'image](https://www.freeeimageresizer.com/fr/) pour fixer des pixels cibles en JPG ou comparer Ajuster, Remplir et Étirer.

Bien choisir évite les bordures blanches inattendues, les sujets déformés ou les PNG très lourds.

## Comment régler le redimensionnement sur l'accueil

1. Ouvrez [Redimensionner l'image](https://www.freeeimageresizer.com/fr/) et cliquez sur Sélectionner des images.
2. Sous Redimensionner par, choisissez Dimensions puis indiquez Largeur et Hauteur.
3. Sous Mode d'ajustement, choisissez Ajuster (redimensionner sans rogner), Remplir (rogner pour remplir) ou Étirer (ignorer les proportions).
4. Réglez Couleur d'arrière-plan, choisissez Format (JPEG, PNG ou WebP) et Qualité dans Sortie, gardez Ne jamais agrandir coché, cliquez sur Traiter l'image puis sur Télécharger.

Pour décaler le cadre sur un portrait excentré, préférez [Rogner l'image](https://www.freeeimageresizer.com/fr/crop).

## Ce que nous avons mesuré sur chaque méthode

Nous avons testé notre JPG 4000×3000 (1 453 802 octets) sous Chromium 158 (Qualité 85, JPEG) et au ratio 1:1 sur l'outil de recadrage. Ces chiffres reflètent un essai avec un fichier échantillon dans une version de navigateur et peuvent varier légèrement ailleurs :

- Largeur 1200 sans Hauteur imposée (Ajuster, JPEG, Qualité 85) : 1200×900 pixels pour 89 289 octets.
- Largeur 1080 et Hauteur 1080 en Ajuster (redimensionner sans rogner) : 1080×1080 pour 83 177 octets ; coin (5, 5) et haut central (540, 5) à RGB 255, 255, 255 en raison des bandes blanches en haut et en bas.
- Largeur 1080 et Hauteur 1080 en Remplir (rogner pour remplir) : 1080×1080 pour 106 214 octets ; coin (5, 5) à RGB 176, 128, 166 et haut central (540, 5) à RGB 236, 130, 222 sans aucune bande blanche.
- Largeur 1080 et Hauteur 1080 en Étirer (ignorer les proportions) : 1080×1080 pour 93 741 octets ; coin (5, 5) à RGB 150, 127, 145 et haut central (540, 5) à RGB 236, 130, 222 en comprimant tout le cadre 4000×3000 dans du 1080×1080 sans conserver ses proportions.
- Rogner 1:1 : exporte systématiquement en PNG (cropped-image.png) à 3000×3000 pixels pour 4 713 869 octets.

## Conseils pratiques pour trancher

Utilisez Remplir pour obtenir vite un carré JPG plein cadre centré, Ajuster quand aucun bord ne doit disparaître, et réservez Étirer aux fonds abstraits. Comme l'outil de rognage enregistre toujours du PNG volumineux, vérifiez la notice de votre formulaire en cas de limite de poids et consultez notre guide [redimensionner sans perdre en qualité](https://www.freeeimageresizer.com/fr/blog/redimensionner-une-image-sans-perdre-en-qualite).

## Foire aux questions

### Pourquoi voit-on des bandes blanches en haut et en bas en 1080×1080 ?

En mode Ajuster (redimensionner sans rogner), la photo 4000×3000 est réduite pour tenir entière dans 1080×1080 et le vide restant prend la Couleur d'arrière-plan (blanc RGB 255, 255, 255).

### Quelle différence entre Remplir et la page Rogner l'image ?

Remplir recadre au centre automatiquement et produit du JPG léger (106 214 octets à 1080×1080). La page Rogner l'image laisse déplacer le cadre librement, mais exporte en PNG (4 713 869 octets à 3000×3000 en 1:1).

### Pourquoi Étirer modifie-t-il l'aspect des personnes ?

Étirer (ignorer les proportions) force les 4000 pixels de large à entrer dans 1080 pixels sans rogner les côtés, ce qui compresse horizontalement le sujet.

### Les images sont-elles traitées localement ?

Oui. Les deux outils travaillent uniquement dans votre navigateur sans envoi sur serveur.
