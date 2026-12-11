---
title: "Cara Mencerahkan Foto Gelap Secara Online: Kecerahan, Eksposur, dan Gamma"
slug: "cara-mencerahkan-foto-gelap-secara-online"
groupId: "how-to-brighten-a-dark-photo-online"
date: "2026-12-10"
author: "Tim ImageResizer"
category: "Panduan"
metaTitle: "Mencerahkan Foto Gelap: Kecerahan vs Eksposur vs Gamma"
metaDescription: "Bandingkan Kecerahan, Eksposur, dan Gamma untuk foto kurang cahaya di browser memakai ukuran luminansi rata-rata, piksel hitam, dan klip putih."
readingTime: "5"
---

Saat foto dalam ruangan tampak terlalu gelap, menggeser kontrol yang kurang tepat dapat mengubah bayangan hitam pekat menjadi abu-abu pudar atau membuat bagian terang pecah menjadi putih polos. Buka halaman [Edit](https://www.freeeimageresizer.com/id/edit) di ImageResizer, unggah foto Anda, naikkan "Gamma" ke kisaran 1,5 atau 2,0 (atau padukan "Eksposur" +0,5 dengan "Gamma" 1,4), lalu simpan hasilnya langsung dari browser tanpa unggah ke server.

Meskipun "Kecerahan", "Eksposur", dan "Gamma" sama-sama membuat gambar tampak lebih terang, cara kerja ketiganya memengaruhi area bayangan dan sorotan secara berbeda. Angka hasil uji berikut menjelaskan perbedaannya secara nyata.

## Langkah mencerahkan foto gelap di halaman Edit

1. Buka [Edit](https://www.freeeimageresizer.com/id/edit), klik "Pilih gambar", atau tarik foto gelap ke kotak pratinjau.
2. Biarkan "Kecerahan" di posisi 0 bila Anda ingin hitam pekat tetap terjaga; geser "Gamma" ke 1,5 atau 2,0 terlebih dulu untuk mengangkat area gelap dan midtone.
3. Jika seluruh gambar kurang cahaya secara merata tanpa bagian putih terang, tambah sedikit "Eksposur" (misalnya +0,5) sebelum menambah "Gamma".
4. Tekan dan tahan tombol "Tekan dan tahan untuk membandingkan" untuk melihat foto asli, atau klik "Atur ulang" untuk kembali ke awal.
5. Pilih "JPG", "PNG", atau "WebP" di "Format keluaran", lalu klik "Unduh".

## Hasil pengukuran pada foto uji 4000×3000 yang digelapkan

Kami membuat salinan foto uji yang digelapkan (foto 4000×3000 dikalikan kecerahan 0,35 dan disimpan sebagai JPG kualitas 95 sebesar 838.056 byte), lalu mencoba beberapa pengaturan di [Edit](https://www.freeeimageresizer.com/id/edit) dan menyimpannya sebagai PNG. Angka berikut berasal dari satu pengujian di satu browser (Chromium) dan dapat sedikit berbeda pada file serta browser lain:

- Dasar (salinan foto uji yang digelapkan): rata-rata luminansi 37,82; 0% piksel terpotong di 255; dan 58,308% piksel hitam murni di 0.
- "Kecerahan" +30: PNG 634.663 byte, rata-rata luminansi 67,8, 0% di 255, dan 0% di 0.
- "Kecerahan" +60: PNG 634.616 byte, rata-rata luminansi 97,8, 0% di 255, dan 0% di 0.
- "Eksposur" +0,5: PNG 786.124 byte, rata-rata luminansi 53,61, 0% di 255, dan 46,901% di 0.
- "Eksposur" +1,0: PNG 907.504 byte, rata-rata luminansi 75,68, 0,64% terpotong di 255, dan 45,696% di 0.
- "Gamma" 1,5: PNG 842.144 byte, rata-rata luminansi 58,87, 0% di 255, dan 46,049% di 0.
- "Gamma" 2,0: PNG 1.029.807 byte, rata-rata luminansi 74,71, 0% di 255, dan 42,325% di 0.
- Gabungan ("Eksposur" +0,5 dan "Gamma" 1,4): PNG 908.619 byte, rata-rata luminansi 70,52, 0% di 255, dan 46,242% di 0.

Dalam uji ini, "Gamma" mengangkat midtone dengan lebih sedikit klip pada 255: "Gamma" 2,0 mencapai luminansi 74,71 dengan 0% di 255, sementara "Eksposur" +1,0 mencapai 75,68 dengan 0,64% terpotong di 255. Salinan gelap awalnya memiliki 58,308% piksel dengan kanal bernilai 0; setelah "Kecerahan" +30 turun ke 0%, setelah "Gamma" 2,0 menjadi 42,325%, dan setelah "Eksposur" +1,0 menjadi 45,696%. Dalam uji kami, "Kecerahan" adalah kontrol yang menghilangkan hitam murni.

## Kapan memilih Gamma, Eksposur, atau Kecerahan

Gunakan "Gamma" dulu jika bayangan wajah gelap sementara latar jendela sudah terang. Pakai "Eksposur" ringan (+0,5 mencatat 0% di 255 dalam uji ini) ketika seluruh bingkai redup merata. Kombinasi "Eksposur" +0,5 dan "Gamma" 1,4 mencapai luminansi 70,52 dengan 0% di 255 dalam uji ini.

Gunakan "Kecerahan" hanya untuk sentuhan ringan; simpan JPG bersifat lossy, dan pada uji kami file JPG, PNG, serta WebP yang diekspor tidak memuat data EXIF dari gambar asli. Jika Anda juga perlu mengatur resolusi foto dengan hasil bersih, lihat panduan [mengubah ukuran gambar tanpa mengurangi kualitas](https://www.freeeimageresizer.com/id/blog/cara-mengubah-ukuran-gambar-tanpa-mengurangi-kualitas), lalu cek ketentuan formulir tujuan bila ada syarat khusus.

## Pertanyaan umum

### Kontrol mana yang menerangkan bayangan tanpa memotong sorotan putih?

Dalam uji ini, "Gamma" 2,0 menaikkan luminansi dari 37,82 menjadi 74,71 dengan 0% piksel terpotong di 255, sedangkan "Eksposur" +1,0 menghasilkan 75,68 dengan 0,64% piksel terpotong di 255.

### Mengapa "Kecerahan" +30 membuat piksel nilai 0 turun dari 58,308% menjadi 0%?

Karena "Kecerahan" menambah angka tetap ke seluruh rentang warna sehingga hitam murni (0) ikut bergeser naik menjadi abu-abu gelap (30).

### Bisakah saya membandingkan hasil dengan foto asli sebelum mengunduh?

Bisa. Tekan dan tahan tombol "Tekan dan tahan untuk membandingkan" di bawah kanvas untuk melihat foto awal, lalu lepaskan untuk melihat hasil edit.

### Apakah foto saya dikirim ke server saat menggeser pengaturan?

Tidak. Pemrosesan pratinjau dan ekspor resolusi penuh berjalan lokal di browser, dan pada uji kami file JPG, PNG, serta WebP yang diekspor tidak memuat data EXIF dari gambar asli.
