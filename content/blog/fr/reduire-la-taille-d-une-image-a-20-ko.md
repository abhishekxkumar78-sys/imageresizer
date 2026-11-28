---
title: "Comment réduire la taille d'une image à 20 Ko en ligne sans l'envoyer"
slug: "reduire-la-taille-d-une-image-a-20-ko"
groupId: "reduce-image-size-to-20-kb"
date: "2026-11-28"
author: "Équipe ImageResizer"
category: "Guides"
metaTitle: "Comment réduire la taille d'une image à 20 Ko (sans upload)"
metaDescription: "Réduisez une photo ou signature à 20 Ko directement dans votre navigateur. Résultats mesurés en JPG, WebP et PNG pour formulaires exigeants."
readingTime: "5"
---

Pour réduire la taille d'une image à 20 Ko, ouvrez notre outil pour [Redimensionner une image](https://www.freeeimageresizer.com/fr/), chargez votre fichier via Sélectionner des images, choisissez JPG comme Format dans Sortie, saisissez 20 dans la case Target file size (optional), sélectionnez KB puis cliquez sur Traiter l'image. Comme 20 Ko impose une contrainte très serrée, l'outil ajuste la compression JPG et réduit si nécessaire les pixels directement dans votre navigateur, sans envoyer vos images sur un serveur.

De nombreux portails administratifs, dossiers de bourse, inscriptions scolaires et formulaires d'embauche exigent une photo de portrait ou une signature numérisée dont le poids ne dépasse pas 20 Ko. Les téléphones actuels produisent des photos de plusieurs mégaoctets, soit plus de soixante-dix fois ce budget d'octets. Obtenir une image nette proche de 20 Ko demande de choisir le bon format et de supprimer les marges inutiles avant la compression.

## Pourquoi 20 Ko est plus exigeant que 50 Ko ou 100 Ko

Un fichier de 20 Ko dispose d'à peine un cinquième des données permises à 100 Ko et de moins de la moitié du poids autorisé à 50 Ko. Chaque bordure vide autour du visage ou chaque zone blanche superflue autour d'une signature consomme de précieux octets au détriment de la netteté des traits.

Lorsqu'on vise 20 Ko sur une grande photo d'appareil photo, baisser uniquement la qualité JPG suffit rarement. Une image large de plusieurs milliers de pixels contient trop de détails pour tenir dans 20 Ko (20 480 octets si le portail compte 1 Ko comme 1 024 octets). Le compresseur associe donc une baisse progressive de qualité à un redimensionnement proportionnel en pixels afin de rapprocher le poids final du seuil fixé.

Certains formulaires précisent en outre un plancher minimal, par exemple 10 Ko ; vérifiez toujours les deux bornes indiquées avant d'envoyer votre dossier. Sachez également qu'une image déjà plus légère que la cible ne peut pas être agrandie pour atteindre un poids supérieur.

## Mesures réelles obtenues à 20 Ko et 30 Ko

Nous avons testé l'outil dans le navigateur à partir d'une photo JPG de 4000×3000 pixels pesant 1 453 802 octets (environ 1,42 Mo). Les propriétés de fichier Windows comptent 1 Ko comme 1 024 octets et cet outil fait de même dans Target file size (optional) avec KB sélectionné ; chaque format a produit un résultat très différent :

- JPG avec cible à 20 Ko : 19 152 octets (18,7 Ko) et 1216×912 pixels
- JPG avec cible à 30 Ko : 31 001 octets (30,3 Ko) et 1753×1314 pixels
- WebP avec cible à 20 Ko : 20 576 octets (20,1 Ko) et 1267×950 pixels
- PNG avec cible à 20 Ko : 61 667 octets (60,2 Ko) et 205×153 pixels

Ces essais montrent pourquoi le format PNG échoue sur les très petits seuils. Les navigateurs ne permettent pas de régler une compression avec perte en PNG ; l'outil ne peut donc réduire le fichier qu'en diminuant fortement la définition en pixels. Même réduit à 205×153 pixels, le PNG pesait encore 61 667 octets, plus du triple du plafond de 20 Ko.

