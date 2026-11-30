#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DOMAIN = 'https://www.freeeimageresizer.com';
const LASTMOD = '2026-11-30';
const LANGS = ['en', 'es', 'pt', 'fr', 'de', 'hi', 'id'];

const COMBOS = [
  {
    slug: 'png-to-jpg',
    fromFmt: 'PNG',
    toFmt: 'JPG',
    targetMime: 'image/jpeg',
    accept: 'image/png,.png,image/*'
  },
  {
    slug: 'jpg-to-png',
    fromFmt: 'JPG',
    toFmt: 'PNG',
    targetMime: 'image/png',
    accept: 'image/jpeg,.jpg,.jpeg,image/*'
  },
  {
    slug: 'webp-to-png',
    fromFmt: 'WebP',
    toFmt: 'PNG',
    targetMime: 'image/png',
    accept: 'image/webp,.webp,image/*'
  },
  {
    slug: 'webp-to-jpg',
    fromFmt: 'WebP',
    toFmt: 'JPG',
    targetMime: 'image/jpeg',
    accept: 'image/webp,.webp,image/*'
  }
];

function langPrefix(lang) {
  return lang === 'en' ? '' : '/' + lang;
}

function pageUrlPath(lang, slug) {
  return langPrefix(lang) + '/' + slug;
}

