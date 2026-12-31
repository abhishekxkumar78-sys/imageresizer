---
title: "Wie man eine Audiodatei verkleinert (MP3 und WAV)"
slug: "audiodatei-verkleinern"
groupId: "compress-audio-file-smaller"
date: "2026-12-29"
author: "ImageResizer Team"
category: "Anleitungen"
metaTitle: "Audiodatei online verkleinern (MP3 und WAV)"
metaDescription: "Verkleinere ein WAV oder MP3 im Browser über die Bitrate. Gemessene Größen von 32 bis 192 kbps, was Mono bewirkt und warum ein MP3 wachsen kann."
readingTime: "4"
---

Eine Tonaufnahme, die zu groß für eine Nachricht oder ein Formular ist, lässt sich durch eine niedrigere Bitrate deutlich verkleinern. Die Komprimierungsseite von ImageResizer erledigt das im Browser, die Datei wird also nicht hochgeladen. Diese Anleitung zeigt gemessene Werte, damit du sicher wählst, und erklärt zwei Dinge, die oft überraschen: Mono macht die Datei nicht kleiner, und ein MP3 zu komprimieren kann es größer machen.

## So verkleinerst du eine Audiodatei

1. Öffne [die Komprimierungsseite](https://www.freeeimageresizer.com/de/compress).
2. Klicke auf "Bild, Audio oder Video auswählen" oder ziehe die Audiodatei auf die Seite. MP3, WAV, OGG, M4A und FLAC sind aufgeführt, bis 50 MB und 10 Minuten. Ob eine Datei lädt, hängt von deinem Browser ab.
3. Wähle "Audio-Bitrate" von 192 kbps bis 32 kbps. Standard ist 96 kbps. Oder gib eine Zielgröße ein.
4. Aktiviere "Auf Mono heruntermischen" nur, wenn du eine einkanalige Datei möchtest.
5. Klicke auf "Komprimiertes Audio herunterladen". Das Ergebnis ist immer ein MP3 mit Namen wie myrecording-compressed.mp3, und ein Abzeichen zeigt die Änderung, zum Beispiel "93% Saved".

Um ein WAV ohne Verkleinerungsziel in ein anderes Format zu bringen, nutze den Konverter aus [wie man Audio in MP3 oder WAV umwandelt](https://www.freeeimageresizer.com/de/blog/audio-in-mp3-oder-wav-umwandeln).

## Gemessene Ergebnisse eines WAV

Die Testdatei war ein synthetisches 2-Minuten-Stereo-WAV mit 20,19 MB (21.168.044 bytes) aus erzeugten Akkorden und Rauschen, keine echte Aufnahme. In dieser Anleitung bedeutet MB 1.048.576 bytes.
- 192 kbps: 2,75 MB (2.880.783 bytes), "86% Saved"
- 128 kbps: 1,83 MB (1.920.522 bytes), "91% Saved"
- 96 kbps: 1,37 MB (1.440.720 bytes), "93% Saved"
- 64 kbps: 0,92 MB (960.576 bytes), "95% Saved"
- 32 kbps: 0,46 MB (480.384 bytes), "98% Saved"

Jeder Durchlauf dauerte auf unserem Testrechner etwa 7 bis 18 Sekunden. Bei dir weicht das ab.

Ein hier erzeugtes MP3 hat eine feste Bitrate, daher braucht eine Minute etwa 240 kB bei 32 kbps, 480 kB bei 64 kbps, 720 kB bei 96 kbps, 960 kB bei 128 kbps und 1.440 kB bei 192 kbps (Kilobyte zu 1.000 bytes). Damit kannst du planen. Für ein Limit von 1.000 kB darf eine Aufnahme etwa 4 Minuten bei 32 kbps, 2 Minuten bei 64 kbps oder etwas über 1 Minute bei 96 kbps dauern.

## Mono macht die Datei nicht kleiner

Bei 64 kbps war die Stereodatei 960.576 bytes groß und die Datei mit aktiviertem "Auf Mono heruntermischen" 960.261 bytes, ein Unterschied von nur 315 bytes. Ein MP3 mit fester Bitrate braucht mit einem Kanal denselben Platz wie mit zwei. Um die Datei zu verkleinern, senke die Bitrate. Nutze Mono nur, wenn du einen Kanal willst, und rechne dabei nicht mit weniger Größe.

## Ein MP3 kann größer werden

Wir haben ein 128-kbps-MP3 (1,83 MB, 1.920.984 bytes) zweifach komprimiert. Bei 192 kbps lag das Ergebnis bei 2,75 MB und das Abzeichen zeigte "50% Larger". Bei 96 kbps waren es 1,37 MB und das Abzeichen zeigte "25% Saved". Die Regel ist einfach: Wähle eine niedrigere Bitrate als die vorhandene, sonst wächst die Datei. Viele Rechner zeigen die Bitrate in den Dateieigenschaften. Jedes erneute Kodieren kostet zudem etwas Qualität, behalte also das Original.

## Zielgröße

Gib ein Ziel ein und die Seite wählt die höchste Bitrate, deren Datei passt. Mit 1.000 KB (1.024.000 bytes) wählte sie 64 kbps, erzeugte 960.576 bytes und zeigte "Erzielte Größe: 938.06 KB (64 kbps)". Die nächste Stufe, 80 kbps, wäre bei dieser 2-Minuten-Datei rund 1.200.000 bytes und damit über dem Ziel. Wenn das Ziel kleiner als eine 32-kbps-Datei ist, nutzt die Seite 32 kbps und meldet, dass das Ziel nicht erreichbar war.

## Bevor du sie verschickst

Höre dir das Ergebnis zuerst an, besonders bei 64 kbps und darunter, und prüfe das aktuelle Größenlimit des empfangenden Dienstes, weil sich Limits ändern.
