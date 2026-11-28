---
title: "Problemas de tamaño de foto y firma en formularios en línea (soluciones)"
slug: "problemas-tamano-foto-y-firma-en-formularios-en-linea"
groupId: "photo-and-signature-size-problems-on-online-forms"
date: "2026-11-28"
author: "Equipo de ImageResizer"
category: "Guías"
metaTitle: "Problemas de tamaño de foto y firma en formularios online"
metaDescription: "Soluciona rechazos de fotos y firmas en formularios: PNG enormes tras recortar, topes estrictos en KB, regla de 1.024 bytes y medidas en píxeles."
readingTime: "6"
---

Cuando un formulario digital rechaza tu retrato de solicitud o firma escaneada, el fallo suele deberse a cinco desajustes técnicos concretos: superar por pocos bytes el tope en KB (o quedar debajo de un mínimo exigido), obtener un archivo PNG gigante al recortar, usar PNG o WebP en vez de JPG, diferencias al contar kilobytes (las propiedades de Windows y esta herramienta cuentan 1 KB como 1.024 bytes mientras que algunos portales usan 1.000 bytes) o indicar valores incorrectos de Ancho y Alto en píxeles. Puedes resolver todos estos problemas directamente en tu navegador con [Redimensionar imagen](https://www.freeeimageresizer.com/es/) sin subir documentos privados a servidores ajenos.

Muchos portales de inscripción muestran mensajes genéricos como "Archivo no válido" o "Tamaño fuera de rango" sin aclarar qué falló. Conocer cómo comprueban exactamente los formularios el peso, el formato y los píxeles te ahorra intentos repetidos.

## Problema 1: El archivo supera por poco el tope o no alcanza el mínimo

Las propiedades de archivo de Windows cuentan 1 KB como 1.024 bytes y esta herramienta hace lo mismo, por lo que un objetivo de 20 KB equivale a 20.480 bytes y uno de 50 KB a 51.200 bytes si el portal cuenta 1 KB como 1.024 bytes. Un portal puede contar 1 KB de forma distinta (algunos usan 1.000 bytes), así que mantén un margen de seguridad y comprueba el límite en las instrucciones de tu formulario en vez de fiarte de cifras redondeadas del móvil.

En nuestras pruebas con una fotografía JPG de cámara de 4000×3000 píxeles y 1.453.802 bytes obtuvimos estos valores exactos:

- Objetivo 20 KB en JPG: 19.152 bytes (1216×912 píxeles)
- Objetivo 30 KB en JPG: 31.001 bytes (1753×1314 píxeles)
- Objetivo 50 KB en JPG: 52.862 bytes (2662×1996 píxeles)
- Objetivo 100 KB en JPG: 100.609 bytes
- Objetivo 200 KB en JPG: 204.074 bytes

Dado que el compresor prueba niveles discretos de calidad JPG y factores de escala en lugar de cortar bytes al azar, los resultados en nuestras pruebas con JPG y WebP abarcaron desde un 12% por debajo hasta un 6,8% por encima del valor escrito. Así, 52.862 bytes supera los 51.200 bytes (50 KB si el portal cuenta 1 KB como 1.024 bytes) aunque pidieras 50 KB, y 31.001 bytes rebasa ligeramente los 30.720 bytes (30 KB si el portal cuenta 1 KB como 1.024 bytes).

Solución cuando pesa ligeramente de más: Introduce una cifra un poco menor en Target file size (optional). Escribe 18 o 19 si el límite es de 20 KB, 45 para un límite estricto de 50 KB o 90 para un tope de 100 KB, mantén KB seleccionado y pulsa Procesar imagen. Tienes detalles dedicados en nuestras guías para [reducir una imagen a 20 KB](https://www.freeeimageresizer.com/es/blog/reducir-tamano-imagen-a-20-kb), [reducir el tamaño de una imagen a 50 KB](https://www.freeeimageresizer.com/es/blog/reducir-tamano-imagen-a-50-kb) y [cómo cambiar el tamaño de una imagen a 100 KB](https://www.freeeimageresizer.com/es/blog/como-cambiar-tamano-imagen-a-100-kb).

Solución si queda por debajo del mínimo: Varios formularios exigen un peso mínimo de 10 KB o 20 KB para evitar imágenes vacías o ilegibles. Target file size (optional) no agranda archivos que ya son pequeños. En nuestra prueba, una captura PNG pequeña de 163.499 bytes, guardada como JPG con un objetivo de 500 KB y de nuevo con un objetivo de 1 MB, dio como resultado 242.571 bytes en ambas ocasiones: la herramienta no rellena una imagen pequeña hasta un objetivo mayor. Si una firma salió demasiado ligera, toma una foto nueva con luz clara y más resolución antes de recortar.

## Problema 2: Recortar multiplicó el peso de la imagen en lugar de reducirlo

Quitar bordes vacíos debería aligerar cualquier fotografía, por lo que desconcierta ver que un recorte pesa tres veces más que el original. Ese salto ocurre cuando la herramienta de recorte guarda en PNG sin pérdida partiendo de un archivo JPG ya comprimido.

Nuestra página de [Recortar imagen](https://www.freeeimageresizer.com/es/crop) permite encuadrar rostros o firmas con precisión: pulsa Subir imagen, elige una proporción como 1:1 o Libre, ajusta el marco y haz clic en Descargar recorte. La utilidad exporta siempre un archivo cropped-image.png sin pérdida para evitar artefactos adicionales sobre los bordes recortados.

Esto es lo que medimos al recortar distintos ejemplos:

- Un recorte exportado a 400×400 píxeles generó cropped-image.png con un tamaño de 15.402 bytes
- Recortar nuestra foto JPG de 4000×3000 píxeles (1.453.802 bytes) en formato cuadrado 1:1 produjo un PNG de 3000×3000 píxeles con 4.713.869 bytes

La fotografía pasó de 1.453.802 bytes en JPG a 4.713.869 bytes en PNG de 3000×3000 por el cambio de formato sin compresión. Subir ese cropped-image.png directo al formulario provoca un rechazo inmediato.

Solución: Usa el recorte como primer paso y nunca como archivo definitivo. Tras hacer clic en Descargar recorte, abre cropped-image.png en Redimensionar imagen con Seleccionar imágenes, elige JPG en Formato bajo Salida, aplica tu peso en KB o dimensiones y guarda el JPG definitivo con Descargar.

## Problema 3: PNG ignora los límites pequeños y WebP no es aceptado

Otro motivo habitual de fallo radica en el formato del archivo. Muchos portales antiguos admiten únicamente JPG o JPEG y bloquean archivos WebP aunque WebP logre buena nitidez con poco peso (en nuestra prueba de 20 KB en WebP alcanzó 20.576 bytes a 1267×950 píxeles).

Por otro lado, insistir con PNG en fotografías o escaneos a color bloquea la compresión:

- Un objetivo de 100 KB en PNG sobre nuestra foto de 4000×3000 redujo los píxeles a 392×294 y pesó igualmente 194.225 bytes
- Un objetivo de 20 KB en PNG sobre la misma foto bajó hasta 205×153 píxeles manteniendo 61.667 bytes

Como los navegadores no ofrecen control deslizante de calidad para PNG, la herramienta solo puede recortar píxeles y el peso sigue superando el tope con una resolución diminuta.

Solución: Elige JPG en Formato dentro de Salida siempre que el portal permita JPG o JPEG. Si partes de capturas PNG o imágenes WebP recibidas por mensajería, convierte primero o directamente al exportar con nuestro [Convertidor de imágenes](https://www.freeeimageresizer.com/es/convert).

## Problema 4: Retratos deformados, dimensiones incorrectas o firmas borrosas

Aunque el peso en KB cumpla la norma, muchos formularios validan Ancho, Alto o proporción exacta en píxeles. Modificar ancho y alto sin conservar la relación original estira rostros o aplasta firmas.

La opción Redimensionar por resuelve este punto con exactitud. En el bloque de ajuste de Redimensionar imagen, abre Redimensionar por para especificar Ancho y Alto. Al mantener la proporción natural e indicar Ancho de 2000 en nuestra foto de 4000×3000, la herramienta generó 2000×1500 píxeles sin ninguna deformación. Si un portal pide medidas con relación distinta, por ejemplo 400×400 o rectángulos estrechos para firma, recorta primero esa proporción exacta en Recortar imagen (eligiendo un formato predefinido o Libre) antes de fijar Ancho y Alto.

Para firmas escaneadas o fotografiadas que sigan viéndose tenues:

- Firma con tinta azul oscuro o negra sobre papel blanco sin renglones
- Toma la foto desde arriba con luz uniforme para que no aparezcan sombras grises sobre el fondo
- Recorta primero justo alrededor de los trazos con Recortar imagen para no gastar kilobytes en papel vacío, y parte siempre del archivo original en vez de recomprimir una copia antigua muy pequeña

## Problema 5: Diferencia entre fotos y anexos PDF en portales

Algunos formularios combinan casillas de retrato en JPG con anexos documentales en PDF limitados en peso. Nuestro [Compresor de imágenes](https://www.freeeimageresizer.com/compress) (disponible con soporte para PDF en su página en inglés) utiliza la misma casilla Target file size (optional) y procesa documentos PDF página por página en tu navegador.

## Procesamiento seguro sin enviar archivos personales

Las fotos de documentos y las firmas manuscritas requieren máxima discreción. Cada recorte, ajuste en píxeles y compresión ocurre localmente dentro de la memoria de tu navegador, sin subir copias a servidores externos. Descubre todas las utilidades del sitio leyendo nuestra [guía de bienvenida](https://www.freeeimageresizer.com/es/blog/bienvenidos-a-freeeimageresizer).

## Preguntas frecuentes

### ¿Por qué mi imagen recortada terminó pesando mucho más que la foto JPG original?

La página de Recortar imagen guarda cropped-image.png en PNG sin pérdida para preservar todos los detalles tras el recorte. Al recortar en proporción 1:1 una foto JPG de 4000×3000 y 1.453.802 bytes, el archivo 3000×3000 PNG subió a 4.713.869 bytes. Abre ese cropped-image.png en Redimensionar imagen con Seleccionar imágenes, elige JPG en Formato dentro de Salida y comprime según tu objetivo.

### ¿Por qué Target file size no aumentó una captura pequeña hasta 500 KB o 1 MB?

La herramienta comprime archivos grandes hacia abajo, pero no rellena una imagen pequeña hasta un objetivo mayor. Como muestra la prueba con captura PNG de la sección anterior, pasar un PNG ligero a JPG con objetivo de 500 KB y repetir con 1 MB generó exactamente el mismo tamaño en bytes las dos veces. Si el portal pide un peso mínimo superior, vuelve a capturar una imagen original con más resolución.

### ¿Por qué el portal siguió rechazando mi archivo tras escribir 20 o 50 KB?

Las propiedades de archivo de Windows cuentan 1 KB como 1.024 bytes y esta herramienta hace lo mismo, por lo que un objetivo de 20 KB equivale a 20.480 bytes y uno de 50 KB a 51.200 bytes si el portal cuenta 1 KB como 1.024 bytes; un portal puede contar 1 KB de forma distinta (algunos usan 1.000 bytes). Además, al evaluar saltos discretos en JPG y WebP, el peso osciló del 12% por debajo al 6,8% por encima del objetivo (como 52.862 bytes al pedir 50 KB, o 20.576 bytes en WebP a 20 KB). Mantén un margen de seguridad escribiendo un objetivo algo inferior como 18 o 19 para 20 KB, 45 para 50 KB o 90 para 100 KB, y verifica el límite en el aviso del formulario junto con las propiedades del archivo.

### ¿Se sube mi foto o mi firma a algún servidor externo?

No, todas las transformaciones se realizan exclusivamente en la memoria local de tu navegador web y tus archivos personales nunca salen de tu equipo.