function htmlFilePath(lang, slug) {
  return lang === 'en'
    ? path.join(ROOT, 'public', `${slug}.html`)
    : path.join(ROOT, 'public', lang, `${slug}.html`);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const BLOG_PNG_TO_JPG = {
  en: { href: '/blog/convert-png-to-jpg', label: 'Read the full PNG to JPG conversion guide' },
  es: { href: '/es/blog/convertir-png-a-jpg', label: 'Lee la guía completa sobre PNG a JPG' },
  pt: { href: '/pt/blog/converter-png-para-jpg', label: 'Leia o guia completo de PNG para JPG' },
  fr: { href: '/fr/blog/convertir-png-en-jpg', label: 'Lire le guide complet PNG vers JPG' },
  de: { href: '/de/blog/png-in-jpg-umwandeln', label: 'Vollständigen Ratgeber zu PNG in JPG lesen' },
  hi: { href: '/hi/blog/png-ko-jpg-me-kaise-badle', label: 'PNG से JPG बदलने की पूरी गाइड पढ़ें' },
  id: { href: '/id/blog/cara-mengubah-png-ke-jpg', label: 'Baca panduan lengkap mengubah PNG ke JPG' }
};

// Shared UI copy & headings per language (localized, accurate to convert-tool.js, zero banned words / em dashes)
const LOCALE_UI = {
  en: {
    langName: 'English',
    settingsH3: 'Format Conversion Settings',
    origLabel: 'Original Format',
    targetLabel: 'Target Format',
    newSizeLabel: 'New Size',
    convertToLabel: 'Convert To',
    targetSizeLabel: 'Target File Size (Optional)',
    placeholderSize: 'e.g. 100',
    downloadBtn: 'Download Converted File',
    privacy: 'Processed locally in your browser, nothing is uploaded to a server.',
    formatsLine: 'Accepts PNG, JPG, WebP, GIF, BMP, and AVIF images and outputs PNG, JPG, or WebP.',
    compressHint: 'Need tighter file size control? <a href="/compress" style="color:var(--primary); font-weight:600;">Try the Image Compressor</a>.',
    howTitle: 'How it works',
    notesTitle: 'What changes during conversion',
    faqTitle: 'Frequently asked questions',
    otherTitle: 'Other image converters',
    allConverterPrefix: 'Need a different pair?',
    allConverterLinkText: 'Open the full Image Converter',
    allConverterHref: '/convert',
    optPng: 'PNG (.png) - Supports transparency',
    optJpg: 'JPG / JPEG (.jpg) - Universal photo format',
    optWebp: 'WebP (.webp) - Compact web format',
    selectLabels: {
      'png-to-jpg': 'Select PNG Image',
      'jpg-to-png': 'Select JPG Image',
      'webp-to-png': 'Select WebP Image',
      'webp-to-jpg': 'Select WebP Image'
    }
  },
  es: {
    langName: 'Español',
    settingsH3: 'Ajustes de conversión',
    origLabel: 'Formato Original',
    targetLabel: 'Formato Destino',
    newSizeLabel: 'Nuevo Tamaño',
    convertToLabel: 'Convertir a',
    targetSizeLabel: 'Tamaño objetivo (opcional)',
    placeholderSize: 'ej. 100',
    downloadBtn: 'Descargar archivo convertido',
    privacy: 'Procesado en tu navegador, nada se sube a un servidor.',
    formatsLine: 'Acepta imágenes PNG, JPG, WebP, GIF, BMP y AVIF para guardarlas en PNG, JPG o WebP.',
    compressHint: '¿Quieres reducir aún más el peso? <a href="/es/compress" style="color:var(--primary); font-weight:600;">Prueba nuestro compresor de imágenes</a>.',
    howTitle: 'Cómo funciona',
    notesTitle: 'Qué cambia al convertir',
    faqTitle: 'Preguntas frecuentes',
    otherTitle: 'Otros convertidores de imagen',
    allConverterPrefix: '¿Necesitas otra conversión?',
    allConverterLinkText: 'Abrir el convertidor completo',
    allConverterHref: '/es/convert',
    optPng: 'PNG (.png) - Con transparencia',
    optJpg: 'JPG / JPEG (.jpg) - Estándar universal',
    optWebp: 'WebP (.webp) - Formato web compacto',
    selectLabels: {
      'png-to-jpg': 'Seleccionar imagen PNG',
      'jpg-to-png': 'Seleccionar imagen JPG',
      'webp-to-png': 'Seleccionar imagen WebP',
      'webp-to-jpg': 'Seleccionar imagen WebP'
    }
  },
  pt: {
    langName: 'Português',
    settingsH3: 'Ajustes de conversão',
    origLabel: 'Formato Original',
    targetLabel: 'Formato Destino',
    newSizeLabel: 'Novo Tamanho',
    convertToLabel: 'Converter para',
    targetSizeLabel: 'Tamanho desejado (opcional)',
    placeholderSize: 'ex. 100',
    downloadBtn: 'Baixar arquivo convertido',
    privacy: 'Processado no seu navegador, nada é enviado para servidores.',
    formatsLine: 'Aceita imagens PNG, JPG, WebP, GIF, BMP e AVIF e exporta em PNG, JPG ou WebP.',
    compressHint: 'Precisa reduzir mais o arquivo? <a href="/pt/compress" style="color:var(--primary); font-weight:600;">Experimente nosso Compressor de Imagens</a>.',
    howTitle: 'Como funciona',
    notesTitle: 'O que muda na conversão',
    faqTitle: 'Perguntas frequentes',
    otherTitle: 'Outros conversores de imagem',
    allConverterPrefix: 'Precisa de outro formato?',
    allConverterLinkText: 'Abrir o conversor completo',
    allConverterHref: '/pt/convert',
    optPng: 'PNG (.png) - Com transparência',
    optJpg: 'JPG / JPEG (.jpg) - Padrão universal',
    optWebp: 'WebP (.webp) - Formato web compacto',
    selectLabels: {
      'png-to-jpg': 'Selecionar imagem PNG',
      'jpg-to-png': 'Selecionar imagem JPG',
      'webp-to-png': 'Selecionar imagem WebP',
      'webp-to-jpg': 'Selecionar imagem WebP'
    }
  },
  fr: {
    langName: 'Français',
    settingsH3: 'Réglages de conversion',
    origLabel: "Format d'origine",
    targetLabel: 'Format cible',
    newSizeLabel: 'Nouvelle taille',
    convertToLabel: 'Convertir en',
    targetSizeLabel: 'Taille cible (facultatif)',
    placeholderSize: 'ex. 100',
    downloadBtn: 'Télécharger le fichier converti',
    privacy: 'Traité dans votre navigateur, aucun envoi vers un serveur.',
    formatsLine: 'Prend en charge PNG, JPG, WebP, GIF, BMP et AVIF vers PNG, JPG ou WebP.',
    compressHint: 'Besoin de réduire le poids du fichier ? <a href="/fr/compress" style="color:var(--primary); font-weight:600;">Essayez notre compresseur d\'images</a>.',
    howTitle: 'Comment ça marche',
    notesTitle: 'Ce qui change lors de la conversion',
    faqTitle: 'Foire aux questions',
    otherTitle: 'Autres convertisseurs d\'images',
    allConverterPrefix: 'Besoin d\'un autre format ?',
    allConverterLinkText: 'Ouvrir le convertisseur complet',
    allConverterHref: '/fr/convert',
    optPng: 'PNG (.png) - Avec transparence',
    optJpg: 'JPG / JPEG (.jpg) - Standard universel',
    optWebp: 'WebP (.webp) - Format web compact',
    selectLabels: {
      'png-to-jpg': 'Sélectionner une image PNG',
      'jpg-to-png': 'Sélectionner une image JPG',
      'webp-to-png': 'Sélectionner une image WebP',
      'webp-to-jpg': 'Sélectionner une image WebP'
    }
  },
  de: {
    langName: 'Deutsch',
    settingsH3: 'Konvertierungseinstellungen',
    origLabel: 'Ursprüngliches Format',
    targetLabel: 'Zielformat',
    newSizeLabel: 'Neue Größe',
    convertToLabel: 'Konvertieren in',
    targetSizeLabel: 'Zielgröße (optional)',
    placeholderSize: 'z. B. 100',
    downloadBtn: 'Konvertierte Datei herunterladen',
    privacy: 'Wird direkt im Browser verarbeitet, kein Upload auf Server.',
    formatsLine: 'Unterstützt PNG, JPG, WebP, GIF, BMP und AVIF mit Ausgabe als PNG, JPG oder WebP.',
    compressHint: 'Möchten Sie die Dateigröße weiter senken? <a href="/de/compress" style="color:var(--primary); font-weight:600;">Bildkomprimierer öffnen</a>.',
    howTitle: 'So funktioniert es',
    notesTitle: 'Was sich bei der Umwandlung ändert',
    faqTitle: 'Häufig gestellte Fragen',
    otherTitle: 'Weitere Bildkonverter',
    allConverterPrefix: 'Anderes Format benötigt?',
    allConverterLinkText: 'Vollständigen Bildkonverter öffnen',
    allConverterHref: '/de/convert',
    optPng: 'PNG (.png) - Mit Transparenz',
    optJpg: 'JPG / JPEG (.jpg) - Universeller Standard',
    optWebp: 'WebP (.webp) - Kompaktes Webformat',
    selectLabels: {
      'png-to-jpg': 'PNG-Bild auswählen',
      'jpg-to-png': 'JPG-Bild auswählen',
      'webp-to-png': 'WebP-Bild auswählen',
      'webp-to-jpg': 'WebP-Bild auswählen'
    }
  },
  hi: {
    langName: 'हिन्दी',
    settingsH3: 'कन्वर्ज़न सेटिंग्स',
    origLabel: 'मूल फॉर्मेट',
    targetLabel: 'नया फॉर्मेट',
    newSizeLabel: 'नया साइज',
    convertToLabel: 'इसमें बदलें',
    targetSizeLabel: 'लक्ष्य फ़ाइल साइज (वैकल्पिक)',
    placeholderSize: 'उदा. 100',
    downloadBtn: 'कन्वर्ट की गई फाइल डाउनलोड करें',
    privacy: 'आपके ब्राउज़र में लोकल प्रोसेसिंग, कोई फाइल सर्वर पर अपलोड नहीं होती।',
    formatsLine: 'PNG, JPG, WebP, GIF, BMP और AVIF इमेज चुनें और PNG, JPG या WebP में सेव करें।',
    compressHint: 'फाइल का साइज और कम करना चाहते हैं? <a href="/hi/compress" style="color:var(--primary); font-weight:600;">इमेज कंप्रेसर आज़माएं</a>।',
    howTitle: 'यह कैसे काम करता है',
    notesTitle: 'कन्वर्ज़न के दौरान क्या बदलता है',
    faqTitle: 'अक्सर पूछे जाने वाले सवाल',
    otherTitle: 'अन्य इमेज कन्वर्टर',
    allConverterPrefix: 'कोई और फॉर्मेट बदलना है?',
    allConverterLinkText: 'मुख्य इमेज कन्वर्टर खोलें',
    allConverterHref: '/hi/convert',
    optPng: 'PNG (.png) - ट्रांसपेरेंसी सहित',
    optJpg: 'JPG / JPEG (.jpg) - यूनिवर्सल मानक',
    optWebp: 'WebP (.webp) - आधुनिक वेब फॉर्मेट',
    selectLabels: {
      'png-to-jpg': 'PNG इमेज चुनें',
      'jpg-to-png': 'JPG इमेज चुनें',
      'webp-to-png': 'WebP इमेज चुनें',
      'webp-to-jpg': 'WebP इमेज चुनें'
    }
  },
  id: {
    langName: 'Bahasa Indonesia',
    settingsH3: 'Pengaturan konversi',
    origLabel: 'Format Asal',
    targetLabel: 'Format Tujuan',
    newSizeLabel: 'Ukuran Baru',
    convertToLabel: 'Konversi ke',
    targetSizeLabel: 'Target Ukuran File (Opsional)',
    placeholderSize: 'mis. 100',
    downloadBtn: 'Unduh file terkonversi',
    privacy: 'Diproses langsung di browser Anda, tidak ada file yang diunggah.',
    formatsLine: 'Menerima gambar PNG, JPG, WebP, GIF, BMP, dan AVIF lalu menyimpan sebagai PNG, JPG, atau WebP.',
    compressHint: 'Perlu memperkecil ukuran file lebih jauh? <a href="/id/compress" style="color:var(--primary); font-weight:600;">Coba Kompresor Gambar kami</a>.',
    howTitle: 'Cara kerja',
    notesTitle: 'Apa yang berubah saat konversi',
    faqTitle: 'Pertanyaan yang Sering Diajukan',
    otherTitle: 'Konverter gambar lainnya',
    allConverterPrefix: 'Butuh pasangan format lain?',
    allConverterLinkText: 'Buka Konverter Gambar utama',
    allConverterHref: '/id/convert',
    optPng: 'PNG (.png) - Dukung transparansi',
    optJpg: 'JPG / JPEG (.jpg) - Standar universal',
    optWebp: 'WebP (.webp) - Format web ringkas',
    selectLabels: {
      'png-to-jpg': 'Pilih Gambar PNG',
      'jpg-to-png': 'Pilih Gambar JPG',
      'webp-to-png': 'Pilih Gambar WebP',
      'webp-to-jpg': 'Pilih Gambar WebP'
    }
  }
};

// Page copy for all 4 combos x 7 languages = 28 pages.
// Carefully checked: title < 60 chars, meta desc < 155 chars, zero banned words, zero em dashes.
const CONTENT = {
  'png-to-jpg': {
    en: {
      shortLabel: 'PNG to JPG',
      h1: 'PNG to JPG Converter',
      title: 'PNG to JPG Converter Free Online - ImageResizer',
      description: 'Convert PNG to JPG locally in your browser with JPG preselected. Fills transparent areas with white and supports optional target KB sizes.',
      intro: 'This tool turns PNG files into standard JPG images directly inside your browser with JPG already selected as the output format. Transparent areas in PNG graphics are automatically filled with solid white so photos upload cleanly to websites and many portals.',
      dropTitle: 'Drop a PNG image to convert it to JPG',
      featureList: 'Browser-based PNG to JPG conversion, preselected JPG output, solid white transparency fill, optional target file size in KB or MB',
      steps: [
        'Click Select PNG Image or drag your PNG file into the box above.',
        'Keep JPG / JPEG (.jpg) selected under Convert To, or type an optional KB size limit.',
        'Click Download Converted File to save your .jpg image right away.'
      ],
      notes: [
        'White background fill: JPG does not support alpha transparency, so clear PNG pixels become solid white (#FFFFFF).',
        'Smaller photo files: Photographs saved as large PNGs usually shrink substantially once encoded as JPG.',
        'Optional KB target: If a site caps file size, enter your target in KB before clicking Download Converted File.'
      ],
      faqs: [
        {
          q: 'What happens to transparent areas when converting PNG to JPG?',
          a: 'JPG files cannot store transparency. Before saving, the converter paints a solid white (#FFFFFF) canvas behind your PNG so transparent edges do not turn black.'
        },
        {
          q: 'Are my PNG images uploaded to a server?',
          a: 'No. Your browser decodes and re-encodes the image using HTML5 Canvas on your device, and nothing leaves your computer or phone.'
        },
        {
          q: 'Can I set a maximum KB file size for the JPG output?',
          a: 'Yes. Enter a number in Target File Size (Optional) inside Format Conversion Settings and the converter adjusts JPG quality toward that KB target.'
        },
        {
          q: 'Can I convert transparent PNG logos back to PNG or WebP?',
          a: 'Yes. Switch Convert To to PNG (.png) or WebP (.webp) if you decide to keep transparency instead of exporting a JPG.'
        }
      ]
    },
    es: {
      shortLabel: 'PNG a JPG',
      h1: 'Convertidor de PNG a JPG',
      title: 'Convertidor de PNG a JPG gratis - ImageResizer',
      description: 'Convierte PNG a JPG en tu navegador con JPG preseleccionado. Rellena la transparencia en blanco y permite fijar un tamaño en KB.',
      intro: 'Esta herramienta convierte archivos PNG en imágenes JPG directamente en tu navegador, con JPG ya elegido como salida. Las zonas transparentes del PNG se rellenan con fondo blanco sólido para que tus fotos sean compatibles con muchos portales y formularios.',
      dropTitle: 'Suelta una imagen PNG para convertirla a JPG',
      featureList: 'Conversión local de PNG a JPG, salida JPG preseleccionada, fondo blanco en zonas transparentes, tamaño objetivo opcional en KB o MB',
      steps: [
        'Pulsa Seleccionar imagen PNG o arrastra tu archivo PNG al recuadro.',
        'Mantén JPG / JPEG (.jpg) en Convertir a o indica un tamaño máximo opcional en KB.',
        'Pulsa Descargar archivo convertido para guardar tu imagen .jpg.'
      ],
      notes: [
        'Fondo blanco automático: JPG no admite transparencia alfa, así que los píxeles transparentes pasan a blanco (#FFFFFF).',
        'Menor peso en fotos: Las fotografías guardadas en PNG suelen reducir mucho su peso al exportarse como JPG.',
        'Límite en KB opcional: Si necesitas ajustarte a un peso máximo, introduce los KB en Ajustes de conversión antes de descargar.'
      ],
      faqs: [
        {
          q: '¿Qué pasa con el fondo transparente al pasar de PNG a JPG?',
          a: 'El formato JPG no guarda canal alfa. El convertidor aplica un fondo blanco (#FFFFFF) detrás de la imagen PNG antes de exportar el archivo.'
        },
        {
          q: '¿Mis archivos PNG se suben a internet?',
          a: 'No. Todo se procesa dentro de tu propio navegador mediante Canvas, sin enviar ni guardar imágenes fuera de tu dispositivo.'
        },
        {
          q: '¿Puedo limitar el tamaño del JPG resultado en KB?',
          a: 'Sí. En Ajustes de conversión puedes escribir un valor en Tamaño objetivo (opcional) para adaptar la compresión JPG.'
        },
        {
          q: '¿Puedo cambiar a WebP o volver a PNG desde esta página?',
          a: 'Sí. En el selector Convertir a puedes elegir JPG, PNG o WebP en cualquier momento después de cargar la imagen.'
        }
      ]
    },
    pt: {
      shortLabel: 'PNG para JPG',
      h1: 'Conversor de PNG para JPG',
      title: 'Conversor de PNG para JPG grátis - ImageResizer',
      description: 'Converta PNG para JPG no navegador com JPG pré-selecionado. Preenche transparência com branco e aceita tamanho alvo em KB.',
      intro: 'Esta página converte imagens PNG em JPG diretamente no seu navegador, já com JPG selecionado na saída. Áreas transparentes do PNG ganham fundo branco sólido automaticamente para funcionar bem em sites e em muitos portais.',
      dropTitle: 'Solte uma imagem PNG para converter em JPG',
      featureList: 'Conversão local de PNG para JPG, saída JPG pré-selecionada, fundo branco em áreas transparentes, tamanho desejado opcional em KB',
      steps: [
        'Clique em Selecionar imagem PNG ou arraste seu arquivo PNG para a caixa acima.',
        'Deixe JPG / JPEG (.jpg) escolhido em Converter para e, se quiser, defina um tamanho em KB.',
        'Clique em Baixar arquivo convertido para salvar seu .jpg na hora.'
      ],
      notes: [
        'Fundo branco sólido: O formato JPG não aceita transparência, então o sistema pinta pixels transparentes de branco (#FFFFFF).',
        'Arquivos mais leves para fotos: Fotos pesadas salvas em PNG costumam ficar bem menores ao virar JPG.',
        'Ajuste de KB opcional: Informe o limite em Tamanho desejado (opcional) para ajustar a saída antes de baixar.'
      ],
      faqs: [
        {
          q: 'O que acontece com o fundo transparente ao converter PNG para JPG?',
          a: 'Arquivos JPG não guardam transparência. Antes de gerar o JPG, o conversor preenche os trechos transparentes com branco sólido (#FFFFFF).'
        },
        {
          q: 'Meus arquivos PNG são enviados para algum servidor?',
          a: 'Não. Toda a conversão roda no próprio navegador via Canvas, sem enviar suas imagens para a nuvem.'
        },
        {
          q: 'Consigo escolher um limite de KB para o JPG gerado?',
          a: 'Sim. Em Ajustes de conversão, preencha Tamanho desejado (opcional) em KB para ajustar a qualidade da saída.'
        },
        {
          q: 'Posso mudar o formato de saída para WebP ou PNG aqui?',
          a: 'Sim. Depois de abrir o arquivo, você pode trocar a opção em Converter para entre JPG, PNG e WebP.'
        }
      ]
    },
    fr: {
      shortLabel: 'PNG en JPG',
      h1: 'Convertisseur PNG en JPG',
      title: 'Convertisseur PNG en JPG gratuit - ImageResizer',
      description: 'Convertissez PNG en JPG dans votre navigateur avec JPG présélectionné. Remplit la transparence en blanc avec taille cible en KB.',
      intro: 'Cet outil transforme vos images PNG en fichiers JPG directement dans votre navigateur avec la sortie JPG déjà sélectionnée. Les zones transparentes deviennent blanches afin que vos photos passent facilement sur le web et dans de nombreux portails.',
      dropTitle: 'Déposez une image PNG pour la convertir en JPG',
      featureList: 'Conversion locale PNG vers JPG, sortie JPG présélectionnée, fond blanc automatique, taille cible optionnelle en KB',
      steps: [
        'Cliquez sur Sélectionner une image PNG ou glissez votre PNG dans la zone.',
        'Conservez JPG / JPEG (.jpg) dans Convertir en et saisissez une taille KB si besoin.',
        'Cliquez sur Télécharger le fichier converti pour enregistrer le JPG.'
      ],
      notes: [
        'Fond blanc appliqué : Le format JPG ne gère pas la transparence, donc les zones transparentes prennent la couleur #FFFFFF.',
        'Poids réduit sur photo : Une photographie enregistrée en PNG pèse souvent bien moins lourd une fois convertie en JPG.',
        'Option taille cible : Indiquez une valeur en KB dans Taille cible (facultatif) avant de télécharger le résultat.'
      ],
      faqs: [
        {
          q: 'Que deviennent les zones transparentes lors du passage de PNG en JPG ?',
          a: 'Le format JPG ne prend pas en charge la transparence. Le convertisseur remplit d\'abord l\'arrière-plan avec du blanc uni (#FFFFFF).'
        },
        {
          q: 'Mes images PNG sont-elles envoyées vers un serveur ?',
          a: 'Non. Le décodage et l\'exportation s\'effectuent localement dans votre navigateur via Canvas sans transfert de fichier.'
        },
        {
          q: 'Puis-je viser un poids précis en KB pour mon JPG ?',
          a: 'Oui. Remplissez le champ Taille cible (facultatif) en KB dans les réglages de conversion pour ajuster le poids de sortie.'
        },
        {
          q: 'Puis-je aussi exporter en WebP ou garder le format PNG ?',
          a: 'Oui. Le menu Convertir en vous laisse choisir librement entre JPG, PNG et WebP après chargement.'
        }
      ]
    },
    de: {
      shortLabel: 'PNG in JPG',
      h1: 'PNG in JPG Konverter',
      title: 'PNG in JPG umwandeln kostenlos - ImageResizer',
      description: 'PNG direkt im Browser in JPG umwandeln, JPG bereits gewählt. Füllt Transparenz weiß und erlaubt optionale KB-Zielgröße.',
      intro: 'Dieses Werkzeug wandelt PNG-Dateien direkt in Ihrem Browser in JPG-Bilder um, wobei JPG bereits vorausgewählt ist. Transparente Bereiche werden automatisch weiß ausgefüllt, sodass sich Fotos problemlos auf Websites und bei vielen Portalen hochladen lassen.',
      dropTitle: 'PNG-Bild hier ablegen, um es in JPG umzuwandeln',
      featureList: 'Lokale PNG-zu-JPG-Konvertierung, JPG vorausgewählt, weiße Hintergrundfüllung, optionale Zielgröße in KB',
      steps: [
        'Klicken Sie auf PNG-Bild auswählen oder ziehen Sie Ihre PNG-Datei in das Feld.',
        'Belassen Sie JPG / JPEG (.jpg) unter Konvertieren in oder tragen Sie eine KB-Zielgröße ein.',
        'Klicken Sie auf Konvertierte Datei herunterladen, um die .jpg-Datei zu speichern.'
      ],
      notes: [
        'Weißer Hintergrund: JPG speichert keine Transparenz, daher werden durchsichtige Pixel automatisch mit Weiß (#FFFFFF) gefüllt.',
        'Kleinere Fotodateien: Als PNG gespeicherte Fotos fallen im JPG-Format meist spürbar kleiner aus.',
        'Optionale KB-Vorgabe: Geben Sie bei Bedarf unter Zielgröße (optional) einen KB-Wert ein.'
      ],
      faqs: [
        {
          q: 'Was passiert mit Transparenz beim Umwandeln von PNG in JPG?',
          a: 'JPG unterstützt keinen Alphakanal. Deshalb füllt der Konverter transparente Bereiche vor dem Speichern mit festem Weiß (#FFFFFF).'
        },
        {
          q: 'Werden meine PNG-Bilder auf einen Server geladen?',
          a: 'Nein. Die Verarbeitung erfolgt lokal per HTML5 Canvas direkt in Ihrem Browser, ohne Dateien hochzuladen.'
        },
        {
          q: 'Kann ich eine bestimmte KB-Größe für das JPG festlegen?',
          a: 'Ja. Geben Sie in den Konvertierungseinstellungen unter Zielgröße (optional) Ihren gewünschten KB-Wert an.'
        },
        {
          q: 'Kann ich hier bei Bedarf auch WebP oder PNG wählen?',
          a: 'Ja. Im Auswahlfeld Konvertieren in können Sie jederzeit zwischen JPG, PNG und WebP wechseln.'
        }
      ]
    },
    hi: {
      shortLabel: 'PNG से JPG',
      h1: 'PNG से JPG कन्वर्टर',
      title: 'PNG को JPG में बदलें ऑनलाइन फ्री - ImageResizer',
      description: 'अपने ब्राउज़र में PNG को JPG में बदलें। JPG पहले से चुना होता है, पारदर्शी हिस्सा सफेद होता है और KB साइज तय कर सकते हैं।',
      intro: 'यह टूल आपके ब्राउज़र में ही PNG इमेज को JPG में बदल देता है और आउटपुट में JPG पहले से चुना रहता है। PNG के पारदर्शी हिस्सों में अपने आप सफेद बैकग्राउंड भर जाता है ताकि फोटो कई पोर्टल और वेबसाइट पर आसानी से अपलोड हो सके।',
      dropTitle: 'JPG में बदलने के लिए PNG इमेज यहां छोड़ें',
      featureList: 'ब्राउज़र में PNG से JPG कन्वर्ज़न, पहले से चुना JPG आउटपुट, सफेद बैकग्राउंड फिल, KB में वैकल्पिक साइज सीमा',
      steps: [
        'PNG इमेज चुनें पर क्लिक करें या अपनी PNG फाइल ऊपर बॉक्स में ड्रॉप करें।',
        'इसमें बदलें में JPG / JPEG (.jpg) चुना रहने दें और जरूरत हो तो KB साइज लिखें।',
        'कन्वर्ट की गई फाइल डाउनलोड करें दबाकर अपनी .jpg फाइल सेव करें।'
      ],
      notes: [
        'सफेद बैकग्राउंड: JPG पारदर्शिता सपोर्ट नहीं करता, इसलिए खाली हिस्से अपने आप सफेद (#FFFFFF) हो जाते हैं।',
        'फोटो का छोटा साइज: बड़ी PNG फोटो को JPG में बदलने पर फाइल साइज आम तौर पर काफी कम हो जाता है।',
        'KB लक्ष्य सेट करें: अगर कहीं सीमित साइज चाहिए, तो कन्वर्ज़न सेटिंग्स में लक्ष्य फ़ाइल साइज भरें।'
      ],
      faqs: [
        {
          q: 'PNG को JPG में बदलने पर पारदर्शी बैकग्राउंड का क्या होता है?',
          a: 'JPG फॉर्मेट पारदर्शिता सेव नहीं कर सकता। इसलिए कन्वर्टर सेव करने से पहले पीछे ठोस सफेद (#FFFFFF) रंग भर देता है।'
        },
        {
          q: 'क्या मेरी PNG फोटो किसी सर्वर पर अपलोड होती है?',
          a: 'नहीं। पूरी प्रक्रिया आपके डिवाइस के ब्राउज़र में Canvas की मदद से होती है और कोई फाइल बाहर नहीं भेजी जाती।'
        },
        {
          q: 'क्या मैं JPG फाइल के लिए KB साइज तय कर सकता हूं?',
          a: 'हां। कन्वर्ज़न सेटिंग्स में लक्ष्य फ़ाइल साइज (वैकल्पिक) बॉक्स में KB मान डालकर आउटपुट साइज नियंत्रित कर सकते हैं।'
        },
        {
          q: 'क्या मैं यहीं से PNG या WebP में भी बदल सकता हूं?',
          a: 'हां। फाइल चुनने के बाद आप इसमें बदलें मेन्यू से JPG, PNG या WebP चुन सकते हैं।'
        }
      ]
    },
    id: {
      shortLabel: 'PNG ke JPG',
      h1: 'Konverter PNG ke JPG',
      title: 'Konverter PNG ke JPG Gratis Online - ImageResizer',
      description: 'Ubah PNG ke JPG langsung di browser dengan format JPG terpilih. Area transparan diisi putih dan dukung target ukuran KB.',
      intro: 'Alat ini mengubah gambar PNG menjadi file JPG langsung di browser Anda dengan format keluaran JPG sudah dipilih otomatis. Bagian transparan pada PNG diisi putih solid agar gambar mudah diunggah ke situs web dan banyak portal.',
      dropTitle: 'Tarik gambar PNG ke sini untuk diubah ke JPG',
      featureList: 'Konversi PNG ke JPG di browser, keluaran JPG terpilih otomatis, pengisian putih pada area transparan, target ukuran KB opsional',
      steps: [
        'Klik Pilih Gambar PNG atau seret file PNG Anda ke kotak di atas.',
        'Biarkan JPG / JPEG (.jpg) terpilih di Konversi ke, atau isi target ukuran KB bila perlu.',
        'Klik Unduh file terkonversi untuk menyimpan file .jpg Anda.'
      ],
      notes: [
        'Latar putih otomatis: Format JPG tidak mendukung transparansi, sehingga piksel bening diisi warna putih (#FFFFFF).',
        'Ukuran foto lebih ringkas: Foto yang disimpan sebagai PNG umumnya menyusut jauh saat diubah ke JPG.',
        'Target KB opsional: Masukkan angka pada Target Ukuran File (Opsional) sebelum mengunduh hasilnya.'
      ],
      faqs: [
        {
          q: 'Apa yang terjadi pada latar transparan saat mengubah PNG ke JPG?',
          a: 'Format JPG tidak menyimpan kanal alfa. Konverter otomatis memberi warna latar putih (#FFFFFF) sebelum menyimpan file JPG.'
        },
        {
          q: 'Apakah gambar PNG saya dikirim ke server?',
          a: 'Tidak. Seluruh proses konversi berjalan lokal di browser Anda memakai Canvas tanpa mengunggah file ke mana pun.'
        },
        {
          q: 'Bisakah saya menentukan batas ukuran KB untuk JPG?',
          a: 'Ya. Isi kolom Target Ukuran File (Opsional) di Pengaturan konversi dalam satuan KB sebelum mengunduh.'
        },
        {
          q: 'Bisakah saya mengganti target ke WebP atau PNG di halaman ini?',
          a: 'Ya. Setelah gambar dimuat, menu Konversi ke tetap memungkinkan Anda memilih JPG, PNG, atau WebP.'
        }
      ]
    }
  },
  'jpg-to-png': {
    en: {
      shortLabel: 'JPG to PNG',
      h1: 'JPG to PNG Converter',
      title: 'JPG to PNG Converter Free Online - ImageResizer',
      description: 'Convert JPG to PNG locally in your browser with PNG preselected. Creates an uncompressed-alpha PNG copy with zero server uploads.',
      intro: 'This page saves JPG photos in PNG format inside your browser with PNG preselected as the output. Exporting a JPG as PNG creates a valid .png file for tools or portals that require PNG uploads, though it does not bring back detail lost when the JPG was saved.',
      dropTitle: 'Drop a JPG image to convert it to PNG',
      featureList: 'Browser-based JPG to PNG conversion, preselected PNG output, optional target size control, private local processing',
      steps: [
        'Click Select JPG Image or drop a .jpg or .jpeg photo into the box above.',
        'Confirm PNG (.png) is active under Convert To in Format Conversion Settings.',
        'Click Download Converted File to save your .png copy locally.'
      ],
      notes: [
        'Larger file size: Because JPG relies on compressed blocks and PNG encodes pixel grids directly, the PNG output is usually noticeably larger than the source JPG.',
        'Does not undo past JPG artifacts: Converting JPG to PNG avoids further JPG re-compression on future edits, but it cannot recover detail already discarded in the original JPG.',
        'When it helps: Useful when software or a form rejects .jpg uploads and asks specifically for a .png file.'
      ],
      faqs: [
        {
          q: 'Does converting JPG to PNG improve image quality?',
          a: 'No. Converting JPG to PNG packages the existing pixels into a PNG file so you avoid another round of JPG compression, but it cannot restore lost detail from the original JPG.'
        },
        {
          q: 'Why is the output PNG file larger than my JPG?',
          a: 'JPG discards subtle color variation to save space, while PNG stores full pixel rows and compression filters. For photos, a PNG copy is usually heavier than the JPG input.'
        },
        {
          q: 'Are my JPG photos uploaded anywhere?',
          a: 'No. Your browser reads the photo and builds the PNG locally through HTML5 Canvas with zero server uploads.'
        },
        {
          q: 'Can I switch the output to WebP instead of PNG?',
          a: 'Yes. Select WebP (.webp) under Convert To in Format Conversion Settings at any point after loading your image.'
        }
      ]
    },
    es: {
      shortLabel: 'JPG a PNG',
      h1: 'Convertidor de JPG a PNG',
      title: 'Convertidor de JPG a PNG gratis - ImageResizer',
      description: 'Convierte JPG a PNG localmente en tu navegador con PNG preseleccionado. Genera un archivo .png listo para portales sin subir fotos.',
      intro: 'Esta herramienta guarda tus fotos JPG en formato PNG desde el navegador, con PNG ya elegido en la salida. Sirve cuando una plataforma o editor exige un archivo .png, aunque no recupera detalle ya perdido al comprimir el JPG original.',
      dropTitle: 'Suelta una imagen JPG para convertirla a PNG',
      featureList: 'Conversión local de JPG a PNG, salida PNG preseleccionada, procesamiento privado en el navegador',
      steps: [
        'Pulsa Seleccionar imagen JPG o arrastra una foto .jpg o .jpeg al recuadro.',
        'Comprueba que PNG (.png) esté seleccionado en Convertir a dentro de Ajustes de conversión.',
        'Pulsa Descargar archivo convertido para guardar el archivo .png.'
      ],
      notes: [
        'Mayor tamaño de archivo: Al guardar la rejilla de píxeles sin descartes JPG nuevos, el PNG resultante suele pesar más que el JPG inicial.',
        'No repara compresión previa: Pasar a PNG evita otra ronda de compresión JPG en futuras ediciones, pero mantiene el aspecto del JPG de partida.',
        'Cuándo resulta útil: Resulta práctico si un editor de diseño o formulario web solicita explícitamente formato .png.'
      ],
      faqs: [
        {
          q: '¿Mejora la calidad visual al convertir JPG a PNG?',
          a: 'No. El PNG conserva los píxeles actuales sin volver a comprimir en JPG, pero no puede recuperar detalles descartados cuando se creó el JPG.'
        },
        {
          q: '¿Por qué pesa más el PNG que el JPG original?',
          a: 'JPG reduce datos fotográficos para ocupar menos espacio, mientras que PNG conserva la información completa de píxeles y suele generar archivos mayores en fotografías.'
        },
        {
          q: '¿Se suben mis imágenes JPG a un servidor?',
          a: 'No. El navegador procesa la imagen directamente en tu dispositivo con HTML5 Canvas sin subir nada.'
        },
        {
          q: '¿Puedo exportar a WebP en lugar de PNG si cambio de idea?',
          a: 'Sí. En el desplegable Convertir a puedes elegir JPG o WebP tras cargar la imagen.'
        }
      ]
    },
    pt: {
      shortLabel: 'JPG para PNG',
      h1: 'Conversor de JPG para PNG',
      title: 'Conversor de JPG para PNG grátis - ImageResizer',
      description: 'Converta JPG para PNG direto no navegador com PNG pré-selecionado. Gera um arquivo .png sem enviar suas imagens.',
      intro: 'Esta página transforma arquivos JPG em PNG no próprio navegador, já com PNG escolhido como formato de saída. O arquivo .png atende sistemas que exigem essa extensão, embora não recupere detalhes perdidos quando o JPG original foi criado.',
      dropTitle: 'Solte uma imagem JPG para converter em PNG',
      featureList: 'Conversão local de JPG para PNG, saída PNG pré-selecionada, processamento no navegador sem upload',
      steps: [
        'Clique em Selecionar imagem JPG ou arraste uma foto .jpg para a área acima.',
        'Confira se PNG (.png) está marcado em Converter para nos Ajustes de conversão.',
        'Clique em Baixar arquivo convertido para salvar seu arquivo .png.'
      ],
      notes: [
        'Arquivo final maior: Como o PNG armazena os pixels sem aplicar nova redução de foto JPG, o arquivo salvo costuma ficar bem maior.',
        'Mantém o estado atual da foto: Virar PNG evita perda adicional ao salvar outra vez, sem restaurar marcas de compressão antigas do JPG.',
        'Quando usar: Útil quando aplicativos ou muitos portais exigem envio estritamente no formato .png.'
      ],
      faqs: [
        {
          q: 'Converter JPG para PNG aumenta a qualidade da foto?',
          a: 'Não. A conversão empacota os pixels atuais em PNG e evita nova compressão JPG, mas não restaura detalhes já perdidos no JPG original.'
        },
        {
          q: 'Por que o arquivo PNG gerado ficou maior que o JPG?',
          a: 'O formato JPG descarta dados sutis da foto para reduzir o tamanho, enquanto o PNG preserva todos os pixels da tela e costuma gerar arquivos mais pesados.'
        },
        {
          q: 'Minhas fotos JPG saem do navegador durante o processo?',
          a: 'Não. Tudo roda localmente no seu navegador via Canvas, sem nenhum envio para servidor.'
        },
        {
          q: 'Posso trocar o formato de saída para WebP depois de carregar?',
          a: 'Sim. Em Converter para você pode escolher PNG, JPG ou WebP antes de clicar em baixar.'
        }
      ]
    },
    fr: {
      shortLabel: 'JPG en PNG',
      h1: 'Convertisseur JPG en PNG',
      title: 'Convertisseur JPG en PNG gratuit - ImageResizer',
      description: 'Convertissez JPG en PNG dans votre navigateur avec PNG présélectionné. Crée un fichier .png localement sans aucun envoi.',
      intro: 'Cet outil convertit vos photos JPG au format PNG directement dans votre navigateur avec PNG déjà sélectionné. Utile lorsqu\'un site ou un logiciel réclame un fichier .png, même si cela ne restaure pas les détails déjà perdus dans le JPG d\'origine.',
      dropTitle: 'Déposez une image JPG pour la convertir en PNG',
      featureList: 'Conversion locale JPG vers PNG, sortie PNG présélectionnée, traitement privé sur navigateur',
      steps: [
        'Cliquez sur Sélectionner une image JPG ou déposez votre fichier .jpg dans le cadre.',
        'Vérifiez que PNG (.png) est bien choisi dans le menu Convertir en.',
        'Cliquez sur Télécharger le fichier converti pour enregistrer le PNG.'
      ],
      notes: [
        'Fichier plus volumineux : PNG enregistre la grille de pixels complète et donne généralement un fichier plus lourd que le JPG de départ.',
        'Pas de réparation des artefacts JPG : Le passage en PNG évite d\'accumuler une nouvelle compression JPG lors de retouches, sans recréer les données perdues.',
        'Usage courant : Pratique pour préparer une photo avant ajout de transparence ou envoi vers de nombreux portails.'
      ],
      faqs: [
        {
          q: 'Convertir un JPG en PNG améliore-t-il la qualité d\'origine ?',
          a: 'Non. Le fichier PNG préserve les pixels existants sans ajouter de nouvelle dégradation JPG, mais ne rétablit pas les détails supprimés auparavant.'
        },
        {
          q: 'Pourquoi le fichier PNG pèse-t-il plus lourd que le JPG ?',
          a: 'Le format JPG compresse fortement les photos, alors que le PNG conserve chaque pixel sans simplification, augmentant souvent la taille du fichier.'
        },
        {
          q: 'Mes fichiers JPG sont-ils envoyés en ligne ?',
          a: 'Non. Le navigateur exécute toute la conversion localement via Canvas et vos images restent sur votre appareil.'
        },
        {
          q: 'Puis-je aussi convertir mon JPG en WebP sur cette page ?',
          a: 'Oui. Il suffit de sélectionner WebP (.webp) dans Convertir en après avoir ouvert la photo.'
        }
      ]
    },
    de: {
      shortLabel: 'JPG in PNG',
      h1: 'JPG in PNG Konverter',
      title: 'JPG in PNG umwandeln kostenlos - ImageResizer',
      description: 'JPG direkt im Browser in PNG umwandeln, PNG vorausgewählt. Erstellt eine .png-Datei lokal ohne Server-Upload.',
      intro: 'Dieses Werkzeug speichert Ihre JPG-Bilder direkt im Browser als PNG, wobei PNG bereits als Zielformat gewählt ist. Das hilft, wenn Programme oder viele Portale eine .png-Datei verlangen, auch wenn frühere JPG-Verluste damit nicht rückgängig gemacht werden.',
      dropTitle: 'JPG-Bild ablegen, um es in PNG umzuwandeln',
      featureList: 'Lokale JPG-zu-PNG-Konvertierung, PNG vorausgewählt, Browser-Verarbeitung ohne Upload',
      steps: [
        'Klicken Sie auf JPG-Bild auswählen oder ziehen Sie ein .jpg-Foto in das Feld.',
        'Lassen Sie PNG (.png) unter Konvertieren in aktiv.',
        'Klicken Sie auf Konvertierte Datei herunterladen, um die .png-Datei zu sichern.'
      ],
      notes: [
        'Größere Datei: Da PNG das Pixelraster ohne erneute JPG-Reduktion speichert, fällt die PNG-Datei bei Fotos meist deutlich größer aus.',
        'Kein Rückgängigmachen von JPG-Artefakten: PNG verhindert weitere JPG-Verluste bei späteren Schritten, stellt aber keine früher verworfenen Bilddaten wieder her.',
        'Wann es sich eignet: Sinnvoll, wenn eine Anwendung oder Upload-Maske ausdrücklich .png statt .jpg fordert.'
      ],
      faqs: [
        {
          q: 'Wird die Bildqualität durch Umwandeln von JPG in PNG besser?',
          a: 'Nein. PNG verhindert nur eine erneute JPG-Komprimierung, kann aber bereits beim Erstellen des JPG verlorene Details nicht zurückholen.'
        },
        {
          q: 'Warum ist das PNG größer als die JPG-Ausgangsdatei?',
          a: 'JPG spart Platz durch verlustbehaftete Kompression, während PNG alle Bildpunkte exakt ablegt und bei Fotos oft spürbar mehr Speicher benötigt.'
        },
        {
          q: 'Werden meine JPG-Fotos auf fremde Server geladen?',
          a: 'Nein. Die Umwandlung läuft komplett lokal über HTML5 Canvas in Ihrem Browser.'
        },
        {
          q: 'Kann ich hier statt PNG auch WebP als Ziel wählen?',
          a: 'Ja. Über Konvertieren in können Sie nach dem Laden einfach zu WebP (.webp) wechseln.'
        }
      ]
    },
    hi: {
      shortLabel: 'JPG से PNG',
      h1: 'JPG से PNG कन्वर्टर',
      title: 'JPG को PNG में बदलें ऑनलाइन फ्री - ImageResizer',
      description: 'ब्राउज़र में JPG को PNG में बदलें, PNG पहले से चुना है। बिना अपलोड के .png फाइल बनाएं।',
      intro: 'यह पेज आपके ब्राउज़र में JPG फोटो को PNG में बदलता है और इसमें बदलें में PNG पहले से चुना होता है। जहां सिस्टम या कई पोर्टल खास तौर पर .png फाइल मांगते हैं वहां यह मददगार है, हालांकि यह पुरानी JPG में कम हो चुकी बारीकियां वापस नहीं लाता।',
      dropTitle: 'PNG में बदलने के लिए JPG इमेज यहां छोड़ें',
      featureList: 'ब्राउज़र में JPG से PNG कन्वर्ज़न, पहले से चुना PNG आउटपुट, बिना अपलोड लोकल प्रोसेसिंग',
      steps: [
        'JPG इमेज चुनें दबाएं या अपनी .jpg फोटो ऊपर बॉक्स में ड्रॉप करें।',
        'कन्वर्ज़न सेटिंग्स में इसमें बदलें पर PNG (.png) चुना हुआ देखें।',
        'कन्वर्ट की गई फाइल डाउनलोड करें पर क्लिक करके .png सेव करें।'
      ],
      notes: [
        'बड़ा फाइल साइज: PNG पिक्सल डेटा को अलग तरीके से सेव करता है, इसलिए फोटो का PNG साइज मूल JPG से आम तौर पर काफी ज्यादा होता है।',
        'पुरानी JPG कमी ठीक नहीं होती: PNG में सेव करने से अगली बार JPG कंप्रेशन नहीं जुड़ता, लेकिन पहले खोई हुई डीटेल वापस नहीं आती।',
        'कब काम आता है: जब कोई डिज़ाइन टूल या फॉर्म केवल .png अपलोड स्वीकार करे।'
      ],
      faqs: [
        {
          q: 'क्या JPG से PNG बनाने पर फोटो की क्वालिटी बढ़ जाती है?',
          a: 'नहीं। PNG में बदलने से आगे और JPG कंप्रेशन नहीं जुड़ता, लेकिन मूल JPG बनते समय खोया विवरण वापस नहीं आता।'
        },
        {
          q: 'कन्वर्ट होने के बाद PNG फाइल JPG से बड़ी क्यों हो जाती है?',
          a: 'JPG जगह बचाने के लिए कुछ रंग जानकारी हटा देता है, जबकि PNG पिक्सल ग्रिड को पूरा रखता है जिससे फोटो फाइल आम तौर पर बड़ी बनती है।'
        },
        {
          q: 'क्या मेरी JPG इमेज कहीं अपलोड होती है?',
          a: 'नहीं। आपके ब्राउज़र में ही HTML5 Canvas फाइल को बदलता है, कुछ भी सर्वर पर नहीं जाता।'
        },
        {
          q: 'क्या मैं जरूरत पड़ने पर WebP फॉर्मेट चुन सकता हूं?',
          a: 'हां। फोटो खोलने के बाद आप इसमें बदलें मेन्यू से WebP या JPG चुन सकते हैं।'
        }
      ]
    },
    id: {
      shortLabel: 'JPG ke PNG',
      h1: 'Konverter JPG ke PNG',
      title: 'Konverter JPG ke PNG Gratis Online - ImageResizer',
      description: 'Ubah JPG ke PNG lokal di browser dengan PNG sudah terpilih. Menghasilkan file .png tanpa mengunggah foto.',
      intro: 'Halaman ini mengubah foto JPG menjadi PNG langsung di browser Anda dengan keluaran PNG sudah dipilih. Berguna saat aplikasi atau banyak portal mewajibkan format .png, meskipun konversi ini tidak memulihkan detail yang hilang saat JPG awal disimpan.',
      dropTitle: 'Tarik gambar JPG ke sini untuk diubah ke PNG',
      featureList: 'Konversi JPG ke PNG di browser, keluaran PNG terpilih otomatis, pemrosesan lokal tanpa unggah',
      steps: [
        'Klik Pilih Gambar JPG atau seret foto .jpg Anda ke kotak di atas.',
        'Pastikan PNG (.png) tetap terpilih pada Konversi ke di Pengaturan konversi.',
        'Klik Unduh file terkonversi untuk menyimpan hasil .png.'
      ],
      notes: [
        'Ukuran file lebih besar: Karena PNG menyimpan piksel tanpa kompresi foto JPG baru, ukuran hasil PNG biasanya jauh lebih besar daripada file JPG.',
        'Tidak mengembalikan detail lama: Menyimpan ke PNG mencegah kompresi JPG berulang di edit berikutnya, tanpa memulihkan artefak JPG yang sudah ada.',
        'Kapan digunakan: Cocok saat aplikasi edit atau formulir meminta file khusus berekstensi .png.'
      ],
      faqs: [
        {
          q: 'Apakah mengubah JPG ke PNG menaikkan kualitas gambar?',
          a: 'Tidak. PNG hanya menyimpan piksel yang ada tanpa menambah kompresi JPG baru, tetapi tidak dapat mengembalikan detail yang hilang pada file JPG awal.'
        },
        {
          q: 'Mengapa file PNG hasilnya lebih besar daripada JPG asal?',
          a: 'JPG memangkas variasi warna halus agar ukuran kecil, sedangkan PNG menyimpan data piksel lengkap sehingga ukuran file foto biasanya meningkat.'
        },
        {
          q: 'Apakah foto JPG saya diunggah ke server?',
          a: 'Tidak. Browser Anda memproses gambar langsung di perangkat lewat Canvas tanpa mengirim data ke server.'
        },
        {
          q: 'Bisakah saya mengganti output ke WebP selain PNG?',
          a: 'Ya. Setelah gambar terbuka, pilih WebP (.webp) pada menu Konversi ke jika Anda memerlukannya.'
        }
      ]
    }
  },
  'webp-to-png': {
    en: {
      shortLabel: 'WebP to PNG',
      h1: 'WebP to PNG Converter',
      title: 'WebP to PNG Converter Free Online - ImageResizer',
      description: 'Convert WebP to PNG in your browser with PNG preselected. Keeps transparent backgrounds intact for wider software compatibility.',
      intro: 'This converter saves WebP images as PNG files inside your browser with PNG selected from the start. Unlike JPG, PNG keeps transparent WebP backgrounds intact while making saved web graphics readable in older editors and many portals.',
      dropTitle: 'Drop a WebP image to convert it to PNG',
      featureList: 'Browser-based WebP to PNG conversion, preserves alpha transparency, preselected PNG output, zero uploads',
      steps: [
        'Click Select WebP Image or drag your .webp file into the drop box.',
        'Leave PNG (.png) selected under Convert To so transparency stays intact.',
        'Click Download Converted File to save your compatible .png image.'
      ],
      notes: [
        'Transparency stays intact: Because PNG supports an alpha channel, transparent WebP stickers, logos, and cutouts stay transparent.',
        'Wider compatibility: Desktop viewers, presentation apps, and many portals accept PNG when .webp fails to open.',
        'Expect a larger file: WebP packs data tightly, so the exported PNG copy is normally noticeably larger than the source .webp.'
      ],
      faqs: [
        {
          q: 'Does converting WebP to PNG keep transparent backgrounds?',
          a: 'Yes. PNG supports full alpha transparency, so clear backgrounds from a transparent WebP remain transparent after conversion.'
        },
        {
          q: 'Why is the converted PNG file bigger than the WebP?',
          a: 'WebP uses denser compression than PNG. Converting to PNG increases file size in exchange for broad compatibility with older tools and portals.'
        },
        {
          q: 'Are my WebP images sent to a server?',
          a: 'No. Conversion runs on your own device via HTML5 Canvas, and your images never leave your browser.'
        },
        {
          q: 'When should I choose JPG instead of PNG for a WebP image?',
          a: 'Switch Convert To to JPG / JPEG (.jpg) for opaque photographs when you want a small file and do not need transparency.'
        }
      ]
    },
    es: {
      shortLabel: 'WebP a PNG',
      h1: 'Convertidor de WebP a PNG',
      title: 'Convertidor de WebP a PNG gratis - ImageResizer',
      description: 'Convierte WebP a PNG en tu navegador con PNG preseleccionado. Conserva fondos transparentes para abrir imágenes en más programas.',
      intro: 'Esta herramienta convierte archivos WebP a PNG dentro de tu navegador con la salida PNG seleccionada de inicio. A diferencia de JPG, PNG conserva la transparencia del WebP y facilita abrir gráficos web en editores tradicionales y muchos portales.',
      dropTitle: 'Suelta una imagen WebP para convertirla a PNG',
      featureList: 'Conversión local de WebP a PNG, conserva la transparencia alfa, salida PNG preseleccionada',
      steps: [
        'Pulsa Seleccionar imagen WebP o arrastra tu archivo .webp al recuadro.',
        'Mantén PNG (.png) en Convertir a para conservar los fondos transparentes.',
        'Pulsa Descargar archivo convertido para guardar el nuevo .png.'
      ],
      notes: [
        'Transparencia conservada: Los logotipos, iconos o recortes WebP con fondo transparente mantienen su canal alfa en PNG.',
        'Compatibilidad amplia: Programas de oficina y muchos portales aceptan archivos PNG donde un .webp no se admite.',
        'Peso mayor al de WebP: Como WebP comprime de forma muy compacta, el archivo PNG resultante suele ser bastante más grande.'
      ],
      faqs: [
        {
          q: '¿Se mantiene la transparencia al convertir WebP a PNG?',
          a: 'Sí. PNG admite canal alfa completo, por lo que las áreas transparentes de una imagen WebP siguen siendo transparentes.'
        },
        {
          q: '¿Por qué el PNG resultante pesa más que el archivo WebP?',
          a: 'WebP logra archivos muy compactos, mientras que PNG prioriza compatibilidad amplia y guarda más datos, aumentando el peso final.'
        },
        {
          q: '¿Mis archivos WebP salen de mi navegador?',
          a: 'No. Toda la conversión ocurre localmente mediante Canvas sin subir imágenes a ningún servidor.'
        },
        {
          q: '¿Cuándo conviene elegir JPG en vez de PNG desde WebP?',
          a: 'Puedes cambiar Convertir a JPG / JPEG (.jpg) para fotografías sin transparencia cuando busques un archivo más ligero.'
        }
      ]
    },
    pt: {
      shortLabel: 'WebP para PNG',
      h1: 'Conversor de WebP para PNG',
      title: 'Conversor de WebP para PNG grátis - ImageResizer',
      description: 'Converta WebP para PNG no navegador com PNG pré-selecionado. Mantém fundos transparentes e garante ampla compatibilidade.',
      intro: 'Esta página transforma imagens WebP em PNG no seu navegador já com PNG definido na saída. Ao contrário do JPG, o PNG preserva o fundo transparente do WebP e funciona bem em editores clássicos e em muitos portais.',
      dropTitle: 'Solte uma imagem WebP para converter em PNG',
      featureList: 'Conversão local de WebP para PNG, mantém transparência alfa, saída PNG pré-selecionada',
      steps: [
        'Clique em Selecionar imagem WebP ou solte seu arquivo .webp na caixa acima.',
        'Mantenha PNG (.png) em Converter para para preservar o fundo transparente.',
        'Clique em Baixar arquivo convertido para salvar a imagem .png.'
      ],
      notes: [
        'Transparência preservada: Logotipos e recortes WebP continuam com fundo transparente ao virar PNG.',
        'Mais compatível: Editores de texto, apresentações e muitos portais aceitam PNG quando o formato .webp é recusado.',
        'Arquivo maior: O formato WebP compacta bastante os dados, por isso o PNG convertido costuma pesar mais.'
      ],
      faqs: [
        {
          q: 'Converter WebP para PNG mantém o fundo transparente?',
          a: 'Sim. O PNG suporta transparência alfa completa, preservando os recortes e fundos vazados do arquivo WebP original.'
        },
        {
          q: 'Por que o arquivo PNG fica maior que o WebP?',
          a: 'O WebP gera arquivos mais compactos para a web, enquanto o PNG prioriza compatibilidade e costuma resultar em um arquivo mais pesado.'
        },
        {
          q: 'Minhas imagens WebP são enviadas a algum servidor?',
          a: 'Não. O navegador realiza toda a conversão localmente usando Canvas, sem enviar arquivos pela rede.'
        },
        {
          q: 'Quando vale trocar a saída de PNG para JPG?',
          a: 'Para fotos sem transparência que precisam de tamanho menor, basta mudar Converter para JPG / JPEG (.jpg).'
        }
      ]
    },
    fr: {
      shortLabel: 'WebP en PNG',
      h1: 'Convertisseur WebP en PNG',
      title: 'Convertisseur WebP en PNG gratuit - ImageResizer',
      description: 'Convertissez WebP en PNG dans votre navigateur avec PNG présélectionné. Garde la transparence intacte sans aucun téléversement.',
      intro: 'Cet outil convertit vos images WebP au format PNG directement dans votre navigateur avec PNG présélectionné. Contrairement au JPG, le PNG préserve la transparence des fichiers WebP et s\'ouvre aisément dans les éditeurs bureautiques et de nombreux portails.',
      dropTitle: 'Déposez une image WebP pour la convertir en PNG',
      featureList: 'Conversion locale WebP vers PNG, transparence conservée, sortie PNG présélectionnée',
      steps: [
        'Cliquez sur Sélectionner une image WebP ou déposez votre fichier .webp ci-dessus.',
        'Gardez PNG (.png) dans Convertir en pour préserver la transparence.',
        'Cliquez sur Télécharger le fichier converti pour enregistrer le PNG.'
      ],
      notes: [
        'Transparence conservée : Les logos et visuels WebP détourés conservent leur canal alpha intact en passant en PNG.',
        'Meilleure prise en charge : Des logiciels bureautiques et de nombreux portails acceptent PNG alors qu\'ils refusent le .webp.',
        'Taille de fichier en hausse : WebP étant très compact, l\'image PNG obtenue pèse généralement plus lourd.'
      ],
      faqs: [
        {
          q: 'La conversion WebP en PNG garde-t-elle la transparence ?',
          a: 'Oui. Le format PNG prend en charge le canal alpha, donc les zones transparentes de votre fichier WebP restent transparentes.'
        },
        {
          q: 'Pourquoi le fichier PNG est-il plus lourd que le WebP ?',
          a: 'Le format WebP compresse plus fortement les données pour le web. Le passage en PNG augmente le poids pour offrir une compatibilité plus large.'
        },
        {
          q: 'Mes fichiers WebP sont-ils envoyés sur un serveur ?',
          a: 'Non. Toute la conversion s\'exécute dans votre navigateur grâce à Canvas et aucun fichier n\'est envoyé.'
        },
        {
          q: 'Puis-je convertir un WebP en JPG si je n\'ai pas besoin de transparence ?',
          a: 'Oui. Choisissez JPG / JPEG (.jpg) dans Convertir en pour obtenir un fichier photo plus léger.'
        }
      ]
    },
    de: {
      shortLabel: 'WebP in PNG',
      h1: 'WebP in PNG Konverter',
      title: 'WebP in PNG umwandeln kostenlos - ImageResizer',
      description: 'WebP im Browser in PNG umwandeln, PNG bereits gewählt. Behält Transparenz bei und öffnet Bilder in klassischen Programmen.',
      intro: 'Dieses Werkzeug wandelt WebP-Dateien direkt im Browser in PNG um, wobei PNG vorausgewählt ist. Anders als JPG bewahrt PNG transparente WebP-Flächen vollständig und sorgt für breite Nutzbarkeit in Office-Programmen sowie bei vielen Portalen.',
      dropTitle: 'WebP-Bild ablegen, um es in PNG umzuwandeln',
      featureList: 'Lokale WebP-zu-PNG-Konvertierung, Alpha-Transparenz bleibt erhalten, PNG vorausgewählt',
      steps: [
        'Klicken Sie auf WebP-Bild auswählen oder ziehen Sie die .webp-Datei ins Feld.',
        'Belassen Sie PNG (.png) unter Konvertieren in, damit Transparenz erhalten bleibt.',
        'Klicken Sie auf Konvertierte Datei herunterladen, um die .png-Datei zu speichern.'
      ],
      notes: [
        'Transparenz bleibt erhalten: Transparente WebP-Grafiken behalten beim Export als PNG ihren Alphakanal.',
        'Breitere Unterstützung: Ältere Bildprogramme und viele Portale akzeptieren PNG dort, wo .webp abgelehnt wird.',
        'Größere Ausgabedatei: Weil WebP sehr dicht packt, fällt die PNG-Datei in der Regel größer aus.'
      ],
      faqs: [
        {
          q: 'Bleibt ein transparenter Hintergrund beim Umwandeln von WebP in PNG erhalten?',
          a: 'Ja. PNG unterstützt volle Alpha-Transparenz, sodass durchsichtige Bereiche der WebP-Datei exakt erhalten bleiben.'
        },
        {
          q: 'Warum ist die PNG-Datei größer als das WebP-Original?',
          a: 'WebP komprimiert Webgrafiken besonders kompakt. PNG liefert dafür hohe Kompatibilität bei entsprechend größerem Dateiumfang.'
        },
        {
          q: 'Werden meine WebP-Bilder hochgeladen?',
          a: 'Nein. Ihr Browser erledigt die Konvertierung lokal per Canvas, ohne dass eine Datei Ihr Gerät verlässt.'
        },
        {
          q: 'Wann eignet sich JPG statt PNG für WebP-Bilder?',
          a: 'Für Fotos ohne Transparenz wählen Sie unter Konvertieren in einfach JPG / JPEG (.jpg), um eine kleinere Datei zu erhalten.'
        }
      ]
    },
    hi: {
      shortLabel: 'WebP से PNG',
      h1: 'WebP से PNG कन्वर्टर',
      title: 'WebP को PNG में बदलें ऑनलाइन फ्री - ImageResizer',
      description: 'ब्राउज़र में WebP को PNG में बदलें, PNG पहले से चुना है। पारदर्शी बैकग्राउंड सुरक्षित रखें और बिना अपलोड सेव करें।',
      intro: 'यह टूल ब्राउज़र में ही WebP इमेज को PNG में बदल देता है और PNG पहले से चुना रहता है। JPG के उलट, PNG में WebP का पारदर्शी बैकग्राउंड सुरक्षित रहता है और यह पुराने एडिटर्स व कई पोर्टल में आसानी से खुलता है।',
      dropTitle: 'PNG में बदलने के लिए WebP इमेज यहां छोड़ें',
      featureList: 'ब्राउज़र में WebP से PNG कन्वर्ज़न, पारदर्शिता सुरक्षित, पहले से चुना PNG आउटपुट',
      steps: [
        'WebP इमेज चुनें दबाएं या अपनी .webp फाइल ऊपर बॉक्स में ड्रॉप करें।',
        'पारदर्शिता बनाए रखने के लिए इसमें बदलें में PNG (.png) चुना रहने दें।',
        'कन्वर्ट की गई फाइल डाउनलोड करें पर क्लिक करके .png सेव करें।'
      ],
      notes: [
        'पारदर्शिता बरकरार: लोगो और ट्रांसपेरेंट WebP स्टिकर PNG बनने के बाद भी पारदर्शी रहते हैं।',
        'बेहतर सपोर्ट: कई ऑफिस प्रोग्राम और पोर्टल .webp के बजाय PNG फॉर्मेट आसानी से स्वीकार करते हैं।',
        'फाइल साइज बढ़ सकता है: WebP काफी कॉम्पैक्ट होता है, इसलिए PNG आउटपुट आम तौर पर बड़ा बनता है।'
      ],
      faqs: [
        {
          q: 'क्या WebP को PNG में बदलने से पारदर्शी बैकग्राउंड बना रहता है?',
          a: 'हां। PNG पूरा अल्फा चैनल सपोर्ट करता है, इसलिए WebP के पारदर्शी हिस्से वैसे ही पारदर्शी रहते हैं।'
        },
        {
          q: 'कन्वर्ट हुई PNG फाइल WebP से बड़ी क्यों दिखती है?',
          a: 'WebP वेब के लिए बहुत कॉम्पैक्ट डेटा रखता है, जबकि PNG व्यापक सपोर्ट के लिए बिना उस तरह की कटौती के डेटा सेव करता है।'
        },
        {
          q: 'क्या मेरी WebP इमेज किसी सर्वर पर जाती है?',
          a: 'नहीं। कन्वर्ज़न आपके डिवाइस के ब्राउज़र में Canvas द्वारा होता है और कुछ भी बाहर नहीं भेजा जाता।'
        },
        {
          q: 'बिना पारदर्शिता वाली फोटो के लिए मुझे क्या चुनना चाहिए?',
          a: 'फोटो के लिए छोटा साइज चाहिए तो इसमें बदलें में JPG / JPEG (.jpg) चुन सकते हैं।'
        }
      ]
    },
    id: {
      shortLabel: 'WebP ke PNG',
      h1: 'Konverter WebP ke PNG',
      title: 'Konverter WebP ke PNG Gratis Online - ImageResizer',
      description: 'Ubah WebP ke PNG di browser dengan PNG sudah terpilih. Menjaga latar belakang transparan agar mudah dibuka di mana saja.',
      intro: 'Alat ini menyimpan gambar WebP menjadi PNG di dalam browser dengan PNG terpilih sejak awal. Berbeda dari JPG, PNG menjaga transparansi WebP tetap utuh sekaligus mudah dibuka di editor dokumen serta banyak portal.',
      dropTitle: 'Tarik gambar WebP ke sini untuk diubah ke PNG',
      featureList: 'Konversi WebP ke PNG di browser, mempertahankan transparansi alfa, keluaran PNG terpilih otomatis',
      steps: [
        'Klik Pilih Gambar WebP atau seret file .webp ke kotak di atas.',
        'Biarkan PNG (.png) terpilih pada Konversi ke agar area transparan tetap terjaga.',
        'Klik Unduh file terkonversi untuk menyimpan gambar .png Anda.'
      ],
      notes: [
        'Transparansi terjaga: Logo atau gambar WebP transparan tetap memiliki latar bening setelah menjadi PNG.',
        'Kompatibilitas lebih luas: Pengolah dokumen, aplikasi desain lawas, dan banyak portal menerima PNG saat .webp ditolak.',
        'Ukuran file cenderung naik: WebP mengompresi data sangat rapat, jadi salinan PNG biasanya lebih besar.'
      ],
      faqs: [
        {
          q: 'Apakah latar transparan tetap utuh saat WebP diubah ke PNG?',
          a: 'Ya. Format PNG mendukung transparansi alfa penuh sehingga bagian transparan pada WebP asli tetap bening.'
        },
        {
          q: 'Mengapa file PNG lebih besar daripada WebP asal?',
          a: 'WebP memakai kompresi yang jauh lebih padat untuk web, sedangkan PNG memprioritaskan dukungan luas sehingga ukuran file meningkat.'
        },
        {
          q: 'Apakah gambar WebP saya diunggah ke server?',
          a: 'Tidak. Seluruh proses konversi berjalan lokal di browser melalui Canvas tanpa mengirim file Anda.'
        },
        {
          q: 'Kapan sebaiknya memilih JPG daripada PNG untuk file WebP?',
          a: 'Untuk foto tanpa area transparan yang perlu file lebih kecil, ubah pilihan Konversi ke menjadi JPG / JPEG (.jpg).'
        }
      ]
    }
  },
  'webp-to-jpg': {
    en: {
      shortLabel: 'WebP to JPG',
      h1: 'WebP to JPG Converter',
      title: 'WebP to JPG Converter Free Online - ImageResizer',
      description: 'Convert WebP to JPG in your browser with JPG preselected. Paints transparent areas white and optionally targets KB file sizes.',
      intro: 'This tool converts WebP images into standard JPG files locally in your browser with JPG preselected. It makes web downloads compatible with email clients, print kiosks, and many portals, while painting any transparent pixels solid white.',
      dropTitle: 'Drop a WebP image to convert it to JPG',
      featureList: 'Browser-based WebP to JPG conversion, preselected JPG output, solid white transparency fill, optional KB target',
      steps: [
        'Click Select WebP Image or drop a .webp file into the upload box above.',
        'Keep JPG / JPEG (.jpg) selected under Convert To, or set an optional KB size.',
        'Click Download Converted File to save your .jpg photo.'
      ],
      notes: [
        'Universal photo format: Saved WebP images from websites convert to .jpg for easy sharing, printing, and uploading across many portals.',
        'White fill behind transparency: If your WebP has a clear background, JPG output automatically fills those areas with white (#FFFFFF).',
        'Optional KB size control: Type a target size in Target File Size (Optional) when you need the JPG under a fixed limit.'
      ],
      faqs: [
        {
          q: 'Why convert WebP to JPG instead of keeping WebP?',
          a: 'Although browsers show WebP well, print services, desktop software, and many portals still require standard .jpg files.'
        },
        {
          q: 'What happens if my WebP has a transparent background?',
          a: 'Since JPG does not support transparency, the converter fills transparent pixels with solid white (#FFFFFF) before creating the JPG.'
        },
        {
          q: 'Are my WebP photos uploaded to any server?',
          a: 'No. Your browser runs the WebP to JPG conversion locally on your device using Canvas with zero uploads.'
        },
        {
          q: 'Can I aim for a specific KB file size?',
          a: 'Yes. Enter your KB limit in Target File Size (Optional) under Format Conversion Settings before downloading.'
        }
      ]
    },
    es: {
      shortLabel: 'WebP a JPG',
      h1: 'Convertidor de WebP a JPG',
      title: 'Convertidor de WebP a JPG gratis - ImageResizer',
      description: 'Convierte WebP a JPG en tu navegador con JPG preseleccionado. Aplica fondo blanco si hay transparencia y admite tamaño en KB.',
      intro: 'Esta página transforma archivos WebP en fotos JPG en tu navegador con la salida JPG seleccionada por defecto. Convierte descargas web en imágenes compatibles con correo, impresión y muchos portales, rellenando las zonas transparentes de blanco.',
      dropTitle: 'Suelta una imagen WebP para convertirla a JPG',
      featureList: 'Conversión local de WebP a JPG, salida JPG preseleccionada, fondo blanco en transparencia, tamaño objetivo en KB',
      steps: [
        'Pulsa Seleccionar imagen WebP o arrastra tu archivo .webp al recuadro.',
        'Mantén JPG / JPEG (.jpg) en Convertir a o escribe un tamaño en KB opcional.',
        'Pulsa Descargar archivo convertido para guardar la imagen .jpg.'
      ],
      notes: [
        'Compatibilidad estándar: Convierte descargas .webp en .jpg válidos para imprimir, enviar por correo y subir a muchos portales.',
        'Relleno blanco automático: Si el WebP tiene áreas transparentes, se rellenan con blanco (#FFFFFF) al guardar el JPG.',
        'Control de peso en KB: Usa Tamaño objetivo (opcional) en Ajustes de conversión si necesitas ajustar el peso final.'
      ],
      faqs: [
        {
          q: '¿Por qué pasar un archivo WebP a JPG?',
          a: 'Muchos servicios de impresión, editores antiguos y muchos portales siguen pidiendo archivos .jpg en lugar de .webp.'
        },
        {
          q: '¿Qué ocurre si la imagen WebP tiene fondo transparente?',
          a: 'El formato JPG no guarda transparencia, así que el convertidor pinta las zonas transparentes en blanco (#FFFFFF) antes de exportar.'
        },
        {
          q: '¿Se envía mi imagen WebP a algún servidor?',
          a: 'No. Todo el proceso ocurre en tu navegador mediante HTML5 Canvas, sin subir archivos fuera de tu equipo.'
        },
        {
          q: '¿Puedo indicar un tamaño máximo en KB al convertir?',
          a: 'Sí. Rellena Tamaño objetivo (opcional) en Ajustes de conversión antes de descargar el resultado.'
        }
      ]
    },
    pt: {
      shortLabel: 'WebP para JPG',
      h1: 'Conversor de WebP para JPG',
      title: 'Conversor de WebP para JPG grátis - ImageResizer',
      description: 'Converta WebP para JPG no navegador com JPG pré-selecionado. Aplica fundo branco na transparência e aceita meta em KB.',
      intro: 'Esta ferramenta converte arquivos WebP em fotos JPG no seu navegador, com JPG já selecionado. Facilita abrir e enviar imagens baixadas da web para e-mail, impressão e muitos portais, preenchendo eventuais transparências com branco sólido.',
      dropTitle: 'Solte uma imagem WebP para converter em JPG',
      featureList: 'Conversão local de WebP para JPG, saída JPG pré-selecionada, fundo branco na transparência, meta opcional em KB',
      steps: [
        'Clique em Selecionar imagem WebP ou solte seu arquivo .webp no quadro.',
        'Mantenha JPG / JPEG (.jpg) em Converter para e, se desejar, informe o tamanho em KB.',
        'Clique em Baixar arquivo convertido para salvar seu .jpg.'
      ],
      notes: [
        'Formato aceito em toda parte: Fotos .webp baixadas da internet passam para .jpg para impressão, anexos e muitos portais.',
        'Fundo branco se houver recorte: Como JPG não suporta transparência, partes vazadas recebem cor branca (#FFFFFF).',
        'Meta opcional em KB: Digite um valor em Tamanho desejado (opcional) antes de baixar o arquivo final.'
      ],
      faqs: [
        {
          q: 'Por que converter WebP para JPG em vez de manter WebP?',
          a: 'Apesar de navegadores modernos exibirem WebP, gráficas, sistemas antigos e muitos portais ainda exigem arquivo .jpg.'
        },
        {
          q: 'O que acontece se o arquivo WebP tiver fundo transparente?',
          a: 'Como o formato JPG não armazena transparência, as áreas transparentes são preenchidas com branco sólido (#FFFFFF).'
        },
        {
          q: 'Minhas imagens WebP são enviadas pela internet?',
          a: 'Não. A conversão acontece diretamente no navegador via Canvas sem enviar arquivos para servidores externos.'
        },
        {
          q: 'Consigo limitar o arquivo JPG final em KB?',
          a: 'Sim. Preencha Tamanho desejado (opcional) em Ajustes de conversão para aproximar a saída do tamanho escolhido.'
        }
      ]
    },
    fr: {
      shortLabel: 'WebP en JPG',
      h1: 'Convertisseur WebP en JPG',
      title: 'Convertisseur WebP en JPG gratuit - ImageResizer',
      description: 'Convertissez WebP en JPG dans votre navigateur avec JPG présélectionné. Remplit la transparence en blanc avec option cible KB.',
      intro: 'Cet outil transforme vos images WebP en fichiers JPG directement dans votre navigateur avec JPG sélectionné d\'emblée. Vos visuels web deviennent compatibles avec l\'impression, la messagerie et de nombreux portails, avec fond blanc sur les zones transparentes.',
      dropTitle: 'Déposez une image WebP pour la convertir en JPG',
      featureList: 'Conversion locale WebP vers JPG, sortie JPG présélectionnée, fond blanc en transparence, taille cible en KB',
      steps: [
        'Cliquez sur Sélectionner une image WebP ou glissez votre .webp dans la zone.',
        'Laissez JPG / JPEG (.jpg) sélectionné dans Convertir en, ou fixez une taille KB.',
        'Cliquez sur Télécharger le fichier converti pour enregistrer le .jpg.'
      ],
      notes: [
        'Large prise en charge : Les images WebP enregistrées depuis internet deviennent des .jpg acceptés pour l\'impression et par de nombreux portails.',
        'Remplissage blanc automatique : Si le WebP comporte des zones transparentes, elles sont peintes en blanc (#FFFFFF) avant l\'export JPG.',
        'Poids cible facultatif : Saisissez un seuil en KB dans Taille cible (facultatif) avant de télécharger.'
      ],
      faqs: [
        {
          q: 'Pourquoi transformer une image WebP en JPG ?',
          a: 'Les bornes d\'impression, logiciels anciens et de nombreux portails en ligne demandent encore un fichier .jpg classique plutôt que .webp.'
        },
        {
          q: 'Que se passe-t-il si mon image WebP est transparente ?',
          a: 'Comme JPG ignore la transparence, le convertisseur applique un fond blanc uni (#FFFFFF) derrière l\'image avant de l\'enregistrer.'
        },
        {
          q: 'Mes fichiers WebP sont-ils transmis à un serveur ?',
          a: 'Non. Le navigateur décode et réencode votre image localement avec HTML5 Canvas sans aucun transfert réseau.'
        },
        {
          q: 'Puis-je viser un poids précis en KB pour le JPG ?',
          a: 'Oui. Utilisez le champ Taille cible (facultatif) dans les réglages de conversion pour ajuster le poids de sortie.'
        }
      ]
    },
    de: {
      shortLabel: 'WebP in JPG',
      h1: 'WebP in JPG Konverter',
      title: 'WebP in JPG umwandeln kostenlos - ImageResizer',
      description: 'WebP direkt im Browser in JPG umwandeln, JPG vorausgewählt. Füllt Transparenz weiß und erlaubt optionale KB-Zielgröße.',
      intro: 'Dieses Werkzeug wandelt WebP-Bilder lokal in Ihrem Browser in JPG um, mit JPG bereits vorausgewählt. Web-Downloads lassen sich so bequem drucken, per Mail verschicken und bei vielen Portalen einreichen, wobei Transparenz weiß gefüllt wird.',
      dropTitle: 'WebP-Bild ablegen, um es in JPG umzuwandeln',
      featureList: 'Lokale WebP-zu-JPG-Konvertierung, JPG vorausgewählt, weiße Füllung bei Transparenz, optionale KB-Vorgabe',
      steps: [
        'Klicken Sie auf WebP-Bild auswählen oder ziehen Sie die .webp-Datei in das Feld.',
        'Lassen Sie JPG / JPEG (.jpg) unter Konvertieren in stehen oder tragen Sie eine KB-Größe ein.',
        'Klicken Sie auf Konvertierte Datei herunterladen, um die .jpg-Datei zu sichern.'
      ],
      notes: [
        'Breite Nutzbarkeit: WebP-Downloads werden zu Standard-.jpg-Fotos für Fotodrucker, Anhänge und viele Portale.',
        'Weißer Hintergrund bei Transparenz: Durchsichtige Pixel im WebP ersetzt der Export automatisch durch reines Weiß (#FFFFFF).',
        'Optionale KB-Größe: Geben Sie in den Konvertierungseinstellungen bei Bedarf einen Zielwert in KB ein.'
      ],
      faqs: [
        {
          q: 'Warum sollte man WebP in JPG umwandeln?',
          a: 'Viele Fotodienste, ältere Programme und viele Portale akzeptieren beim Upload weiterhin ausschließlich .jpg statt .webp.'
        },
        {
          q: 'Was geschieht mit Transparenz in der WebP-Datei?',
          a: 'Da JPG keine Transparenz speichert, füllt der Konverter durchsichtige Stellen vor dem Export mit festem Weiß (#FFFFFF).'
        },
        {
          q: 'Werden meine WebP-Bilder an einen Server gesendet?',
          a: 'Nein. Alles läuft direkt über HTML5 Canvas in Ihrem Browser ab, es findet kein Server-Upload statt.'
        },
        {
          q: 'Kann ich eine bestimmte Dateigröße in KB vorgeben?',
          a: 'Ja. Nutzen Sie das Feld Zielgröße (optional) unter Konvertierungseinstellungen, um eine KB-Größe anzusteuern.'
        }
      ]
    },
    hi: {
      shortLabel: 'WebP से JPG',
      h1: 'WebP से JPG कन्वर्टर',
      title: 'WebP को JPG में बदलें ऑनलाइन फ्री - ImageResizer',
      description: 'ब्राउज़र में WebP को JPG में बदलें, JPG पहले से चुना है। पारदर्शी हिस्सों में सफेद रंग और KB साइज विकल्प।',
      intro: 'यह टूल ब्राउज़र में ही WebP फाइल को आम JPG इमेज में बदल देता है और इसमें JPG पहले से चुना रहता है। इससे वेब से डाउनलोड की गई तस्वीरें ईमेल, प्रिंटिंग और कई पोर्टल पर आसानी से चलती हैं, जबकि पारदर्शी हिस्से सफेद हो जाते हैं।',
      dropTitle: 'JPG में बदलने के लिए WebP इमेज यहां छोड़ें',
      featureList: 'ब्राउज़र में WebP से JPG कन्वर्ज़न, पहले से चुना JPG आउटपुट, सफेद बैकग्राउंड फिल, KB साइज विकल्प',
      steps: [
        'WebP इमेज चुनें दबाएं या अपनी .webp फाइल ऊपर बॉक्स में ड्रॉप करें।',
        'इसमें बदलें में JPG / JPEG (.jpg) चुना रहने दें या चाहें तो KB लक्ष्य दर्ज करें।',
        'कन्वर्ट की गई फाइल डाउनलोड करें पर क्लिक करके .jpg सेव करें।'
      ],
      notes: [
        'हर जगह आसान उपयोग: वेब से सेव की गई .webp तस्वीरें प्रिंट शॉप, ईमेल और कई पोर्टल के लिए .jpg बन जाती हैं।',
        'पारदर्शी जगह सफेद रंग: अगर WebP का बैकग्राउंड खाली है, तो JPG सेव होते समय वहां सफेद (#FFFFFF) रंग भर जाता है।',
        'वैकल्पिक KB नियंत्रण: फाइल सीमित रखने के लिए कन्वर्ज़न सेटिंग्स में लक्ष्य फ़ाइल साइज भरें।'
      ],
      faqs: [
        {
          q: 'WebP को JPG में बदलने की जरूरत क्यों पड़ती है?',
          a: 'ब्राउज़र WebP दिखा देते हैं, लेकिन कई प्रिंट सेवाएं, पुराने ऐप और कई पोर्टल अपलोड के लिए अब भी .jpg मांगते हैं।'
        },
        {
          q: 'अगर मेरी WebP इमेज में पारदर्शी बैकग्राउंड हो तो क्या होगा?',
          a: 'JPG पारदर्शिता सपोर्ट नहीं करता, इसलिए कन्वर्टर JPG बनाने से पहले खाली हिस्सों में ठोस सफेद (#FFFFFF) रंग भर देता है।'
        },
        {
          q: 'क्या मेरी WebP फोटो किसी सर्वर पर भेजी जाती है?',
          a: 'नहीं। पूरी प्रक्रिया आपके ब्राउज़र में Canvas की मदद से लोकल चलती है, कोई फाइल अपलोड नहीं होती।'
        },
        {
          q: 'क्या मैं JPG आउटपुट के लिए KB साइज तय कर सकता हूं?',
          a: 'हां। डाउनलोड से पहले कन्वर्ज़न सेटिंग्स में लक्ष्य फ़ाइल साइज (वैकल्पिक) बॉक्स में KB मान डालें।'
        }
      ]
    },
    id: {
      shortLabel: 'WebP ke JPG',
      h1: 'Konverter WebP ke JPG',
      title: 'Konverter WebP ke JPG Gratis Online - ImageResizer',
      description: 'Ubah WebP ke JPG di browser dengan JPG sudah terpilih. Area transparan diisi putih dan tersedia opsi target KB.',
      intro: 'Alat ini mengubah gambar WebP menjadi foto JPG di browser Anda dengan JPG terpilih otomatis. File web Anda jadi mudah dibuka di percetakan, lampiran email, serta banyak portal, sementara piksel transparan diisi warna putih.',
      dropTitle: 'Tarik gambar WebP ke sini untuk diubah ke JPG',
      featureList: 'Konversi WebP ke JPG di browser, keluaran JPG terpilih otomatis, latar putih untuk area transparan, target KB opsional',
      steps: [
        'Klik Pilih Gambar WebP atau seret file .webp ke kotak di atas.',
        'Biarkan JPG / JPEG (.jpg) terpilih di Konversi ke atau isi target ukuran KB.',
        'Klik Unduh file terkonversi untuk menyimpan foto .jpg Anda.'
      ],
      notes: [
        'Dukungan luas: Gambar .webp dari internet berubah menjadi .jpg yang mudah dicetak, dibagikan, dan diunggah ke banyak portal.',
        'Pengisian putih otomatis: Jika WebP memiliki bagian transparan, hasil JPG mengisinya dengan putih (#FFFFFF).',
        'Opsi batas KB: Masukkan angka di Target Ukuran File (Opsional) sebelum mengunduh jika Anda butuh batas ukuran.'
      ],
      faqs: [
        {
          q: 'Mengapa mengubah WebP ke JPG alih-alih tetap WebP?',
          a: 'Layanan cetak, perangkat lunak lama, dan banyak portal masih mewajibkan unggahan berformat .jpg daripada .webp.'
        },
        {
          q: 'Bagaimana jika gambar WebP saya berlatar transparan?',
          a: 'Karena JPG tidak menyimpan transparansi, konverter mengisi area transparan dengan putih solid (#FFFFFF) sebelum ekspor.'
        },
        {
          q: 'Apakah foto WebP saya dikirim ke server?',
          a: 'Tidak. Browser Anda memproses konversi langsung lewat Canvas di perangkat tanpa mengunggah file apa pun.'
        },
        {
          q: 'Bisakah saya menargetkan ukuran file KB tertentu?',
          a: 'Ya. Isi kolom Target Ukuran File (Opsional) di Pengaturan konversi dengan target KB sebelum mengunduh.'
        }
      ]
    }
  }
};

function readTemplateParts(lang) {
  const srcPath = lang === 'en'
    ? path.join(ROOT, 'public', 'convert.html')
    : path.join(ROOT, 'public', lang, 'convert.html');
  const raw = fs.readFileSync(srcPath, 'utf8');

  const analyticsHead = raw.match(/<!-- Clarity tracking code[\s\S]*?crossorigin="anonymous"><\/script>/)[0];
  const headerRaw = raw.match(/<!-- Header -->[\s\S]*?<\/header>/)[0];
  const footerRaw = raw.match(/<!-- Footer -->[\s\S]*?<\/footer>/)[0];
  const menuScript = raw.match(/<script>\s*\(function\(\)\s*\{\s*const hamburger[\s\S]*?<\/script>/)[0];
  return { analyticsHead, headerRaw, footerRaw, menuScript };
}

function buildHeader(headerRaw, lang, slug) {
  // Replace header brand <h1> with <span> so page has strictly 1 <h1> (tool heading)
  let h = headerRaw.replace(/<h1 class="logo-text">ImageResizer<\/h1>/, '<span class="logo-text">ImageResizer</span>');

  // Update <select class="lang-select"> options to point to this combo in every language
  const langSelectOptions = LANGS.map(l => {
    const sel = l === lang ? ' selected' : '';
    return `                    <option value="${pageUrlPath(l, slug)}"${sel}>${LOCALE_UI[l].langName}</option>`;
  }).join('\n');
  h = h.replace(
    /(<select class="lang-select"[^>]*>)[\s\S]*?(<\/select>)/,
    `$1\n${langSelectOptions}\n                $2`
  );

  // Ensure the Converter item inside nav is a working link to /<lang>/convert (even where convert.html used <span>)
  const convertHref = LOCALE_UI[lang].allConverterHref;
  h = h.replace(
    /<span class="nav-btn active-nav-link">([\s\S]*?)<\/span>/,
    `<a href="${convertHref}" class="nav-btn active-nav-link">$1</a>`
  );
  return h;
}

function buildPageHtml(lang, combo, parts) {
  const slug = combo.slug;
  const ui = LOCALE_UI[lang];
  const copy = CONTENT[slug][lang];
  const canonicalUrl = `${DOMAIN}${pageUrlPath(lang, slug)}`;

  const hreflangs = [
    `    <link rel="alternate" hreflang="x-default" href="${DOMAIN}${pageUrlPath('en', slug)}" />`,
    ...LANGS.map(l => `    <link rel="alternate" hreflang="${l}" href="${DOMAIN}${pageUrlPath(l, slug)}" />`)
  ].join('\n');

  const webAppJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: copy.h1,
    url: canonicalUrl,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    inLanguage: lang,
    description: copy.description,
    browserRequirements: 'Requires JavaScript. Runs locally in your browser.',
    featureList: copy.featureList,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    },
    publisher: {
      '@type': 'Organization',
      name: 'ImageResizer',
      url: DOMAIN
    }
  }, null, 2);

  const faqJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.faqs.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  }, null, 2);

  const headerHtml = buildHeader(parts.headerRaw, lang, slug);

  const otherCombosHtml = COMBOS
    .filter(c => c.slug !== slug)
    .map(c => {
      const targetHref = pageUrlPath(lang, c.slug);
      const label = CONTENT[c.slug][lang].h1;
      return `                <a href="${targetHref}" class="nav-btn" style="display:inline-block; text-decoration:none; margin:4px 8px 4px 0;">${escapeHtml(label)}</a>`;
    })
    .join('\n');

  const blogGuideHtml = slug === 'png-to-jpg'
    ? `\n            <p style="margin-top:16px;"><a href="${BLOG_PNG_TO_JPG[lang].href}" style="color:var(--primary); font-weight:600;">${escapeHtml(BLOG_PNG_TO_JPG[lang].label)} &rarr;</a></p>`
    : '';

  const html = `<!DOCTYPE html>
<html lang="${lang}">

<head>
    ${parts.analyticsHead}
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${escapeHtml(copy.description)}">
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <meta property="og:title" content="${escapeHtml(copy.title)}">
    <meta property="og:description" content="${escapeHtml(copy.description)}">
    <meta property="og:type" content="website">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:site_name" content="ImageResizer">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(copy.title)}">
    <meta name="twitter:description" content="${escapeHtml(copy.description)}">
    <title>${escapeHtml(copy.title)}</title>
    <link rel="canonical" href="${canonicalUrl}" />
${hreflangs}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
    <link rel="icon" type="image/svg+xml" href="/favicon.svg">
    <link rel="stylesheet" href="/style.css">

    <script type="application/ld+json">
${webAppJson}
    </script>
    <script type="application/ld+json">
${faqJson}
    </script>
</head>

<body>
    ${headerHtml}

    <section style="padding:36px 24px 0; text-align:center; background:var(--bg-dark);">
        <div style="max-width:720px; margin:0 auto;">
            <h1 style="font-size:clamp(26px,4vw,36px); font-weight:800; color:var(--text-primary); letter-spacing:-0.5px; margin-bottom:12px;">${escapeHtml(copy.h1)}</h1>
            <p style="font-size:15px; color:var(--text-secondary); line-height:1.65; margin:0 auto;">${escapeHtml(copy.intro)}</p>
        </div>
    </section>

    <!-- Upload Hero Section -->
    <section class="upload-hero" id="uploadHero" style="padding-top:24px;">
        <div class="upload-dropzone" id="uploadDropzone">
            <div class="dropzone-icon">
                <svg width="40" height="40" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                    <circle cx="14" cy="14" r="14" fill="#6366f1" opacity="0.15" />
                    <path d="M9 11.5C9 10.1193 10.1193 9 11.5 9H16.5C17.8807 9 19 10.1193 19 11.5V16.5C19 17.8807 17.8807 19 16.5 19H11.5C10.1193 19 9 17.8807 9 16.5V11.5Z" stroke="#6366f1" stroke-width="1.5" />
                    <path d="M9 15L12.293 11.707C12.683 11.317 13.317 11.317 13.707 11.707L19 17" stroke="#6366f1" stroke-width="1.5" stroke-linecap="round" />
                    <circle cx="16" cy="12" r="1" fill="#6366f1" />
                </svg>
            </div>
            <p class="dropzone-title" id="dropzoneTitle">${escapeHtml(copy.dropTitle)}</p>
            <p class="dropzone-formats">${escapeHtml(ui.formatsLine)}</p>
            <button class="btn-select" id="selectImagesBtn">${escapeHtml(ui.selectLabels[slug])}</button>
            <input type="file" id="fileInput" accept="${combo.accept}" hidden>
            <p class="dropzone-privacy">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
                ${escapeHtml(ui.privacy)}
            </p>
            <p>${ui.compressHint}</p>
        </div>
    </section>

    <!-- Settings & Interactive Format Conversion Panel -->
    <section class="settings-section" id="settingsSection" style="display:none; padding:40px 24px; max-width:960px; margin:0 auto;">
        <div style="background:var(--bg-white); border:1px solid var(--border); border-radius:var(--radius-xl); padding:24px; box-shadow:var(--shadow-md);">
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:28px; align-items:start;">

                <!-- Preview Column -->
                <div style="text-align:center;">
                    <div style="background:var(--bg-light); border-radius:var(--radius-md); padding:16px; min-height:260px; display:flex; align-items:center; justify-content:center; border:1px dashed var(--border);">
                        <img id="imagePreview" src="" alt="${escapeHtml(copy.h1)}" style="max-width:100%; max-height:320px; border-radius:var(--radius-sm); object-fit:contain;">
                    </div>
                </div>

                <!-- Control Column -->
                <div>
                    <h2 style="font-size:22px; font-weight:800; color:var(--text-primary); margin-bottom:20px;">${escapeHtml(ui.settingsH3)}</h2>

                    <!-- Format Flow Badge -->
                    <div style="background:var(--bg-light); border:1px solid var(--border); border-radius:var(--radius-md); padding:14px; margin-bottom:24px; display:flex; flex-wrap:wrap; gap:12px; align-items:center; justify-content:space-between;">
                        <div>
                            <span style="font-size:12px; color:var(--text-muted); text-transform:uppercase; font-weight:700; display:block;">${escapeHtml(ui.origLabel)}</span>
                            <strong id="originalFormat" style="font-size:16px; color:var(--text-primary);">${combo.fromFmt.toUpperCase()}</strong>
                        </div>
                        <div style="font-size:20px; color:var(--text-muted);">&rarr;</div>
                        <div>
                            <span style="font-size:12px; color:var(--text-muted); text-transform:uppercase; font-weight:700; display:block;">${escapeHtml(ui.targetLabel)}</span>
                            <strong id="targetFormat" style="font-size:16px; color:var(--primary);">${combo.toFmt.toUpperCase()}</strong>
                        </div>
                        <div>
                            <span style="font-size:12px; color:var(--text-muted); text-transform:uppercase; font-weight:700; display:block;">${escapeHtml(ui.newSizeLabel)}</span>
                            <span id="convertedSize" style="font-size:14px; font-weight:700; color:var(--text-primary);">0 KB</span>
                        </div>
                    </div>

                    <!-- Target Format Select -->
                    <div class="setting-field" style="margin-bottom:24px;">
                        <label for="formatSelect" class="setting-label" style="display:block; font-size:14px; font-weight:600; color:var(--text-primary); margin-bottom:8px;">${escapeHtml(ui.convertToLabel)}</label>
                        <select id="formatSelect" data-default-format="${combo.targetMime}" class="setting-select" style="width:100%; padding:12px 14px; border-radius:var(--radius-md); border:1px solid var(--border); font-family:inherit; font-size:15px; font-weight:600; color:var(--text-primary);">
                            <option value="image/png"${combo.targetMime === 'image/png' ? ' selected' : ''}>${escapeHtml(ui.optPng)}</option>
                            <option value="image/jpeg"${combo.targetMime === 'image/jpeg' ? ' selected' : ''}>${escapeHtml(ui.optJpg)}</option>
                            <option value="image/webp"${combo.targetMime === 'image/webp' ? ' selected' : ''}>${escapeHtml(ui.optWebp)}</option>
                        </select>
                    </div>

                    <div class="setting-field" style="margin-bottom:20px;">
                        <label for="targetFileSize" class="setting-label" style="display:block; font-size:14px; font-weight:600; color:var(--text-primary); margin-bottom:8px;">${escapeHtml(ui.targetSizeLabel)}</label>
                        <div style="display:flex; gap:8px;">
                            <input type="number" id="targetFileSize" class="setting-input" placeholder="${escapeHtml(ui.placeholderSize)}" min="1" step="any" style="flex:1; min-width:0; padding:10px 14px; border-radius:var(--radius-md); border:1px solid var(--border); font-family:inherit; font-size:14px; background:var(--bg-light); color:var(--text-primary);">
                            <select id="targetFileSizeUnit" class="setting-select" aria-label="Unit" style="width:80px; flex-shrink:0; padding:10px; border-radius:var(--radius-md); border:1px solid var(--border); font-family:inherit; font-size:14px; background:var(--bg-light); color:var(--text-primary);">
                                <option value="KB" selected>KB</option>
                                <option value="MB">MB</option>
                            </select>
                        </div>
                    </div>

                    <button id="downloadBtn" class="btn-process" style="width:100%; padding:14px; border-radius:var(--radius-full); background:var(--primary-gradient); color:#fff; font-weight:700; font-size:15px; border:none; cursor:pointer; box-shadow:0 4px 14px rgba(99, 102, 241, 0.35);">
                        ${escapeHtml(ui.downloadBtn)}
                    </button>
                </div>

            </div>
        </div>
    </section>

    <!-- Content Section -->
    <section class="content-section">
        <div class="content-container">
            <h2 class="content-heading">${escapeHtml(ui.howTitle)}</h2>
            <ol style="padding-left:20px; margin-bottom:24px; color:var(--text-secondary); line-height:1.75;">
${copy.steps.map(s => `                <li style="margin-bottom:8px;">${escapeHtml(s)}</li>`).join('\n')}
            </ol>

            <h2 class="content-heading">${escapeHtml(ui.notesTitle)}</h2>
            <ul style="padding-left:20px; margin-bottom:24px; color:var(--text-secondary); line-height:1.75;">
${copy.notes.map(n => `                <li style="margin-bottom:8px;">${escapeHtml(n)}</li>`).join('\n')}
            </ul>
            <p>${escapeHtml(ui.allConverterPrefix)} <a href="${ui.allConverterHref}" style="color:var(--primary); font-weight:600;">${escapeHtml(ui.allConverterLinkText)}</a>.</p>${blogGuideHtml}

            <h2 class="content-heading">${escapeHtml(ui.faqTitle)}</h2>
${copy.faqs.map(item => `            <h3 style="font-size:18px; font-weight:700; color:var(--text-primary); margin-top:24px; margin-bottom:8px;">${escapeHtml(item.q)}</h3>\n            <p>${escapeHtml(item.a)}</p>`).join('\n\n')}

            <h2 class="content-heading" style="margin-top:32px;">${escapeHtml(ui.otherTitle)}</h2>
            <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:12px;">
${otherCombosHtml}
            </div>
        </div>
    </section>

    ${parts.footerRaw}

    <script src="/media-i18n.js"></script>
    <script src="/media-ui.js"></script>
    <script src="/convert-tool.js"></script>
    ${parts.menuScript}
</body>

</html>
`;
  return html.replace(/\r\n/g, '\n');
}

