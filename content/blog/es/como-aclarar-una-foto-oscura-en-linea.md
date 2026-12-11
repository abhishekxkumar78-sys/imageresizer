---
title: "Cómo aclarar una foto oscura en línea: Brillo, Exposición y Gamma"
slug: "como-aclarar-una-foto-oscura-en-linea"
groupId: "how-to-brighten-a-dark-photo-online"
date: "2026-12-10"
author: "Equipo ImageResizer"
category: "Guías"
metaTitle: "Aclarar una foto oscura online: Brillo vs Exposición vs Gamma"
metaDescription: "Compara Brillo, Exposición y Gamma en fotos oscuras dentro del navegador con mediciones de luminancia media, negros puros y recorte en blancos."
readingTime: "5"
---

Cuando una fotografía de interior sale demasiado oscura, subir el control equivocado convierte los negros en gris apagado o quema las ventanas brillantes en blanco plano. Abre la herramienta [Editar](https://www.freeeimageresizer.com/es/edit) de ImageResizer, sube tu foto, prueba "Gamma" en 1,5 o 2,0 (o combina "Exposición" +0,5 con "Gamma" 1,4) y guarda el archivo en tu navegador sin enviar la imagen a un servidor.

Aunque "Brillo", "Exposición" y "Gamma" aclaran la toma, cada ajuste reparte la luz de forma distinta entre las zonas oscuras y las zonas claras. Medir una muestra oscura deja claro qué control levanta las sombras sin perder detalle.

## Pasos para aclarar una foto oscura

1. Entra en [Editar](https://www.freeeimageresizer.com/es/edit) y pulsa "Seleccionar imagen" o arrastra tu fotografía al cuadro de vista previa.
2. Si el fondo negro debe seguir siendo negro, deja "Brillo" en 0 y sube primero "Gamma" a 1,5 o 2,0 para abrir medios tonos y sombras.
3. Si toda la escena quedó subexpuesta de manera uniforme, añade algo de "Exposición" (por ejemplo +0,5) junto con un toque de "Gamma".
4. Pulsa y mantén "Mantén pulsado para comparar" para ver la foto sin cambios, o usa "Restablecer" para volver a cero.
5. Escoge "JPG", "PNG" o "WebP" en "Formato de salida" y pulsa "Descargar".

## Lo que medimos sobre una foto oscura de 4000×3000

Preparamos una copia oscurecida de nuestra foto de prueba (la muestra 4000×3000 escalada con factor 0,35 y guardada en JPG calidad 95 con 838.056 bytes), la editamos en [Editar](https://www.freeeimageresizer.com/es/edit) y exportamos cada caso en PNG para leer sus valores exactos. Estos números proceden de una prueba en un navegador (Chromium) y pueden variar ligeramente con otros archivos y navegadores:

- Base (copia oscurecida de la foto de prueba): luminancia media 37,82; 0% de píxeles recortados en 255; y 58,308% de píxeles en 0.
- "Brillo" +30: PNG 634.663 bytes, luminancia media 67,8, 0% en 255 y 0% en 0.
- "Brillo" +60: PNG 634.616 bytes, luminancia media 97,8, 0% en 255 y 0% en 0.
- "Exposición" +0,5: PNG 786.124 bytes, luminancia media 53,61, 0% en 255 y 46,901% en 0.
- "Exposición" +1,0: PNG 907.504 bytes, luminancia media 75,68, 0,64% en 255 y 45,696% en 0.
- "Gamma" 1,5: PNG 842.144 bytes, luminancia media 58,87, 0% en 255 y 46,049% en 0.
- "Gamma" 2,0: PNG 1.029.807 bytes, luminancia media 74,71, 0% en 255 y 42,325% en 0.
- Combinado ("Exposición" +0,5 y "Gamma" 1,4): PNG 908.619 bytes, luminancia media 70,52, 0% en 255 y 46,242% en 0.

En esta prueba, "Gamma" subió los tonos medios con menor recorte en altas luces: "Gamma" 2,0 alcanzó 74,71 de luminancia media con 0% en 255, frente a "Exposición" +1,0 con 75,68 y 0,64% recortado en 255. La copia oscurecida partía con un 58,308% de píxeles con algún canal en 0; tras "Brillo" +30 bajó a 0%, tras "Gamma" 2,0 quedó en 42,325% y tras "Exposición" +1,0 quedó en 45,696%. En nuestra prueba, "Brillo" fue el control que quitó los negros puros.

## Cuándo conviene usar cada control

Elige "Gamma" cuando las personas u objetos en sombra se vean oscuros pero ya existan luces brillantes en el fondo. Si la foto está apagada en general sin zonas cerca del blanco puro, "Exposición" +0,5 dejó un 0% en 255 en esta prueba. La mezcla de "Exposición" +0,5 y "Gamma" 1,4 dio 70,52 de luminancia media con 0% en 255 en esta prueba. Usa "Brillo" solo para un pequeño retoque; exportar en JPG aplica compresión con pérdida, y en nuestra prueba los archivos JPG, PNG y WebP exportados no contenían datos EXIF del original. Si además necesitas reducir píxeles o peso sin estropear la imagen, consulta la guía para [cambiar el tamaño de una imagen sin perder calidad](https://www.freeeimageresizer.com/es/blog/cambiar-tamano-imagen-sin-perder-calidad), y revisa el aviso de tu formulario si subes documentos.

## Preguntas frecuentes

### ¿Qué control aclara sombras sin quemar las zonas blancas?

En esta prueba, "Gamma" 2,0 elevó la luminancia media de 37,82 a 74,71 con 0% de píxeles recortados en 255, mientras "Exposición" +1,0 marcó 75,68 de luminancia media con 0,64% de recorte en 255.

### ¿Por qué con "Brillo" +30 los píxeles en 0 bajaron a 0%?

Porque "Brillo" suma una cantidad fija a cada canal, moviendo el valor 0 hasta 30. Así desaparecen los negros profundos y la foto adquiere un velo grisáceo.

### ¿Puedo comprobar el cambio frente a la foto original antes de descargar?

Sí. Mantén pulsado "Mantén pulsado para comparar" bajo el lienzo para ver la imagen original sin ajustes y suéltalo para regresar a la versión editada.

### ¿Se conservan los datos EXIF en las fotos descargadas?

No. Ninguna imagen sale de tu equipo hacia servidores externos, y en nuestra prueba los archivos JPG, PNG y WebP exportados no contenían datos EXIF del original.
