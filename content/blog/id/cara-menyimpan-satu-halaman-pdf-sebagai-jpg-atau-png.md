---
title: "Cara Menyimpan Satu Halaman PDF sebagai JPG atau PNG"
slug: "cara-menyimpan-satu-halaman-pdf-sebagai-jpg-atau-png"
groupId: "save-one-pdf-page-as-jpg-or-png"
date: "2026-12-10"
author: "Tim ImageResizer"
category: "Panduan"
metaTitle: "Simpan Satu Halaman PDF ke JPG atau PNG di Browser"
metaDescription: "Ekstrak satu halaman PDF jadi file JPG atau PNG lokal di browser. Lihat ukuran 1190×1683 px, batas 4096 px, dan hasil PDF lengkap."
readingTime: "4"
---

Saat Anda hanya membutuhkan satu grafik, kuitansi, atau bagan dari dokumen PDF yang panjang, tangkapan layar sering terlihat buram dan pemecah PDF hanya menghasilkan PDF lain. Buka halaman [Gambar ke PDF](https://www.freeeimageresizer.com/id/image-to-pdf) di ImageResizer, unggah file PDF Anda, pilih JPG atau PNG pada "Format halaman tunggal", lalu klik "Unduh halaman ini sebagai gambar" di baris halaman yang diinginkan. Semua proses berjalan di browser tanpa mengunggah dokumen ke server.

Karena tiap halaman tampil sebagai kartu bernomor dengan tombol panah urut dan tombol unduh baris, Anda bisa mengambil halaman 2 saja dalam bentuk foto, atau tetap memakai tombol "Konversi ke PDF & Unduh" bila masih ingin menyimpan seluruh halaman sebagai satu PDF.

## Langkah menyimpan satu halaman PDF menjadi gambar

1. Buka [Gambar ke PDF](https://www.freeeimageresizer.com/id/image-to-pdf), lalu klik "Pilih gambar" atau tarik file PDF ke kotak unggah.
2. Tunggu pratinjau kartu halaman muncul sesuai urutan.
3. Pada menu "Format halaman tunggal", pilih "JPG" untuk file ringkas atau "PNG" agar teks dan garis grafik tetap tajam.
4. Klik tombol "Unduh halaman ini sebagai gambar" pada kartu halaman yang hendak disimpan.
5. Jika setelah mengatur urutan Anda tetap butuh satu file PDF utuh, klik "Konversi ke PDF & Unduh".

Jika Anda ingin memperkecil ukuran PDF langsung di browser tanpa mengirimnya ke server, baca panduan [kompres PDF online tanpa mengunggah](https://www.freeeimageresizer.com/id/blog/kompres-pdf-online-tanpa-mengunggah).

## Hasil pengukuran dari uji file PDF

Kami membuat PDF contoh 3 halaman langsung di alat ini dari tiga gambar berukuran berbeda (800×500, 500×900, dan 1000×1000), mengunggah PDF 35.661 byte itu ke [Gambar ke PDF](https://www.freeeimageresizer.com/id/image-to-pdf), serta menguji halaman besar 3000×2000 pt. Angka berikut berasal dari satu pengujian di satu browser (Chromium) dan dapat sedikit berbeda pada file serta browser lain:

- Ukuran halaman pada PDF 3 halaman: Halaman 1 sebesar 841,89×595,28 pt, Halaman 2 sebesar 595,28×841,89 pt, dan Halaman 3 sebesar 595,28×841,89 pt.
- Halaman 2 dengan "Format halaman tunggal" di "JPG": menghasilkan 1190×1683 piksel berukuran 16.695 byte.
- Halaman 2 dengan "Format halaman tunggal" di "PNG": menghasilkan 1190×1683 piksel berukuran 45.749 byte.
- Mengklik "Konversi ke PDF & Unduh" setelah mengunggah PDF 3 halaman: menghasilkan converted-images.pdf utuh dengan 3 halaman sebesar 97.281 byte.
- Halaman besar 3000×2000 pt yang diekspor ke PNG: sisi panjang ditahan pada batas 4096 piksel sehingga menjadi 4096×2730 piksel (244.372 byte).

Pada pengujian kami, halaman 595,28×841,89 pt disimpan sebesar 1190×1683 piksel (sekitar dua kali ukuran pt). Halaman yang sisi panjangnya melampaui 4096 piksel pada skala 2x disimpan dengan sisi panjang 4096 piksel, sehingga lembar 3000×2000 pt menghasilkan 4096×2730 piksel.

## Memilih JPG atau PNG serta batasannya

Gunakan JPG bila halaman berisi foto pindaian agar ukuran file lebih ringan (16.695 byte berbanding 45.749 byte di Halaman 2). Gunakan PNG untuk halaman berisi tabel, tulisan kecil, atau diagram karena PNG memakai kompresi tanpa penurunan piksel, sedangkan JPG memakai kompresi lossy yang dapat meninggalkan sedikit artefak di tepi huruf tipis.

Perlu dicatat bahwa file JPG maupun PNG tidak memiliki lapisan teks yang bisa diseleksi. Kata di dalam gambar hasil ekspor tidak dapat disalin atau dicari, jadi simpan PDF sumber bila Anda masih memerlukan teks aktif. Untuk menggabungkan beberapa foto menjadi satu dokumen, baca panduan [cara menggabungkan foto JPG menjadi satu PDF](https://www.freeeimageresizer.com/id/blog/cara-menggabungkan-foto-jpg-menjadi-satu-pdf). Bila ada syarat unggahan khusus, periksa ketentuan pada formulir tujuan Anda.

Jika Anda ingin melakukan kebalikannya dan menyatukan beberapa foto ke dokumen dengan target ukuran, baca [gambar ke PDF dengan ukuran target](https://www.freeeimageresizer.com/id/blog/ubah-gambar-ke-pdf-dengan-ukuran-target).

## Pertanyaan umum

### Apakah "Unduh halaman ini sebagai gambar" mengubah file PDF asli saya?

Tidak. Browser hanya memproses halaman pilihan secara lokal lalu mengunduh file JPG atau PNG baru tanpa menyentuh file PDF asli.

### Mengapa halaman 3000×2000 pt keluar pada ukuran 4096×2730 piksel?

Dalam uji kami, halaman 595,28×841,89 pt diekspor ke 1190×1683 piksel (sekitar dua kali ukuran pt). Bila penggandaan 2x melampaui 4096 piksel, sisi terpanjang ditahan di 4096 piksel, menghasilkan 4096×2730 piksel dari 3000×2000 pt.

### Bisakah saya tetap mengunduh PDF utuh setelah mengambil satu halaman?

Bisa. Menyimpan satu baris gambar tidak menghapus daftar halaman. Klik "Konversi ke PDF & Unduh" untuk menggabungkan kembali seluruh 3 halaman menjadi satu file PDF.

### Apakah teks di dalam gambar JPG atau PNG masih bisa disalin?

Tidak. Ekspor JPG dan PNG menyimpan piksel gambar rata tanpa lapisan teks sehingga kata tidak dapat diblok atau disalin.
