---
title: "How to Convert Audio to MP3 or WAV Online"
slug: "convert-audio-to-mp3-or-wav"
groupId: "convert-audio-to-mp3-or-wav"
date: "2026-12-29"
author: "ImageResizer Team"
category: "Guides"
metaTitle: "Convert Audio to MP3 or WAV in Your Browser"
metaDescription: "Convert WAV, OGG, M4A or FLAC audio to MP3 or WAV in your browser. See exact file sizes from 32 to 320 kbps and how the target size option picks a bitrate."
readingTime: "4"
---

You may have a recording in WAV, M4A, OGG or FLAC and need an MP3 that is easy to share. Or you may need the opposite, an uncompressed WAV for an editor or a form. The converter on ImageResizer does both inside your browser, without uploading the file. This guide uses measured file sizes so you can choose the right setting before you convert.

## How to convert audio

1. Open [the Converter page](https://www.freeeimageresizer.com/convert).
2. Click "Select Image, Audio or Video" or drag the audio file onto the page. The listed audio formats are MP3, WAV, OGG, M4A and FLAC. Audio support depends on your browser; if a file does not load, try MP3 or WAV. Files can be up to 50 MB and 10 minutes long.
3. In the format list choose "MP3 (.mp3)" or "WAV (.wav)".
4. For MP3, pick a bitrate from "320 kbps" down to "32 kbps". There are 13 steps: 320, 256, 192, 160, 128, 112, 96, 80, 64, 56, 48, 40 and 32. Or set a target file size instead.
5. Convert, then click "Download Converted Audio".

## Bitrate decides the size

The test file was a synthetic 2-minute stereo WAV at 44.1 kHz and 16 bits, made from generated chords and a little noise, not a real song. It is 20.19 MB (21,168,044 bytes). MB in this guide means 1,048,576 bytes. The MP3 results:
- 320 kbps: 4.58 MB (4,801,306 bytes), 22.7% of the WAV
- 192 kbps: 2.75 MB (2,880,783 bytes), 13.6%
- 128 kbps: 1.83 MB (1,920,522 bytes), 9.1%
- 96 kbps: 1.37 MB (1,440,720 bytes), 6.8%
- 64 kbps: 0.92 MB (960,576 bytes), 4.5%
- 32 kbps: 0.46 MB (480,384 bytes), 2.3%

The page makes MP3 files at a fixed bitrate, so the size depends on the length of the audio, not on how complicated the sound is. A simple estimate: bitrate in kbps times seconds, divided by 8, gives kilobytes of 1,000 bytes. For 128 kbps and 120 seconds that is 128 x 120 / 8 = 1,920 kB, and the real file was 1,920,522 bytes, only 522 bytes more. All six results above were within 1,306 bytes of this estimate. One minute takes about 240 kB at 32 kbps, 480 kB at 64 kbps, 960 kB at 128 kbps and 2,400 kB at 320 kbps.

## When to choose WAV

WAV is uncompressed, so the output is as big as the audio is long. Our 2-minute test came out at exactly 21,168,044 bytes, which is a 44-byte header plus 120 seconds x 44,100 samples x 4 bytes. Worked out from the same formula, 10 minutes of this format would be 105,845,804 bytes, about 101 MB, which is above the 50 MB limit, so a WAV that long cannot be loaded. Choose WAV when an editor or a form asks for it. Converting an MP3 to WAV makes a bigger file but does not bring back quality the MP3 already lost.

For WAV the page does not allow a target size and says: "Target size cannot be set for WAV because WAV uses uncompressed, fixed-size PCM audio."

## Target size for MP3

Enter a target and the page picks the highest standard bitrate whose file fits. We tried two targets:
- 1,407 KB (1,440,768 bytes), which is just above the 96 kbps size. The page picked 96 kbps, made 1,440,720 bytes and showed "Achieved size: 1.37 MB (96 kbps)".
- 234 KB, below what 32 kbps can reach. The page used 32 kbps anyway and showed "Target size is below minimum audio bitrate. Using 32 kbps as the closest possible result (estimated size: 469.13 KB)." The real file was 480,384 bytes.

So the smallest MP3 this page can make is about 240 kB per minute. For a long recording and a tight limit, cut the recording shorter in an audio editor first.

## Which bitrate should you pick?

These are common rules of thumb, not measurements: speech such as lectures and voice notes is often fine at 64 to 96 kbps, and music is commonly kept at 128 to 192 kbps. Convert a short sample first and listen to it before you convert the whole file. If your source is already an MP3, converting it again to a lower bitrate lowers the quality once more, so keep the original. If you only want an existing audio file smaller, read [how to make an audio file smaller](https://www.freeeimageresizer.com/blog/compress-audio-file-smaller).
