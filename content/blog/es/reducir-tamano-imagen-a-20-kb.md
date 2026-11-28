---
title: "Cómo reducir una imagen a 20 KB online sin subirla a servidores"
slug: "reducir-tamano-imagen-a-20-kb"
groupId: "reduce-image-size-to-20-kb"
date: "2026-11-28"
author: "Equipo de ImageResizer"
category: "Guías"
metaTitle: "Cómo reducir una imagen a 20 KB online (sin subirla)"
metaDescription: "Reduce una foto o firma a 20 KB directamente en tu navegador. Datos medidos en JPG, WebP y PNG con pasos claros para formularios estrictos."
readingTime: "5"
---

Para reducir una imagen a 20 KB, abre nuestra herramienta [Redimensionar imagen](https://www.freeeimageresizer.com/es/), carga tu foto con Seleccionar imágenes, elige JPG en Formato dentro de Salida, escribe 20 en Target file size (optional), selecciona KB y pulsa Procesar imagen. Como 20 KB es un tope muy estricto, el compresor ajusta la calidad y las dimensiones en píxeles dentro de tu navegador sin enviar archivos a servidores externos.

Muchos portales de registro, becas, solicitudes de empleo y trámites administrativos piden retratos de solicitud o firmas escaneadas con un límite máximo de 20 KB. Las cámaras móviles actuales capturan fotografías de varios megabytes, decenas de veces por encima de ese umbral. Lograr un archivo legible cerca de 20 KB requiere elegir el formato correcto y recortar antes todo el fondo sobrante.

## Por qué llegar a 20 KB exige más cuidado que 50 KB o 100 KB

Un archivo de 20 KB tiene apenas una quinta parte del espacio de datos de uno de 100 KB y menos de la mitad que un archivo de 50 KB. Cada margen vacío alrededor del rostro o cada franja de papel blanco en blanco alrededor de una firma desperdicia bytes que deberían destinarse a conservar bordes definidos y texto legible.

Al fijar un objetivo de 20 KB en una fotografía grande de cámara, bajar solo el nivel de compresión JPG casi nunca basta. Una imagen de miles de píxeles de ancho contiene demasiada información para caber en 20 KB (20.480 bytes si el portal cuenta 1 KB como 1.024 bytes). Por eso la herramienta combina reducción de calidad con escalado proporcional de píxeles hasta acercar el archivo final al límite deseado.

Algunos formularios establecen además un peso mínimo permitido, como 10 KB, por lo que conviene verificar ambos límites antes de subir el archivo. Ten en cuenta también que una imagen que ya pesa menos que el objetivo no puede ampliarse para generar más kilobytes.

## Datos reales medidos a 20 KB y 30 KB

Probamos el compresor en navegador con una fotografía JPG de cámara de 4000×3000 píxeles y 1.453.802 bytes (aproximadamente 1,42 MB). Las propiedades de archivo en Windows cuentan 1 KB como 1.024 bytes y esta herramienta hace lo mismo en Target file size (optional) al seleccionar KB; cada formato arrojó resultados muy distintos:

- JPG con objetivo de 20 KB: 19.152 bytes (18,7 KB) y 1216×912 píxeles
- JPG con objetivo de 30 KB: 31.001 bytes (30,3 KB) y 1753×1314 píxeles
- WebP con objetivo de 20 KB: 20.576 bytes (20,1 KB) y 1267×950 píxeles
- PNG con objetivo de 20 KB: 61.667 bytes (60,2 KB) y 205×153 píxeles

Estas cifras muestran por qué PNG falla ante objetivos muy bajos. Los navegadores web exportan PNG sin compresión con pérdida ajustable, así que el compresor solo puede reducir el tamaño bajando drásticamente los píxeles. Incluso al caer a 205×153 píxeles, el archivo PNG pesó 61.667 bytes, más del triple de los 20 KB buscados.

WebP alcanzó 20.576 bytes con 1267×950 píxeles y conservó algo más de nitidez, pero muchos sistemas de envío antiguos rechazan WebP y exigen únicamente JPG o JPEG. Para trámites en internet, JPG ofrece el equilibrio práctico entre claridad visual y compatibilidad. Si tu formulario permite algo más de margen, revisa nuestros resultados probados en [reducir el tamaño de una imagen a 50 KB](https://www.freeeimageresizer.com/es/blog/reducir-tamano-imagen-a-50-kb) o en [cómo cambiar el tamaño de una imagen a 100 KB](https://www.freeeimageresizer.com/es/blog/como-cambiar-tamano-imagen-a-100-kb).

## Pasos recomendados para conseguir una imagen nítida de 20 KB

Seguir este orden evita borrosidades innecesarias y rechazos al subir documentos:

1. Recorta los bordes antes de comprimir: Abre nuestra utilidad [Recortar imagen](https://www.freeeimageresizer.com/es/crop), pulsa Subir imagen, selecciona Libre o una relación de retrato, ajusta el recuadro justo alrededor de la cara o la firma y haz clic en Descargar recorte. La página guarda cropped-image.png en formato PNG limpio; por ejemplo, un recorte de 400×400 mide 15.402 bytes. Abre ese archivo descargado en Redimensionar imagen usando Seleccionar imágenes para dedicar cada byte al sujeto principal.
2. Selecciona JPG en Salida: Si tu imagen es una captura PNG u otro archivo de imagen compatible, ajusta Formato en JPG dentro de Salida; también puedes convertirla antes con nuestro [Convertidor de imágenes](https://www.freeeimageresizer.com/es/convert).
3. Define píxeles exactos si el portal los pide: Si el formulario exige medidas fijas como 400×400 píxeles o un ancho determinado, abre Redimensionar por en la sección de ajuste, introduce Ancho y Alto y mantén activada la casilla No ampliar nunca.
4. Escribe 20 en Target file size (optional): Selecciona KB como unidad y haz clic en Procesar imagen. En instantes verás la vista previa junto al tamaño calculado en pantalla.
5. Verifica antes de descargar: Amplía la vista previa al zoom completo para comprobar que ojos o trazos se lean sin dificultad, pulsa Descargar y revisa las propiedades del archivo final en tu dispositivo.

## Qué hacer si el portal rechaza un archivo cercano a 20 KB

Aunque introduzcas 20 en Target file size (optional), el resultado puede situarse ligeramente por encima de 20 KB (20.480 bytes si el portal cuenta 1 KB como 1.024 bytes). En todas nuestras pruebas con JPG y WebP, los archivos obtenidos oscilaron entre un 12% por debajo y un 6,8% por encima del valor marcado, ya que el compresor evalúa saltos discretos de calidad JPG y escalado en píxeles en lugar de recortar bytes exactos.

Un portal puede contar 1 KB de otra manera (algunos usan 1.000 bytes), así que deja un margen de seguridad y revisa el límite en las instrucciones de tu formulario: vuelve a Target file size (optional), escribe 18 o 19 en vez de 20, mantén KB seleccionado y vuelve a pulsar Procesar imagen. Comprueba siempre los bytes exactos en las propiedades del archivo antes de adjuntarlo. Para resolver otros errores frecuentes como proporciones deformadas o recortes pesados, consulta nuestra guía de [problemas de tamaño de foto y firma en formularios en línea](https://www.freeeimageresizer.com/es/blog/problemas-tamano-foto-y-firma-en-formularios-en-linea).

Cuando un trámite pide comprimir documentos PDF escaneados junto con las fotos, la versión en inglés de nuestro [Compresor de imágenes](https://www.freeeimageresizer.com/compress) incluye el mismo campo de tamaño objetivo para imágenes y PDF página por página.

## Privacidad total en tu navegador

Los retratos de identificación y las firmas manuscritas contienen datos personales delicados. Todas las operaciones de recorte, escalado y compresión ocurren exclusivamente dentro de la memoria local de tu navegador web, sin transmitir tus archivos a servidores externos. Si deseas conocer todas las funciones disponibles en la plataforma, visita nuestra [guía de bienvenida](https://www.freeeimageresizer.com/es/blog/bienvenidos-a-freeeimageresizer).

## Preguntas frecuentes

### ¿Cómo reduzco una imagen a 20 KB?

Recorta primero los márgenes vacíos con la herramienta de recorte, guarda ese archivo y ábrelo en Redimensionar imagen mediante Seleccionar imágenes. En Salida selecciona JPG en Formato, ajusta Ancho dentro de Redimensionar por si tu formulario pide medidas concretas, escribe 20 en Target file size (optional), elige KB, pulsa Procesar imagen y guarda el resultado con Descargar.

### ¿Por qué el archivo PNG quedó por encima de 61 KB o el JPG superó por poco los 20 KB?

Los navegadores no aplican calidad variable con pérdida al formato PNG, de modo que nuestra foto de prueba de 4000×3000 cayó hasta 205×153 píxeles pesando todavía 61.667 bytes. Las propiedades de archivo de Windows cuentan 1 KB como 1.024 bytes y esta herramienta hace lo mismo, de modo que 20 KB equivalen a 20.480 bytes si el portal también usa 1.024 bytes; un portal puede contar 1 KB de forma distinta (algunos usan 1.000 bytes), y los saltos discretos en JPG y WebP sitúan las salidas entre un 12% por debajo y un 6,8% por encima del objetivo. Mantén un margen, comprueba el aviso del formulario y escribe 18 o 19 en vez de 20 cuando haga falta.

### ¿Conviene usar JPG, PNG o WebP para un límite de 20 KB?

Elige JPG para subir imágenes a formularios. Muchos portales piden JPG y los sistemas de carga antiguos pueden rechazar WebP. En nuestras pruebas, JPG logró 19.152 bytes con 1216×912 píxeles, WebP quedó en 20.576 bytes (1267×950) y PNG terminó en 61.667 bytes.

### ¿Se envía mi foto o mi firma a algún servidor?

No, ningún archivo sale de tu ordenador ni de tu móvil. Todo el procesamiento se ejecuta dentro de la pestaña de tu navegador sin subir imágenes a servidores externos.
