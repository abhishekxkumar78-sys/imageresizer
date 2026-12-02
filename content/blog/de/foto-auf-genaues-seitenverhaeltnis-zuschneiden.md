---
title: "Foto auf genaues Seitenverhältnis zuschneiden ohne Verzerrung"
slug: "foto-auf-genaues-seitenverhaeltnis-zuschneiden"
groupId: "crop-photo-to-exact-aspect-ratio"
date: "2026-12-02"
author: "ImageResizer Team"
category: "Anleitungen"
metaTitle: "Foto auf exaktes Seitenverhältnis zuschneiden (im Browser)"
metaDescription: "Nutzen Sie 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 oder 3:4 im Browser-Zuschnitt, geben Sie Pixelmaße ein und verkleinern Sie große PNGs."
readingTime: "4"
---

Wenn Sie ein Foto ohne Strecken in ein festes Format bringen möchten, öffnen Sie [Bild zuschneiden](https://www.freeeimageresizer.com/de/crop), klicken auf Bild hochladen, wählen unter SEITENVERHÄLTNIS eine Vorgabe (Frei, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 oder 3:4), ziehen den Rahmen zurecht und klicken auf Zuschnitt herunterladen. Die Verarbeitung läuft im Browser und speichert immer als cropped-image.png.

Beim Zuschneiden fallen lediglich Randbereiche weg, während Motive sauber proportioniert bleiben. Da das Ergebnis stets eine PNG-Datei ist, fällt sie bei großen Kamerabildern zunächst deutlich größer aus als die Quelle und lässt sich anschließend gut in JPG umwandeln.

## Anleitung zum festen Zuschnitt

1. Öffnen Sie [Bild zuschneiden](https://www.freeeimageresizer.com/de/crop) und laden Sie ein Bild über Bild hochladen.
2. Wählen Sie bei SEITENVERHÄLTNIS eine Vorgabe: Frei, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 oder 3:4.
3. Ziehen Sie die Eckpunkte oder geben Sie unter ZUSCHNITTBEREICH feste Werte bei BREITE, HÖHE sowie POSITION X und Y ein.
4. Speichern Sie die Datei per Klick auf Zuschnitt herunterladen als cropped-image.png.
5. Falls die PNG-Datei zu groß ist, wandeln Sie sie unter [PNG in JPG](https://www.freeeimageresizer.com/de/png-to-jpg) weiter um.

## Unsere gemessenen Werte pro Seitenverhältnis

Wir haben unser 4000×3000-Testfoto (1.453.802 Bytes JPG) in Chromium 158 durch alle festen Vorgaben sowie einen freien 1200×675-Zuschnitt geschickt. Diese Zahlen stammen aus einem Test mit einer Beispieldatei in einer Browserversion und können anderswo leicht abweichen:

- 1:1: 3000×3000 PNG, 4.713.869 Bytes
- 4:3: 4000×3000 PNG, 5.750.961 Bytes
- 3:2: 4000×2667 PNG, 5.655.915 Bytes
- 16:9: 4000×2250 PNG, 4.573.790 Bytes
- 9:16: 1688×3000 PNG, 1.688.641 Bytes
- 2:3: 2000×3000 PNG, 2.189.818 Bytes
- 3:4: 2250×3000 PNG, 2.873.832 Bytes
- Modus Frei mit BREITE 1200 und HÖHE 675: 1200×675 PNG, 88.654 Bytes
- Umwandlung des 16:9-PNGs (4.573.790 Bytes) in JPG auf PNG in JPG: sank auf 682.629 Bytes bei vollen 4000×2250 Pixeln.

Beachten Sie den Sprung bei der Dateigröße: Das Originalfoto wog 1.453.802 Bytes, der 16:9-PNG-Zuschnitt 4.573.790 Bytes und der Export als JPG 682.629 Bytes bei denselben 4000×2250 Pixeln (JPG-Kompression ist verlustbehaftet, Pixelwerte können sich leicht verändern).

## Hinweise zum PNG-Export

Das Zuschneide-Werkzeug speichert ein PNG, sodass der Zuschnitt selbst keine JPG-Kompression hinzufügt. Bei knappen Upload-Vorgaben prüfen Sie bitte den Hinweis Ihres Formulars und nutzen anschließend [PNG in JPG](https://www.freeeimageresizer.com/de/png-to-jpg). Weitere Praxislösungen rund um Bildgrößen bietet unser Beitrag zu [Foto- und Unterschriftsgrößen bei Online-Formularen](https://www.freeeimageresizer.com/de/blog/foto-und-unterschrift-groesse-bei-online-formularen).

## Häufig gestellte Fragen

### Welche Seitenverhältnisse bietet der Konverter an?

Unter SEITENVERHÄLTNIS stehen Frei, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 und 3:4 bereit. Mit Frei lassen sich BREITE und HÖHE unabhängig eintragen.

### Warum wurde die zugeschnittene Datei größer als das Ausgangs-JPG?

Bild zuschneiden speichert immer eine PNG-Datei namens cropped-image.png. Im 4000×3000-Test wog der 16:9-Zuschnitt 4.573.790 Bytes als PNG und danach nur 682.629 Bytes als JPG.

### Kann ich Pixelwerte für Breite, Höhe und Startpunkt manuell eingeben?

Ja. Über BREITE, HÖHE, X und Y legen Sie exakte Zahlen fest; der manuelle Zuschnitt auf 1200×675 Pixel ergab 88.654 Bytes als PNG.

### Werden Fotos beim Zuschneiden auf Server hochgeladen?

Nein. Rahmenauswahl und PNG-Export passieren vollständig lokal in Ihrem Browser.
