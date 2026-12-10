---
title: "How to Brighten a Dark Photo Online: Brightness vs Exposure vs Gamma"
slug: "how-to-brighten-a-dark-photo-online"
groupId: "how-to-brighten-a-dark-photo-online"
date: "2026-12-10"
author: "ImageResizer Team"
category: "Guides"
metaTitle: "Brighten a Dark Photo Online: Brightness vs Exposure vs Gamma"
metaDescription: "Compare Brightness, Exposure, and Gamma on underexposed photos in your browser using measured luminance, shadow black-point, and highlight clipping."
readingTime: "5"
---

When an indoor snapshot or backlit portrait turns out too dark, pushing the wrong slider washes deep shadows into flat grey or blows out bright windows into solid white. Open ImageResizer's [Edit tool](https://www.freeeimageresizer.com/edit), load your dark picture, test "Gamma" around 1.5 to 2.0 (or pair gentle "Exposure" +0.5 with "Gamma" 1.4), and save as JPG, PNG, or WebP right inside your browser with nothing uploaded to a server.

While "Brightness", "Exposure", and "Gamma" all make a picture lighter, their math treats shadows and highlights very differently. Seeing the numbers on a darkened photo explains why one slider preserves crisp blacks and sky detail while another turns shadows milky.

## Steps to brighten a dark image on the Edit page

1. Open [Edit](https://www.freeeimageresizer.com/edit) and click "Select Image" (or drag your dark picture into the preview area).
2. Leave "Brightness" near 0 when you want dark tones lifted without turning true blacks grey. Move "Gamma" above 1.00 (try 1.5 or 2.0) to raise midtones and shadows first.
3. If the entire photo was underexposed evenly, raise "Exposure" gently (for example +0.5) before pushing "Gamma" slightly instead of maxing one slider alone.
4. Click and hold "Hold to compare" to check your edit against the original dark frame, or click "Reset" to start fresh.
5. Pick "JPG", "PNG", or "WebP" under "Output Format" and click "Download" to save the brightened file.

## What we measured on a darkened 4000×3000 photo

We created a darkened copy of the test photo (the 4000×3000 sample scaled with brightness multiplier 0.35 and saved as JPG quality 95, weighing 838,056 bytes), uploaded it to [Edit](https://www.freeeimageresizer.com/edit), and saved each adjustment as PNG so compression did not distort pixel stats. These numbers come from one test in one browser (Chromium) and can differ slightly with other files and browsers:

- Baseline (darkened copy of the test photo): mean luminance 37.82, 0% clipped pixels at value 255, and 58.308% pure shadow pixels at value 0.
- "Brightness" +30: PNG 634,663 bytes, mean luminance 67.8, 0% at 255, 0% at 0.
- "Brightness" +60: PNG 634,616 bytes, mean luminance 97.8, 0% at 255, 0% at 0.
- "Exposure" +0.5: PNG 786,124 bytes, mean luminance 53.61, 0% at 255, 46.901% at 0.
- "Exposure" +1.0: PNG 907,504 bytes, mean luminance 75.68, 0.64% clipped at 255, 45.696% at 0.
- "Gamma" 1.5: PNG 842,144 bytes, mean luminance 58.87, 0% at 255, 46.049% at 0.
- "Gamma" 2.0: PNG 1,029,807 bytes, mean luminance 74.71, 0% at 255, 42.325% at 0.
- Combined ("Exposure" +0.5 and "Gamma" 1.4): PNG 908,619 bytes, mean luminance 70.52, 0% at 255, 46.242% at 0.

Strict takeaway from the measurements: "Gamma" keeps shadows lifted with less highlight clipping and without turning black backgrounds grey. At "Gamma" 2.0, mean luminance reached 74.71 (virtually matching "Exposure" +1.0 at 75.68) with 0% clipped 255 pixels instead of 0.64% clipping, while still preserving 42.325% black-anchor pixels. By contrast, "Brightness" +30 dropped zero-value pixels straight from 58.308% down to 0%, lifting deep blacks into uniform grey.

## When to use Gamma, Exposure, or Brightness

Reach for "Gamma" first when shadows look muddy on an indoor portrait or document photo while lights or windows are already bright. Because gamma curves bend midtones upward while pinning both 0 and 255, dark regions open up without blowing bright highlights.

Use mild "Exposure" (+0.5 EV, which left 0% at 255 in our test) when the whole frame is dim and nothing is near white yet. Combine "Exposure" +0.5 with "Gamma" 1.4 when you want a bright lift (70.52 mean luminance) that still avoids highlight clipping. Leave "Brightness" for small +/-10 tweaks only, and remember JPG exports are lossy and strip EXIF metadata. For advice on shrinking output bytes without blurry scaling, see our guide on [resizing images cleanly](https://www.freeeimageresizer.com/blog/resize-image-without-losing-quality), and check your form's notice if uploading ID photos.

## Frequently asked questions

### Which slider brightens shadows without clipping white highlights?

"Gamma" kept shadows lifted with 0% clipped 255 pixels in our test: "Gamma" 2.0 brought mean luminance up from 37.82 to 74.71 with 0% clipping, whereas "Exposure" +1.0 hit 75.68 mean luminance with 0.64% clipped pixels.

### Why did "Brightness" +30 make deep blacks drop from 58.308% to 0%?

"Brightness" adds an equal value across the whole range, shifting pure 0 black pixels up to grey value 30. That removes true blacks and can make a dark photo look hazy.

### Can I compare my brightened photo with the original before downloading?

Yes. Press and hold "Hold to compare" below the preview canvas to view the unedited image, then release to return to your adjusted preview.

### Are my dark photos uploaded anywhere while adjusting sliders?

No. Preview rendering and final full-resolution export run locally inside your browser, and downloaded files strip original EXIF metadata.
