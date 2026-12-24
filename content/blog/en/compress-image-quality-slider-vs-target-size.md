---
title: "Compress Images: Quality Slider vs Target Size"
slug: "compress-image-quality-slider-vs-target-size"
groupId: "compress-image-quality-slider-vs-target-size"
date: "2026-12-17"
author: "ImageResizer Team"
category: "Guides"
metaTitle: "Compress Images: Quality Slider vs Target Size"
metaDescription: "Use the Quality control when you want to choose an encoding level and review the resulting size; this guide summarizes the steps."
readingTime: "4"
---


Use the Quality control when you want to choose an encoding level and review the resulting size. Use Target File Size (Optional) when you have a size limit; the tool may also reduce image dimensions to get closer.

## When this helps

This workflow is useful when a form, message attachment, or shared folder has a file-size or format rule. Read the receiving service instructions first, because a file can be valid in one place and rejected in another. Keep the source file until you have opened the downloaded result and checked the visible content. A filename extension alone does not confirm the actual format, and a size shown in rounded units is not an exact byte count. Treat the result as a new copy that still needs review.

## Steps

1. Select Image, PDF, Audio or Video.
2. Choose the source image or PDF you want to process.
3. Adjust the quality control or enter a value in Target File Size (Optional).
4. Download the result and check that it meets your use case.
5. Open the downloaded copy and check the file type and visible result before sending it.
6. Keep the source until the receiving service accepts the copy you made.

## What we measured

In our test, a synthetic 2000x1500 JPEG input was 973,278 B and output dimensions stayed 2000x1500. In our test, JPEG at quality 90, 80, 60, and 40 produced 944,252 B, 404,008 B, 202,944 B, and 116,413 B. In our test, default WebP at quality 80 produced 562,174 B, larger than JPEG at quality 80. In our test, JPEG quality 80 with targets of 475 KB, 190 KB, and 47 KB produced 505,652 B (4.0% over), 193,533 B (0.5% under), and 49,207 B (2.2% over). Each badge reported savings against the input, so a savings badge does not mean the target was reached.

## Which setting should I choose

Use the format rule first, then use the size control only if a limit applies. A target and a quality choice answer different questions: quality selects an encoding level, while a target asks the tool to approach a byte amount. Neither replaces opening the download and checking it. Rounded KB and MB labels help with a quick review, but the exact file bytes are more useful beside a strict limit. If the page reports a close result that is a little over, compare the actual bytes with the service rule before deciding what to do.

A careful workflow separates the source, the settings, and the downloaded result. First note the source name and keep it available. Then make one change at a time so it is clear which setting affected the output. Read the target unit beside the number field, especially when a page offers both KB and MB. After processing, compare the file extension, displayed size, and the downloaded file itself. If any of those disagree with the receiving form requirements, do not submit that copy yet. Return to the source and create another version with a different setting.

Before you send a file, compare the result with the receiving service’s exact instructions. Check whether it lists a maximum byte count, a required extension, or rules for page order and transparency. Do not infer acceptance from a rounded size label alone. Open the downloaded copy, inspect it at a useful size, and confirm that the content you need is present. If the file is too large or the format is different from the requested one, return to the source and create a separate copy with revised settings. Keep clear filenames for the source and output so you can tell them apart later. This review also helps prevent sending an earlier output by mistake.

## Good to know

The image compressor accepts one file. Its quality slider ranges from 5 to 100 and defaults to 80; the page format defaults to WebP, with JPEG, WebP, and PNG choices. A target searches quality first and can reduce dimensions when needed; PNG targets use dimension reduction because PNG does not use the lossy quality setting. Settings reprocess automatically. The download button is Download Compressed Image.

## FAQ

### Can I replace the original with this output?

Keep the source until you have opened the output and confirmed the result for your task.

### Will the displayed size match the exact file bytes?

The label may be rounded. Check the downloaded file itself when a strict limit applies.

### What should I check before sending the file?

Check the extension, file size, appearance, and any content or page order you need.

### Why can another image or document give a different result?

Different image content, transparency, and document pages can produce different encoded sizes.

Related guides: [related guides 1](https://www.freeeimageresizer.com/blog/how-to-resize-image-to-100-kb), [related guides 2](https://www.freeeimageresizer.com/blog/reduce-image-size-to-50-kb), [related guides 3](https://www.freeeimageresizer.com/blog/reduce-image-size-to-20-kb).
