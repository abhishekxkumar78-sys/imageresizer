---
title: "Text-Wasserzeichen direkt im Browser auf Ihr eigenes Foto setzen"
slug: "text-wasserzeichen-auf-foto-einfuegen"
groupId: "add-text-watermark-to-photo"
date: "2026-12-02"
author: "ImageResizer Team"
category: "Anleitungen"
metaTitle: "Text-Wasserzeichen auf Foto online einfügen (ohne Upload)"
metaDescription: "Eigene Fotos lokal mit Text schützen: Messwerte zu Deckkraft, 5 Positionen, veränderten Pixeln und anschließender PNG-zu-JPG-Verkleinerung."
readingTime: "4"
---

Um Ihre eigenen Fotos vor dem Teilen mit einer Urheberzeile zu versehen, öffnen Sie [Wasserzeichen](https://www.freeeimageresizer.com/de/watermark), wählen eine einzelne Bilddatei aus, passen unter Wasserzeichen anpassen die Felder Wasserzeichen-Text, Position, Schriftgröße, Deckkraft sowie Textfarbe an und klicken auf Bild mit Wasserzeichen herunterladen. Alles entsteht per Canvas lokal im Browser und lädt ein PNG herunter.

Ein dezenter Schriftzug schützt eigene Entwürfe oder Vorschauen bei der Weitergabe, ohne dass Sie dafür ein großes Grafikprogramm öffnen müssen.

## Text-Wasserzeichen Schritt für Schritt hinzufügen

1. Öffnen Sie [Wasserzeichen](https://www.freeeimageresizer.com/de/watermark) und laden Sie ein einzelnes Foto von Ihrem Gerät.
2. Tragen Sie unter Wasserzeichen anpassen bei Wasserzeichen-Text Ihren Namen oder Hinweis ein.
3. Wählen Sie bei Position eine der 5 Vorgaben: Zentriert, Unten rechts, Unten links, Oben rechts oder Oben links.
4. Stellen Sie Schriftgröße (16 bis 120), Deckkraft (getestet mit 20, 70 und 100) und Textfarbe (Weiß, Schwarz oder Benutzerdefiniert) ein.
5. Klicken Sie auf Bild mit Wasserzeichen herunterladen und verkleinern Sie das PNG bei Bedarf über [PNG in JPG](https://www.freeeimageresizer.com/de/png-to-jpg).

## Was wir auf unserem Beispielfoto gemessen haben

Wir haben unser 4000×3000-Test-JPG (1.453.802 Bytes) in Chrome 158 mit Schriftgröße 48 und weißer Textfarbe geprüft. Diese Werte stammen aus einem Test mit einem Beispielfoto in einer Browserversion und können anderswo geringfügig abweichen:

- Standardeinstellung (Deckkraft 70, Größe 48, Position Zentriert, Weiß): erzeugte ein 4000×3000-PNG mit 5.761.179 Bytes.
- Deckkraft in Position Zentriert: Wert 20 ergab 5.756.289 Bytes, 70 ergab 5.761.179 Bytes und 100 ergab 5.759.572 Bytes.
- Alle 5 Positionen bei Deckkraft 70: Zentriert 5.761.179 Bytes, Unten rechts 5.773.944 Bytes, Unten links 5.773.939 Bytes, Oben rechts 5.773.790 Bytes und Oben links 5.773.188 Bytes.
- Pixelvergleich bei Zentriert: In einem 1000×400-Feld in der Bildmitte änderten sich 5.948 Pixel gegenüber dem Original, im 400×400-Bereich oben links blieben 0 Pixel verändert.
- Umwandlung des Wasserzeichen-PNGs (5.761.179 Bytes) in JPG auf PNG in JPG: reduzierte die Dateigröße auf 842.942 Bytes bei vollen 4000×3000 Pixeln.

Weitere Details zum Umwandeln großer PNG-Dateien finden Sie im Ratgeber [PNG in JPG umwandeln](https://www.freeeimageresizer.com/de/blog/png-in-jpg-umwandeln).

## Gut zu wissen vor der Nutzung

Dieses Werkzeug unterstützt ausschließlich getippte Text-Wasserzeichen (kein separates Logo-Bild) und verarbeitet stets nur ein Foto auf einmal. Markieren Sie damit immer nur Ihre eigenen Aufnahmen und prüfen Sie bei Portalen vorab den Hinweis Ihres Formulars.

## Häufig gestellte Fragen

### Kann ich statt Text ein Bildlogo als Wasserzeichen hochladen?

Nein. Unterstützt wird ausschließlich Text über Wasserzeichen-Text, Position, Schriftgröße, Deckkraft und Textfarbe.

### Lassen sich mehrere Fotos gleichzeitig mit einem Wasserzeichen versehen?

Nein, pro Vorgang lässt sich immer nur ein einzelnes Foto hochladen und herunterladen.

### Warum entsteht beim Download so eine große PNG-Datei?

Der Browser speichert das Ergebnis direkt als PNG (5.761.179 Bytes bei unserem 4000×3000-Bild). Über PNG in JPG schrumpfte diese Datei auf 842.942 Bytes.

### Werden meine Bilder währenddessen auf Server übertragen?

Nein. Das Einzeichnen per Canvas und der Download bleiben vollständig lokal in Ihrem Browser.