function validateGeneratedPage(filePath, html, lang, combo) {
  const rel = path.relative(ROOT, filePath);
  const errs = [];

  if (html.includes('\r\n')) errs.push('Contains CRLF');
  if (html.includes('\u2014')) errs.push('Contains em dash (U+2014)');

  const titleM = html.match(/<title>([^<]+)<\/title>/);
  const title = titleM ? titleM[1] : '';
  if (!titleM || title.length >= 60) errs.push(`Title length ${title.length} >= 60`);

  const descM = html.match(/<meta name="description" content="([^"]+)">/);
  const desc = descM ? descM[1] : '';
  if (!descM || desc.length >= 155) errs.push(`Description length ${desc.length} >= 155`);

  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
  if (h1s.length !== 1) errs.push(`H1 count is ${h1s.length}, expected 1`);

  const hreflangCount = (html.match(/<link rel="alternate" hreflang="/g) || []).length;
  if (hreflangCount !== 8) errs.push(`Hreflang link count is ${hreflangCount}, expected 8`);

  // Strip scripts & styles to check visible text + also inspect JSON-LD separately
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/g)];
  if (ldBlocks.length !== 2) errs.push(`JSON-LD block count is ${ldBlocks.length}, expected 2`);

  let faqLd = null;
  for (const b of ldBlocks) {
    try {
      const parsed = JSON.parse(b[1]);
      if (parsed['@type'] === 'FAQPage') faqLd = parsed;
    } catch (e) {
      errs.push('Invalid JSON-LD: ' + e.message);
    }
  }
  if (!faqLd || !Array.isArray(faqLd.mainEntity) || faqLd.mainEntity.length !== 4) {
    errs.push('FAQPage missing 4 questions');
  } else {
    const visibleFaqs = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)];
    if (visibleFaqs.length !== 4) {
      errs.push(`Visible FAQ h3+p count is ${visibleFaqs.length}, expected 4`);
    } else {
      for (let i = 0; i < 4; i++) {
        const decode = (s) => s.replace(/&#39;/g, "'").replace(/&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
        const vq = decode(visibleFaqs[i][1]);
        const va = decode(visibleFaqs[i][2]);
        if (vq !== faqLd.mainEntity[i].name || va !== faqLd.mainEntity[i].acceptedAnswer.text) {
          errs.push(`FAQ #${i + 1} visible vs JSON-LD mismatch`);
        }
      }
    }
  }

  // Visible text + JSON-LD banned word scan
  const stripTags = (s) => s
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  const fullVisible = stripTags(html);
  const mainOnlyVisible = stripTags(
    html.replace(/<header[\s\S]*?<\/header>/g, ' ').replace(/<footer[\s\S]*?<\/footer>/g, ' ')
  );
  const ldText = ldBlocks.map(b => b[1]).join(' ');

  const globalBanned = [
    /\bheic\b/i,
    /\btiff\b/i,
    /\baudio\b/i,
    /\bvideo\b/i,
    /vídeo/i,
    /vidéo/i,
    /áudio/i,
    /ऑडियो/,
    /वीडियो/,
    /100\s*%/,
    /\blossless\b/i,
    /\bno quality loss\b/i,
    /\bfastest\b/i,
    /\bbest\b/i,
    /\bunlimited\b/i,
    /\bmost\b/i,
    /\bevery\b/i
  ];
  for (const rx of globalBanned) {
    const m = (fullVisible + ' ' + ldText).match(rx);
    if (m) errs.push(`Global banned term matched (${rx}): "${m[0]}"`);
  }

  const localBanned = [
    /\bsin pérdida\b/i,
    /\bsem perda\b/i,
    /\bsans perte\b/i,
    /\bverlustfrei\b/i,
    /\bilimitad[oa]s?\b/i,
    /\bunbegrenzt\b/i,
    /सबसे अच्छा/,
    /सबसे तेज़/,
    /बिना क्वालिटी नुकसान/,
    /tanpa penurunan kualitas/i
  ];
  if (lang === 'pt') {
    localBanned.push(/\bficheiro/i, /\btransferir\b/i, /\bdescarregar\b/i, /\btelemóvel/i, /\becrã\b/i, /\butilizador/i);
  }
  for (const rx of localBanned) {
    const m = (mainOnlyVisible + ' ' + ldText).match(rx);
    if (m) errs.push(`Locale banned term matched (${rx}): "${m[0]}"`);
  }

  if (errs.length) {
    throw new Error(`Validation failed for ${rel}:\n  - ` + errs.join('\n  - '));
  }
}

