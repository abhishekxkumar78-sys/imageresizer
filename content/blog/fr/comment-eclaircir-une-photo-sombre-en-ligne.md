---
title: "Comment éclaircir une photo sombre en ligne : Luminosité, Exposition et Gamma"
slug: "comment-eclaircir-une-photo-sombre-en-ligne"
groupId: "how-to-brighten-a-dark-photo-online"
date: "2026-12-10"
author: "Équipe ImageResizer"
category: "Guides"
metaTitle: "Éclaircir une photo sombre : Luminosité vs Exposition vs Gamma"
metaDescription: "Comparez Luminosité, Exposition et Gamma sur une image sombre dans votre navigateur avec mesures de luminance, noirs à 0 et écrêtage blanc."
readingTime: "5"
---

Lorsqu'une photo prise en intérieur ressort trop sombre, pousser le mauvais curseur transforme les noirs en gris terne ou brûle les fenêtres claires en blanc uni. Ouvrez l'outil [Éditer](https://www.freeeimageresizer.com/fr/edit) d'ImageResizer, importez votre image, essayez "Gamma" vers 1,5 ou 2,0 (ou associez "Exposition" +0,5 avec "Gamma" 1,4) et exportez votre copie directement dans le navigateur sans transfert vers un serveur.

Bien que "Luminosité", "Exposition" et "Gamma" rendent une scène plus claire, leur calcul n'agit pas de la même manière sur les ombres et les hautes lumières. Les mesures ci-dessous montrent pourquoi l'un préserve les noirs tandis qu'un autre les délave.

## Étapes pour éclaircir une image sombre

1. Ouvrez [Éditer](https://www.freeeimageresizer.com/fr/edit) et cliquez sur "Sélectionner une image" ou glissez la photo dans la zone d'aperçu.
2. Laissez "Luminosité" proche de 0 pour garder des noirs profonds, puis montez "Gamma" autour de 1,5 ou 2,0 afin de relever d'abord les tons moyens et sombres.
3. Si l'image entière manque de lumière sans zones déjà blanches, ajoutez un léger gain d'"Exposition" (par exemple +0,5) combiné à un ajustement doux de "Gamma".
4. Maintenez le bouton "Maintenir pour comparer" afin de revoir l'original sombre, ou cliquez sur "Réinitialiser" pour annuler vos réglages.
5. Choisissez "JPG", "PNG" ou "WebP" dans "Format de sortie" et cliquez sur "Télécharger".

## Ce que nous avons mesuré sur une copie sombre 4000×3000

Nous avons préparé une copie assombrie de l'image de test (le fichier 4000×3000 réduit en luminosité par un facteur 0,35 et enregistré en JPG qualité 95 pour 838 056 octets), puis testé chaque curseur sur [Éditer](https://www.freeeimageresizer.com/fr/edit) avec sortie PNG. Ces chiffres proviennent d'un test dans un navigateur (Chromium) et peuvent varier légèrement avec d'autres fichiers et navigateurs :

- Base (copie assombrie de l'image de test) : luminance moyenne 37,82 ; 0 % de pixels écrêtés à 255 ; et 58,308 % de pixels noirs à 0.
- "Luminosité" +30 : PNG 634 663 octets, luminance moyenne 67,8, 0 % à 255 et 0 % à 0.
- "Luminosité" +60 : PNG 634 616 octets, luminance moyenne 97,8, 0 % à 255 et 0 % à 0.
- "Exposition" +0,5 : PNG 786 124 octets, luminance moyenne 53,61, 0 % à 255 et 46,901 % à 0.
- "Exposition" +1,0 : PNG 907 504 octets, luminance moyenne 75,68, 0,64 % écrêté à 255 et 45,696 % à 0.
- "Gamma" 1,5 : PNG 842 144 octets, luminance moyenne 58,87, 0 % à 255 et 46,049 % à 0.
- "Gamma" 2,0 : PNG 1 029 807 octets, luminance moyenne 74,71, 0 % à 255 et 42,325 % à 0.
- Réglage combiné ("Exposition" +0,5 et "Gamma" 1,4) : PNG 908 619 octets, luminance moyenne 70,52, 0 % à 255 et 46,242 % à 0.

Dans ce test, "Gamma" a relevé les tons moyens avec moins d'écrêtage à 255 : "Gamma" 2,0 atteint 74,71 de luminance moyenne avec 0 % à 255, contre "Exposition" +1,0 à 75,68 et 0,64 % écrêté à 255. Sur la copie assombrie, 58,308 % des pixels avaient un canal à 0 ; après "Luminosité" +30 ce taux est passé à 0 %, après "Gamma" 2,0 à 42,325 % et après "Exposition" +1,0 à 45,696 %. C'est donc "Luminosité" qui a fait disparaître les noirs purs lors de notre test.

## Quand choisir Gamma, Exposition ou Luminosité

Utilisez "Gamma" en priorité si les visages sont dans l'ombre alors que l'arrière-plan reste clair. Employez une "Exposition" modérée (+0,5 est resté à 0 % à 255 dans ce test) si la photo entière est sous-exposée sans zones blanches. Le duo "Exposition" +0,5 et "Gamma" 1,4 monte la luminance à 70,52 avec 0 % à 255 dans ce test.

Réservez "Luminosité" à une petite retouche ; notez qu'un export JPG reste destructif, et que lors de notre test les fichiers JPG, PNG et WebP exportés ne contenaient aucune donnée EXIF de l'original. Pour ajuster ensuite les dimensions d'une image proprement, lisez le guide [redimensionner une image sans perdre en qualité](https://www.freeeimageresizer.com/fr/blog/redimensionner-une-image-sans-perdre-en-qualite), et vérifiez la notice de votre formulaire avant un envoi officiel.

## Questions fréquentes

### Quel curseur éclaircit les ombres sans brûler les blancs ?

Dans ce test, "Gamma" 2,0 a porté la luminance de 37,82 à 74,71 avec 0 % de pixels écrêtés à 255, alors qu'"Exposition" +1,0 atteint 75,68 avec 0,64 % de pixels à 255.

### Pourquoi "Luminosité" +30 a-t-il fait passer les pixels à 0 de 58,308 % à 0 % ?

"Luminosité" ajoute un décalage identique à chaque canal, poussant le noir pur (0) vers le gris (30), ce qui donne un voile plat sur l'ensemble du cliché.

### Peut-on comparer avec la photo sombre avant de télécharger ?

Oui. Maintenez "Maintenir pour comparer" sous la zone d'aperçu pour afficher la photo d'origine puis relâchez pour retrouver vos réglages.

### Les métadonnées EXIF sont-elles conservées lors de l'export ?

Non. Vos images ne sont envoyées vers aucun serveur, et lors de notre test les fichiers JPG, PNG et WebP exportés ne contenaient aucune donnée EXIF de l'original.
