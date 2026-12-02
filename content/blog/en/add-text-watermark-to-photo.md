---
title: "How to Add a Text Watermark to Your Own Photo in a Browser"
slug: "add-text-watermark-to-photo"
groupId: "add-text-watermark-to-photo"
date: "2026-12-02"
author: "ImageResizer Team"
category: "Guides"
metaTitle: "Add Text Watermark to Photo Online (No Server Upload)"
metaDescription: "Stamp your own photos with text locally in your browser. Tested opacity, 5 positions, pixel changes, and PNG to JPG file size results."
readingTime: "4"
---

To stamp your own photograph with text credit before sharing drafts or portfolio previews online, open [Watermark](https://www.freeeimageresizer.com/watermark), click the file selection button to load one photo, adjust Watermark Text, Position, Font Size, Opacity, and Text Color under Watermark Customization, and click Download Watermarked Image. Everything draws locally on HTML5 Canvas and saves a single PNG image named after your photo without uploading anything.

Watermarking your own photography helps show authorship when sending proofs to clients or posting samples in public galleries. ImageResizer keeps the controls focused on quick single-image text stamps so you can adjust placement and transparency without installing desktop editors.

## How to apply a text watermark step by step

1. Open [Watermark](https://www.freeeimageresizer.com/watermark) and click the upload button to choose one photo from your computer or phone.
2. In Watermark Customization, edit Watermark Text from the default string to your name, brand, or copyright line.
3. Choose one of the 5 placement presets under Position: Center, Bottom Right, Bottom Left, Top Right, or Top Left.
4. Set Font Size between 16 and 120, move Opacity, and pick White, Black, or Custom under Text Color.
5. Inspect the live canvas preview, click Download Watermarked Image, and convert via [PNG to JPG](https://www.freeeimageresizer.com/png-to-jpg) if you need a compact photo file afterward.

## What we measured on our sample photo

We tested our 4000×3000 sample JPG (1,453,802 bytes) in Chromium 158 using the default Watermark Text ("© Watermark"), Font Size 48, White text, and Center or corner positions. These measurements come from one test with one sample photo in one browser version and can differ slightly elsewhere:

- Default settings (text, font size 48, opacity 70, position Center, color White): saved a 4000×3000 PNG file (in4-watermarked.png) of 5,761,179 bytes.
- Changing Opacity at Center: setting 20 saved 5,756,289 bytes, default 70 saved 5,761,179 bytes, and setting 100 saved 5,759,572 bytes.
- All 5 Position presets at opacity 70: Center weighed 5,761,179 bytes, Bottom Right 5,773,944 bytes, Bottom Left 5,773,939 bytes, Top Right 5,773,790 bytes, and Top Left 5,773,188 bytes.
- Pixel visibility check on default Center output: comparing a 1000×400 box in the middle of the image against the clean original showed 5,948 changed pixels, while a 400×400 top-left area showed 0 changed pixels.
- Converting the 5,761,179-byte watermarked PNG on [PNG to JPG](https://www.freeeimageresizer.com/png-to-jpg): reduced file weight to 842,942 bytes at the same 4000×3000 resolution.

Look at the size shift between raw PNG and JPG: our watermarked PNG weighed 5,761,179 bytes, over three times the starting 1,453,802-byte photo, while passing it through our PNG to JPG workflow dropped it to 842,942 bytes. You can read more about shrinking PNGs in our [PNG to JPG conversion guide](https://www.freeeimageresizer.com/blog/convert-png-to-jpg).

## Good to know about tool limits

This watermark page works with one image at a time rather than batch processing multiple pictures together, and supports typed text watermarks only rather than uploading a separate logo image. Always watermark your own original photographs, and check your form's notice if a site enforces a strict byte cap on uploaded proofs.

Because the browser downloads the result as a PNG file, converting to JPG afterwards saves storage and keeps email attachments small at the same 4000×3000 dimensions (JPG compression is lossy, so thin edges can soften slightly).

## Frequently asked questions

### Can I upload a logo image instead of typing text?

No. ImageResizer's watermark tool adds text watermarks only, using Watermark Text, Font Size, Opacity, Position, and Text Color (White, Black, or Custom).

### Can I watermark several photos in one upload?

No, only a single image file can be uploaded and processed at one time on the watermark page.

### Why did the downloaded watermarked photo become a huge PNG?

The browser exports the watermarked canvas as a PNG file (5,761,179 bytes in our 4000×3000 test). Converting that PNG on PNG to JPG brought file weight down to 842,942 bytes.

### Are my photos sent to an external server while adding a watermark?

No. Drawing the text stamp onto Canvas and saving the file happen inside your own browser without uploading pictures online.
