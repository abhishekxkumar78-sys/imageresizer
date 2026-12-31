---
title: "Comment convertir une vidéo en MP4 ou WebM dans votre navigateur"
slug: "convertir-video-en-mp4-ou-webm"
groupId: "convert-video-to-mp4-or-webm"
date: "2026-12-29"
author: "Équipe ImageResizer"
category: "Guides"
metaTitle: "Convertir une vidéo en MP4 ou WebM sans envoi"
metaDescription: "Convertissez vos vidéos MOV, MKV, AVI ou WebM en MP4 ou WebM dans votre navigateur. Tailles réelles pour Haute, Moyenne et Basse, et rôle du choix 720p."
readingTime: "5"
---

Une vidéo qui ne s'ouvre pas, ne s'envoie pas ou ne se lit pas sur un autre appareil est souvent un problème de format, pas un fichier endommagé. Un MOV venant d'un téléphone, un MKV d'un enregistreur d'écran ou un AVI d'un ancien appareil photo peuvent devenir un MP4 largement accepté ou un WebM adapté au web. Ce guide montre comment faire avec le convertisseur d'ImageResizer, avec de vraies tailles de fichier pour savoir ce que fait chaque réglage avant de cliquer.

## Avant de commencer

La vidéo est convertie dans votre navigateur et n'est pas envoyée vers un serveur. Le seul téléchargement est le moteur de conversion, d'environ 31 Mo, que la page récupère généralement la première fois que vous convertissez une vidéo, pas à l'ouverture de la page. Les vidéos peuvent aller jusqu'à 100 MB et 5 minutes. MP4, WebM, MOV, MKV et AVI sont acceptés, mais l'ouverture d'un fichier donné dépend de votre navigateur. Si un fichier ne charge pas, essayez une version MP4 ou WebM.

## Comment convertir une vidéo

1. Ouvrez le convertisseur sur [la page du convertisseur](https://www.freeeimageresizer.com/fr/convert). La même page gère les images, l'audio et la vidéo.
2. Cliquez sur "Sélectionner une image, un audio ou une vidéo" ou glissez la vidéo sur la page.
3. Dans la liste des formats choisissez "MP4 (.mp4)" ou "WebM (.webm)".
4. Choisissez la qualité : "Haute", "Moyenne" ou "Basse".
5. Si la vidéo dépasse 720p, décidez pour la case "Réduire en 720p (plus rapide, utilise moins de mémoire)". Elle est cochée par défaut.
6. Cliquez sur "Convertir la vidéo", attendez la fin puis téléchargez le résultat. Le fichier garde le nom d'origine avec -converted ajouté, par exemple myclip-converted.mp4.

## MP4 ou WebM ?

Ici MP4 signifie vidéo H.264 avec audio AAC. Presque tous les téléphones, téléviseurs, logiciels de montage et formulaires d'envoi l'acceptent. WebM signifie vidéo VP8 avec audio Vorbis et vise les pages web et les navigateurs; beaucoup d'éditeurs et de formulaires ne l'acceptent pas. En cas de doute sur les exigences de destination, choisissez MP4 et vérifiez les conditions du service car elles changent avec le temps.

## Ce que chaque réglage change sur la taille

Les chiffres ci-dessous viennent d'un clip de test : 30 secondes, 1920x1080, 30 images par seconde, vidéo H.264 avec audio AAC, 14,70 MB (15 413 365 bytes). C'est un clip synthétique créé pour les tests, un zoom lent sur une photo avec une tonalité générée, pas un vrai enregistrement. Voyez ces résultats comme un ordre de grandeur, pas comme une promesse pour votre vidéo. Dans ce guide MB signifie 1 048 576 bytes.

MP4 avec la case 720p cochée (1280x720) :
- Haute : 3,15 MB (3 304 055 bytes), 21,4% de l'original
- Moyenne : 1,74 MB (1 819 545 bytes), 11,8%
- Basse : 1,25 MB (1 308 035 bytes), 8,5%

MP4 en 1920x1080 complet (case décochée) :
- Haute : 7,07 MB (7 416 424 bytes), 48,1%
- Moyenne : 3,50 MB (3 671 604 bytes), 23,8%
- Basse : 2,31 MB (2 424 359 bytes), 15,7%

WebM avec la case 720p cochée :
- Haute : 6,70 MB (7 028 033 bytes), 45,6%
- Moyenne : 3,66 MB (3 836 491 bytes), 24,9%
- Basse : 2,42 MB (2 532 818 bytes), 16,4%

WebM en 1920x1080 complet :
- Haute : 7,05 MB (7 394 508 bytes)
- Moyenne : 6,68 MB (7 007 823 bytes)
- Basse : 6,67 MB (6 994 621 bytes)

Ce qui ressort :
- Réduire en 720p a divisé la taille du MP4 environ par deux à chaque niveau de qualité.
- En WebM pleine résolution les trois niveaux ont fini à moins de 0,4 MB d'écart, donc le choix de qualité a peu changé. En 720p ils s'étalent de 2,42 à 6,70 MB. Pour un petit WebM, gardez 720p coché et partez sur Moyenne ou Basse.
- Avec 720p coché, WebM est ressorti environ deux fois plus lourd que MP4 au même niveau de qualité.
- Convertir deux fois le même clip avec les mêmes réglages (MP4, Moyenne, 720p) a donné 1 819 545 bytes les deux fois, donc vous pouvez comparer les réglages sans variation aléatoire.

## Pleine résolution et temps

La case 720p compte seulement pour les vidéos plus grandes que 720p. Garder la pleine résolution est limité aux vidéos de 60 secondes ou moins; au-delà la page affiche "La pleine résolution est limitée à 60 secondes. Conservez le 720p pour les vidéos plus longues." La taille réduite est aussi plus rapide et consomme moins de mémoire. Sur notre ordinateur de test, le clip de 30 secondes a pris environ 45 à 50 secondes vers MP4 en 720p, 75 à 86 secondes en pleine résolution et 42 à 44 secondes vers WebM. Vos temps dépendent de votre machine et de votre navigateur.

## Ce que le convertisseur ne fait pas

- Il ne fixe pas de taille cible pour la vidéo. La page affiche "Impossible de définir une taille cible pour la vidéo. Utilisez le paramètre de qualité vidéo pour ajuster la taille." Si un formulaire impose une limite, convertissez, vérifiez la taille et essayez une qualité plus basse.
- Il convertit toute la vidéo. Il ne coupe, ne recadre et ne monte pas.
- Convertir n'est pas compresser. Si vous voulez seulement une vidéo plus légère, lisez [comment compresser une vidéo sans l'envoyer](https://www.freeeimageresizer.com/fr/blog/compresser-video-en-ligne-sans-envoi). Si votre fichier est un audio, voir [comment convertir un audio en MP3 ou WAV](https://www.freeeimageresizer.com/fr/blog/convertir-audio-en-mp3-ou-wav).
