---
title: "Dunkles Foto online aufhellen: Helligkeit, Belichtung und Gamma"
slug: "dunkles-foto-online-aufhellen"
groupId: "how-to-brighten-a-dark-photo-online"
date: "2026-12-10"
author: "ImageResizer Team"
category: "Anleitungen"
metaTitle: "Dunkles Foto aufhellen: Helligkeit vs Belichtung vs Gamma"
metaDescription: "Vergleichen Sie Helligkeit, Belichtung und Gamma an einem dunklen Foto im Browser anhand gemessener Luminanz, Schwarzanteil und Clipping."
readingTime: "5"
---

Ist eine Aufnahme in Innenräumen zu dunkel geraten, macht der falsche Regler aus tiefem Schwarz ein flaches Grau oder brennt helle Fensterflächen weiß aus. Öffnen Sie das Werkzeug [Bearbeiten](https://www.freeeimageresizer.com/de/edit) von ImageResizer, laden Sie Ihr Foto, testen "Gamma" bei 1.5 bis 2.0 (oder kombinieren "Belichtung" +0.5 mit "Gamma" 1.4) und speichern das Ergebnis lokal im Browser ohne Server-Upload.

Obwohl "Helligkeit", "Belichtung" und "Gamma" das Bild heller erscheinen lassen, verschiebt die jeweilige Funktion dunkle und helle Tonwerte unterschiedlich. Konkrete Pixelwerte auf einem abgedunkelten Testfoto zeigen diesen Unterschied deutlich.

## So hellen Sie ein dunkles Foto schrittweise auf

1. Öffnen Sie [Bearbeiten](https://www.freeeimageresizer.com/de/edit) und klicken auf "Bild auswählen" oder legen das dunkle Foto im Vorschaufeld ab.
2. Lassen Sie "Helligkeit" bei 0, wenn dunkle Bereiche nicht grau wirken sollen, und ziehen zuerst "Gamma" auf 1.5 oder 2.0.
3. Ist das gesamte Motiv gleichmäßig unterbelichtet, erhöhen Sie zusätzlich vorsichtig "Belichtung" (etwa +0.5) statt nur eines Reglers allein.
4. Halten Sie "Zum Vergleichen halten" gedrückt, um den Vorher-Nachher-Unterschied zu prüfen, oder nutzen "Zurücksetzen".
5. Wählen Sie bei "Ausgabeformat" "JPG", "PNG" oder "WebP" und klicken auf "Herunterladen".

## Messwerte auf einem abgedunkelten 4000×3000-Foto

Wir haben eine abgedunkelte Kopie des Testfotos erzeugt (die 4000×3000-Vorlage mit Helligkeitsfaktor 0,35 als JPG mit Qualität 95 gespeichert, 838.056 Bytes groß), diese in [Bearbeiten](https://www.freeeimageresizer.com/de/edit) geladen und die einzelnen Einstellungen als PNG gesichert. Diese Zahlen stammen aus einem Test in einem Browser (Chromium) und können mit anderen Dateien und Browsern leicht abweichen:

- Ausgangsbild (abgedunkelte Kopie des Testfotos): mittlere Luminanz 37,82; 0 % geclippte Pixel bei 255; und 58,308 % reine Schwarzpixel bei 0.
- "Helligkeit" +30: PNG 634.663 Bytes, mittlere Luminanz 67,8, 0 % bei 255, 0 % bei 0.
- "Helligkeit" +60: PNG 634.616 Bytes, mittlere Luminanz 97,8, 0 % bei 255, 0 % bei 0.
- "Belichtung" +0.5: PNG 786.124 Bytes, mittlere Luminanz 53,61, 0 % bei 255, 46,901 % bei 0.
- "Belichtung" +1.0: PNG 907.504 Bytes, mittlere Luminanz 75,68, 0,64 % geclippt bei 255, 45,696 % bei 0.
- "Gamma" 1.5: PNG 842.144 Bytes, mittlere Luminanz 58,87, 0 % bei 255, 46,049 % bei 0.
- "Gamma" 2.0: PNG 1.029.807 Bytes, mittlere Luminanz 74,71, 0 % bei 255, 42,325 % bei 0.
- Kombiniert ("Belichtung" +0.5 und "Gamma" 1.4): PNG 908.619 Bytes, mittlere Luminanz 70,52, 0 % bei 255, 46,242 % bei 0.

Aus den Messwerten folgt: "Gamma" hebt Schatten stark an, ohne helle Flächen zu beschneiden und ohne tiefes Schwarz in Grau zu verwandeln. Mit "Gamma" 2.0 stieg die Luminanz auf 74,71 (nahe an "Belichtung" +1.0 mit 75,68) bei weiterhin 0 % Clipping bei 255 statt 0,64 % und erhaltenen 42,325 % Schwarzpixeln bei 0. "Helligkeit" +30 ließ den Nullwert-Anteil hingegen von 58,308 % auf 0 % abfallen.

## Praxisempfehlung für Gamma, Belichtung und Helligkeit

Starten Sie bei Gesichtern im Schatten mit "Gamma", sobald im Hintergrund bereits helle Bereiche vorhanden sind. Eine moderate "Belichtung" (+0.5 blieb bei 0 % Clipping) hilft bei insgesamt zu dunklen Motiven; kombiniert mit "Gamma" 1.4 erreichte das Foto 70,52 mittlere Luminanz ohne weißen Abriss.

Nutzen Sie "Helligkeit" höchstens fein dosiert. Bedenken Sie beim Download, dass JPG verlustbehaftet speichert und exportierte Bilder EXIF-Daten entfernen. Hinweise zur sauberen Skalierung finden Sie unter [Bild verkleinern ohne Qualitätsverlust](https://www.freeeimageresizer.com/de/blog/bild-verkleinern-ohne-qualitaetsverlust), und prüfen Sie bei Portalen den Hinweis Ihres Formulars.

## Häufig gestellte Fragen

### Welcher Regler hellt dunkle Schatten auf, ohne helle Stellen auszubrennen?

In unserem Test erreichte "Gamma" 2.0 eine mittlere Luminanz von 74,71 bei 0 % Clipping auf Wert 255, während "Belichtung" +1.0 bei 75,68 bereits 0,64 % der Pixel auf reines Weiß beschnitt.

### Warum fiel der Schwarzanteil bei "Helligkeit" +30 von 58,308 % auf 0 %?

Weil "Helligkeit" zu allen Kanälen einen konstanten Wert addiert. Damit wird der Wert 0 auf 30 angehoben, sodass echtes Schwarz zu Grau wird.

### Kann ich meine Änderungen vor dem Speichern mit dem Original vergleichen?

Ja. Halten Sie "Zum Vergleichen halten" gedrückt, um kurz das unveränderte dunkle Foto zu sehen, und lassen Sie zum Zurückwechseln wieder los.

### Werden meine Bilder beim Aufhellen hochgeladen oder bleiben EXIF-Daten erhalten?

Es findet kein Upload statt; alles läuft im Browser. Die gespeicherte Bilddatei entfernt allerdings die ursprünglichen EXIF-Metadaten.
