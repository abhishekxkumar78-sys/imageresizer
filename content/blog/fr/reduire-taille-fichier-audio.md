---
title: "Comment réduire la taille d'un fichier audio (MP3 et WAV)"
slug: "reduire-taille-fichier-audio"
groupId: "compress-audio-file-smaller"
date: "2026-12-29"
author: "Équipe ImageResizer"
category: "Guides"
metaTitle: "Réduire la taille d'un audio en ligne (MP3 et WAV)"
metaDescription: "Allégez un WAV ou MP3 dans votre navigateur en choisissant le débit. Tailles mesurées de 32 à 192 kbps, effet du mono et pourquoi un MP3 peut grossir."
readingTime: "4"
---

Un enregistrement audio trop lourd pour un message ou un formulaire peut être nettement réduit en baissant son débit. La page Compresser d'ImageResizer le fait dans votre navigateur, sans envoyer le fichier. Ce guide présente des mesures réelles pour choisir un débit avec assurance et explique deux points surprenants : le mono ne réduit pas le fichier, et compresser un MP3 peut l'alourdir.

## Comment réduire un fichier audio

1. Ouvrez [la page Compresser](https://www.freeeimageresizer.com/fr/compress).
2. Cliquez sur "Sélectionner une image, un audio ou une vidéo" ou glissez le fichier audio sur la page. MP3, WAV, OGG, M4A et FLAC sont indiqués, jusqu'à 50 MB et 10 minutes. L'ouverture d'un fichier dépend de votre navigateur.
3. Choisissez "Débit binaire audio" de 192 kbps à 32 kbps. La valeur par défaut est 96 kbps. Ou fixez une taille cible.
4. Cochez "Mixer en mono" seulement si vous voulez un fichier à un seul canal.
5. Cliquez sur "Télécharger l'audio compressé". Le résultat est toujours un MP3, nommé comme myrecording-compressed.mp3, et un badge indique le changement, par exemple "93% Saved".

Pour changer un WAV vers un autre format sans chercher d'abord à le réduire, utilisez le convertisseur décrit dans [comment convertir un audio en MP3 ou WAV](https://www.freeeimageresizer.com/fr/blog/convertir-audio-en-mp3-ou-wav).

## Résultats mesurés à partir d'un WAV

Le fichier de test était un WAV stéréo synthétique de 2 minutes, 20,19 MB (21 168 044 bytes), fait d'accords générés et de bruit, pas un vrai enregistrement. Dans ce guide MB signifie 1 048 576 bytes.
- 192 kbps : 2,75 MB (2 880 783 bytes), "86% Saved"
- 128 kbps : 1,83 MB (1 920 522 bytes), "91% Saved"
- 96 kbps : 1,37 MB (1 440 720 bytes), "93% Saved"
- 64 kbps : 0,92 MB (960 576 bytes), "95% Saved"
- 32 kbps : 0,46 MB (480 384 bytes), "98% Saved"

Chaque essai a pris entre environ 7 et 18 secondes sur notre ordinateur de test. Le vôtre sera différent.

Un MP3 produit ici a un débit fixe, donc une minute occupe environ 240 kB à 32 kbps, 480 kB à 64 kbps, 720 kB à 96 kbps, 960 kB à 128 kbps et 1 440 kB à 192 kbps (kilooctets de 1 000 bytes). Cela aide à anticiper. Pour une limite de 1 000 kB, un enregistrement peut durer environ 4 minutes à 32 kbps, 2 minutes à 64 kbps ou un peu plus de 1 minute à 96 kbps.

## Le mono ne réduit pas le fichier

À 64 kbps, le fichier stéréo pesait 960 576 bytes et le fichier avec "Mixer en mono" coché pesait 960 261 bytes, soit une différence de seulement 315 bytes. Un MP3 à débit fixe prend la même place avec un canal ou deux. Pour alléger le fichier, baissez le débit. Utilisez le mono uniquement si vous voulez un seul canal, sans compter dessus pour la taille.

## Un MP3 peut grossir

Nous avons compressé un MP3 de 128 kbps (1,83 MB, 1 920 984 bytes) de deux façons. À 192 kbps le résultat pesait 2,75 MB et le badge indiquait "50% Larger". À 96 kbps il pesait 1,37 MB et le badge indiquait "25% Saved". La règle est simple : choisissez un débit inférieur à celui du fichier actuel, sinon le fichier grossit. Beaucoup d'ordinateurs affichent le débit d'un fichier dans ses propriétés. Chaque réencodage coûte aussi un peu de qualité, gardez donc l'original.

## Taille cible

Entrez une cible et la page choisit le débit le plus élevé qui tient dans la limite. Avec une cible de 1 000 KB (1 024 000 bytes) elle a choisi 64 kbps, produit 960 576 bytes et affiché "Taille obtenue : 938.06 KB (64 kbps)". Le palier au-dessus, 80 kbps, ferait environ 1 200 000 bytes pour ce fichier de 2 minutes, au-delà de la cible. Si la cible est plus petite qu'un fichier à 32 kbps, la page utilise 32 kbps et vous prévient qu'elle ne peut pas atteindre la cible.

## Avant de l'envoyer

Écoutez d'abord le résultat, surtout à 64 kbps et en dessous, et vérifiez la limite de taille actuelle du service destinataire, car les limites changent.
