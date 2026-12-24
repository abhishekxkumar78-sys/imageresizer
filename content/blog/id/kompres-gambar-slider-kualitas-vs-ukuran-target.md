---
title: "Kompres gambar: kualitas atau ukuran target"
slug: "kompres-gambar-slider-kualitas-vs-ukuran-target"
groupId: "compress-image-quality-slider-vs-target-size"
date: "2026-12-17"
author: "Tim ImageResizer"
category: "Panduan"
metaTitle: "Kompres gambar: kualitas atau ukuran target"
metaDescription: "Gunakan Kualitas untuk memilih tingkat pengodean dan melihat ukuran hasil; panduan ini juga merangkum langkah dan pemeriksaan hasil."
readingTime: "3"
---

Gunakan Kualitas untuk memilih tingkat pengodean dan melihat ukuran hasil. Gunakan Target File Size (Optional) jika ada batas ukuran; alat juga dapat mengurangi dimensi gambar agar lebih dekat ke target.

## Kapan ini membantu

Alur ini dapat membantu saat formulir, lampiran email, atau folder bersama memiliki aturan format atau ukuran. Baca petunjuk layanan penerima lebih dulu, karena file yang diterima di satu tempat dapat ditolak di tempat lain. Simpan file sumber sampai Anda membuka hasil unduhan dan memeriksa isinya. Ekstensi nama saja tidak memastikan format sebenarnya, dan ukuran yang dibulatkan bukan jumlah byte yang tepat. Anggap hasil sebagai salinan baru yang tetap perlu diperiksa.

## Langkah

1. Pilih gambar, audio, atau video.
2. Pilih gambar atau PDF yang akan diproses.
3. Atur kualitas atau masukkan nilai di Target File Size (Optional).
4. Unduh hasilnya dan pastikan sesuai kebutuhan.
5. Buka salinan hasil unduhan dan periksa jenis file serta tampilannya sebelum dikirim.
6. Simpan file sumber sampai layanan penerima menerima salinan yang dibuat.

## Hasil pengukuran

Dalam tes kami, input JPEG sintetis 2000x1500 berukuran 973.278 B dan dimensi hasil tetap 2000x1500. Dalam tes kami, JPEG pada kualitas 90, 80, 60, dan 40 menghasilkan 944.252 B, 404.008 B, 202.944 B, dan 116.413 B. Dalam tes kami, WebP bawaan pada kualitas 80 menghasilkan 562.174 B, lebih besar daripada JPEG pada nilai kualitas 80 yang sama. Dalam tes kami, JPEG kualitas 80 dengan target 475 KB, 190 KB, dan 47 KB menghasilkan 505.652 B (4,0% di atas), 193.533 B (0,5% di bawah), dan 49.207 B (2,2% di atas). Lencana membandingkan penghematan dengan input, jadi tidak memastikan target tercapai.

## Pengaturan yang dipilih

Mulai dari aturan format, lalu gunakan pengaturan ukuran hanya jika ada batas. Kualitas dan target menjawab hal berbeda: kualitas memilih tingkat pengodean, sedangkan target meminta alat mendekati jumlah byte tertentu. Keduanya tidak menggantikan pemeriksaan hasil unduhan. Label KB dan MB yang dibulatkan membantu pemeriksaan cepat, tetapi jumlah byte lebih berguna saat ada batas ketat. Jika hasil sedikit melewati target, bandingkan byte sebenarnya dengan aturan layanan sebelum memutuskan langkah berikutnya.

Alur yang teliti memisahkan file sumber, pengaturan, dan hasil unduhan. Catat nama file sumber dan simpan file itu. Setelah itu ubah satu pengaturan saja agar terlihat opsi mana yang memengaruhi hasil. Periksa satuan di dekat kolom angka, terutama ketika halaman menyediakan KB dan MB. Setelah proses selesai, bandingkan ekstensi, ukuran yang ditampilkan, dan file unduhan dengan aturan formulir. Jika ada yang belum sesuai, jangan kirim salinan tersebut. Kembali ke file sumber dan buat versi lain dengan pengaturan berbeda.

## Perlu diketahui

Kompres gambar menerima satu file. Slider Kualitas memiliki rentang 5 sampai 100 dan nilai awal 80; format awal halaman adalah WebP, dengan pilihan JPEG, WebP, dan PNG. Dengan target, kode mencari kualitas dahulu dan dapat mengurangi dimensi. Target PNG memakai pengurangan dimensi karena PNG tidak memakai pengaturan kualitas lossy. Perubahan pengaturan memulai pemrosesan ulang otomatis. Tombol unduh bernama Unduh gambar terkompresi.

## Tanya jawab

### Bolehkah saya mengganti file sumber dengan hasil ini?

Simpan sumber sampai Anda membuka hasil dan memastikan salinannya sesuai kebutuhan.

### Apakah ukuran yang ditampilkan sama dengan byte persis?

Label dapat dibulatkan. Periksa file unduhan jika ada batas yang ketat.

### Apa yang perlu diperiksa sebelum mengirim file?

Periksa ekstensi, ukuran, tampilan, dan isi atau urutan halaman yang dibutuhkan.

### Mengapa gambar atau dokumen lain dapat memberi hasil berbeda?

Isi, transparansi, dan susunan halaman dapat menghasilkan ukuran terkode yang berbeda.



Format bawaan halaman adalah WebP; pilih JPEG jika formulir secara khusus meminta file JPG.

Panduan terkait: [panduan terkait 1](https://www.freeeimageresizer.com/id/blog/cara-mengubah-ukuran-foto-menjadi-100-kb), [panduan terkait 2](https://www.freeeimageresizer.com/id/blog/cara-mengecilkan-ukuran-foto-menjadi-50-kb), [panduan terkait 3](https://www.freeeimageresizer.com/id/blog/cara-mengecilkan-ukuran-foto-menjadi-20-kb).
