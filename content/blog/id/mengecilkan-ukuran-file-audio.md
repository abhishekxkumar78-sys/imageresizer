---
title: "Cara Mengecilkan Ukuran File Audio (MP3 dan WAV)"
slug: "mengecilkan-ukuran-file-audio"
groupId: "compress-audio-file-smaller"
date: "2026-12-29"
author: "Tim ImageResizer"
category: "Panduan"
metaTitle: "Kecilkan Ukuran File Audio Online (MP3 dan WAV)"
metaDescription: "Kecilkan WAV atau MP3 di browser dengan memilih bitrate. Ukuran terukur dari 32 hingga 192 kbps, efek mono, dan mengapa MP3 128 kbps bisa membesar."
readingTime: "3"
---

Rekaman audio yang terlalu besar untuk pesan atau formulir dapat dibuat jauh lebih kecil dengan menurunkan bitrate-nya. Halaman Kompres di ImageResizer melakukannya di browser Anda sehingga file tidak diunggah. Panduan ini menampilkan hasil terukur agar Anda bisa memilih bitrate dengan yakin dan menjelaskan dua hal yang mengejutkan: mono tidak mengecilkan file, dan mengompres MP3 bisa membuatnya lebih besar.

## Cara mengecilkan file audio

1. Buka [halaman Kompres](https://www.freeeimageresizer.com/id/compress).
2. Klik "Pilih gambar, audio, atau video" atau tarik file audio ke halaman. MP3, WAV, OGG, M4A, dan FLAC tercantum, hingga 50 MB dan 10 menit. Apakah file bisa dibuka bergantung pada browser Anda.
3. Pilih "Bitrate audio" dari 192 kbps hingga 32 kbps. Default-nya adalah 96 kbps. Atau atur ukuran file target.
4. Centang "Campur ke mono" hanya jika Anda menginginkan file satu saluran.
5. Klik "Unduh audio yang dikompres". Hasilnya selalu MP3, bernama seperti myrecording-compressed.mp3, dan lencana menampilkan perubahannya, misalnya "93% Saved".

Untuk mengubah WAV ke format lain tanpa tujuan utama mengecilkannya, gunakan konverter yang dijelaskan di [cara mengonversi audio ke MP3 atau WAV](https://www.freeeimageresizer.com/id/blog/cara-mengonversi-audio-ke-mp3-atau-wav).

## Hasil terukur dari WAV

File uji adalah WAV stereo sintetis 2 menit, 20,19 MB (21.168.044 bytes), dibuat dari akord buatan dan derau, bukan rekaman asli. Dalam panduan ini MB berarti 1.048.576 bytes.
- 192 kbps: 2,75 MB (2.880.783 bytes), "86% Saved"
- 128 kbps: 1,83 MB (1.920.522 bytes), "91% Saved"
- 96 kbps: 1,37 MB (1.440.720 bytes), "93% Saved"
- 64 kbps: 0,92 MB (960.576 bytes), "95% Saved"
- 32 kbps: 0,46 MB (480.384 bytes), "98% Saved"

Setiap percobaan memakan waktu sekitar 7 hingga 18 detik pada komputer uji kami. Waktu Anda akan berbeda.

MP3 yang dibuat di sini punya bitrate tetap, jadi satu menit memakai sekitar 240 kB pada 32 kbps, 480 kB pada 64 kbps, 720 kB pada 96 kbps, 960 kB pada 128 kbps, dan 1.440 kB pada 192 kbps (kilobyte sebesar 1.000 bytes). Ini memudahkan Anda merencanakan. Untuk batas 1.000 kB, rekaman dapat berdurasi sekitar 4 menit pada 32 kbps, 2 menit pada 64 kbps, atau sedikit di atas 1 menit pada 96 kbps.

## Mono tidak mengecilkan ukuran file

Pada 64 kbps, file stereo berukuran 960.576 bytes dan file dengan "Campur ke mono" tercentang berukuran 960.261 bytes, selisih hanya 315 bytes. MP3 pada bitrate tetap mengambil ruang yang sama baik satu maupun dua saluran. Untuk mengecilkan file, turunkan bitrate. Gunakan mono hanya jika Anda ingin satu saluran dan jangan mengandalkannya untuk ukuran.

## MP3 bisa membesar

Kami mengompres MP3 128 kbps (1,83 MB, 1.920.984 bytes) dengan dua cara. Pada 192 kbps hasilnya 2,75 MB dan lencana menampilkan "50% Larger". Pada 96 kbps hasilnya 1,37 MB dan lencana menampilkan "25% Saved". Aturannya sederhana: pilih bitrate lebih rendah dari yang sudah dimiliki file, jika tidak file akan membesar. Banyak komputer menampilkan bitrate di properti file. Setiap pengodean ulang juga mengurangi sedikit kualitas, jadi simpan file asli.

## Ukuran target

Masukkan target dan halaman memilih bitrate tertinggi yang muat. Dengan target 1.000 KB (1.024.000 bytes), halaman memilih 64 kbps, membuat 960.576 bytes, dan menampilkan "Ukuran tercapai: 938.06 KB (64 kbps)". Langkah berikutnya ke atas, 80 kbps, akan menjadi sekitar 1.200.000 bytes untuk file 2 menit ini, melebihi target. Jika target lebih kecil dari file 32 kbps, halaman memakai 32 kbps dan memberi tahu bahwa target tidak tercapai.

## Sebelum mengirimnya

Dengarkan hasilnya terlebih dahulu, terutama pada 64 kbps ke bawah, dan periksa batas ukuran terbaru dari layanan tujuan karena batas bisa berubah.
