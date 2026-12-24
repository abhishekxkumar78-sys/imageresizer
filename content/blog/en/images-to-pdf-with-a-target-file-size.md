---
title: "Images to PDF with a Target File Size"
slug: "images-to-pdf-with-a-target-file-size"
groupId: "images-to-pdf-with-a-target-file-size"
date: "2026-12-17"
author: "ImageResizer Team"
category: "Guides"
metaTitle: "Images to PDF with a Target File Size"
metaDescription: "Create a PDF from images and enter a size in KB or MB when a portal or email has a file limit; this guide summarizes the steps."
readingTime: "4"
---


Create a PDF from images and enter a size in KB or MB when a portal or email has a file limit. The Image to PDF tool tries to approach that target; if it cannot reach it, it keeps the closest result it generated.

## When this helps

This workflow is useful when a form, message attachment, or shared folder has a file-size or format rule. Read the receiving service instructions first, because a file can be valid in one place and rejected in another. Keep the source file until you have opened the downloaded result and checked the visible content. A filename extension alone does not confirm the actual format, and a size shown in rounded units is not an exact byte count. Treat the result as a new copy that still needs review.

## Steps

1. Select Images or PDFs.
2. Add the images in the order you want.
3. Enter a value in Target PDF Size (Optional) and review the result.
4. Download the result and check that it meets your use case.
5. Open the downloaded copy and check the file type and visible result before sending it.
6. Keep the source until the receiving service accepts the copy you made.

## What we measured

All figures below are from our test with three different synthetic test images, each a 4000x3000 JPEG, converted to a three-page PDF named converted-images.pdf. In our test, the input total was 15,363,593 B and the no-target PDF was 15,368,044 B. In our test, an 8 MB target produced 8,422,612 B, 0.4% over and not reached; a 4 MB target produced 4,298,894 B, 2.5% over and not reached. In our test, 2 MB produced 2,060,748 B, 1.7% under and reached; 1 MB produced 1,029,749 B, 1.8% under and reached; 500 KB produced 498,021 B, 2.7% under and reached. In our test, 2000 KB produced 2,060,748 B, 0.6% over and not reached. These are synthetic test images, not typical photos.

## Which setting should I choose

Use the format rule first, then use the size control only if a limit applies. A target and a quality choice answer different questions: quality selects an encoding level, while a target asks the tool to approach a byte amount. Neither replaces opening the download and checking it. Rounded KB and MB labels help with a quick review, but the exact file bytes are more useful beside a strict limit. If the page reports a close result that is a little over, compare the actual bytes with the service rule before deciding what to do.

A careful workflow separates the source, the settings, and the downloaded result. First note the source name and keep it available. Then make one change at a time so it is clear which setting affected the output. Read the target unit beside the number field, especially when a page offers both KB and MB. After processing, compare the file extension, displayed size, and the downloaded file itself. If any of those disagree with the receiving form requirements, do not submit that copy yet. Return to the source and create another version with a different setting.

Before you send a file, compare the result with the receiving service’s exact instructions. Check whether it lists a maximum byte count, a required extension, or rules for page order and transparency. Do not infer acceptance from a rounded size label alone. Open the downloaded copy, inspect it at a useful size, and confirm that the content you need is present. If the file is too large or the format is different from the requested one, return to the source and create a separate copy with revised settings. Keep clear filenames for the source and output so you can tell them apart later. This review also helps prevent sending an earlier output by mistake.

## Good to know

The code embeds original image bytes when no target is set. A target makes it re-encode images as JPEG and search for a candidate near the requested size. If the target is missed, the closest candidate is returned. The page uses A4 and offers Auto, Portrait, or Landscape orientation plus No Margin or Small Margin. Page order can be changed, and the download name is converted-images.pdf. The English page accepts PDFs as well as images; the other six language pages accept images only.

## FAQ

### Can I replace the original with this output?

Keep the source until you have opened the output and confirmed the result for your task.

### Will the displayed size match the exact file bytes?

The label may be rounded. Check the downloaded file itself when a strict limit applies.

### What should I check before sending the file?

Check the extension, file size, appearance, and any content or page order you need.

### Why can another image or document give a different result?

Different image content, transparency, and document pages can produce different encoded sizes.

Related guides: [related guides 1](https://www.freeeimageresizer.com/blog/combine-jpg-into-one-pdf), [related guides 2](https://www.freeeimageresizer.com/blog/save-one-pdf-page-as-jpg-or-png), [related guides 3](https://www.freeeimageresizer.com/blog/reduce-image-size-to-50-kb).
