---
title: "Comment convertir un audio en MP3 ou WAV en ligne"
slug: "convertir-audio-en-mp3-ou-wav"
groupId: "convert-audio-to-mp3-or-wav"
date: "2026-12-29"
author: "Équipe ImageResizer"
category: "Guides"
metaTitle: "Convertir un audio en MP3 ou WAV dans le navigateur"
metaDescription: "Convertissez WAV, OGG, M4A ou FLAC en MP3 ou WAV dans votre navigateur. Tailles exactes de 32 à 320 kbps et fonctionnement de la taille cible."
readingTime: "5"
---

Vous avez peut-être un enregistrement WAV, M4A, OGG ou FLAC et besoin d'un MP3 facile à partager. Ou l'inverse, un WAV non compressé pour un éditeur ou un formulaire. Le convertisseur d'ImageResizer fait les deux dans votre navigateur, sans envoyer le fichier. Ce guide s'appuie sur des tailles mesurées pour vous aider à choisir le bon réglage avant de convertir.

## Comment convertir un audio

1. Ouvrez [la page du convertisseur](https://www.freeeimageresizer.com/fr/convert).
2. Cliquez sur "Sélectionner une image, un audio ou une vidéo" ou glissez le fichier audio sur la page. Les formats audio indiqués sont MP3, WAV, OGG, M4A et FLAC. La prise en charge audio dépend de votre navigateur; si un fichier ne charge pas, essayez MP3 ou WAV. Les fichiers peuvent aller jusqu'à 50 MB et 10 minutes.
3. Dans la liste des formats choisissez "MP3 (.mp3)" ou "WAV (.wav)".
4. Pour MP3, choisissez un débit de "320 kbps" à "32 kbps". Il y a 13 paliers : 320, 256, 192, 160, 128, 112, 96, 80, 64, 56, 48, 40 et 32. Ou indiquez une taille cible.
5. Convertissez puis cliquez sur "Télécharger l'audio converti".

## Le débit décide de la taille

Le fichier de test était un WAV stéréo synthétique de 2 minutes à 44,1 kHz et 16 bits, fait d'accords générés et d'un léger bruit, pas une vraie chanson. Il pèse 20,19 MB (21 168 044 bytes). Dans ce guide MB signifie 1 048 576 bytes. Résultats MP3 :
- 320 kbps : 4,58 MB (4 801 306 bytes), 22,7% du WAV
- 192 kbps : 2,75 MB (2 880 783 bytes), 13,6%
- 128 kbps : 1,83 MB (1 920 522 bytes), 9,1%
- 96 kbps : 1,37 MB (1 440 720 bytes), 6,8%
- 64 kbps : 0,92 MB (960 576 bytes), 4,5%
- 32 kbps : 0,46 MB (480 384 bytes), 2,3%

La page produit des MP3 à débit fixe, donc la taille dépend de la durée de l'audio, pas de la complexité du son. Une estimation simple : débit en kbps fois secondes, divisé par 8, donne des kilooctets de 1 000 bytes. Pour 128 kbps et 120 secondes cela fait 128 x 120 / 8 = 1 920 kB, et le vrai fichier pesait 1 920 522 bytes, soit seulement 522 bytes de plus. Les six résultats ci-dessus étaient tous à moins de 1 306 bytes de cette estimation. Une minute prend environ 240 kB à 32 kbps, 480 kB à 64 kbps, 960 kB à 128 kbps et 2 400 kB à 320 kbps.

## Quand choisir WAV

WAV n'est pas compressé, donc le fichier de sortie est proportionnel à la durée. Notre test de 2 minutes a donné exactement 21 168 044 bytes, soit un en-tête de 44 bytes plus 120 secondes x 44 100 échantillons x 4 bytes. Avec la même formule, 10 minutes de ce format donneraient 105 845 804 bytes, environ 101 MB, au-dessus de la limite de 50 MB, donc un WAV aussi long ne peut pas charger. Choisissez WAV quand un éditeur ou un formulaire le demande. Convertir un MP3 en WAV agrandit le fichier mais ne restitue pas la qualité que le MP3 a déjà perdue.

Pour WAV la page n'autorise pas de taille cible et affiche : "Impossible de définir une taille cible pour le format WAV, car le format WAV utilise un audio PCM non compressé à taille fixe."

## Taille cible pour MP3

Entrez une cible et la page choisit le débit standard le plus élevé qui tient dans cette taille. Nous avons testé deux cibles :
- 1 407 KB (1 440 768 bytes), juste au-dessus du fichier à 96 kbps. La page a choisi 96 kbps, produit 1 440 720 bytes et affiché "Taille obtenue : 1.37 MB (96 kbps)".
- 234 KB, sous le minimum atteignable à 32 kbps. La page a utilisé 32 kbps quand même et affiché "La taille cible est inférieure au débit audio minimal. Utilisation de 32 kbps comme résultat le plus proche possible (taille estimée : 469.13 KB)." Le fichier réel pesait 480 384 bytes.

Le plus petit MP3 que cette page peut créer tourne donc autour de 240 kB par minute. Pour un long enregistrement avec une limite stricte, coupez-le d'abord dans un éditeur audio.

## Quel débit choisir ?

Ce sont des repères habituels, pas des mesures : la voix comme les cours ou notes vocales passe souvent bien entre 64 et 96 kbps, et la musique reste couramment entre 128 et 192 kbps. Convertissez d'abord un court extrait et écoutez-le avant de tout convertir. Si votre source est déjà un MP3, la convertir encore vers un débit inférieur réduit de nouveau la qualité, alors gardez l'original. Si vous voulez seulement alléger un fichier audio existant, lisez [comment réduire la taille d'un fichier audio](https://www.freeeimageresizer.com/fr/blog/reduire-taille-fichier-audio).
