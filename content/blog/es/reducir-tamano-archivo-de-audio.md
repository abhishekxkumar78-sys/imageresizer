---
title: "Cómo hacer más pequeño un archivo de audio (MP3 y WAV)"
slug: "reducir-tamano-archivo-de-audio"
groupId: "compress-audio-file-smaller"
date: "2026-12-29"
author: "Equipo de ImageResizer"
category: "Guías"
metaTitle: "Reducir el tamaño de un audio online (MP3 y WAV)"
metaDescription: "Reduce un WAV o MP3 en tu navegador eligiendo la tasa de bits. Tamaños medidos de 32 a 192 kbps, qué hace mono y por qué un MP3 de 128 kbps puede crecer."
readingTime: "4"
---

Una grabación de audio demasiado grande para un mensaje o un formulario puede reducirse mucho bajando su tasa de bits. La página Comprimir de ImageResizer lo hace en tu navegador, así que el archivo no se sube. Esta guía muestra resultados medidos para que elijas una tasa con confianza y explica dos cosas que suelen sorprender: mono no reduce el archivo, y comprimir un MP3 puede agrandarlo.

## Cómo hacer más pequeño un archivo de audio

1. Abre [la página Comprimir](https://www.freeeimageresizer.com/es/compress).
2. Haz clic en "Seleccionar imagen, audio o video" o arrastra el archivo de audio a la página. Se indican MP3, WAV, OGG, M4A y FLAC, hasta 50 MB y 10 minutos. Que un archivo se abra depende de tu navegador.
3. Elige "Tasa de bits de audio" de 192 kbps hasta 32 kbps. El valor por defecto es 96 kbps. O define un tamaño objetivo.
4. Marca "Mezclar a mono" solo si quieres un archivo de un canal.
5. Haz clic en "Descargar audio comprimido". El resultado siempre es un MP3, con nombre como myrecording-compressed.mp3, y una insignia muestra el cambio, por ejemplo "93% Saved".

Para pasar un WAV a otro formato sin que el objetivo sea encogerlo, usa el convertidor, explicado en [cómo convertir audio a MP3 o WAV](https://www.freeeimageresizer.com/es/blog/convertir-audio-a-mp3-o-wav).

## Resultados medidos con un WAV

El archivo de prueba fue un WAV estéreo sintético de 2 minutos, 20,19 MB (21.168.044 bytes), hecho con acordes generados y ruido, no una grabación real. En esta guía MB significa 1.048.576 bytes.
- 192 kbps: 2,75 MB (2.880.783 bytes), "86% Saved"
- 128 kbps: 1,83 MB (1.920.522 bytes), "91% Saved"
- 96 kbps: 1,37 MB (1.440.720 bytes), "93% Saved"
- 64 kbps: 0,92 MB (960.576 bytes), "95% Saved"
- 32 kbps: 0,46 MB (480.384 bytes), "98% Saved"

Cada ejecución tardó entre unos 7 y 18 segundos en nuestro equipo de prueba. En el tuyo será distinto.

Un MP3 hecho aquí tiene tasa de bits fija, así que un minuto ocupa unos 240 kB a 32 kbps, 480 kB a 64 kbps, 720 kB a 96 kbps, 960 kB a 128 kbps y 1.440 kB a 192 kbps (kilobytes de 1.000 bytes). Eso te permite planificar. Para un límite de 1.000 kB, una grabación puede durar unos 4 minutos a 32 kbps, 2 minutos a 64 kbps o algo más de 1 minuto a 96 kbps.

## Mono no hace el archivo más pequeño

A 64 kbps, el archivo estéreo pesó 960.576 bytes y el archivo con "Mezclar a mono" marcado pesó 960.261 bytes, una diferencia de solo 315 bytes. Un MP3 a tasa de bits fija ocupa el mismo espacio tenga uno o dos canales. Para reducir el archivo, baja la tasa de bits. Usa mono solo si quieres un solo canal y no cuentes con él para ahorrar tamaño.

## Un MP3 puede crecer

Comprimimos un MP3 de 128 kbps (1,83 MB, 1.920.984 bytes) de dos maneras. A 192 kbps el resultado fue 2,75 MB y la insignia mostró "50% Larger". A 96 kbps fue 1,37 MB y la insignia mostró "25% Saved". La regla es simple: elige una tasa de bits menor que la que ya tiene el archivo o el archivo crecerá. Muchos equipos muestran la tasa de bits de un archivo en sus propiedades. Cada recodificación también cuesta algo de calidad, así que guarda el original.

## Tamaño objetivo

Escribe un objetivo y la página elige la tasa de bits más alta cuyo archivo quepa. Con un objetivo de 1.000 KB (1.024.000 bytes) eligió 64 kbps, generó 960.576 bytes y mostró "Tamaño obtenido: 938.06 KB (64 kbps)". El siguiente paso hacia arriba, 80 kbps, rondaría los 1.200.000 bytes para este archivo de 2 minutos, por encima del objetivo. Si el objetivo es menor que un archivo a 32 kbps, la página usa 32 kbps y te avisa de que no pudo alcanzar el objetivo.

## Antes de enviarlo

Escucha primero el resultado, especialmente a 64 kbps o menos, y revisa el límite de tamaño actual del servicio al que lo envías, porque los límites cambian.