De son côté, WebP a atteint 20 576 octets pour 1267×950 pixels avec un peu plus de détails conservés, mais beaucoup de plateformes administratives anciennes refusent le format WebP et acceptent uniquement JPG ou JPEG. Pour déposer un formulaire, le JPG offre l'équilibre pratique entre lisibilité et compatibilité. Vous pouvez aussi consulter nos essais pour [réduire la taille d'une image à 50 Ko](https://www.freeeimageresizer.com/fr/blog/reduire-la-taille-d-une-image-a-50-ko) ou voir les résultats de [comment redimensionner une image à 100 Ko](https://www.freeeimageresizer.com/fr/blog/comment-redimensionner-une-image-a-100-ko).

## Étapes recommandées pour un fichier propre à 20 Ko

Respecter cet ordre permet d'éviter le flou excessif et les erreurs lors de l'envoi :

1. Coupez d'abord les bordures superflues : Ouvrez notre page pour [Recadrer une image](https://www.freeeimageresizer.com/fr/crop), cliquez sur Importer une image, sélectionnez Libre ou un ratio portrait, resserrez le cadre autour du sujet ou de la signature puis cliquez sur Télécharger le recadrage. L'outil enregistre cropped-image.png sans perte ; un recadrage de 400×400 donne ainsi un PNG de 15 402 octets. Chargez ensuite ce fichier dans le Redimensionneur via Sélectionner des images pour consacrer chaque octet à l'essentiel.
2. Choisissez JPG dans Sortie : Si votre image est une capture PNG ou une autre image prise en charge, sélectionnez JPG comme Format dans Sortie ; vous pouvez aussi la convertir d'abord avec [Convertir une image](https://www.freeeimageresizer.com/fr/convert).
3. Fixez des pixels précis si nécessaire : Si votre dossier demande une taille exacte comme 400×400 pixels ou une largeur de 300 pixels, ouvrez Redimensionner par dans le bloc de réglage, saisissez Largeur et Hauteur et gardez l'option Ne jamais agrandir activée.
4. Indiquez 20 dans Target file size (optional) : Laissez KB coché puis cliquez sur Traiter l'image. Le poids obtenu s'affiche en quelques instants à côté de l'aperçu.
5. Contrôlez avant d'enregistrer : Zoomez en taille réelle sur les yeux ou l'encre de la signature, cliquez sur Télécharger et vérifiez les propriétés du fichier sur votre appareil.

## Que faire si un portail strict bloque la sortie autour de 20 Ko

Même après avoir tapé 20 dans Target file size (optional), le fichier peut dépasser légèrement 20 Ko (20 480 octets si le portail compte 1 Ko comme 1 024 octets). Sur l'ensemble de nos essais JPG et WebP, le poids final allait de 12% en dessous à 6,8% au-dessus de la valeur demandée, car le compresseur teste des paliers fixes de qualité JPG et d'échelle plutôt que de tronquer des octets au hasard.

Un portail peut compter 1 Ko différemment (certains utilisent 1 000 octets) ; gardez donc une marge de sécurité et vérifiez la limite dans la notice de votre formulaire : revenez sur Target file size (optional), tapez 18 ou 19 au lieu de 20 en gardant l'unité KB, puis cliquez de nouveau sur Traiter l'image. Contrôlez toujours le total d'octets dans les propriétés du fichier avant l'envoi. Pour corriger d'autres blocages comme des proportions déformées ou des recadrages trop lourds, consultez notre guide sur les [problèmes de taille photo et signature sur les formulaires en ligne](https://www.freeeimageresizer.com/fr/blog/problemes-de-taille-photo-et-signature-sur-les-formulaires-en-ligne).

Lorsque votre démarche demande également de compresser des pièces justificatives PDF en plus des photos, la version en anglais de notre [Compresseur d'images](https://www.freeeimageresizer.com/compress) propose ce même champ pour compresser des images et des documents PDF page par page.

## Protection confidentielle dans votre navigateur

Les portraits administratifs et signatures manuscrites restent des pièces sensibles. Chaque opération de recadrage, mise à l'échelle et compression s'exécute exclusivement dans la mémoire locale de votre navigateur sans jamais transférer vos fichiers vers un serveur distant. Pour parcourir l'ensemble des outils disponibles sur le site, consultez notre [guide de bienvenue](https://www.freeeimageresizer.com/fr/blog/bienvenue-sur-freeeimageresizer).

## Foire aux questions

### Comment réduire une image à 20 Ko ?

Recadrez d'abord les marges inutiles avec l'outil de recadrage, enregistrez le fichier obtenu et chargez-le dans le Redimensionneur via Sélectionner des images. Dans Sortie choisissez JPG en Format, ajustez Largeur dans Redimensionner par si le dossier demande des pixels précis, saisissez 20 dans Target file size (optional), sélectionnez KB, cliquez sur Traiter l'image puis enregistrez avec Télécharger.

### Pourquoi le fichier PNG reste-t-il au-dessus de 61 Ko ou pourquoi le JPG dépasse-t-il parfois 20 Ko ?

Les navigateurs ne règlent pas de qualité avec perte pour le format PNG ; notre photo test de 4000×3000 s'est donc réduite jusqu'à 205×153 pixels tout en pesant encore 61 667 octets. Les propriétés de fichier Windows comptent 1 Ko comme 1 024 octets et cet outil fait de même, donc une cible de 20 Ko vaut 20 480 octets si le portail compte 1 Ko comme 1 024 octets ; un portail peut compter 1 Ko autrement (certains utilisent 1 000 octets), et les paliers discrets placent les sorties JPG et WebP entre 12% en dessous et 6,8% au-dessus de la cible. Gardez une marge de sécurité, consultez la notice du formulaire et saisissez 18 ou 19 au lieu de 20 si besoin.

### Faut-il choisir JPG, PNG ou WebP pour une limite de 20 Ko ?

Choisissez JPG pour vos envois sur formulaires. Beaucoup de portails demandent du JPG et les anciens systèmes d'envoi peuvent refuser WebP. Lors de nos tests, JPG a atteint 19 152 octets en 1216×912 pixels, WebP est monté à 20 576 octets (1267×950) et PNG s'est terminé à 61 667 octets.

### Ma photo ou ma signature est-elle envoyée sur un serveur ?

Non, vos fichiers restent intégralement sur votre appareil. Tout le traitement graphique s'effectue en local dans votre onglet de navigateur sans aucun transfert vers un serveur.
