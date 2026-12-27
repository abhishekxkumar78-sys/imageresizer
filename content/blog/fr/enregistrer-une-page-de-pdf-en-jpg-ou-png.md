---
title: "Enregistrer une page de PDF en JPG ou PNG"
slug: "enregistrer-une-page-de-pdf-en-jpg-ou-png"
groupId: "save-one-pdf-page-as-jpg-or-png"
date: "2026-12-10"
author: "Équipe ImageResizer"
category: "Guides"
metaTitle: "Enregistrer une page PDF en JPG ou PNG en ligne"
metaDescription: "Extrayez une seule page d'un PDF en JPG ou PNG dans le navigateur, avec mesures à 1190×1683 px, plafond à 4096 px et PDF complet."
readingTime: "4"
---

Si vous avez seulement besoin d'un schéma, d'un graphique ou d'un reçu tiré d'un document de plusieurs pages, une capture d'écran manque de finesse et un outil de découpe PDF donne un autre PDF au lieu d'une image. Ouvrez la page [Image en PDF](https://www.freeeimageresizer.com/fr/image-to-pdf) d'ImageResizer, chargez le PDF, choisissez JPG ou PNG dans "Format d'une seule page" et cliquez sur "Télécharger cette page en image" sur la ligne voulue. Tout reste traité localement dans votre navigateur sans envoi sur un serveur.

Beaucoup de formulaires ou de présentations acceptent une image unique alors que vos données se trouvent dans un document PDF multi-pages. Comme chaque feuille s'affiche dans sa propre carte numérotée, vous pouvez extraire la page 2 en image tout en gardant la possibilité de cliquer sur "Convertir en PDF et télécharger" pour obtenir le PDF complet.

## Comment exporter une page précise en image

1. Ouvrez [Image en PDF](https://www.freeeimageresizer.com/fr/image-to-pdf) puis cliquez sur "Sélectionner des images" ou déposez votre fichier PDF.
2. Attendez que les vignettes numérotées apparaissent dans l'ordre du document.
3. Dans le menu "Format d'une seule page", choisissez "JPG" pour un poids réduit ou "PNG" pour garder des contours nets sur le texte.
4. Sur la carte de la page voulue, cliquez sur "Télécharger cette page en image". Votre navigateur enregistre uniquement cette page.
5. Si vous souhaitez ensuite réassembler les pages restantes en un document, cliquez sur "Convertir en PDF et télécharger".

Si vous souhaitez réduire le poids d'un PDF dans votre navigateur sans l'envoyer, consultez notre guide [compresser un PDF en ligne sans téléverser](https://www.freeeimageresizer.com/fr/blog/compresser-pdf-en-ligne-sans-televerser).

## Ce que nous avons mesuré sur de vrais PDF

Nous avons d'abord créé un PDF de 3 pages avec cet outil à partir de trois images de formats distincts (800×500, 500×900 et 1000×1000), réimporté ce PDF de 35 661 octets dans [Image en PDF](https://www.freeeimageresizer.com/fr/image-to-pdf), puis testé une grande feuille de 3000×2000 pt. Ces chiffres proviennent d'un test dans un navigateur (Chromium) et peuvent varier légèrement selon les fichiers et les navigateurs :

- Tailles des pages du PDF de 3 pages : 841,89×595,28 pt pour la page 1, 595,28×841,89 pt pour la page 2 et 595,28×841,89 pt pour la page 3.
- Export de la page 2 avec "Format d'une seule page" sur "JPG" : image de 1190×1683 pixels pour 16 695 octets.
- Export de la page 2 avec "Format d'une seule page" sur "PNG" : image de 1190×1683 pixels pour 45 749 octets.
- Clic sur "Convertir en PDF et télécharger" après import du PDF de 3 pages : fichier converted-images.pdf complet à 3 pages pesant 97 281 octets.
- Grande page de 3000×2000 pt exportée en PNG : le côté long est plafonné à 4096 pixels, soit 4096×2730 pixels pour 244 372 octets.

Lors de notre test, la page de 595,28×841,89 pt a été enregistrée en 1190×1683 pixels (environ le double de la taille en pt). Pour les pages dont le grand côté dépasserait 4096 pixels à l'échelle 2x, le grand côté est limité à 4096 pixels, ce qui a donné 4096×2730 pixels pour 3000×2000 pt.

## JPG ou PNG et limites à connaître

Choisissez JPG pour une page contenant une photo scannée lorsque vous voulez un fichier léger (16 695 octets contre 45 749 octets sur la page 2). Préférez PNG pour des tableaux, graphiques ou petits caractères, car PNG applique une compression sans perte alors que JPG utilise une compression avec perte pouvant flouter légèrement les lettres.

Notez qu'une image JPG ou PNG ne contient plus de couche de texte sélectionnable. Vous ne pourrez ni surligner ni rechercher des mots dans l'image obtenue, alors conservez le PDF source si le texte doit rester sélectionnable. À l'inverse, pour assembler plusieurs clichés dans un même document, consultez le guide pour [fusionner des images JPG en un seul PDF](https://www.freeeimageresizer.com/fr/blog/fusionner-des-images-jpg-en-un-seul-pdf). En cas de restriction d'envoi, vérifiez les consignes de votre formulaire.

Si vous souhaitez faire l'inverse et regrouper des photos dans un document avec une taille visée, consultez le guide [images en PDF avec taille cible](https://www.freeeimageresizer.com/fr/blog/convertir-images-en-pdf-avec-taille-cible).

## Questions fréquentes

### "Télécharger cette page en image" modifie-t-il mon PDF d'origine ?

Non. Le navigateur génère l'image localement à partir de la page choisie et laisse le PDF source inchangé sur votre appareil.

### Pourquoi une page de 3000×2000 pt sort-elle en 4096×2730 pixels ?

Lors de notre test, la page de 595,28×841,89 pt a été exportée en 1190×1683 pixels (environ deux fois sa mesure en pt). Lorsque doubler ferait dépasser 4096 pixels sur le bord le plus long, ce bord reste plafonné à 4096 pixels, d'où le format 4096×2730 pixels.

### Puis-je encore exporter tout le document en PDF après avoir extrait une page ?

Oui. Extraire une page ne supprime aucune vignette de la liste. Un clic sur "Convertir en PDF et télécharger" recrée un seul PDF contenant les pages restantes (3 pages dans notre test).

### Le texte reste-t-il sélectionnable dans l'image téléchargée ?

Non. Une page convertie en JPG ou PNG devient une image composée uniquement de pixels, sans couche texte.
