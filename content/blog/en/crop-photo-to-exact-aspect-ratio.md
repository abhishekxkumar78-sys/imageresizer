---
title: "How to Crop a Photo to an Exact Aspect Ratio Without Distortion"
slug: "crop-photo-to-exact-aspect-ratio"
groupId: "crop-photo-to-exact-aspect-ratio"
date: "2026-12-02"
author: "ImageResizer Team"
category: "Guides"
metaTitle: "Crop a Photo to Exact Aspect Ratio Online (No Upload)"
metaDescription: "Lock 1:1, 4:3, 3:2, 16:9, 9:16, 2:3, or 3:4 ratios on our browser cropper, enter pixel numbers, and slim down big PNG crops to JPG."
readingTime: "4"
---

To trim a photograph to an exact shape without stretching faces or horizons, open [Crop Image](https://www.freeeimageresizer.com/crop), click Upload Image, select one of the presets under ASPECT RATIO (Free, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3, 3:4), drag the frame or type custom WIDTH and HEIGHT numbers, and click Download Crop. Everything runs inside your browser memory and always downloads as cropped-image.png.

Cropping removes unwanted outer edges while keeping subject proportions true, unlike squashing an image to fit a box. Because the cropper exports uncompressed-alpha PNG rather than JPG, high-resolution camera crops can weigh several megabytes until you convert or compress them afterward.

## Step-by-step ratio cropping

1. Go to [Crop Image](https://www.freeeimageresizer.com/crop) and press Upload Image.
2. Open ASPECT RATIO and choose a locked ratio from the list: Free, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3, or 3:4.
3. Fine-tune the frame by dragging handles on the preview, or type exact pixel values in WIDTH, HEIGHT, and POSITION X and Y under CROP AREA.
4. Click Download Crop to save cropped-image.png directly on your device.
5. If an upload portal restricts file weight, open our [PNG to JPG Converter](https://www.freeeimageresizer.com/png-to-jpg) to turn cropped-image.png into a lighter JPG file.

## What we measured across presets

We ran our 4000×3000 sample JPG (1,453,802 bytes) through all seven locked presets on Chrome 158, plus one custom pixel test and a PNG-to-JPG conversion. These figures come from one test with one sample photo in one browser version and can differ slightly elsewhere:

- 1:1 preset: 3000×3000 PNG, 4,713,869 bytes
- 4:3 preset: 4000×3000 PNG, 5,750,961 bytes
- 3:2 preset: 4000×2667 PNG, 5,655,915 bytes
- 16:9 preset: 4000×2250 PNG, 4,573,790 bytes
- 9:16 preset: 1688×3000 PNG, 1,688,641 bytes
- 2:3 preset: 2000×3000 PNG, 2,189,818 bytes
- 3:4 preset: 2250×3000 PNG, 2,873,832 bytes
- Free mode custom pixels (WIDTH 1200, HEIGHT 675): 1200×675 PNG, 88,654 bytes
- Converting the 16:9 crop PNG (4,573,790 bytes) on PNG to JPG: dropped to 682,629 bytes at the same 4000×2250 dimensions.

Look closely at the jump in file size when cropping a 1,453,802-byte JPG into a 4000×2250 PNG: 4,573,790 bytes is over three times the entire uncropped JPG. Switching that 16:9 PNG to JPG cut weight down to 682,629 bytes without losing a single cropped pixel in frame width or height.

## Good to know about PNG crops

ImageResizer's cropper intentionally exports PNG so your cut edges never suffer immediate double JPG compression artifacts. When submitting forms or uploading to portals with strict KB rules, always check your form's notice and either enter TARGET FILE SIZE (OPTIONAL) or convert cropped-image.png on our [PNG to JPG page](https://www.freeeimageresizer.com/png-to-jpg) first. For troubleshooting cropped portraits or strict portal dimensions, read our guide on [photo and signature size problems on online forms](https://www.freeeimageresizer.com/blog/photo-and-signature-size-problems-on-online-forms).

## Frequently asked questions

### What aspect ratio presets are built into ImageResizer?

The ASPECT RATIO selector offers Free, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3, and 3:4. Selecting Free lets you type any WIDTH and HEIGHT pixel numbers freely.

### Why did my cropped file come out much larger than the original JPG?

Crop Image always saves cropped-image.png in PNG format. In our test of a 4000×3000 JPG (1,453,802 bytes), a 16:9 PNG crop weighed 4,573,790 bytes until converting it to JPG shrank it to 682,629 bytes.

### Can I enter exact pixel width, height, and starting coordinates?

Yes. Under CROP AREA and POSITION you can type exact integers into WIDTH, HEIGHT, X, and Y, as verified when we cropped to 1200×675 (88,654 bytes).

### Does cropping upload my photo to a server?

No. Selecting ratios, adjusting coordinates, and exporting cropped-image.png happen locally in your browser without sending image data online.
