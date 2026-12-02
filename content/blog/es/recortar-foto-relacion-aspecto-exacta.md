---
title: "Cómo recortar una foto a una relación de aspecto exacta sin deformarla"
slug: "recortar-foto-relacion-aspecto-exacta"
groupId: "crop-photo-to-exact-aspect-ratio"
date: "2026-12-02"
author: "Equipo de ImageResizer"
category: "Guías"
metaTitle: "Recortar foto a proporción exacta online (sin subirla)"
metaDescription: "Usa 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 o 3:4 en el recortador del navegador, introduce píxeles exactos y reduce el peso del PNG resultante."
readingTime: "4"
---

Para cortar una fotografía con una proporción exacta sin estirar caras ni objetos, abre [Recortar imagen](https://www.freeeimageresizer.com/es/crop), pulsa Subir imagen, elige una opción en RELACIÓN DE ASPECTO (Libre, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 o 3:4), ajusta ANCHO, ALTO o las asas del marco y pulsa Descargar recorte. Todo funciona en tu navegador y descarga siempre el archivo cropped-image.png.

Recortar elimina solo los bordes sobrantes y mantiene las proporciones naturales. Como la herramienta exporta en PNG, el archivo resultante de una foto grande pesa bastante más hasta convertirlo después a JPG si hace falta ligereza.

## Cómo recortar paso a paso

1. Entra en [Recortar imagen](https://www.freeeimageresizer.com/es/crop) y haz clic en Subir imagen.
2. Elige en RELACIÓN DE ASPECTO entre Libre, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 y 3:4.
3. Mueve los tiradores de las esquinas o escribe números exactos en ANCHO, ALTO y en POSICIÓN X e Y dentro de ÁREA DE CORTE.
4. Pulsa Descargar recorte para guardar cropped-image.png en tu equipo.
5. Si el peso resulta alto para subirlo, pásalo por [PNG a JPG](https://www.freeeimageresizer.com/es/png-to-jpg).

## Lo que medimos con cada proporción

Probamos nuestra foto JPG de muestra de 4000×3000 (1.453.802 bytes) en Chromium 158 con todas las proporciones bloqueadas, un corte manual y la conversión a JPG. Estos datos salen de una prueba con una foto en una versión de navegador y pueden variar levemente en otro entorno:

- 1:1: PNG de 3000×3000, 4.713.869 bytes
- 4:3: PNG de 4000×3000, 5.750.961 bytes
- 3:2: PNG de 4000×2667, 5.655.915 bytes
- 16:9: PNG de 4000×2250, 4.573.790 bytes
- 9:16: PNG de 1688×3000, 1.688.641 bytes
- 2:3: PNG de 2000×3000, 2.189.818 bytes
- 3:4: PNG de 2250×3000, 2.873.832 bytes
- Corte Libre manual (ANCHO 1200, ALTO 675): PNG de 1200×675, 88.654 bytes
- Conversión del PNG 16:9 (4.573.790 bytes) a JPG en PNG a JPG: bajó a 682.629 bytes con los mismos 4000×2250 píxeles.

Conviene notar el salto de tamaño al recortar un JPG de 1.453.802 bytes a un PNG de 4000×2250: subió a 4.573.790 bytes y al pasarlo a JPG bajó a 682.629 bytes en los mismos 4000×2250 píxeles (la compresión JPG tiene pérdida, por lo que los valores de píxel pueden variar ligeramente).

## Qué conviene tener en cuenta

El recortador guarda un PNG, así que el propio paso de recorte no añade compresión JPG. Si necesitas ajustarte a un límite de KB en un formulario, consulta el aviso del propio formulario y convierte cropped-image.png en [PNG a JPG](https://www.freeeimageresizer.com/es/png-to-jpg) o prueba nuestra guía sobre [problemas de tamaño de foto y firma en formularios](https://www.freeeimageresizer.com/es/blog/problemas-tamano-foto-y-firma-en-formularios-en-linea).

## Preguntas frecuentes

### ¿Qué proporciones incluye el selector RELACIÓN DE ASPECTO?

Puedes elegir entre Libre, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 y 3:4. En modo Libre escribes cualquier ancho y alto en píxeles.

### ¿Por qué el archivo recortado pesa más que el JPG inicial?

Porque la herramienta exporta cropped-image.png en PNG. En nuestra prueba de 4000×3000, el corte 16:9 pesó 4.573.790 bytes en PNG y bajó a 682.629 bytes al pasarlo a JPG.

### ¿Se pueden escribir píxeles exactos en lugar de arrastrar el marco?

Sí. Bajo ÁREA DE CORTE y POSICIÓN puedes indicar números enteros en ANCHO, ALTO, X e Y; nuestra prueba con 1200×675 generó un PNG de 88.654 bytes.

### ¿Se suben mis fotos a algún servidor al recortar?

No. Todo el cálculo y la exportación de cropped-image.png ocurren en tu navegador local.
