---
title: "Resize an Image to a Square Without Cropping: Fit, Cover, Stretch"
slug: "resize-image-to-square-without-cropping"
groupId: "resize-image-to-square-without-cropping"
date: "2026-12-10"
author: "ImageResizer Team"
category: "Guides"
metaTitle: "Resize Image to Square Without Cropping (Fit vs Cover)"
metaDescription: "Turn a rectangular 4:3 photo into a 1080×1080 square without cutting edges. Compare Fit white bars, Cover 75% width retention, Stretch, and 1:1 Crop."
readingTime: "5"
---

To make a rectangular photo fit a square frame without cutting off shoulders, signatures, or outer text, open ImageResizer's home [Resize](https://www.freeeimageresizer.com/) tool, switch "Resize by" to "Dimensions", enter matching "Width" and "Height" values like 1080×1080, and keep "Fit mode" on "Fit (scale, no crop)". That scales the whole image inside the square and fills leftover margins with background color instead of slicing pixels away.

On the same settings panel, you can also switch between "Cover (crop to fill)" and "Stretch (ignore ratio)" or open the dedicated [Crop](https://www.freeeimageresizer.com/crop) page when you want to drag the frame yourself. Choosing the right mode prevents unwanted white bars, missing edges, or squashed faces.

## Steps to resize to a square without cropping

1. Open the home [Resize](https://www.freeeimageresizer.com/) page and click "Select Images" to load your rectangular picture.
2. Change "Resize by" from "Percentage" to "Dimensions".
3. Type matching square numbers into "Width" and "Height" (for example 1080 and 1080). Leave "Never upscale" switched on if your input is already at least 1080 pixels tall and wide.
4. Set "Fit mode" to "Fit (scale, no crop)" so the entire frame stays intact. Choose "Cover (crop to fill)" only if you want center edges trimmed to fill the box.
5. Pick "JPEG", "PNG", or "WebP" under "Format", keep "Quality" at 85 (or adjust as needed), click "Process Image", and click "Download".

## What we measured across Fit, Cover, Stretch, and 1:1 Crop

We tested our 4000×3000 sample JPG (1,453,802 bytes, 4:3 aspect ratio) on the home [Resize](https://www.freeeimageresizer.com/) page at 1080×1080 with JPEG "Quality" 85, verified what "Cover (crop to fill)" trims using a 1600×1200 vertical-banded 4:3 image (200 px red left strip, 600 px green, 600 px blue, 200 px yellow right strip), and ran a 1:1 export on [Crop](https://www.freeeimageresizer.com/crop). These numbers come from one test in one browser (Chromium) and can differ slightly with other files and browsers:

- "Fit (scale, no crop)" at 1080×1080: saved 83,461 bytes at 1080×1080 pixels; corner (0,0) and top/bottom centers (540,5) and (540,1075) measured solid white RGB 255, 255, 255, keeping 100% of the photo with white top and bottom bars.
- "Cover (crop to fill)" at 1080×1080: saved 106,567 bytes at 1080×1080 pixels; corner (0,0) measured RGB 173, 125, 163, (540,5) measured RGB 236, 130, 222, and (540,1075) measured RGB 254, 129, 246 with no white bars. From geometry (3000 divided by 4000), Cover keeps 75% of the 4:3 width and 100% of height.
- Vertical-banded 1600×1200 verification in Cover at 1080×1080: left middle pixel (5,540) read RGB 40, 200, 40 (Green) and right middle pixel (1075,540) read RGB 40, 41, 220 (Blue), confirming the outer 12.5% red strip and 12.5% yellow strip (25% of total width) were cropped off.
- "Stretch (ignore ratio)" at 1080×1080: saved 94,148 bytes at 1080×1080 pixels with no white bars, keeping 100% of the picture by squeezing 4000 width down unevenly against 3000 height.
- [Crop](https://www.freeeimageresizer.com/crop) 1:1 preset on the same 4000×3000 photo: exported 3000×3000 PNG (cropped-image.png) at 4,713,869 bytes.

## When to use Fit, Cover, Stretch, or manual Crop

Choose "Fit (scale, no crop)" whenever outer margins hold text, edges of a scanned sheet, or people standing near the border, because nothing is sliced away and white letterbox bars fill only the top and bottom gap (on a landscape 4:3 image) cleanly. Choose "Cover (crop to fill)" when full-bleed tiles matter more than outer edges and your subject sits cleanly inside the central 75% width.

Avoid "Stretch (ignore ratio)" on portraits, faces, or logos because forcing a rectangle into a square without preserving ratio distorts shapes. When an off-center subject gets clipped by centered Cover, switch to [Crop](https://www.freeeimageresizer.com/crop), keep in mind the cropper outputs PNG (often larger than JPEG, 4,713,869 bytes vs 83,461–106,567 bytes), and read our [Crop vs Resize guide](https://www.freeeimageresizer.com/blog/crop-vs-resize-which-to-use). Check your form's notice if a portal rejects white padding.

## Frequently asked questions

### Does "Fit (scale, no crop)" delete any pixels from my rectangular photo?

No. It keeps 100% of your photo's content and fills the remaining vertical or horizontal gap to 1080×1080 with white margins (RGB 255, 255, 255 by default).

### How much of a landscape photo does "Cover (crop to fill)" cut in a 1:1 square?

For a standard 4:3 landscape photo resized into a 1:1 square, centered Cover keeps 100% of the height and 75% of the width (trimming 12.5% off the left side and 12.5% off the right side).

### Why is the 1:1 Crop output 4,713,869 bytes while 1080×1080 Cover is 106,567 bytes?

Two reasons: Crop keeps the full 3000×3000 pixels instead of shrinking to 1080×1080, and Crop exports lossless compressed PNG rather than lossy JPEG.

### Are my photos sent over the internet when using Fit or Cover?

No. Resizing and cropping execute in your browser memory using Canvas without uploading images to a server.
