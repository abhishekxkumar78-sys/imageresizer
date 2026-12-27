---
title: "Eine PDF-Seite als JPG oder PNG speichern"
slug: "eine-pdf-seite-als-jpg-oder-png-speichern"
groupId: "save-one-pdf-page-as-jpg-or-png"
date: "2026-12-10"
author: "ImageResizer Team"
category: "Anleitungen"
metaTitle: "Einzelne PDF-Seite als JPG oder PNG speichern"
metaDescription: "Speichern Sie eine einzelne Seite aus einem PDF lokal im Browser als JPG oder PNG. Messwerte zu 1190×1683 px, 4096-px-Limit und Gesamt-PDF."
readingTime: "4"
---

Wenn Sie nur eine einzelne Grafik, Quittung oder Seite aus einem mehrseitigen Dokument benötigen, liefern Screenshots oft unscharfe Kanten und PDF-Splitter wieder nur ein weiteres PDF statt einer Bilddatei. Öffnen Sie das Werkzeug [Bild in PDF](https://www.freeeimageresizer.com/de/image-to-pdf) von ImageResizer, laden Sie Ihr PDF hoch, wählen unter "Format für einzelne Seite" JPG oder PNG aus und klicken in der passenden Zeile auf "Diese Seite als Bild herunterladen". Die Verarbeitung läuft direkt im Browser ohne Server-Upload.

Weil die Seiten des hochgeladenen PDFs als eigene Karten mit Vorschaubild und Sortierpfeilen erscheinen, können Sie gezielt etwa Seite 2 als Bild sichern oder danach per Klick auf "In PDF umwandeln und herunterladen" trotzdem das komplette PDF wieder ausgeben.

## Einzelne PDF-Seite als Bild exportieren

1. Öffnen Sie [Bild in PDF](https://www.freeeimageresizer.com/de/image-to-pdf) und klicken auf "Bilder auswählen" oder ziehen die PDF-Datei in das Feld.
2. Warten Sie, bis alle Seiten als nummerierte Kacheln angezeigt werden.
3. Wählen Sie bei "Format für einzelne Seite" entweder "JPG" für kleinere Dateien oder "PNG" für scharfe Linien und Schriften.
4. Klicken Sie auf der gewünschten Seitenkarte auf "Diese Seite als Bild herunterladen". Die ausgewählte Seite wird sofort als eigenes Bild gespeichert.
5. Falls Sie das gesamte Dokument nach dem Sortieren ebenfalls als PDF brauchen, klicken Sie unten auf "In PDF umwandeln und herunterladen".

Wenn Sie eine PDF-Datei direkt im Browser ohne Upload verkleinern möchten, lesen Sie unseren Ratgeber [PDF online komprimieren ohne Hochladen](https://www.freeeimageresizer.com/de/blog/pdf-online-komprimieren-ohne-hochladen).

## Unsere Messwerte aus dem PDF-Test

Wir haben zuerst ein dreiseitiges PDF direkt mit diesem Werkzeug aus drei verschieden großen Bildern (800×500, 500×900 und 1000×1000 Pixel) erstellt, diese 35.661 Bytes große Datei wieder auf [Bild in PDF](https://www.freeeimageresizer.com/de/image-to-pdf) geladen und zusätzlich ein großes Blatt mit 3000×2000 pt getestet. Diese Zahlen stammen aus einem Test in einem Browser (Chromium) und können mit anderen Dateien und Browsern leicht abweichen:

- Seitenmaße des dreiseitigen PDFs: Seite 1 hatte 841,89×595,28 pt, Seite 2 hatte 595,28×841,89 pt und Seite 3 hatte 595,28×841,89 pt.
- Seite 2 mit "Format für einzelne Seite" auf "JPG": Ausgabe von 1190×1683 Pixeln bei 16.695 Bytes.
- Seite 2 mit "Format für einzelne Seite" auf "PNG": Ausgabe von 1190×1683 Pixeln bei 45.749 Bytes.
- Klick auf "In PDF umwandeln und herunterladen" nach dem Hochladen des 3-Seiten-PDFs: erzeugte converted-images.pdf mit allen 3 Seiten und 97.281 Bytes.
- Großes 3000×2000-pt-Blatt als PNG exportiert: Die längere Seite wurde auf 4096 Pixel begrenzt und ergab 4096×2730 Pixel mit 244.372 Bytes.

In unserem Test wurde die Seite mit 595,28×841,89 pt mit 1190×1683 Pixeln gesichert (etwa dem Doppelten der pt-Angabe). Seiten, deren längere Seite bei zweifacher Größe über 4096 Pixel läge, werden mit einer langen Seite von höchstens 4096 Pixeln ausgegeben, sodass 3000×2000 pt genau 4096×2730 Pixel ergaben.

## JPG oder PNG wählen und praktische Hinweise

Für gescannte Farbfotos eignet sich JPG wegen der deutlich kleineren Datei (16.695 Bytes gegenüber 45.749 Bytes bei Seite 2). Bei Diagrammen, Tabellen oder kleiner Schrift lohnt sich PNG, weil PNG verlustfrei komprimiert, während JPG verlustbehaftet arbeitet und um feine Buchstaben leichte Artefakte zeigen kann.

Bedenken Sie außerdem, dass ein JPG- oder PNG-Bild keine markierbare Textebene mehr enthält. Text lässt sich darin weder kopieren noch durchsuchen; bewahren Sie das Original-PDF daher bei Bedarf auf. Wenn Sie umgekehrt mehrere Einzelfotos bündeln möchten, hilft unser Ratgeber [Mehrere JPG-Bilder in ein PDF zusammenfügen](https://www.freeeimageresizer.com/de/blog/mehrere-jpg-in-eine-pdf-zusammenfuegen). Prüfen Sie bei Uploads stets den Hinweis Ihres Formulars zu Format und Dateigröße.

Wenn Sie umgekehrt mehrere Bilder mit einer Zielgröße in ein Dokument zusammenführen möchten, hilft unser Ratgeber [Bilder mit Ziel-Dateigröße in PDF umwandeln](https://www.freeeimageresizer.com/de/blog/bilder-mit-ziel-dateigroesse-in-pdf-umwandeln).

## Häufig gestellte Fragen

### Verändert "Diese Seite als Bild herunterladen" meine ursprüngliche PDF-Datei?

Nein. Ihr Browser verarbeitet nur die gewählte Seite lokal und lädt sie als eigenständige JPG- oder PNG-Datei herunter.

### Warum wurde eine 3000×2000-pt-Seite mit 4096×2730 Pixeln ausgegeben?

In unserem Test wurde eine Seite von 595,28×841,89 pt als 1190×1683 Pixel exportiert (ungefähr das Doppelte der pt-Werte). Würde sich beim Verdoppeln eine Kante über 4096 Pixel ergeben, bleibt die lange Kante auf 4096 Pixel begrenzt, was bei 3000×2000 pt zu 4096×2730 Pixeln führte.

### Kann ich nach dem Bild-Export trotzdem wieder ein komplettes PDF erstellen?

Ja. Durch das Herunterladen einzelner Zeilen bleibt die Seitenliste erhalten. Ein Klick auf "In PDF umwandeln und herunterladen" speichert weiterhin alle vorhandenen Seiten (3 Seiten in unserem Test) in einer PDF-Datei.

### Bleibt der Text im exportierten JPG oder PNG markierbar?

Nein. Bilder im Format JPG oder PNG bestehen aus reinen Pixeln ohne Textebene, sodass kein Text herauskopiert werden kann.
