---
title: "Recortar o redimensionar: cuál elegir y diferencias de ajuste"
slug: "recortar-o-redimensionar-cual-usar"
groupId: "crop-vs-resize-which-to-use"
date: "2026-12-02"
author: "Equipo de ImageResizer"
category: "Guías"
metaTitle: "Recortar o redimensionar foto: Ajustar, Cubrir y Estirar"
metaDescription: "Compara recortar en PNG frente a redimensionar en JPG con pruebas reales de 1200×900 y 1080×1080 en Ajustar, Cubrir y Estirar."
readingTime: "5"
---

Recortar elimina los bordes exteriores de una foto para cambiar el encuadre sin estirar píxeles, mientras que redimensionar cambia el tamaño total en píxeles o adapta toda la imagen a nuevas medidas. En ImageResizer usa [Recortar imagen](https://www.freeeimageresizer.com/es/crop) para elegir manualmente qué entra en cuadro, o entra en [Redimensionar imagen](https://www.freeeimageresizer.com/es/) para escalar a un ancho concreto, elegir calidad JPG o alternar entre Ajustar, Cubrir y Estirar.

Elegir mal provoca bandas blancas inesperadas, caras estiradas o archivos PNG gigantes cuando necesitabas un JPG ligero. Nuestras pruebas muestran la diferencia exacta.

## Cómo redimensionar con modos de ajuste

1. Abre [Redimensionar imagen](https://www.freeeimageresizer.com/es/) y pulsa Seleccionar imágenes.
2. En Redimensionar por, elige Dimensiones y escribe Ancho y Alto.
3. En Modo de ajuste selecciona Ajustar (escalar, sin recortar), Cubrir (recortar para llenar) o Estirar (ignorar proporción).
4. Revisa Color de fondo, elige Formato (JPEG, PNG o WebP) y Calidad en Salida, deja marcado No ampliar nunca, pulsa Procesar imagen y haz clic en Descargar.

Si el sujeto está descentrado y quieres mover la ventana de corte, utiliza mejor [Recortar imagen](https://www.freeeimageresizer.com/es/crop).

## Lo que medimos en ambos flujos

Probamos nuestra foto JPG de 4000×3000 (1.453.802 bytes) en Chromium 158 usando Calidad 85 y formato JPEG en la página principal, y la proporción 1:1 en el recortador. Estos valores corresponden a una prueba con un archivo de muestra en una versión de navegador y pueden variar ligeramente en otro sistema:

- Redimensionar a Ancho 1200 con Alto automático (Ajustar, JPEG, Calidad 85): generó 1200×900 y 89.289 bytes.
- Ancho 1080 y Alto 1080 con Ajustar (escalar, sin recortar): 1080×1080 de 83.177 bytes; la esquina (5, 5) y el borde superior central (540, 5) marcaron RGB 255, 255, 255 por las franjas blancas arriba y abajo.
- Ancho 1080 y Alto 1080 con Cubrir (recortar para llenar): 1080×1080 de 106.214 bytes; esquina (5, 5) en RGB 176, 128, 166 y parte superior (540, 5) en RGB 236, 130, 222, llenando todo el cuadro recortando laterales por igual.
- Ancho 1080 y Alto 1080 con Estirar (ignorar proporción): 1080×1080 de 93.741 bytes; esquina (5, 5) en RGB 150, 127, 145 y parte superior (540, 5) en RGB 236, 130, 222, metiendo a la fuerza todo el cuadro 4000×3000 dentro de 1080×1080 sin conservar sus proporciones.
- Recortador 1:1 en Recortar imagen: descarga siempre en PNG (cropped-image.png) con 3000×3000 píxeles y 4.713.869 bytes.

## Qué conviene usar en cada caso

Usa Ajustar si no quieres perder ni un borde y aceptas márgenes del color elegido; usa Cubrir para rellenar un cuadrado sin deformar cuando el centro está bien encuadrado; y reserva Estirar para texturas abstractas. Recuerda que Recortar imagen exporta siempre PNG pesado, así que consulta el aviso del propio formulario si necesitas pasar después por JPG o por nuestra guía de [redimensionar sin perder calidad visual](https://www.freeeimageresizer.com/es/blog/cambiar-tamano-imagen-sin-perder-calidad).

## Preguntas frecuentes

### ¿Por qué salieron bandas blancas arriba y abajo al pedir 1080×1080?

Porque Ajustar (escalar, sin recortar) encaja la foto entera dentro de 1080×1080 y rellena el espacio sobrante con Color de fondo (blanco RGB 255, 255, 255 por defecto).

### ¿Cuándo usar Cubrir en lugar de la página de Recortar?

Cubrir centra automáticamente el recorte y entrega un JPG ya escalado (106.214 bytes a 1080×1080 en nuestra prueba). Usa Recortar imagen si necesitas mover el cuadro hacia un lado.

### ¿Por qué el recorte 1:1 pesó mucho más que redimensionar a 1080×1080?

El recortador conserva la resolución máxima posible (3000×3000) y guarda en PNG (4.713.869 bytes), mientras redimensionar reduce píxeles y exporta en JPG (entre 83.177 y 106.214 bytes).

### ¿Mis imágenes se envían a servidores al recortar o redimensionar?

No. Ambas herramientas funcionan localmente dentro del navegador.
