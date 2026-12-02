---
title: "Comment ajouter un filigrane texte sur sa photo dans le navigateur"
slug: "ajouter-filigrane-texte-sur-photo"
groupId: "add-text-watermark-to-photo"
date: "2026-12-02"
author: "Équipe ImageResizer"
category: "Guides"
metaTitle: "Ajouter un filigrane texte sur photo en ligne (sans envoi)"
metaDescription: "Marquez vos propres photos avec du texte en local. Mesures réelles d’opacité, 5 positions, pixels modifiés et conversion finale en JPG."
readingTime: "4"
---

Pour apposer un texte d'auteur sur vos propres photos avant de diffuser des aperçus, ouvrez [Filigrane](https://www.freeeimageresizer.com/fr/watermark), sélectionnez une seule image, réglez Texte du filigrane, Position, Taille de police, Opacité et Couleur du texte sous Personnaliser le filigrane, puis cliquez sur Télécharger l'image avec filigrane. L'inscription se dessine sur Canvas localement sans rien téléverser.

Ce marquage rapide convient bien pour signer ses créations personnelles ou épreuves clients sans ouvrir un logiciel de retouche complet.

## Étapes pour marquer une photo

1. Ouvrez l'outil [Filigrane](https://www.freeeimageresizer.com/fr/watermark) et chargez une photo unique depuis votre appareil.
2. Sous Personnaliser le filigrane, remplacez Texte du filigrane par votre nom ou mention.
3. Sélectionnez l'une des 5 options de Position : Centre, En bas à droite, En bas à gauche, En haut à droite ou En haut à gauche.
4. Ajustez Taille de police (de 16 à 120), Opacité (nous avons mesuré 20, 70 et 100) et Couleur du texte (Blanc, Noir ou Personnalisé).
5. Cliquez sur Télécharger l'image avec filigrane, puis passez par [PNG en JPG](https://www.freeeimageresizer.com/fr/png-to-jpg) si un fichier léger est souhaité.

## Ce que nous avons mesuré sur notre cliché d'essai

Nous avons testé notre JPG 4000×3000 (1 453 802 octets) sous Chrome 158 avec Taille de police 48 et Couleur du texte Blanc. Ces chiffres résultent d'un test sur une image échantillon dans une version de navigateur et peuvent varier légèrement ailleurs :

- Réglage par défaut (opacité 70, taille 48, Position Centre, Blanc) : export PNG 4000×3000 de 5 761 179 octets.
- Opacité au Centre : 20 donnait 5 756 289 octets, 70 donnait 5 761 179 octets et 100 donnait 5 759 572 octets.
- Les 5 positions à opacité 70 : Centre 5 761 179 octets, En bas à droite 5 773 944 octets, En bas à gauche 5 773 939 octets, En haut à droite 5 773 790 octets et En haut à gauche 5 773 188 octets.
- Contrôle de pixels au Centre : un rectangle central de 1000×400 comptait 5 948 pixels modifiés par rapport à l'original contre 0 pixel modifié dans un coin haut gauche de 400×400.
- Passage du PNG filigrané (5 761 179 octets) vers JPG sur PNG en JPG : poids ramené à 842 942 octets en conservant 4000×3000 pixels.

Pour alléger facilement vos exports PNG, lisez également notre tutoriel [convertir PNG en JPG](https://www.freeeimageresizer.com/fr/blog/convertir-png-en-jpg).

## Bon à savoir sur les limites

Cet outil insère uniquement du texte tapé au clavier (aucun import de logo image) et traite une photo à la fois. Réservez-le à vos propres photographies et consultez les consignes de votre formulaire en cas de plafond de poids.

## Foire aux questions

### Puis-je importer un logo graphique à la place d'un texte ?

Non. L'outil génère exclusivement des filigranes textuels via Texte du filigrane, Position, Taille de police, Opacité et Couleur du texte.

### Est-il possible de traiter plusieurs photos d'un seul coup ?

Non, la page n'accepte et ne marque qu'une image par envoi.

### Pourquoi l'image téléchargée en PNG est-elle si volumineuse ?

Le navigateur exporte le rendu filigrané au format PNG (5 761 179 octets dans notre essai 4000×3000), mais la conversion via PNG en JPG réduit ce poids à 842 942 octets.

### Mes images sont-elles stockées ou envoyées en ligne ?

Non. Le dessin du texte via Canvas et le téléchargement s'exécutent localement dans votre navigateur.
