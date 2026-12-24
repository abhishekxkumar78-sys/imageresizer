---
title: "Cómo convertir PNG a WebP"
slug: "convertir-png-a-webp"
groupId: "convert-png-to-webp"
date: "2026-12-17"
author: "Equipo ImageResizer"
category: "Guías"
metaTitle: "Cómo convertir PNG a WebP"
metaDescription: "WebP puede ser una opción útil cuando un sitio lo admite y quieres exportar en otro formato; la guía resume los pasos."
readingTime: "4"
---

WebP puede ser una opción útil cuando un sitio lo admite y quieres exportar en otro formato. Convierte el PNG con Convertir, revisa el resultado y conserva el PNG original por si necesitas sus píxeles o transparencia originales.

## Cuándo puede ayudar

Este flujo puede servir cuando un formulario, un archivo adjunto o una carpeta compartida impone una regla de formato o tamaño. Lee primero las indicaciones del servicio que recibirá el archivo, porque un archivo aceptado en un sitio puede rechazarse en otro. Conserva el original hasta abrir la descarga y revisar su contenido. La extensión del nombre no confirma por sí sola el formato real, y el tamaño mostrado con unidades redondeadas no equivale al conteo exacto de bytes. Revisa el resultado como una copia nueva.

## Pasos

1. Seleccionar imagen, audio o video.
2. Elige la imagen o el PDF que quieres procesar.
3. Elige WebP en Convertir a y, si lo necesitas, escribe un valor en Target File Size (Optional).
4. Descarga el resultado y comprueba que te sirve.
5. Abre la copia descargada y revisa el tipo de archivo y el resultado antes de enviarla.
6. Conserva el original hasta que el servicio acepte la copia que preparaste.

## Qué medimos

Los resultados usan imágenes de prueba sintéticas de 800x600. En nuestra prueba, opaque.png produjo un WebP de 14.412 B sin objetivo. En nuestra prueba, un objetivo de 299 KB lo llevó a 23.512 B, más que el resultado sin objetivo; los objetivos de 7 KB y 3 KB produjeron 7.174 B y 3.100 B. En nuestra prueba, transparent.png produjo 11.920 B sin objetivo y conservó las esquinas y el hueco transparentes; un objetivo de 5 KB redujo las dimensiones a 485x364 y dio 5.126 B. En nuestra prueba, screenshot.png produjo 9.434 B sin objetivo; con 17 KB, 4 KB y 2 KB produjo 11.546 B, 4.064 B y 2.068 B. En nuestra prueba, photo-noise.png produjo 393.300 B en WebP y 366.443 B en JPG sin objetivo. El objetivo WebP de 96 KB produjo 112.610 B, un 14,6% por encima. Conserva el PNG original.

## Qué ajuste elegir

Empieza por la regla de formato y usa el control de tamaño solo si existe un límite. La calidad y el objetivo responden a preguntas distintas: la calidad elige un nivel de codificación y el objetivo pide acercarse a una cantidad de bytes. Ninguno sustituye la revisión de la descarga. Las etiquetas redondeadas en KB y MB sirven para una lectura rápida, pero los bytes exactos ayudan más ante un límite estricto. Si el resultado queda un poco por encima, compáralo con la regla del servicio antes de decidir.

Un flujo cuidadoso separa el original, los ajustes y el resultado descargado. Conserva el nombre del archivo de origen y mantenlo disponible. Después cambia una opción cada vez para saber cuál influyó en la salida. Comprueba la unidad que aparece junto al campo numérico, sobre todo cuando la página ofrece KB y MB. Al terminar, compara la extensión, el tamaño mostrado y el archivo descargado con las reglas del formulario. Si alguno no coincide con lo que necesitas, no envíes esa copia todavía. Vuelve al original y crea otra versión con un ajuste distinto.

## Conviene saber

Convertir procesa un archivo cada vez y vuelve a procesarlo automáticamente después de cargarlo y cuando cambias formato u objetivo. Sin objetivo, JPG y WebP usan calidad 0,92. Con objetivo, el código busca una calidad y puede reducir las dimensiones si el candidato sigue por encima. Devuelve el candidato más cercano aunque no alcance el objetivo. JPG rellena las áreas transparentes de blanco; PNG y WebP conservan la transparencia en el comportamiento probado. El código solicita al navegador que codifique WebP, pero no comprueba el MIME devuelto. La descarga conserva el nombre base y cambia la extensión.

## Preguntas frecuentes

### ¿Puedo sustituir el original por esta salida?

Conserva el original hasta abrir la salida y confirmar que sirve para tu tarea.

### ¿El tamaño mostrado coincide con los bytes exactos?

La etiqueta puede estar redondeada. Revisa el archivo descargado si hay un límite estricto.

### ¿Qué debo revisar antes de enviar el archivo?

Revisa la extensión, el tamaño, la apariencia y el contenido u orden que necesitas.

### ¿Por qué otra imagen o documento puede dar otro resultado?

El contenido, la transparencia y las páginas pueden producir tamaños codificados distintos.

Guías relacionadas: [guías relacionadas 1](https://www.freeeimageresizer.com/es/blog/convertir-png-a-jpg), [guías relacionadas 2](https://www.freeeimageresizer.com/es/blog/jpg-vs-png-vs-webp-que-formato-elegir), [guías relacionadas 3](https://www.freeeimageresizer.com/es/blog/reducir-tamano-imagen-a-50-kb).
