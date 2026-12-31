---
title: "Comment compresser une vidéo sans l'envoyer"
slug: "compresser-video-en-ligne-sans-envoi"
groupId: "compress-video-online-without-uploading"
date: "2026-12-29"
author: "Équipe ImageResizer"
category: "Guides"
metaTitle: "Compresser une vidéo en ligne sans envoi"
metaDescription: "Réduisez une vidéo dans votre navigateur avec compression Légère, Équilibrée ou Forte. Tailles réelles d'un clip de 14,7 MB et pourquoi ne pas recompresser."
readingTime: "4"
---

Une vidéo trop lourde pour un message, un formulaire ou une limite de stockage n'a pas besoin d'être envoyée sur un site qui la conserve. La page Compresser d'ImageResizer réduit la vidéo dans votre navigateur. Le fichier reste sur votre appareil et la page télécharge uniquement son moteur de compression, d'environ 31 Mo, la première fois que vous compressez une vidéo.

## Comment compresser une vidéo

1. Ouvrez [la page Compresser](https://www.freeeimageresizer.com/fr/compress).
2. Cliquez sur "Sélectionner une image, un audio ou une vidéo" ou glissez la vidéo sur la page. MP4, WebM, MOV, MKV et AVI sont acceptés, jusqu'à 100 MB et 5 minutes. L'ouverture d'un fichier dépend de votre navigateur; s'il ne charge pas, essayez une version MP4 ou WebM.
3. Sous "Niveau de compression" choisissez "Légère (meilleure qualité)", "Équilibrée (recommandée)" ou "Forte (fichier le plus petit)".
4. Si la vidéo dépasse 720p, la case "Réduire en 720p (plus rapide, utilise moins de mémoire)" est cochée par défaut.
5. Cliquez sur "Compresser la vidéo" et attendez la fin. Le résultat est toujours un MP4, nommé comme myclip-compressed.mp4, et la page indique l'espace économisé.

## Résultats réels

Le clip de test était synthétique, fait pour les tests : 30 secondes, 1920x1080, 30 images par seconde, 14,70 MB (15 413 365 bytes), un zoom lent sur une photo avec une tonalité générée. Dans ce guide MB signifie 1 048 576 bytes. Les trois essais ont utilisé la case 720p par défaut, donc la sortie était en 1280x720.
- Légère : 2,14 MB (2 247 651 bytes), la page a affiché "85% Saved"
- Équilibrée : 1,35 MB (1 417 234 bytes), "91% Saved"
- Forte : 0,89 MB (937 342 bytes), "94% Saved"

Légère a donc gardé environ un septième de l'original, Équilibrée environ un onzième et Forte environ un seizième. Deux précautions. D'abord, une partie du gain vient de la résolution réduite, car une source 1080p a été passée en 720p. Ensuite, ce clip est un zoom lent sur une image fixe, qui se compresse particulièrement bien. Les vidéos avec beaucoup de mouvement, comme le sport ou une caméra à la main, gagnent généralement moins. La page affiche votre résultat juste après la compression, pensez à le vérifier.

Si vous décochez 720p, la vidéo garde sa pleine résolution (autorisée jusqu'à 60 secondes) et les fichiers sont plus lourds.

## Ne compressez pas deux fois

Nous avons repris le résultat Forte et l'avons compressé de nouveau en Légère. La sortie pesait 1,46 MB (1 525 742 bytes), soit 63% plus lourde que le fichier fourni, et la page a prévenu : "Cette vidéo est déjà bien compressée, le résultat n'est donc pas plus petit. Essayez un niveau de compression plus fort." Un niveau plus doux ne peut pas restaurer les détails retirés par Forte, et il dépense probablement des bytes supplémentaires pour conserver ce qui reste. Compressez toujours depuis l'original, gardez l'original et choisissez un seul niveau.

## Choisir un niveau face à une limite de taille

La vidéo n'a pas d'option de taille cible, donc avancez par étapes :
1. Commencez par Équilibrée et vérifiez la taille dans les propriétés du fichier.
2. Si c'est encore trop lourd, relancez Forte depuis le fichier original.
3. Si c'est encore trop lourd, raccourcissez d'abord le clip dans un éditeur vidéo ou envoyez-le en deux parties.
4. Vérifiez la limite actuelle du service destinataire, car les limites changent.

## Compresser ou convertir ?

Le compresseur produit toujours un MP4. Si vous avez besoin d'un WebM ou voulez choisir la qualité d'un changement de format, utilisez le convertisseur, expliqué dans [comment convertir une vidéo en MP4 ou WebM](https://www.freeeimageresizer.com/fr/blog/convertir-video-en-mp4-ou-webm).

## Temps

Sur notre ordinateur de test le clip de 30 secondes a pris environ 45 à 47 secondes à chacun des trois niveaux. Vos temps dépendent de votre machine et de votre navigateur, et une vidéo plus longue prend plus de temps.
