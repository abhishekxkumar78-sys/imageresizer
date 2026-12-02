---
title: "Zuschneiden oder Größe ändern: Was wann passt"
slug: "zuschneiden-oder-groesse-aendern"
groupId: "crop-vs-resize-which-to-use"
date: "2026-12-02"
author: "ImageResizer Team"
category: "Anleitungen"
metaTitle: "Zuschneiden vs. Größe ändern: Einpassen, Füllen, Strecken"
metaDescription: "Unterschied zwischen Zuschnitt (PNG) und Skalierung (JPG): Messwerte für 1200×900, 1080×1080 in Einpassen, Füllen und Strecken."
readingTime: "5"
---

Beim Zuschneiden schneiden Sie äußere Ränder ab, um Ausschnitt oder Seitenverhältnis ohne Verzerrung zu ändern. Beim Ändern der Größe wird dagegen das gesamte Bild auf neue Pixelmaße oder eine geringere Dateigröße skaliert. Nutzen Sie bei ImageResizer [Bild zuschneiden](https://www.freeeimageresizer.com/de/crop) für manuelle Bildausschnitte oder [Größe ändern](https://www.freeeimageresizer.com/de/) auf der Startseite für Zielpixel, JPG-Kompression sowie die Modi Einpassen, Füllen und Strecken.

Die richtige Wahl verhindert weiße Balken, gequetschte Gesichter oder übergroße PNG-Dateien.

## Größe ändern auf der Startseite richtig einstellen

1. Öffnen Sie [Größe ändern](https://www.freeeimageresizer.com/de/) und klicken Sie auf Bilder auswählen.
2. Wählen Sie bei Größe ändern nach den Eintrag Abmessungen und tragen Sie Breite und Höhe ein.
3. Legen Sie unter Anpassungsmodus fest: Einpassen (skalieren, nicht beschneiden), Füllen (zuschneiden zum Ausfüllen) oder Strecken (Seitenverhältnis ignorieren).
4. Prüfen Sie Hintergrundfarbe, wählen Sie unter Ausgabe Format (JPEG, PNG oder WebP) sowie Qualität, lassen Sie Niemals vergrößern aktiv, klicken auf Bild verarbeiten und laden mit Herunterladen herunter.

Für frei platzierbare Ausschnitte eignet sich [Bild zuschneiden](https://www.freeeimageresizer.com/de/crop).

## Unsere gemessenen Werte im direkten Vergleich

Wir haben unser 4000×3000-Test-JPG (1.453.802 Bytes) in Chromium 158 mit Qualität 85 (JPEG) sowie beim 1:1-Zuschnitt getestet. Diese Angaben stammen aus einem Test mit einem Beispielfoto in einer Browserversion und können anderswo minimal abweichen:

- Breite 1200 bei leerer Höhe (Einpassen, JPEG, Qualität 85): ergab 1200×900 Pixel und 89.289 Bytes.
- Breite 1080 und Höhe 1080 im Modus Einpassen (skalieren, nicht beschneiden): ergab 1080×1080 Pixel mit 83.177 Bytes; Ecke (5, 5) und oberer Rand (540, 5) zeigten RGB 255, 255, 255 durch weiße Balken oben und unten.
- Breite 1080 und Höhe 1080 im Modus Füllen (zuschneiden zum Ausfüllen): ergab 1080×1080 Pixel mit 106.214 Bytes; Ecke (5, 5) maß RGB 176, 128, 166 und oberer Rand (540, 5) RGB 236, 130, 222 ohne weiße Balken.
- Breite 1080 und Höhe 1080 im Modus Strecken (Seitenverhältnis ignorieren): ergab 1080×1080 Pixel mit 93.741 Bytes; Ecke (5, 5) maß RGB 150, 127, 145 und (540, 5) RGB 236, 130, 222, weil das gesamte 4000×3000-Bild ohne Wahrung des Seitenverhältnisses in 1080×1080 gepresst wurde.
- Bild zuschneiden mit 1:1: speichert immer eine PNG-Datei (cropped-image.png), hier 3000×3000 Pixel und 4.713.869 Bytes.

## Praktische Entscheidungshilfe

Wählen Sie Füllen oder Bild zuschneiden für bildfüllende Rechtecke ohne Balken, Einpassen wenn kein Motivrand verloren gehen darf, und verzichten Sie bei Personen auf Strecken. Beachten Sie, dass Bild zuschneiden immer PNG ausgibt; bei Portalen prüfen Sie stets den Hinweis Ihres Formulars und lesen Sie bei Bedarf unseren Artikel [Bild verkleinern ohne Qualitätsverlust-Probleme](https://www.freeeimageresizer.com/de/blog/bild-verkleinern-ohne-qualitaetsverlust).

## Häufig gestellte Fragen

### Warum entstehen bei 1080×1080 weiße Streifen oben und unten?

Einpassen (skalieren, nicht beschneiden) verkleinert das ganze 4000×3000-Bild proportional in das Quadrat und füllt freie Ränder mit der gewählten Hintergrundfarbe (Standard: Weiß RGB 255, 255, 255).

### Wann nehme ich Füllen statt der Zuschneide-Seite?

Füllen auf der Startseite beschneidet automatisch mittig und speichert ein kompaktes JPG (106.214 Bytes bei 1080×1080). Die Zuschneide-Seite hilft, wenn das Motiv nicht exakt mittig sitzt.

### Warum war das 1:1-PNG größer als das Originalfoto?

Bild zuschneiden reduziert keine Pixeldichte beim Schnitt und exportiert immer als PNG (3000×3000 Pixel mit 4.713.869 Bytes), während Größe ändern skaliert und als JPG speichert.

### Werden Bilder bei diesen Werkzeugen hochgeladen?

Nein. Beide Werkzeuge arbeiten vollständig lokal in Ihrem Browser.