function updateSitemap() {
  const sitemapPath = path.join(ROOT, 'public', 'sitemap.xml');
  const existing = fs.readFileSync(sitemapPath, 'utf8');
  if (existing.includes('\r\n')) {
    throw new Error('public/sitemap.xml contains CRLF; expected LF-only.');
  }

  // Strip any previously generated blocks for these 28 URLs so script is cleanly idempotent,
  // WITHOUT modifying any of the existing 126 URL blocks.
  const comboUrls = new Set();
  for (const c of COMBOS) {
    for (const l of LANGS) {
      comboUrls.add(`${DOMAIN}${pageUrlPath(l, c.slug)}`);
    }
  }

  let cleaned = existing.replace(/  <url>\n    <loc>(https:\/\/www\.freeeimageresizer\.com[^<]+)<\/loc>[\s\S]*?<\/url>\n?/g, (block, loc) => {
    return comboUrls.has(loc) ? '' : block;
  });

  const blocks = [];
  for (const c of COMBOS) {
    for (const l of LANGS) {
      const loc = `${DOMAIN}${pageUrlPath(l, c.slug)}`;
      const alternates = [
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${DOMAIN}${pageUrlPath('en', c.slug)}" />`,
        ...LANGS.map(altLang => `    <xhtml:link rel="alternate" hreflang="${altLang}" href="${DOMAIN}${pageUrlPath(altLang, c.slug)}" />`)
      ].join('\n');
      blocks.push(`  <url>\n    <loc>${loc}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n${alternates}\n  </url>`);
    }
  }

  const closingIdx = cleaned.lastIndexOf('</urlset>');
  if (closingIdx === -1) throw new Error('Could not find </urlset> in public/sitemap.xml');
  const beforeClose = cleaned.slice(0, closingIdx).replace(/\n*$/, '\n');
  const updated = beforeClose + blocks.join('\n') + '\n</urlset>\n';
  fs.writeFileSync(sitemapPath, updated, 'utf8');
  return (updated.match(/<loc>/g) || []).length;
}

function main() {
  const partsByLang = {};
  for (const lang of LANGS) {
    partsByLang[lang] = readTemplateParts(lang);
  }

  let count = 0;
  for (const combo of COMBOS) {
    for (const lang of LANGS) {
      const outPath = htmlFilePath(lang, combo.slug);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      const html = buildPageHtml(lang, combo, partsByLang[lang]);
      validateGeneratedPage(outPath, html, lang, combo);
      fs.writeFileSync(outPath, html, 'utf8');
      count++;
    }
  }

  const totalLocs = updateSitemap();
  console.log(`Built ${count} combo pages cleanly (all validated).`);
  console.log(`Updated public/sitemap.xml total <loc> count: ${totalLocs}`);
}

main();
