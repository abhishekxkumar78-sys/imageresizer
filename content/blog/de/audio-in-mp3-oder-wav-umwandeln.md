---
title: "Wie man Audio online in MP3 oder WAV umwandelt"
slug: "audio-in-mp3-oder-wav-umwandeln"
groupId: "convert-audio-to-mp3-or-wav"
date: "2026-12-29"
author: "ImageResizer Team"
category: "Anleitungen"
metaTitle: "Audio im Browser in MP3 oder WAV umwandeln"
metaDescription: "Wandle WAV, OGG, M4A oder FLAC im Browser in MP3 oder WAV um. Genaue Dateigrößen von 32 bis 320 kbps und wie die Zielgröße die Bitrate wählt."
readingTime: "4"
---

Vielleicht hast du eine Aufnahme als WAV, M4A, OGG oder FLAC und brauchst ein MP3 zum Teilen. Oder du brauchst das Gegenteil, ein unkomprimiertes WAV für einen Editor oder ein Formular. Der Konverter von ImageResizer erledigt beides im Browser, ohne die Datei hochzuladen. Diese Anleitung nutzt gemessene Dateigrößen, damit du vor dem Umwandeln die richtige Einstellung wählst.

## So wandelst du Audio um

1. Öffne [die Konverter-Seite](https://www.freeeimageresizer.com/de/convert).
2. Klicke auf "Bild, Audio oder Video auswählen" oder ziehe die Audiodatei auf die Seite. Aufgeführt sind MP3, WAV, OGG, M4A und FLAC. Die Audiounterstützung hängt von deinem Browser ab; wenn eine Datei nicht lädt, versuche MP3 oder WAV. Dateien dürfen bis zu 50 MB groß und 10 Minuten lang sein.
3. Wähle in der Formatliste "MP3 (.mp3)" oder "WAV (.wav)".
4. Für MP3 wähle eine Bitrate von "320 kbps" bis "32 kbps". Es gibt 13 Stufen: 320, 256, 192, 160, 128, 112, 96, 80, 64, 56, 48, 40 und 32. Oder gib stattdessen eine Zielgröße ein.
5. Wandle um und klicke dann auf "Konvertiertes Audio herunterladen".

## Die Bitrate bestimmt die Größe

Die Testdatei war ein synthetisches 2-Minuten-Stereo-WAV mit 44,1 kHz und 16 Bit aus erzeugten Akkorden und etwas Rauschen, kein echtes Lied. Es ist 20,19 MB (21.168.044 bytes) groß. In dieser Anleitung bedeutet MB 1.048.576 bytes. Die MP3-Ergebnisse:
- 320 kbps: 4,58 MB (4.801.306 bytes), 22,7% des WAV
- 192 kbps: 2,75 MB (2.880.783 bytes), 13,6%
- 128 kbps: 1,83 MB (1.920.522 bytes), 9,1%
- 96 kbps: 1,37 MB (1.440.720 bytes), 6,8%
- 64 kbps: 0,92 MB (960.576 bytes), 4,5%
- 32 kbps: 0,46 MB (480.384 bytes), 2,3%

Die Seite erzeugt MP3-Dateien mit fester Bitrate, daher hängt die Größe von der Länge ab und nicht davon, wie komplex der Ton ist. Eine einfache Schätzung: Bitrate in kbps mal Sekunden, geteilt durch 8, ergibt Kilobyte zu 1.000 bytes. Bei 128 kbps und 120 Sekunden sind das 128 x 120 / 8 = 1.920 kB, und die echte Datei war 1.920.522 bytes, nur 522 bytes mehr. Alle sechs Ergebnisse oben lagen innerhalb von 1.306 bytes an dieser Schätzung. Eine Minute braucht etwa 240 kB bei 32 kbps, 480 kB bei 64 kbps, 960 kB bei 128 kbps und 2.400 kB bei 320 kbps.

## Wann man WAV wählt

WAV ist unkomprimiert, daher wächst die Ausgabe direkt mit der Dauer. Unser 2-Minuten-Test ergab genau 21.168.044 bytes: ein 44-Byte-Header plus 120 Sekunden x 44.100 Samples x 4 bytes. Nach derselben Formel wären 10 Minuten dieses Formats 105.845.804 bytes, etwa 101 MB, und damit über dem 50-MB-Limit, sodass ein so langes WAV nicht geladen werden kann. Wähle WAV, wenn ein Editor oder Formular es verlangt. Ein MP3 in WAV umzuwandeln macht die Datei größer, bringt aber keine Qualität zurück, die das MP3 bereits verloren hat.

Für WAV erlaubt die Seite keine Zielgröße und meldet: "Die Zielgröße kann für WAV nicht festgelegt werden, da WAV unkomprimiertes PCM-Audio mit fester Größe verwendet."

## Zielgröße für MP3

Gib ein Ziel ein und die Seite wählt die höchste Standard-Bitrate, deren Datei hineinpasst. Wir haben zwei Ziele getestet:
- 1.407 KB (1.440.768 bytes), knapp über dem 96-kbps-Wert. Die Seite wählte 96 kbps, erzeugte 1.440.720 bytes und zeigte "Erzielte Größe: 1.37 MB (96 kbps)".
- 234 KB, unter dem, was 32 kbps erreichen kann. Die Seite nahm trotzdem 32 kbps und zeigte "Die Zielgröße liegt unter der minimalen Audio-Bitrate. 32 kbps wird als das nächstgelegene Ergebnis verwendet (geschätzte Größe: 469.13 KB)." Die echte Datei war 480.384 bytes groß.

Das kleinste MP3 dieser Seite liegt also bei rund 240 kB pro Minute. Bei einer langen Aufnahme und engem Limit kürze die Aufnahme zuerst in einem Audioeditor.

## Welche Bitrate solltest du wählen?

Das sind übliche Faustregeln, keine Messwerte: Sprache wie Vorträge und Sprachnotizen klingt bei 64 bis 96 kbps oft gut, Musik wird häufig bei 128 bis 192 kbps behalten. Wandle zuerst einen kurzen Ausschnitt um und höre ihn an, bevor du die ganze Datei umwandelst. Wenn deine Quelle schon ein MP3 ist, kostet erneutes Umwandeln auf eine niedrigere Bitrate wieder Qualität, behalte also das Original. Wenn du nur eine vorhandene Audiodatei kleiner machen willst, lies [wie man eine Audiodatei verkleinert](https://www.freeeimageresizer.com/de/blog/audiodatei-verkleinern).
