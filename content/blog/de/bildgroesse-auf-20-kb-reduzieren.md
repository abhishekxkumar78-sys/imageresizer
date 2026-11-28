---
title: "Bildgröße auf 20 KB reduzieren online ohne Upload"
slug: "bildgroesse-auf-20-kb-reduzieren"
groupId: "reduce-image-size-to-20-kb"
date: "2026-11-28"
author: "ImageResizer Team"
category: "Anleitungen"
metaTitle: "Bildgröße auf 20 KB reduzieren online (ohne Upload)"
metaDescription: "Verkleinern Sie Fotos oder Unterschriften direkt im Browser auf 20 KB. Getestete JPG-, WebP- und PNG-Messwerte sowie Tipps für strenge Formulare."
readingTime: "5"
---

Um ein Bild auf 20 KB zu verkleinern, öffnen Sie unser Werkzeug für [Bildgröße ändern](https://www.freeeimageresizer.com/de/), wählen über Bilder auswählen Ihre Datei aus, stellen unter Ausgabe als Format JPG ein, geben 20 in das Feld Target file size (optional) ein, belassen die Einheit auf KB und klicken auf Bild verarbeiten. Da 20 KB eine sehr enge Obergrenze darstellt, passt das Werkzeug sowohl die JPG-Qualität als auch die Pixelmaße direkt im Browser an, ohne Ihre Dateien auf einen Server hochzuladen.

Auf Bewerbungsportalen, Hochschulseiten, Förderanträgen und behördlichen Meldeformularen wird für Bewerbungsfotos oder eingescannte Unterschriften häufig eine Obergrenze von 20 KB vorgegeben. Heutige Smartphones speichern Aufnahmen von mehreren Megabyte und überschreiten diesen Wert um mehr als das Siebzigfache. Damit Gesichter und Schriftzüge bei rund 20 KB klar lesbar bleiben, zählen das richtige Dateiformat und ein sauberer Zuschnitt vor der Komprimierung.

## Warum 20 KB deutlich strenger ist als 50 KB oder 100 KB

Eine 20-KB-Datei bietet nur ein Fünftel des Datenumfangs einer 100-KB-Datei und weniger als die Hälfte einer 50-KB-Datei. Jeder überflüssige Rand einer Wand hinter dem Kopf oder breite weiße Papierflächen rund um eine Unterschrift kosten wertvolle Bytes, die stattdessen für scharfe Konturen nötig wären.

Bei einem großen Kamerafoto reicht eine reine Senkung der JPG-Qualität für 20 KB selten aus. Tausende Pixel Bildbreite enthalten zu viele Informationen für 20 KB (20.480 Bytes, sofern das Portal 1 KB als 1.024 Bytes rechnet). Daher verbindet unser Werkzeug niedrigere Qualitätsstufen mit einer proportionalen Pixelverkleinerung, bis die Zieldatei nahe am vorgegebenen Rahmen liegt.

Manche Antragsformulare schreiben neben dem Maximalwert auch eine Mindestgröße wie 10 KB vor. Prüfen Sie daher beide Werte vor dem Hochladen und denken Sie daran, dass sich bereits sehr kleine Bilder nicht vergrößern lassen, um künstlich mehr Kilobyte zu erzeugen.

## Gemessene Praxiswerte bei 20 KB und 30 KB

Wir haben den Kompressor im Browser mit einem 4000×3000-Pixel-JPG-Foto von 1.453.802 Bytes (etwa 1,42 MB) getestet. Windows-Dateieigenschaften zählen 1 KB als 1.024 Bytes und dieses Werkzeug nutzt in Target file size (optional) bei KB dieselbe Rechnung; die Formate verhielten sich dabei völlig unterschiedlich:

- JPG mit Ziel 20 KB: 19.152 Bytes (18,7 KB) und 1216×912 Pixel
- JPG mit Ziel 30 KB: 31.001 Bytes (30,3 KB) und 1753×1314 Pixel
- WebP mit Ziel 20 KB: 20.576 Bytes (20,1 KB) und 1267×950 Pixel
- PNG mit Ziel 20 KB: 61.667 Bytes (60,2 KB) und 205×153 Pixel

Diese Zahlen zeigen eindrucksvoll, warum PNG bei sehr kleinen Grenzen versagt. Browser bieten für PNG-Dateien keine verlustbehaftete Qualitätsregelung an, sodass nur eine extreme Verringerung der Pixelmaße bleibt. Selbst bei winzigen 205×153 Pixeln wog die PNG-Datei immer noch 61.667 Bytes, also mehr als das Dreifache der angestrebten 20 KB.

WebP erreichte zwar 20.576 Bytes bei 1267×950 Pixeln und bewahrte leicht feinere Kanten, doch viele ältere Bewerbungsportale lehnen WebP ab und verlangen ausschließlich JPG oder JPEG. Für Formulare liefert JPG die praxistaugliche Mischung aus Erkennbarkeit und hoher Akzeptanz. Größere Vergleichswerte finden Sie auch in unseren Anleitungen [Bildgröße auf 50 KB reduzieren](https://www.freeeimageresizer.com/de/blog/bildgroesse-auf-50-kb-reduzieren) und [Bild auf 100 KB verkleinern](https://www.freeeimageresizer.com/de/blog/bild-auf-100-kb-verkleinern).

## Schritt-für-Schritt-Ablauf für eine klare 20-KB-Datei

Diese Reihenfolge schützt vor unnötiger Unschärfe und vermeidet Upload-Abbrüche:

1. Zuerst Ränder wegschneiden: Öffnen Sie das Werkzeug für [Bild zuschneiden](https://www.freeeimageresizer.com/de/crop), klicken Sie auf Bild hochladen, wählen Sie Frei oder ein Hochformat-Seitenverhältnis, ziehen Sie den Rahmen eng um Gesicht oder Signatur und klicken Sie auf Zuschnitt herunterladen. Das Werkzeug speichert die Datei verlustfrei als cropped-image.png; ein 400×400-Zuschnitt ergab im Test 15.402 Bytes. Öffnen Sie diese heruntergeladene Datei anschließend im Hauptwerkzeug über Bilder auswählen, damit jedes Byte dem Motiv zugutekommt.
2. Im Bereich Ausgabe das Format JPG wählen: Wenn Ihr Bild ein PNG-Screenshot oder ein anderes unterstütztes Bild ist, stellen Sie unter Ausgabe als Format JPG ein; Sie können es auch vorab mit dem [Bildkonverter](https://www.freeeimageresizer.com/de/convert) umwandeln.
3. Genaue Pixelmaße bei Formularvorgabe setzen: Verlangt Ihr Portal exakte Maße wie 400×400 Pixel oder eine feste Breite von 300 Pixeln, wählen Sie im Bereich Größe ändern unter Größe ändern nach Ihre gewünschten Werte für Breite und Höhe und lassen Niemals vergrößern aktiv.
4. 20 in Target file size (optional) eintragen: Belassen Sie die Einheit auf KB und klicken Sie auf Bild verarbeiten. Nach kurzem Berechnen erscheint die exakte Dateigröße neben der Vorschau.
5. Vor dem Speichern prüfen: Begutachten Sie Augen oder Schriftlinien bei voller Zoomstufe, klicken Sie auf Herunterladen und kontrollieren Sie die Byte-Größe in den Dateieigenschaften.

## Wenn ein strenges Portal knapp über 20 KB blockiert

Selbst nach Eingabe von 20 in Target file size (optional) kann eine Datei knapp über 20 KB (20.480 Bytes, wenn das Portal 1 KB mit 1.024 Bytes zählt) liegen. In allen unseren JPG- und WebP-Tests reichten die Resultate von 12% unter bis 6,8% über dem Zielwert, weil der Kompressor feste Stufen für JPG-Qualität und Skalierungsfaktoren testet, statt exakte Byte-Schnitte vorzunehmen.

Ein Portal kann 1 KB anders zählen (manche rechnen 1.000 Bytes), halten Sie also einen Sicherheitsabstand ein und prüfen Sie das Limit im Hinweis Ihres Formulars: Tragen Sie in Target file size (optional) statt 20 einen Wert wie 18 oder 19 bei KB ein und klicken erneut auf Bild verarbeiten. Kontrollieren Sie die endgültige Byte-Zahl stets in den Dateieigenschaften. Bei weiteren Upload-Stolpersteinen wie verzerrten Seitenverhältnissen oder großen PNG-Zuschnitten hilft unsere Übersicht zu [Foto- und Unterschrift-Größe bei Online-Formularen](https://www.freeeimageresizer.com/de/blog/foto-und-unterschrift-groesse-bei-online-formularen).

Müssen neben Bildern auch eingescannte PDF-Belege verkleinert werden, bietet die englische Seite unseres [Bildkomprimierers](https://www.freeeimageresizer.com/compress) dasselbe Zielfeld für Bilder sowie seitenweise PDF-Komprimierung im Browser.

## Datenschutz komplett in Ihrem Browser

Bewerbungsfotos und persönliche Unterschriften gehören zu Ihren vertraulichsten Unterlagen. Sämtliche Schritte laufen ausschließlich im lokalen Arbeitsspeicher Ihres Browsers ab, ohne Bilder an fremde Server zu übertragen. Eine Übersicht zu allen Werkzeugen der Website bietet unser [Einführungsartikel](https://www.freeeimageresizer.com/de/blog/willkommen-bei-freeeimageresizer).

## Häufig gestellte Fragen

### Wie verkleinere ich ein Bild auf 20 KB?

Schneiden Sie überflüssige Ränder zuerst im Zuschneide-Werkzeug weg, speichern Sie die Datei und laden Sie sie im Bildverkleinerer über Bilder auswählen. Wählen Sie unter Ausgabe das Format JPG, setzen Sie bei festen Formularmaßen die Breite über Größe ändern nach, geben Sie 20 in Target file size (optional) ein, wählen Sie KB, klicken Sie auf Bild verarbeiten und speichern mit Herunterladen.

### Warum blieb PNG über 61 KB und weshalb landet JPG manchmal knapp über 20 KB?

Browser unterstützen bei PNG keine einstellbare Verlustkomprimierung, weshalb unser 4000×3000-Testfoto auf 205×153 Pixel schrumpfte und dennoch 61.667 Bytes wog. Windows-Dateieigenschaften zählen 1 KB als 1.024 Bytes und dieses Werkzeug rechnet ebenso, sodass ein 20-KB-Ziel 20.480 Bytes ergibt, falls das Portal 1 KB ebenfalls mit 1.024 Bytes zählt; ein Portal kann 1 KB jedoch anders zählen (manche nutzen 1.000 Bytes), und diskrete Stufen legen JPG und WebP zwischen 12% unter und 6,8% über das Ziel. Halten Sie einen Sicherheitsabstand ein, prüfen Sie den Formularhinweis und geben Sie bei Bedarf 18 oder 19 statt 20 ein.

### Sollte ich für 20 KB lieber JPG, PNG oder WebP verwenden?

Wählen Sie JPG für Formular-Uploads. Viele Portale verlangen JPG und ältere Upload-Systeme lehnen WebP mitunter ab. In unseren Tests erreichte JPG 19.152 Bytes bei 1216×912 Pixeln, WebP landete bei 20.576 Bytes (1267×950) und PNG endete bei 61.667 Bytes.

### Wird mein Foto oder meine Unterschrift auf einen Server hochgeladen?

Nein, alle Dateien bleiben vollständig auf Ihrem eigenen Computer oder Smartphone. Zuschnitt, Skalierung und Komprimierung geschehen direkt in Ihrem Browser-Tab.
