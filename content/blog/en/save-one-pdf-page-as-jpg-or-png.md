---
title: "How to Save One Page of a PDF as JPG or PNG"
slug: "save-one-pdf-page-as-jpg-or-png"
groupId: "save-one-pdf-page-as-jpg-or-png"
date: "2026-12-10"
author: "ImageResizer Team"
category: "Guides"
metaTitle: "Save One PDF Page as JPG or PNG in Browser"
metaDescription: "Extract a single page from a multi-page PDF as JPG or PNG with per-row export, 2x page rendering, and 4096 pixel cap measurements."
readingTime: "4"
---

When you only need one chart, receipt, or diagram from a multi-page document, screenshots lose sharpness and full PDF splitters leave you with another PDF instead of a picture. Open ImageResizer's [Image to PDF](https://www.freeeimageresizer.com/image-to-pdf) page, upload your PDF, pick JPG or PNG in "Single page format", and click "Download this page as image" on the exact row you want. Everything renders locally in your browser without sending the document to a remote server.

A multi-page file often holds dozens of pages while a form, slide deck, or chat thread asks for just one image file. Because each page renders onto its own preview card, you can inspect page thumbnails first, save only page 2 as JPG or PNG, or keep rearranging pages and click "Convert to PDF & Download" to export a combined PDF instead.

## How to export a single PDF page as JPG or PNG

1. Open [Image to PDF](https://www.freeeimageresizer.com/image-to-pdf) and click "Select Images or PDFs" (or drag your PDF onto the drop box).
2. Wait for the page thumbnails to load in order. Each PDF page appears as its own numbered card with arrow controls and a row download icon.
3. Scroll to "Single page format" in the settings grid and select "JPG" for smaller file size or "PNG" for crisp text lines.
4. Click "Download this page as image" on the specific page card you want to extract. Your browser saves that page directly as a standalone image.
5. If you still want the full document back as a single file after reordering pages, click "Convert to PDF & Download" at the bottom instead.

If you want to shrink a PDF document in your browser without sending it anywhere, read our guide on [compressing a PDF online without uploading](https://www.freeeimageresizer.com/blog/compress-pdf-online-without-uploading).

## What we measured on multi-page and oversized PDFs

We generated a 3-page sample PDF right inside the tool from three differently sized images (a wide 800×500 landscape graphic, a tall 500×900 portrait frame, and a 1000×1000 square), uploaded that 35,661-byte PDF back into [Image to PDF](https://www.freeeimageresizer.com/image-to-pdf), and also tested an oversized 3000×2000 pt single-page PDF. Remember these numbers come from one test in one browser (Chromium) and can differ slightly with other files and browsers:

- 3-page PDF input page sizes: Page 1 measured 841.89×595.28 pt, Page 2 measured 595.28×841.89 pt, and Page 3 measured 595.28×841.89 pt.
- Extracting Page 2 with "Single page format" set to "JPG": downloaded p1_3page-page-2.jpg at 1190×1683 pixels and 16,695 bytes.
- Extracting Page 2 with "Single page format" set to "PNG": downloaded p1_3page-page-2.png at 1190×1683 pixels and 45,749 bytes.
- Clicking "Convert to PDF & Download" after uploading the 3-page PDF: produced converted-images.pdf with all 3 pages intact at 97,281 bytes.
- Oversized 3000×2000 pt page extracted as PNG: scaled so the long side hit the 4096-pixel cap, outputting 4096×2730 pixels at 244,372 bytes.

In our test, the 595.28×841.89 pt page was saved at 1190×1683 pixels (about twice the pt size). Pages whose long side would exceed 4096 pixels at 2x scale are saved with the long side capped at 4096 pixels, so the 3000×2000 pt sheet gave 4096×2730 pixels.

## JPG vs PNG and what to watch out for

Choose JPG when the page holds scanned photos or color artwork and you need a small file (16,695 bytes vs 45,749 bytes on Page 2). Choose PNG when the page holds tables, small labels, diagrams, or dense text, because PNG uses lossless compression while JPG adds lossy ringing around sharp letter edges.

Keep one structural limit in mind before exporting: a JPG or PNG image has no selectable text layer. Viewers cannot highlight sentences or search words inside the exported image, so keep your source PDF if you still need editable or searchable text later. On the other hand, if you originally started with loose photos and want to bundle them into one document, read our guide on [combining JPG images into one PDF](https://www.freeeimageresizer.com/blog/combine-jpg-into-one-pdf). If a portal sets strict upload limits, check your form's notice for allowed format and size rules.

If you are going the other way and want to bundle photos into a document with a size goal, see our guide on [images to PDF with a target file size](https://www.freeeimageresizer.com/blog/images-to-pdf-with-a-target-file-size).

## Frequently asked questions

### Does "Download this page as image" change the original PDF file?

No. Your browser processes the selected PDF pages locally and saves a separate JPG or PNG copy, leaving your original document untouched on disk.

### Why did my large PDF export at 4096 pixels wide instead of double the point size?

In our test, the 595.28×841.89 pt page was saved at 1190×1683 pixels (about twice the pt size). When doubling would exceed 4096 pixels on the longer side, the exporter caps that long side at 4096 pixels, so 3000×2000 pt exported at 4096×2730 pixels.

### Can I still save the whole document as a single PDF after extracting one page?

Yes. Extracting one row does not remove any cards from the list. Clicking "Convert to PDF & Download" builds one PDF containing all remaining pages in order (3 pages in our 3-page test).

### Can I highlight or copy text from the downloaded JPG or PNG page?

No. Saving a PDF page as JPG or PNG turns the rendered canvas into flat pixels with no text layer. Keep the original PDF file whenever selectable text is needed.
