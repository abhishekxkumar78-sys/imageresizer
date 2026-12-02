---
title: "Image téléchargée en WebP ? Comment l’enregistrer en JPG"
slug: "comment-enregistrer-webp-en-jpg"
groupId: "how-to-save-webp-as-jpg"
date: "2026-12-02"
author: "Équipe ImageResizer"
category: "Guides"
metaTitle: "Enregistrer une image WebP en JPG en ligne (sans envoi)"
metaDescription: "Transformez vos images .webp en .jpg dans votre navigateur. Mesures réelles sur photo 4000×3000, cible 100 Ko et gestion de la transparence."
readingTime: "4"
---

Si une image téléchargée porte l'extension .webp et refuse de s'ouvrir, ouvrez notre [convertisseur WebP en JPG](https://www.freeeimageresizer.com/fr/webp-to-jpg), cliquez sur Sélectionner une image WebP, gardez JPG / JPEG (.jpg) sélectionné sous Convertir en, puis cliquez sur Télécharger le fichier converti. La conversion s'effectue directement dans votre navigateur via Canvas sans envoyer vos photos vers un serveur.

Beaucoup de sites diffusent des images en WebP pour alléger les pages, mais certains logiciels bureautiques, services d'impression et formulaires d'envoi n'acceptent pas les fichiers .webp. Convertir directement évite les captures d'écran floues tout en gardant vos dimensions intactes.

## Étapes rapides pour passer de WebP à JPG

1. Ouvrez l'outil [WebP en JPG](https://www.freeeimageresizer.com/fr/webp-to-jpg).
2. Cliquez sur Sélectionner une image WebP ou glissez le fichier .webp dans le cadre pour ouvrir Réglages de conversion.
3. Laissez JPG / JPEG (.jpg) choisi dans Convertir en. Pour viser un poids maximal précis, tapez un seuil en KB dans Taille cible (facultatif).
4. Appuyez sur Télécharger le fichier converti pour enregistrer le fichier .jpg.

## Ce que nous avons mesuré sur de vrais fichiers WebP

Nous avons testé trois fichiers WebP sur Chromium 158 : une photo 4000×3000, un visuel transparent de 240×240 et un WebP animé à 2 images. Ces mesures proviennent d'un essai avec une image échantillon sur une version de navigateur et peuvent varier légèrement ailleurs :

- Photo WebP (4000×3000, 384 326 octets) vers JPG : exportée à 908 524 octets en 4000×3000 pixels.
- Même photo WebP avec cible 100 KB : réduite à 99 493 octets tout en gardant 4000×3000 pixels.
- WebP transparent (240×240, 434 octets) sur WebP en JPG : poids de 2 192 octets, coin transparent rempli de blanc uni (RGB 255, 255, 255).
- Même WebP transparent sur [WebP en PNG](https://www.freeeimageresizer.com/fr/webp-to-png) : poids de 3 779 octets avec transparence conservée (RGBA 0, 0, 0, 0).
- WebP animé à 2 images (120×120, 288 octets) : exporté en une seule image fixe JPG de 858 octets (120×120).

La photo est sortie plus lourde en JPG (384 326 octets sont devenus 908 524 octets) car un JPG de la même image demande souvent plus d'octets qu'un WebP. Si un formulaire fixe une taille maximale, indiquez-la dans le champ de taille cible facultatif : avec 100 KB nous avons obtenu 99 493 octets en conservant 4000×3000 pixels.

## Bon à savoir avant de télécharger

Comme JPG ne gère pas la couche alpha transparente, ImageResizer remplit les zones transparentes avec du blanc uni avant d'exporter en JPG. Si vous devez garder un fond transparent sur un logo ou un autocollant, passez plutôt par [WebP en PNG](https://www.freeeimageresizer.com/fr/webp-to-png).

Enfin, si votre fichier WebP est animé, un .jpg ne contient qu'une vue fixe et n'enregistrera qu'une image. Consultez notre article [JPG vs PNG vs WebP](https://www.freeeimageresizer.com/fr/blog/jpg-vs-png-vs-webp-quel-format-choisir) pour comparer ces formats et vérifiez toujours les consignes de votre formulaire en ligne.

## Foire aux questions

### La conversion WebP vers JPG garde-t-elle la transparence ?

Non. Le format JPG ne stocke pas la transparence : les zones claires deviennent blanc uni (RGB 255, 255, 255). Utilisez WebP en PNG pour conserver un fond transparent.

### Pourquoi le fichier JPG pèse-t-il plus lourd que le WebP de départ ?

WebP compresse fortement les photos ; notre essai en 4000×3000 est passé de 384 326 à 908 524 octets. Indiquer une cible de 100 KB l'a ramené à 99 493 octets.

### Que devient un WebP animé converti en JPG ?

Le JPG ne supporte aucune animation. Notre fichier WebP à 2 images en 120×120 a produit un seul cliché fixe de 858 octets.

### Mes fichiers WebP sont-ils envoyés vers un serveur ?

Non. Votre navigateur traite l'image localement en mémoire via Canvas et rien ne quitte votre appareil.
