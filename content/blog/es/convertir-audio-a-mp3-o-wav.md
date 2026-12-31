---
title: "Cómo convertir audio a MP3 o WAV online"
slug: "convertir-audio-a-mp3-o-wav"
groupId: "convert-audio-to-mp3-or-wav"
date: "2026-12-29"
author: "Equipo de ImageResizer"
category: "Guías"
metaTitle: "Convertir audio a MP3 o WAV en tu navegador"
metaDescription: "Convierte audio WAV, OGG, M4A o FLAC a MP3 o WAV en tu navegador. Tamaños exactos de 32 a 320 kbps y cómo el tamaño objetivo elige la tasa de bits."
readingTime: "4"
---

Puede que tengas una grabación en WAV, M4A, OGG o FLAC y necesites un MP3 fácil de compartir. O puede que necesites lo contrario, un WAV sin comprimir para un editor o un formulario. El convertidor de ImageResizer hace ambas cosas dentro de tu navegador, sin subir el archivo. Esta guía usa tamaños medidos para que elijas el ajuste adecuado antes de convertir.

## Cómo convertir audio

1. Abre [la página del convertidor](https://www.freeeimageresizer.com/es/convert).
2. Haz clic en "Seleccionar imagen, audio o video" o arrastra el archivo de audio a la página. Los formatos de audio indicados son MP3, WAV, OGG, M4A y FLAC. La compatibilidad de audio depende de tu navegador; si un archivo no carga, prueba con MP3 o WAV. Los archivos pueden pesar hasta 50 MB y durar 10 minutos.
3. En la lista de formatos elige "MP3 (.mp3)" o "WAV (.wav)".
4. Para MP3, elige una tasa de bits desde "320 kbps" hasta "32 kbps". Hay 13 pasos: 320, 256, 192, 160, 128, 112, 96, 80, 64, 56, 48, 40 y 32. O define un tamaño objetivo en su lugar.
5. Convierte y haz clic en "Descargar audio convertido".

## La tasa de bits decide el tamaño

El archivo de prueba fue un WAV estéreo sintético de 2 minutos a 44,1 kHz y 16 bits, hecho con acordes generados y un poco de ruido, no una canción real. Pesa 20,19 MB (21.168.044 bytes). En esta guía MB significa 1.048.576 bytes. Resultados en MP3:
- 320 kbps: 4,58 MB (4.801.306 bytes), 22,7% del WAV
- 192 kbps: 2,75 MB (2.880.783 bytes), 13,6%
- 128 kbps: 1,83 MB (1.920.522 bytes), 9,1%
- 96 kbps: 1,37 MB (1.440.720 bytes), 6,8%
- 64 kbps: 0,92 MB (960.576 bytes), 4,5%
- 32 kbps: 0,46 MB (480.384 bytes), 2,3%

La página genera archivos MP3 a tasa de bits fija, así que el tamaño depende de la duración del audio, no de lo complejo que sea el sonido. Una estimación simple: la tasa de bits en kbps por los segundos, dividido por 8, da kilobytes de 1.000 bytes. Para 128 kbps y 120 segundos eso es 128 x 120 / 8 = 1.920 kB, y el archivo real fue de 1.920.522 bytes, solo 522 bytes más. Los seis resultados anteriores quedaron a menos de 1.306 bytes de esa estimación. Un minuto ocupa unos 240 kB a 32 kbps, 480 kB a 64 kbps, 960 kB a 128 kbps y 2.400 kB a 320 kbps.

## Cuándo elegir WAV

WAV no está comprimido, así que la salida es tan grande como larga sea la pista. Nuestra prueba de 2 minutos dio exactamente 21.168.044 bytes, que son una cabecera de 44 bytes más 120 segundos x 44.100 muestras x 4 bytes. Calculado con la misma fórmula, 10 minutos de este formato serían 105.845.804 bytes, unos 101 MB, por encima del límite de 50 MB, así que un WAV tan largo no puede cargarse. Elige WAV cuando un editor o un formulario lo pida. Convertir un MP3 a WAV produce un archivo más grande pero no recupera calidad que el MP3 ya perdió.

Para WAV la página no permite fijar un tamaño objetivo y dice: "No se puede establecer un tamaño objetivo para WAV porque WAV utiliza audio PCM sin comprimir de tamaño fijo."

## Tamaño objetivo para MP3

Escribe un objetivo y la página elige la tasa de bits estándar más alta cuyo archivo quepa. Probamos dos objetivos:
- 1.407 KB (1.440.768 bytes), justo por encima del tamaño a 96 kbps. La página eligió 96 kbps, generó 1.440.720 bytes y mostró "Tamaño obtenido: 1.37 MB (96 kbps)".
- 234 KB, por debajo de lo que 32 kbps puede alcanzar. La página usó 32 kbps de todos modos y mostró "El tamaño objetivo está por debajo de la tasa de bits mínima. Usando 32 kbps como el resultado más cercano posible (tamaño estimado: 469.13 KB)." El archivo real fue de 480.384 bytes.

Así que el MP3 más pequeño que esta página puede generar ronda los 240 kB por minuto. Para una grabación larga con un límite estricto, recórtala primero en un editor de audio.

## Qué tasa de bits elegir?

Estas son reglas generales habituales, no mediciones: la voz como clases y notas suele quedar bien entre 64 y 96 kbps, y la música suele mantenerse entre 128 y 192 kbps. Convierte primero una muestra corta y escúchala antes de convertir todo el archivo. Si tu origen ya es un MP3, convertirlo de nuevo a una tasa menor vuelve a reducir la calidad, así que guarda el original. Si solo quieres hacer más pequeño un archivo de audio existente, lee [cómo reducir el tamaño de un archivo de audio](https://www.freeeimageresizer.com/es/blog/reducir-tamano-archivo-de-audio).
