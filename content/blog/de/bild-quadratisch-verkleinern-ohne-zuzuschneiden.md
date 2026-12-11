---
title: "Bild quadratisch verkleinern ohne zuzuschneiden: Einpassen, Füllen, Strecken"
slug: "bild-quadratisch-verkleinern-ohne-zuzuschneiden"
groupId: "resize-image-to-square-without-cropping"
date: "2026-12-10"
author: "ImageResizer Team"
category: "Anleitungen"
metaTitle: "Bild quadratisch verkleinern ohne Beschneiden"
metaDescription: "Machen Sie ein 4:3-Foto zu 1080×1080 ohne Randverlust. Messwerte zu Einpassen mit weißen Balken, Füllen mit 75% Breite, Strecken und 1:1-Zuschnitt."
readingTime: "5"
---

Um ein rechteckiges Foto ohne abgeschnittene Ränder und ohne verzerrte Köpfe oder Schriften in ein gleichmäßiges Quadrat zu bringen, öffnen Sie die Startseite [Größe ändern](https://www.freeeimageresizer.com/de/), stellen "Größe ändern nach" auf "Abmessungen", tragen gleiche Zahlen wie 1080 bei "Breite" und "Höhe" ein und belassen "Anpassungsmodus" auf "Einpassen (skalieren, nicht beschneiden)". So bleibt das gesamte Motiv erhalten, während freie Randbereiche sauber weiß aufgefüllt werden.

Alternativ stehen direkt im selben Einstellungsfeld auch die Optionen "Füllen (zuschneiden zum Ausfüllen)" und "Strecken (Seitenverhältnis ignorieren)" bereit, falls ein randloses Quadrat wichtiger ist als der äußere Rand, oder das separate Werkzeug [Zuschneiden](https://www.freeeimageresizer.com/de/crop) zum freien Verschieben des Ausschnitts per Hand.

## So verkleinern Sie ohne Zuschnitt ins Quadrat

1. Öffnen Sie [Größe ändern](https://www.freeeimageresizer.com/de/) und klicken auf "Bilder auswählen".
2. Ändern Sie "Größe ändern nach" von "Prozent" auf "Abmessungen".
3. Tragen Sie identische Quadratmaße bei "Breite" und "Höhe" ein (zum Beispiel 1080 und 1080). Falls die Option "Niemals vergrößern" angezeigt wird, lesen Sie zuerst ihre Beschriftung.
4. Stellen Sie "Anpassungsmodus" auf "Einpassen (skalieren, nicht beschneiden)".
5. Wählen Sie bei "Format" "JPEG", "PNG" oder "WebP" mit "Qualität" 85, klicken auf "Bild verarbeiten" und laden über "Herunterladen" herunter.

## Unsere Messwerte für 1080×1080 und 1:1-Zuschnitt

Wir haben unser 4000×3000-Testfoto (1.453.802 Bytes JPG, Seitenverhältnis 4:3) bei "Qualität" 85 als JPEG auf 1080×1080 skaliert, den Beschnitt von "Füllen (zuschneiden zum Ausfüllen)" mit einem 1600×1200-Streifenbild (200 px Rot links, 600 px Grün, 600 px Blau, 200 px Gelb rechts) geprüft und mit 1:1 auf [Zuschneiden](https://www.freeeimageresizer.com/de/crop) verglichen. Diese Zahlen stammen aus einem Test in einem Browser (Chromium) und können mit anderen Dateien und Browsern leicht abweichen:

- "Einpassen (skalieren, nicht beschneiden)" auf 1080×1080: 83.461 Bytes; Ecke (0,0), oben (540,5) und unten (540,1075) zeigten reines Weiß RGB 255, 255, 255 bei 100 % erhaltenem Motiv mit weißen Balken.
- "Füllen (zuschneiden zum Ausfüllen)" auf 1080×1080: 106.567 Bytes ohne weiße Balken (Ecke RGB 173, 125, 163; oben RGB 236, 130, 222; unten RGB 254, 129, 246). Geometrisch (3000 durch 4000) bleiben 75 % der Breite und 100 % der Höhe erhalten.
- Kontrolle am 1600×1200-Streifenbild in Füllen bei 1080×1080: links mittig (5,540) las Grün RGB 40, 200, 40 und rechts (1075,540) Blau RGB 40, 41, 220; die äußeren 12,5 % Rot und 12,5 % Gelb (zusammen 25 % Breite) fielen weg.
- "Strecken (Seitenverhältnis ignorieren)" auf 1080×1080: 94.148 Bytes ohne weiße Balken, behält 100 % Inhalt, staucht jedoch 4000 Pixel Breite ungleich gegen 3000 Pixel Höhe.
- [Zuschneiden](https://www.freeeimageresizer.com/de/crop) mit 1:1-Vorgabe: gab ein PNG (cropped-image.png) in 3000×3000 Pixeln mit 4.713.869 Bytes aus.

## Wann Einpassen, Füllen, Strecken oder Zuschneiden passt

Wählen Sie "Einpassen (skalieren, nicht beschneiden)", wenn Schrift oder Personen nahe am Rand liegen und weiße Ränder erlaubt sind. Nutzen Sie "Füllen (zuschneiden zum Ausfüllen)", wenn das Quadrat komplett gefüllt sein soll und das Hauptmotiv innerhalb der mittleren 75 % liegt.

Verzichten Sie bei Porträts und Logos auf "Strecken (Seitenverhältnis ignorieren)", da Formen sonst gestaucht wirken. Liegt Ihr Motiv seitlich versetzt, bietet [Zuschneiden](https://www.freeeimageresizer.com/de/crop) volle Kontrolle (liefert allerdings PNG); mehr dazu im Artikel [Zuschneiden oder Größe ändern](https://www.freeeimageresizer.com/de/blog/zuschneiden-oder-groesse-aendern). Prüfen Sie zudem den Hinweis Ihres Formulars bezüglich weißer Ränder.

## Häufig gestellte Fragen

### Schneidet "Einpassen (skalieren, nicht beschneiden)" Bildränder ab?

Nein. Das gesamte Bild wird zu 100 % verkleinert und oben sowie unten bis 1080×1080 weiß (RGB 255, 255, 255) ergänzt.

### Wie viel schneidet "Füllen (zuschneiden zum Ausfüllen)" bei einem 4:3-Querformat ab?

In der Breite bleiben mittig 75 % und in der Höhe 100 % erhalten; links und rechts entfallen jeweils 12,5 %.

### Warum war der 1:1-Zuschnitt 4.713.869 Bytes groß, Füllen aber nur 106.567 Bytes?

Weil Zuschneiden das volle 3000×3000-Feld verlustfrei als PNG speichert, während Größe ändern auf 1080×1080 in JPG herunterrechnet.

### Werden meine Bilder dabei an einen Server gesendet?

Nein. Alle Vorgänge laufen per Canvas direkt lokal in Ihrem Browser ohne Server-Upload.
