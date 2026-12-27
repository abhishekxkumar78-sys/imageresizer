---
title: "Cómo guardar una página de PDF como JPG o PNG"
slug: "guardar-una-pagina-de-pdf-como-jpg-o-png"
groupId: "save-one-pdf-page-as-jpg-or-png"
date: "2026-12-10"
author: "Equipo ImageResizer"
category: "Guías"
metaTitle: "Guardar una página de PDF como JPG o PNG gratis"
metaDescription: "Extrae una sola página de un PDF como JPG o PNG en tu navegador. Datos medidos en 1190×1683 px, tope de 4096 px y exportación del PDF completo."
readingTime: "4"
---

Cuando solo necesitas un gráfico, comprobante o esquema de un documento largo, hacer una captura de pantalla pierde definición y dividir el PDF genera otro archivo PDF en lugar de una foto. Abre la herramienta [Imagen a PDF](https://www.freeeimageresizer.com/es/image-to-pdf) de ImageResizer, carga tu PDF, elige JPG o PNG en "Formato de página individual" y pulsa "Descargar esta página como imagen" en la fila deseada. Todo se procesa dentro del navegador sin subir el documento a servidores externos.

Muchos formularios, presentaciones o hilos de trabajo piden una imagen suelta aunque la información venga dentro de un PDF de varias páginas. Al mostrarse cada página en una tarjeta con flechas de orden y botón de descarga propio, puedes extraer únicamente la página 2 como JPG o PNG y seguir usando "Convertir a PDF y descargar" si también necesitas el PDF completo.

## Pasos para guardar una página concreta como imagen

1. Abre [Imagen a PDF](https://www.freeeimageresizer.com/es/image-to-pdf) y pulsa "Seleccionar imágenes" o arrastra tu archivo PDF al recuadro.
2. Espera a que aparezcan las miniaturas numeradas de cada hoja en orden.
3. En el panel de ajustes busca "Formato de página individual" y elige "JPG" para archivos ligeros o "PNG" para líneas y letras nítidas.
4. En la tarjeta de la hoja que necesitas, pulsa el botón "Descargar esta página como imagen". Tu navegador guardará solo esa hoja como archivo de imagen.
5. Si tras ordenar o quitar hojas aún quieres el documento completo unido, pulsa "Convertir a PDF y descargar".

Si prefieres reducir el peso de un PDF en tu navegador sin enviarlo a ningún sitio, lee nuestra guía sobre [comprimir un PDF online sin subir el archivo](https://www.freeeimageresizer.com/es/blog/comprimir-pdf-online-sin-subir-archivo).

## Lo que medimos en archivos PDF de prueba

Creamos primero un PDF de 3 páginas con esta misma herramienta usando tres imágenes de distinto tamaño (800×500, 500×900 y 1000×1000), volvimos a subir ese PDF de 35.661 bytes a [Imagen a PDF](https://www.freeeimageresizer.com/es/image-to-pdf) y probamos aparte una hoja grande de 3000×2000 pt. Estos números proceden de una prueba en un navegador (Chromium) y pueden variar ligeramente con otros archivos y navegadores:

- Medidas del PDF de 3 páginas: la página 1 midió 841,89×595,28 pt; la página 2 midió 595,28×841,89 pt; y la página 3 midió 595,28×841,89 pt.
- Página 2 extraída con "Formato de página individual" en "JPG": archivo de 1190×1683 píxeles y 16.695 bytes.
- Página 2 extraída con "Formato de página individual" en "PNG": archivo de 1190×1683 píxeles y 45.749 bytes.
- Pulsar "Convertir a PDF y descargar" tras subir el PDF de 3 páginas: generó converted-images.pdf manteniendo las 3 páginas en 97.281 bytes.
- Hoja grande de 3000×2000 pt exportada en PNG: el lado largo quedó limitado al tope de 4096 píxeles, entregando 4096×2730 píxeles en 244.372 bytes.

En nuestra prueba, la página de 595,28×841,89 pt se guardó en 1190×1683 píxeles (aproximadamente el doble de su medida en pt). Cuando duplicar superaría los 4096 píxeles en el lado largo, ese lado largo queda en 4096 píxeles, por lo que la hoja de 3000×2000 pt salió en 4096×2730 píxeles.

## Cuándo elegir JPG o PNG y qué tener en cuenta

Escoge JPG si la página contiene fotografías escaneadas o fondos con mucho color y necesitas poco peso (16.695 bytes frente a 45.749 bytes en nuestra página 2). Elige PNG cuando la página incluya texto pequeño, tablas o planos, ya que PNG usa compresión sin pérdida y JPG introduce compresión con pérdida alrededor de letras finas.

Recuerda una limitación práctica del formato de imagen: ni JPG ni PNG conservan capa de texto seleccionable. No podrás seleccionar párrafos ni buscar palabras dentro de la imagen descargada, así que conserva el PDF original si sigues necesitando texto editable. Si en cambio partes de varias fotos sueltas para armar un documento, revisa la guía para [unir imágenes JPG en un PDF](https://www.freeeimageresizer.com/es/blog/unir-imagenes-jpg-en-un-pdf). Si un trámite impone límites de peso o tipo de archivo, revisa el aviso del formulario antes de subirlo.

Si necesitas hacer el camino inverso y reunir varias fotos en un documento con un límite de peso, revisa la guía de [imágenes a PDF con tamaño objetivo](https://www.freeeimageresizer.com/es/blog/convertir-imagenes-a-pdf-con-tamano-objetivo).

## Preguntas frecuentes

### ¿"Descargar esta página como imagen" modifica mi archivo PDF original?

No. El navegador procesa la página elegida de forma local y descarga una imagen independiente en JPG o PNG, dejando intacto el PDF original.

### ¿Por qué una página enorme de 3000×2000 pt salió a 4096×2730 píxeles?

En nuestra prueba, la página de 595,28×841,89 pt se guardó en 1190×1683 píxeles (cerca del doble del tamaño en pt). En páginas cuyo lado largo pasaría de 4096 píxeles al duplicarse, la exportación fija el lado largo en 4096 píxeles, dando 4096×2730 píxeles en la hoja de 3000×2000 pt.

### ¿Puedo volver a descargar el PDF entero después de extraer una hoja?

Sí. Descargar una página como imagen no borra ninguna tarjeta de la lista. Al pulsar "Convertir a PDF y descargar" obtienes de nuevo el PDF completo con sus 3 páginas.

### ¿Se puede copiar o buscar texto dentro de la imagen exportada?

No. Al guardar una página de PDF como JPG o PNG el resultado es una imagen plana de píxeles sin capa de texto seleccionable.
