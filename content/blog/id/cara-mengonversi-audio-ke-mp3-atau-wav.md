---
title: "Cara Mengonversi Audio ke MP3 atau WAV Online"
slug: "cara-mengonversi-audio-ke-mp3-atau-wav"
groupId: "convert-audio-to-mp3-or-wav"
date: "2026-12-29"
author: "Tim ImageResizer"
category: "Panduan"
metaTitle: "Konversi Audio ke MP3 atau WAV di Browser Anda"
metaDescription: "Konversi audio WAV, OGG, M4A, atau FLAC ke MP3 atau WAV di browser. Lihat ukuran tepat dari 32 hingga 320 kbps dan cara ukuran target memilih bitrate."
readingTime: "4"
---

Anda mungkin punya rekaman WAV, M4A, OGG, atau FLAC dan membutuhkan MP3 yang mudah dibagikan. Atau kebalikannya, WAV tanpa kompresi untuk editor atau formulir. Konverter di ImageResizer melakukan keduanya di dalam browser, tanpa mengunggah file. Panduan ini memakai ukuran file terukur agar Anda dapat memilih pengaturan yang tepat sebelum mengonversi.

## Cara mengonversi audio

1. Buka [halaman Konverter](https://www.freeeimageresizer.com/id/convert).
2. Klik "Pilih gambar, audio, atau video" atau tarik file audio ke halaman. Format audio yang tercantum adalah MP3, WAV, OGG, M4A, dan FLAC. Dukungan audio bergantung pada browser Anda; jika file tidak dimuat, coba MP3 atau WAV. File dapat berukuran hingga 50 MB dan berdurasi 10 menit.
3. Di daftar format pilih "MP3 (.mp3)" atau "WAV (.wav)".
4. Untuk MP3, pilih bitrate dari "320 kbps" hingga "32 kbps". Ada 13 langkah: 320, 256, 192, 160, 128, 112, 96, 80, 64, 56, 48, 40, dan 32. Atau atur ukuran file target.
5. Konversi, lalu klik "Unduh audio yang dikonversi".

## Bitrate menentukan ukuran

File uji adalah WAV stereo sintetis 2 menit pada 44,1 kHz dan 16 bit, dibuat dari akord buatan dan sedikit derau, bukan lagu asli. Ukurannya 20,19 MB (21.168.044 bytes). Dalam panduan ini MB berarti 1.048.576 bytes. Hasil MP3:
- 320 kbps: 4,58 MB (4.801.306 bytes), 22,7% dari WAV
- 192 kbps: 2,75 MB (2.880.783 bytes), 13,6%
- 128 kbps: 1,83 MB (1.920.522 bytes), 9,1%
- 96 kbps: 1,37 MB (1.440.720 bytes), 6,8%
- 64 kbps: 0,92 MB (960.576 bytes), 4,5%
- 32 kbps: 0,46 MB (480.384 bytes), 2,3%

Halaman membuat file MP3 pada bitrate tetap, jadi ukuran bergantung pada durasi audio, bukan seberapa rumit suaranya. Perkiraan sederhana: bitrate dalam kbps dikali detik, dibagi 8, menghasilkan kilobyte sebesar 1.000 bytes. Untuk 128 kbps dan 120 detik itu adalah 128 x 120 / 8 = 1.920 kB, dan file aslinya 1.920.522 bytes, hanya 522 bytes lebih banyak. Keenam hasil di atas semuanya berada dalam selisih 1.306 bytes dari perkiraan ini. Satu menit membutuhkan sekitar 240 kB pada 32 kbps, 480 kB pada 64 kbps, 960 kB pada 128 kbps, dan 2.400 kB pada 320 kbps.

## Kapan memilih WAV

WAV tidak terkompresi, jadi ukurannya mengikuti durasi audio. Uji 2 menit kami menghasilkan tepat 21.168.044 bytes, yaitu header 44 byte ditambah 120 detik x 44.100 sampel x 4 byte. Dengan rumus yang sama, 10 menit format ini akan menjadi 105.845.804 bytes, sekitar 101 MB, di atas batas 50 MB, sehingga WAV sepanjang itu tidak dapat dimuat. Pilih WAV saat editor atau formulir memintanya. Mengonversi MP3 ke WAV membuat file lebih besar tetapi tidak mengembalikan kualitas MP3 yang sudah hilang.

Untuk WAV halaman tidak mengizinkan ukuran target dan mengatakan: "Ukuran file target tidak dapat diatur untuk WAV karena WAV menggunakan audio PCM ukuran tetap tanpa kompresi."

## Ukuran target untuk MP3

Masukkan target dan halaman memilih bitrate standar tertinggi yang muat. Kami mencoba dua target:
- 1.407 KB (1.440.768 bytes), tepat di atas ukuran 96 kbps. Halaman memilih 96 kbps, membuat 1.440.720 bytes, dan menampilkan "Ukuran tercapai: 1.37 MB (96 kbps)".
- 234 KB, di bawah batas yang dapat dicapai 32 kbps. Halaman tetap memakai 32 kbps dan menampilkan "Ukuran target berada di bawah bitrate audio minimum. Menggunakan 32 kbps sebagai hasil terdekat yang mungkin (perkiraan ukuran: 469.13 KB)." File aslinya 480.384 bytes.

Jadi MP3 terkecil yang bisa dibuat halaman ini sekitar 240 kB per menit. Untuk rekaman panjang dengan batas ketat, potong dulu rekaman di editor audio.

## Bitrate mana yang sebaiknya dipilih?

Ini adalah panduan umum, bukan hasil pengukuran: suara seperti kuliah dan catatan suara sering sudah cukup pada 64 hingga 96 kbps, dan musik biasanya dijaga pada 128 hingga 192 kbps. Konversi potongan pendek dulu dan dengarkan sebelum mengonversi seluruh file. Jika sumber Anda sudah MP3, mengonversinya lagi ke bitrate lebih rendah menurunkan kualitas sekali lagi, jadi simpan file asli. Jika Anda hanya ingin mengecilkan file audio yang ada, baca [cara mengecilkan ukuran file audio](https://www.freeeimageresizer.com/id/blog/mengecilkan-ukuran-file-audio).
