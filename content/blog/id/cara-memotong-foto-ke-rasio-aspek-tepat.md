---
title: "Cara Memotong Foto ke Rasio Aspek Tepat Tanpa Distorsi"
slug: "cara-memotong-foto-ke-rasio-aspek-tepat"
groupId: "crop-photo-to-exact-aspect-ratio"
date: "2026-12-02"
author: "Tim ImageResizer"
category: "Panduan"
metaTitle: "Potong Foto ke Rasio Aspek Tepat Online (Tanpa Unggah)"
metaDescription: "Kunci rasio 1:1, 4:3, 3:2, 16:9, 9:16, 2:3, atau 3:4 langsung di browser, isi piksel tepat, lalu kecilkan hasil PNG ke JPG."
readingTime: "4"
---

Untuk memotong foto ke proporsi tertentu tanpa membuat wajah tampak gepeng, buka [Pangkas Gambar](https://www.freeeimageresizer.com/id/crop), klik Unggah gambar, pilih salah satu preset di RASIO ASPEK (Bebas, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3, atau 3:4), atur LEBAR dan TINGGI, lalu klik Unduh hasil pangkas. Semuanya berjalan lokal di browser dan selalu menghasilkan file cropped-image.png.

Memotong membuang bagian tepi saja sehingga proporsi objek tetap alami. Karena alat pangkas menyimpan dalam format PNG, potongan foto kamera beresolusi tinggi bisa berukuran besar sebelum Anda ubah ke JPG.

## Langkah memotong dengan rasio terkunci

1. Buka [Pangkas Gambar](https://www.freeeimageresizer.com/id/crop) dan klik Unggah gambar.
2. Pada RASIO ASPEK pilih Bebas, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3, atau 3:4.
3. Geser pegangan bingkai pada pratinjau, atau ketik angka tepat pada LEBAR, TINGGI, serta POSISI X dan Y di AREA PANGKAS.
4. Klik Unduh hasil pangkas untuk menyimpan cropped-image.png ke perangkat Anda.
5. Jika butuh ukuran ringkas, ubah file PNG tadi melalui [Konverter PNG ke JPG](https://www.freeeimageresizer.com/id/png-to-jpg).

## Hasil pengukuran setiap rasio

Kami menguji foto sampel JPG 4000×3000 (1.453.802 byte) di Chromium 158 pada seluruh rasio terkunci, satu ukuran piksel kustom, dan konversi ke JPG. Angka ini berasal dari satu uji dengan satu gambar sampel di satu versi browser dan bisa sedikit berbeda di tempat lain:

- Preset 1:1: PNG 3000×3000, 4.713.869 byte
- Preset 4:3: PNG 4000×3000, 5.750.961 byte
- Preset 3:2: PNG 4000×2667, 5.655.915 byte
- Preset 16:9: PNG 4000×2250, 4.573.790 byte
- Preset 9:16: PNG 1688×3000, 1.688.641 byte
- Preset 2:3: PNG 2000×3000, 2.189.818 byte
- Preset 3:4: PNG 2250×3000, 2.873.832 byte
- Mode Bebas ukuran kustom (LEBAR 1200, TINGGI 675): PNG 1200×675, 88.654 byte
- Mengubah PNG 16:9 (4.573.790 byte) lewat PNG ke JPG: turun ke 682.629 byte tetap pada dimensi 4000×2250.

Perhatikan lonjakan ukurannya: foto JPG 1.453.802 byte menjadi 4.573.790 byte sebagai potongan 16:9 PNG, lalu turun ke 682.629 byte saat diubah menjadi JPG pada dimensi 4000×2250 yang sama (kompresi JPG bersifat lossy sehingga nilai piksel dapat sedikit berubah).

## Catatan penting soal keluaran PNG

Alat pangkas menyimpan file PNG, sehingga tahap pemangkasan ini sendiri tidak menambahkan kompresi JPG. Jika ada batas berat file pada pendaftaran online, periksa pemberitahuan formulir Anda lalu ubah cropped-image.png lewat [PNG ke JPG](https://www.freeeimageresizer.com/id/png-to-jpg). Baca juga panduan kami tentang [masalah ukuran foto dan tanda tangan di formulir online](https://www.freeeimageresizer.com/id/blog/masalah-ukuran-foto-dan-tanda-tangan-di-formulir-online).

## Pertanyaan yang sering diajukan

### Preset rasio aspek apa saja yang tersedia?

Pilihan RASIO ASPEK berisi Bebas, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3, dan 3:4. Mode Bebas memungkinkan Anda mengisi LEBAR dan TINGGI bebas.

### Mengapa hasil potongan PNG lebih besar daripada file JPG awal?

Alat ini selalu menyimpan file berformat PNG bernama cropped-image.png. Dalam uji foto 4000×3000, hasil 16:9 berkapasitas 4.573.790 byte sebagai PNG lalu turun ke 682.629 byte setelah dikonversi ke JPG.

### Bisakah saya mengetik ukuran piksel dan titik awal secara tepat?

Ya. Anda dapat mengisi angka bulat di LEBAR, TINGGI, X, dan Y; uji potongan 1200×675 menghasilkan PNG 88.654 byte.

### Apakah foto saya dikirim ke server saat dipotong?

Tidak. Pengaturan rasio, koordinat, dan ekspor cropped-image.png berjalan lokal di dalam browser Anda.
