---
title: "Compresser une image : qualité ou taille cible"
slug: "compresser-image-qualite-vs-taille-cible"
groupId: "compress-image-quality-slider-vs-target-size"
date: "2026-12-17"
author: "Équipe ImageResizer"
category: "Guides"
metaTitle: "Compresser une image : qualité ou taille cible"
metaDescription: "Utilisez Qualité pour choisir un niveau d’encodage et examiner la taille obtenue; le guide résume aussi les étapes et les vérifications."
readingTime: "4"
---

Utilisez Qualité pour choisir un niveau d’encodage et examiner la taille obtenue. Utilisez Target File Size (Optional) si vous avez une limite; l’outil peut aussi réduire les dimensions pour s’en rapprocher.

## Quand cela aide

Ce flux peut aider lorsqu’un formulaire, une pièce jointe ou un dossier partagé impose une règle de format ou de taille. Lisez d’abord les indications du service destinataire, car un fichier accepté à un endroit peut être refusé ailleurs. Gardez le fichier source jusqu’à ce que vous ayez ouvert le téléchargement et vérifié son contenu. L’extension du nom ne confirme pas à elle seule le format réel, et une taille affichée avec une unité arrondie n’est pas un compte exact des octets. Considérez le résultat comme une nouvelle copie à contrôler.

## Étapes

1. Sélectionner une image, un audio ou une vidéo.
2. Choisissez l’image ou le PDF à traiter.
3. Réglez la qualité ou saisissez une valeur dans Target File Size (Optional).
4. Téléchargez le résultat et vérifiez qu’il vous convient.
5. Ouvrez la copie téléchargée et vérifiez le type de fichier et le résultat avant l’envoi.
6. Gardez la source jusqu’à ce que le service accepte la copie préparée.

## Ce que nous avons mesuré

Dans notre test, l’entrée JPEG synthétique de 2000x1500 pesait 973 278 B et les dimensions de sortie sont restées 2000x1500. Dans notre test, JPEG aux qualités 90, 80, 60 et 40 a donné 944 252 B, 404 008 B, 202 944 B et 116 413 B. Dans notre test, le WebP par défaut à qualité 80 a donné 562 174 B, davantage que JPEG à qualité 80. Dans notre test, JPEG qualité 80 avec des cibles de 475 KB, 190 KB et 47 KB a donné 505 652 B (4,0% au-dessus), 193 533 B (0,5% en dessous) et 49 207 B (2,2% au-dessus). Le badge compare l’économie à l’entrée; il ne confirme donc pas que la cible est atteinte.

## Quel réglage choisir

Commencez par la règle de format et utilisez le réglage de taille seulement si une limite s’applique. Qualité et cible répondent à deux questions différentes: la qualité choisit un niveau d’encodage, tandis que la cible demande à l’outil d’approcher une quantité d’octets. Aucun des deux réglages ne remplace la vérification du téléchargement. Les valeurs arrondies en KB et MB sont pratiques pour un aperçu, mais les octets exacts sont plus utiles face à une limite stricte. Si le résultat dépasse légèrement la cible, comparez-le à la règle du service avant de décider.

Un flux prudent distingue le fichier source, les réglages et le résultat téléchargé. Notez le nom de la source et gardez-la disponible. Modifiez ensuite un seul réglage à la fois pour voir lequel a influencé la sortie. Vérifiez l’unité près du champ numérique, surtout lorsque la page propose KB et MB. À la fin, comparez l’extension, la taille affichée et le fichier téléchargé avec les règles du formulaire. Si l’un de ces éléments ne correspond pas à votre besoin, ne transmettez pas encore cette copie. Repartez de la source et créez une autre version avec un réglage différent.

## À savoir

Le compresseur d’image accepte un seul fichier. Le curseur Qualité va de 5 à 100 et commence à 80; le format par défaut est WebP, avec JPEG, WebP et PNG. Avec une cible, le code recherche d’abord la qualité et peut réduire les dimensions. Pour PNG, la cible utilise une réduction des dimensions, car PNG n’utilise pas le réglage de qualité avec perte. Les réglages relancent le traitement automatiquement. Le bouton est Télécharger l’image compressée.

## FAQ

### Puis-je remplacer la source par cette sortie ?

Gardez la source jusqu’à ce que vous ayez ouvert la sortie et confirmé qu’elle convient à votre tâche.

### La taille affichée est-elle le nombre exact d’octets ?

La valeur peut être arrondie. Vérifiez le fichier téléchargé en cas de limite stricte.

### Que vérifier avant d’envoyer le fichier ?

Vérifiez l’extension, la taille, l’apparence et le contenu ou l’ordre dont vous avez besoin.

### Pourquoi une autre image ou un autre document donne-t-il un résultat différent ?

Le contenu, la transparence et les pages peuvent produire des tailles encodées différentes.

Guides associés: [guides associés 1](https://www.freeeimageresizer.com/fr/blog/comment-redimensionner-une-image-a-100-ko), [guides associés 2](https://www.freeeimageresizer.com/fr/blog/reduire-la-taille-d-une-image-a-50-ko), [guides associés 3](https://www.freeeimageresizer.com/fr/blog/reduire-la-taille-d-une-image-a-20-ko).
