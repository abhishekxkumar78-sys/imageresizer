---
title: "Redimensionar una imagen a cuadrado sin recortar: Ajustar, Cubrir y Estirar"
slug: "redimensionar-imagen-a-cuadrado-sin-recortar"
groupId: "resize-image-to-square-without-cropping"
date: "2026-12-10"
author: "Equipo ImageResizer"
category: "Guías"
metaTitle: "Redimensionar imagen a cuadrado sin recortar (Ajustar vs Cubrir)"
metaDescription: "Convierte fotos 4:3 en 1080×1080 sin cortar bordes. Datos reales de Ajustar con bandas blancas, Cubrir al 75%, Estirar y Recorte 1:1."
readingTime: "5"
---

Para encajar una foto rectangular en un cuadro 1:1 sin cortar texto, firmas ni hombros en los extremos, abre el redimensionador principal [Redimensionar](https://www.freeeimageresizer.com/es/), cambia "Redimensionar por" a "Dimensiones", escribe valores cuadrados iguales en "Ancho" y "Alto" como 1080×1080 y deja "Modo de ajuste" en "Ajustar (escalar, sin recortar)". Así conservarás la escena entera añadiendo márgenes blancos arriba y abajo.

En el mismo panel puedes comparar con "Cubrir (recortar para llenar)" y "Estirar (ignorar proporción)", o ir a [Recortar](https://www.freeeimageresizer.com/es/crop) si necesitas elegir manualmente el encuadre lateral.

## Pasos para hacer una imagen cuadrada sin recortar bordes

1. Abre [Redimensionar](https://www.freeeimageresizer.com/es/) y pulsa "Seleccionar imágenes".
2. Cambia "Redimensionar por" de "Porcentaje" a "Dimensiones".
3. Introduce medidas iguales en "Ancho" y "Alto" (por ejemplo 1080 y 1080) y mantén activado "No ampliar nunca" si tu foto supera ese tamaño.
4. Deja "Modo de ajuste" en "Ajustar (escalar, sin recortar)" para no perder bordes.
5. Elige "JPEG", "PNG" o "WebP" en "Formato", deja "Calidad" en 85, pulsa "Procesar imagen" y después "Descargar".

## Lo que medimos en 1080×1080 y en Recorte 1:1

Probamos nuestra foto JPG 4000×3000 (1.453.802 bytes, proporción 4:3) a 1080×1080 en JPEG "Calidad" 85, verificamos el recorte lateral de "Cubrir (recortar para llenar)" con una imagen de prueba 1600×1200 en 4 franjas verticales (200 px rojo, 600 px verde, 600 px azul y 200 px amarillo) y comparamos con 1:1 en [Recortar](https://www.freeeimageresizer.com/es/crop). Estos números proceden de una prueba en un navegador (Chromium) y pueden variar ligeramente con otros archivos y navegadores:

- "Ajustar (escalar, sin recortar)" a 1080×1080: 83.461 bytes; esquina (0,0) y centros superior (540,5) e inferior (540,1075) en blanco puro RGB 255, 255, 255, manteniendo el 100% de la foto con bandas blancas.
- "Cubrir (recortar para llenar)" a 1080×1080: 106.567 bytes sin bandas blancas (esquina en RGB 173, 125, 163; superior RGB 236, 130, 222; inferior RGB 254, 129, 246). Por geometría (3000 entre 4000), conserva el 75% del ancho y el 100% del alto.
- Prueba con franjas 1600×1200 en Cubrir a 1080×1080: el píxel izquierdo (5,540) dio verde RGB 40, 200, 40 y el derecho (1075,540) dio azul RGB 40, 41, 220, demostrando que recortó el 12,5% rojo izquierdo y el 12,5% amarillo derecho (25% del ancho total).
- "Estirar (ignorar proporción)" a 1080×1080: 94.148 bytes sin bandas blancas, manteniendo el 100% de la escena pero deformando el ancho 4000 respecto al alto 3000.
- [Recortar](https://www.freeeimageresizer.com/es/crop) con proporción 1:1: generó un PNG (cropped-image.png) de 3000×3000 píxeles y 4.713.869 bytes.

## Cuándo usar Ajustar, Cubrir, Estirar o Recortar

Elige "Ajustar (escalar, sin recortar)" cuando necesites conservar el 100% del documento o fotografía y no molesten las franjas blancas arriba y abajo. Usa "Cubrir (recortar para llenar)" si prefieres llenar todo el cuadrado y el sujeto principal cae dentro del 75% central.

Evita "Estirar (ignorar proporción)" con personas, textos o logotipos para no aplastarlos. Si el motivo queda cerca de un borde, muévelo manualmente en [Recortar](https://www.freeeimageresizer.com/es/crop) (recordando que exporta PNG más pesado) o consulta la guía [Recortar o redimensionar: cuál usar](https://www.freeeimageresizer.com/es/blog/recortar-o-redimensionar-cual-usar). Si un portal no admite márgenes blancos, revisa el aviso de tu formulario.

## Preguntas frecuentes

### ¿"Ajustar (escalar, sin recortar)" elimina alguna parte de mi foto rectangular?

No. Conserva el 100% de la imagen original y rellena únicamente los huecos superior e inferior hasta 1080×1080 con color blanco (RGB 255, 255, 255).

### ¿Qué porcentaje recorta "Cubrir (recortar para llenar)" en una foto 4:3 pasada a cuadrado?

Conserva el 100% de la altura y el 75% del ancho central, eliminando un 12,5% por la izquierda y un 12,5% por la derecha.

### ¿Por qué el recorte 1:1 pesó 4.713.869 bytes frente a 106.567 bytes con Cubrir?

Porque la herramienta Recortar guarda la resolución completa de 3000×3000 en PNG sin pérdida, mientras Redimensionar baja a 1080×1080 en JPG.

### ¿Mis imágenes se envían a Internet al cambiarlas a cuadrado?

No. Tanto el redimensionador como el recortador trabajan en memoria local dentro de tu navegador sin subir archivos.
