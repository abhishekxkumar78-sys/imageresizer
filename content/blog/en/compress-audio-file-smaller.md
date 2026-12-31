---
title: "How to Make an Audio File Smaller (MP3 and WAV)"
slug: "compress-audio-file-smaller"
groupId: "compress-audio-file-smaller"
date: "2026-12-29"
author: "ImageResizer Team"
category: "Guides"
metaTitle: "Make an Audio File Smaller Online, MP3 and WAV"
metaDescription: "Shrink a WAV or MP3 in your browser by choosing a bitrate. Measured sizes from 32 to 192 kbps, what mono does and why a 128 kbps MP3 can grow."
readingTime: "4"
---

An audio recording that is too big for a message or a form can be made much smaller by lowering its bitrate. The Compress page on ImageResizer does this in your browser, so the file is not uploaded. This guide shows measured results so you can pick a bitrate with confidence, and it explains two things that surprise people: mono does not shrink the file, and compressing an MP3 can make it bigger.

## How to make an audio file smaller

1. Open [the Compress page](https://www.freeeimageresizer.com/compress).
2. Click "Select Image, PDF, Audio or Video" or drag the audio file onto the page. MP3, WAV, OGG, M4A and FLAC are listed, up to 50 MB and 10 minutes. Whether a file opens depends on your browser.
3. Choose "Audio Bitrate" from 192 kbps down to 32 kbps. The default is 96 kbps. Or set a target file size.
4. Tick "Mix down to mono" only if you want a one-channel file.
5. Click "Download Compressed Audio". The result is always an MP3, named like myrecording-compressed.mp3, and a badge shows the change, for example "93% Saved".

To change a WAV into another format without shrinking it as the goal, use the converter instead, described in [how to convert audio to MP3 or WAV](https://www.freeeimageresizer.com/blog/convert-audio-to-mp3-or-wav).

## Measured results from a WAV

The test file was a synthetic 2-minute stereo WAV, 20.19 MB (21,168,044 bytes), made from generated chords and noise, not a real recording. MB in this guide means 1,048,576 bytes.
- 192 kbps: 2.75 MB (2,880,783 bytes), "86% Saved"
- 128 kbps: 1.83 MB (1,920,522 bytes), "91% Saved"
- 96 kbps: 1.37 MB (1,440,720 bytes), "93% Saved"
- 64 kbps: 0.92 MB (960,576 bytes), "95% Saved"
- 32 kbps: 0.46 MB (480,384 bytes), "98% Saved"

Each run took between about 7 and 18 seconds on our test computer. Yours will differ.

An MP3 made here has a fixed bitrate, so one minute takes about 240 kB at 32 kbps, 480 kB at 64 kbps, 720 kB at 96 kbps, 960 kB at 128 kbps and 1,440 kB at 192 kbps (kilobytes of 1,000 bytes). That lets you plan ahead. For a limit of 1,000 kB, a recording can be about 4 minutes at 32 kbps, 2 minutes at 64 kbps or a little over 1 minute at 96 kbps.

## Mono does not make the file smaller

At 64 kbps, the stereo file was 960,576 bytes and the file with "Mix down to mono" ticked was 960,261 bytes, a difference of only 315 bytes. An MP3 at a fixed bitrate takes the same space whether it has one channel or two. To make the file smaller, lower the bitrate. Use mono only if you want a single channel, and do not count on it for size.

## An MP3 can grow

We compressed a 128 kbps MP3 (1.83 MB, 1,920,984 bytes) two ways. At 192 kbps the result was 2.75 MB and the badge said "50% Larger". At 96 kbps it was 1.37 MB and the badge said "25% Saved". The rule is simple: choose a bitrate lower than the one the file already has, or the file grows. Many computers show a file's bit rate in its properties. Every re-encode also costs some quality, so keep the original.

## Target size

Enter a target and the page picks the highest bitrate whose file fits. With a target of 1,000 KB (1,024,000 bytes) it picked 64 kbps, made 960,576 bytes and showed "Achieved size: 938.06 KB (64 kbps)". The next step up, 80 kbps, would be about 1,200,000 bytes for this 2-minute file, which is over the target. If the target is smaller than a 32 kbps file, the page uses 32 kbps and tells you it could not reach the target.

## Before you send it

Listen to the result first, especially at 64 kbps and below, and check the current size limit of the service you are sending to, because limits change.
