---
title: "Convertir un PNG en WebP"
slug: "convertir-png-en-webp"
groupId: "convert-png-to-webp"
date: "2026-12-17"
author: "Équipe ImageResizer"
category: "Guides"
metaTitle: "Convertir un PNG en WebP"
metaDescription: "WebP peut convenir lorsqu’un site accepte ce format et que vous souhaitez exporter une image autrement; le guide résume les étapes."
readingTime: "4"
---

WebP peut convenir lorsqu’un site accepte ce format et que vous souhaitez exporter une image autrement. Convertissez le PNG avec Convertir, vérifiez le résultat et gardez le PNG d’origine.

## Quand cela aide

Ce flux peut aider lorsqu’un formulaire, une pièce jointe ou un dossier partagé impose une règle de format ou de taille. Lisez d’abord les indications du service destinataire, car un fichier accepté à un endroit peut être refusé ailleurs. Gardez le fichier source jusqu’à ce que vous ayez ouvert le téléchargement et vérifié son contenu. L’extension du nom ne confirme pas à elle seule le format réel, et une taille affichée avec une unité arrondie n’est pas un compte exact des octets. Considérez le résultat comme une nouvelle copie à contrôler.

## Étapes

1. Sélectionner une image, un audio ou une vidéo.
2. Choisissez l’image ou le PDF à traiter.
3. Choisissez WebP dans Convertir en et, si besoin, saisissez une valeur dans Target File Size (Optional).
4. Téléchargez le résultat et vérifiez qu’il vous convient.
5. Ouvrez la copie téléchargée et vérifiez le type de fichier et le résultat avant l’envoi.
6. Gardez la source jusqu’à ce que le service accepte la copie préparée.

## Ce que nous avons mesuré

Les résultats utilisent des images de test synthétiques de 800x600. Dans notre test, opaque.png a produit un WebP de 14 412 B sans cible. Dans notre test, une cible de 299 KB a donné 23 512 B, davantage que le résultat sans cible; les cibles de 7 KB et 3 KB ont donné 7 174 B et 3 100 B. Dans notre test, transparent.png a produit 11 920 B sans cible et a gardé ses coins et son trou transparents; une cible de 5 KB a réduit les dimensions à 485x364 et donné 5 126 B. Dans notre test, screenshot.png a produit 9 434 B sans cible; avec 17 KB, 4 KB et 2 KB, les sorties étaient de 11 546 B, 4 064 B et 2 068 B. Dans notre test, photo-noise.png a produit 393 300 B en WebP et 366 443 B en JPG sans cible. La cible WebP de 96 KB a donné 112 610 B, soit 14,6% au-dessus. Gardez le PNG d’origine.

## Quel réglage choisir

Commencez par la règle de format et utilisez le réglage de taille seulement si une limite s’applique. Qualité et cible répondent à deux questions différentes: la qualité choisit un niveau d’encodage, tandis que la cible demande à l’outil d’approcher une quantité d’octets. Aucun des deux réglages ne remplace la vérification du téléchargement. Les valeurs arrondies en KB et MB sont pratiques pour un aperçu, mais les octets exacts sont plus utiles face à une limite stricte. Si le résultat dépasse légèrement la cible, comparez-le à la règle du service avant de décider.

Un flux prudent distingue le fichier source, les réglages et le résultat téléchargé. Notez le nom de la source et gardez-la disponible. Modifiez ensuite un seul réglage à la fois pour voir lequel a influencé la sortie. Vérifiez l’unité près du champ numérique, surtout lorsque la page propose KB et MB. À la fin, comparez l’extension, la taille affichée et le fichier téléchargé avec les règles du formulaire. Si l’un de ces éléments ne correspond pas à votre besoin, ne transmettez pas encore cette copie. Repartez de la source et créez une autre version avec un réglage différent.

## À savoir

Convert traite un seul fichier à la fois et relance le traitement après le chargement et après un changement de format ou de cible. Sans cible, JPG et WebP utilisent la qualité 0,92. Avec une cible, le code recherche une qualité et peut réduire les dimensions si le candidat reste supérieur. Il renvoie le candidat le plus proche même si la cible n’est pas atteinte. JPG remplit les zones transparentes en blanc; PNG et WebP conservent la transparence dans le comportement mesuré. Le code demande au navigateur d’encoder WebP, sans vérifier le type MIME renvoyé. Le nom de base est conservé et l’extension change.

## FAQ

### Puis-je remplacer la source par cette sortie ?

Gardez la source jusqu’à ce que vous ayez ouvert la sortie et confirmé qu’elle convient à votre tâche.

### La taille affichée est-elle le nombre exact d’octets ?

La valeur peut être arrondie. Vérifiez le fichier téléchargé en cas de limite stricte.

### Que vérifier avant d’envoyer le fichier ?

Vérifiez l’extension, la taille, l’apparence et le contenu ou l’ordre dont vous avez besoin.

### Pourquoi une autre image ou un autre document donne-t-il un résultat différent ?

Le contenu, la transparence et les pages peuvent produire des tailles encodées différentes.

Guides associés: [guides associés 1](https://www.freeeimageresizer.com/fr/blog/convertir-png-en-jpg), [guides associés 2](https://www.freeeimageresizer.com/fr/blog/jpg-vs-png-vs-webp-quel-format-choisir), [guides associés 3](https://www.freeeimageresizer.com/fr/blog/reduire-la-taille-d-une-image-a-50-ko).
