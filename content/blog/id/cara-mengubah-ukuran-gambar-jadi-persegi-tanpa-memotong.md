---
title: "Cara Mengubah Ukuran Gambar Jadi Persegi Tanpa Memotong: Fit, Cover, Stretch"
slug: "cara-mengubah-ukuran-gambar-jadi-persegi-tanpa-memotong"
groupId: "resize-image-to-square-without-cropping"
date: "2026-12-10"
author: "Tim ImageResizer"
category: "Panduan"
metaTitle: "Ubah Gambar Jadi Persegi Tanpa Memotong (Fit vs Cover)"
metaDescription: "Ubah foto 4:3 ke 1080×1080 tanpa membuang tepi gambar. Bandingkan Sesuaikan dengan bilah putih, Isi penuh 75% lebar, Tarik, dan Pangkas 1:1."
readingTime: "5"
---

Jika Anda ingin menempatkan foto persegi panjang ke dalam bingkai bujur sangkar yang rapi tanpa memotong tanda tangan, tepi dokumen, atau bahu orang di sisi pinggir, buka halaman utama [Ubah Ukuran](https://www.freeeimageresizer.com/id/) di ImageResizer, ganti "Ubah ukuran berdasarkan" menjadi "Dimensi", isi "Lebar" dan "Tinggi" dengan angka sama seperti 1080×1080, lalu biarkan "Mode penyesuaian" pada "Sesuaikan (skala tanpa potong)".

Di panel pengaturan yang sama tersedia juga pilihan "Isi penuh (pangkas untuk penuhi)" dan "Tarik (abaikan rasio)" jika Anda membutuhkan bingkai penuh tanpa bilah putih, atau Anda dapat membuka [Pangkas](https://www.freeeimageresizer.com/id/crop) ketika ingin menggeser dan mengatur kotak potong 1:1 secara manual sesuai posisi objek utama.

## Langkah membuat gambar persegi tanpa memotong tepi

1. Buka [Ubah Ukuran](https://www.freeeimageresizer.com/id/) dan klik "Pilih gambar".
2. Ubah "Ubah ukuran berdasarkan" dari "Persentase" menjadi "Dimensi".
3. Ketik angka persegi yang sama di "Lebar" dan "Tinggi" (misalnya 1080 dan 1080). Jika terlihat opsi "Jangan pernah perbesar", baca labelnya terlebih dahulu.
4. Pastikan "Mode penyesuaian" memilih "Sesuaikan (skala tanpa potong)" agar seluruh isi bingkai utuh.
5. Pilih "JPEG", "PNG", atau "WebP" di "Format", jaga "Kualitas" di 85, lalu klik "Proses gambar" dan "Unduh".

## Hasil pengukuran mode 1080×1080 dan Pangkas 1:1

Kami menguji foto JPG 4000×3000 (1.453.802 byte, rasio 4:3) menjadi 1080×1080 dengan JPEG "Kualitas" 85, memeriksa bagian terpotong pada "Isi penuh (pangkas untuk penuhi)" memakai gambar 4 pita vertikal 1600×1200 (200 px merah, 600 px hijau, 600 px biru, 200 px kuning), serta membandingkannya dengan 1:1 di [Pangkas](https://www.freeeimageresizer.com/id/crop). Angka berikut berasal dari satu pengujian di satu browser (Chromium) dan dapat sedikit berbeda pada file serta browser lain:

- "Sesuaikan (skala tanpa potong)" di 1080×1080: berukuran 83.461 byte; sudut (0,0), atas (540,5), dan bawah (540,1075) berwarna putih RGB 255, 255, 255, menjaga 100% foto dengan bilah putih atas-bawah.
- "Isi penuh (pangkas untuk penuhi)" di 1080×1080: berukuran 106.567 byte tanpa bilah putih (sudut RGB 173, 125, 163; atas RGB 236, 130, 222; bawah RGB 254, 129, 246). Dari hitungan (3000 dibagi 4000), mode ini menyimpan 75% lebar dan 100% tinggi.
- Uji pita 1600×1200 pada mode Isi penuh 1080×1080: tepi tengah kiri (5,540) terbaca hijau RGB 40, 200, 40 dan kanan (1075,540) terbaca biru RGB 40, 41, 220, membuktikan 12,5% pita merah kiri dan 12,5% pita kuning kanan (total 25% lebar) terbuang.
- "Tarik (abaikan rasio)" di 1080×1080: berukuran 94.148 byte tanpa bilah putih, menjaga 100% gambar sambil menekan lebar 4000 agar muat di 1080.
- [Pangkas](https://www.freeeimageresizer.com/id/crop) rasio 1:1: menyimpan PNG (cropped-image.png) sebesar 3000×3000 piksel dengan berat 4.713.869 byte.

## Memilih mode yang tepat

Pakai "Sesuaikan (skala tanpa potong)" jika tepi gambar berisi detail penting dan bilah putih tidak menjadi masalah. Pilih "Isi penuh (pangkas untuk penuhi)" saat kotak harus terisi penuh tanpa tepi putih dan subjek utama berada di area tengah 75%.

Hindari "Tarik (abaikan rasio)" untuk wajah manusia atau logo karena proporsi terlihat gepeng. Jika objek utama agak ke pinggir, geser kotak secara manual di [Pangkas](https://www.freeeimageresizer.com/id/crop) (catatan: hasilnya PNG yang lebih besar) lalu baca panduan [Pangkas atau Ubah Ukuran](https://www.freeeimageresizer.com/id/blog/pangkas-atau-ubah-ukuran-mana-yang-dipakai). Periksa syarat pada formulir tujuan jika margin putih tidak diizinkan.

## Pertanyaan umum

### Apakah "Sesuaikan (skala tanpa potong)" membuang tepi foto?

Tidak. Seluruh 100% bidang foto dipertahankan, sementara sisa ruang ke 1080×1080 diisi putih RGB 255, 255, 255.

### Berapa persen lebar foto 4:3 yang dipotong oleh "Isi penuh (pangkas untuk penuhi)"?

Mode ini menjaga 100% tinggi dan 75% lebar bagian tengah, sehingga memotong 12,5% sisi kiri dan 12,5% sisi kanan.

### Mengapa hasil Pangkas 1:1 berukuran 4.713.869 byte sedangkan Isi penuh 1080×1080 hanya 106.567 byte?

Karena alat Pangkas menyimpan penuh 3000×3000 piksel dalam format PNG lossless, sedangkan pengubah ukuran menurunkannya ke 1080×1080 dalam JPG.

### Apakah foto saya diunggah ke internet saat memakai mode Fit atau Cover?

Tidak. Pengubahan ukuran dan pemangkasan berjalan secara lokal di browser tanpa pengiriman ke server.
