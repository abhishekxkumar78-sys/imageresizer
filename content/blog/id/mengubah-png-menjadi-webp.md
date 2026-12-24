---
title: "Cara mengubah PNG menjadi WebP"
slug: "mengubah-png-menjadi-webp"
groupId: "convert-png-to-webp"
date: "2026-12-17"
author: "Tim ImageResizer"
category: "Panduan"
metaTitle: "Cara mengubah PNG menjadi WebP"
metaDescription: "WebP dapat berguna jika situs menerima format tersebut dan Anda ingin mengekspor gambar dalam format berbeda; panduan ini merangkum langkahnya."
readingTime: "3"
---

WebP dapat berguna jika situs menerima format tersebut dan Anda ingin mengekspor gambar dalam format berbeda. Ubah PNG dengan Konversi, periksa hasilnya, dan simpan PNG asli.

## Kapan ini membantu

Alur ini dapat membantu saat formulir, lampiran email, atau folder bersama memiliki aturan format atau ukuran. Baca petunjuk layanan penerima lebih dulu, karena file yang diterima di satu tempat dapat ditolak di tempat lain. Simpan file sumber sampai Anda membuka hasil unduhan dan memeriksa isinya. Ekstensi nama saja tidak memastikan format sebenarnya, dan ukuran yang dibulatkan bukan jumlah byte yang tepat. Anggap hasil sebagai salinan baru yang tetap perlu diperiksa.

## Langkah

1. Pilih gambar, audio, atau video.
2. Pilih gambar atau PDF yang akan diproses.
3. Pilih WebP pada Konversi ke dan, bila perlu, masukkan nilai di Target File Size (Optional).
4. Unduh hasilnya dan pastikan sesuai kebutuhan.
5. Buka salinan hasil unduhan dan periksa jenis file serta tampilannya sebelum dikirim.
6. Simpan file sumber sampai layanan penerima menerima salinan yang dibuat.

## Hasil pengukuran

Hasil ini memakai gambar uji sintetis 800x600. Dalam tes kami, opaque.png menghasilkan WebP 14.412 B tanpa target. Dalam tes kami, target 299 KB menghasilkan 23.512 B, lebih besar daripada hasil tanpa target; target 7 KB dan 3 KB menghasilkan 7.174 B dan 3.100 B. Dalam tes kami, transparent.png menghasilkan 11.920 B tanpa target dan sudut serta lubangnya tetap transparan; target 5 KB mengurangi dimensi menjadi 485x364 dan menghasilkan 5.126 B. Dalam tes kami, screenshot.png menghasilkan 9.434 B tanpa target; target 17 KB, 4 KB, dan 2 KB menghasilkan 11.546 B, 4.064 B, dan 2.068 B. Dalam tes kami, photo-noise.png tanpa target menghasilkan 393.300 B sebagai WebP dan 366.443 B sebagai JPG. Target WebP 96 KB menghasilkan 112.610 B, 14,6% di atas target. Simpan PNG asli.

## Pengaturan yang dipilih

Mulai dari aturan format, lalu gunakan pengaturan ukuran hanya jika ada batas. Kualitas dan target menjawab hal berbeda: kualitas memilih tingkat pengodean, sedangkan target meminta alat mendekati jumlah byte tertentu. Keduanya tidak menggantikan pemeriksaan hasil unduhan. Label KB dan MB yang dibulatkan membantu pemeriksaan cepat, tetapi jumlah byte lebih berguna saat ada batas ketat. Jika hasil sedikit melewati target, bandingkan byte sebenarnya dengan aturan layanan sebelum memutuskan langkah berikutnya.

Alur yang teliti memisahkan file sumber, pengaturan, dan hasil unduhan. Catat nama file sumber dan simpan file itu. Setelah itu ubah satu pengaturan saja agar terlihat opsi mana yang memengaruhi hasil. Periksa satuan di dekat kolom angka, terutama ketika halaman menyediakan KB dan MB. Setelah proses selesai, bandingkan ekstensi, ukuran yang ditampilkan, dan file unduhan dengan aturan formulir. Jika ada yang belum sesuai, jangan kirim salinan tersebut. Kembali ke file sumber dan buat versi lain dengan pengaturan berbeda.

## Perlu diketahui

Convert memproses satu file per kali dan memproses ulang setelah file dimuat atau format maupun target berubah. Tanpa target, JPG dan WebP meminta kualitas 0,92. Dengan target, kode mencari kualitas dan dapat mengurangi dimensi jika kandidat masih di atas target. Kandidat terdekat dikembalikan walau target tidak tercapai. JPG mengisi area transparan dengan putih; PNG dan WebP mempertahankan transparansi pada perilaku yang diukur. Kode meminta browser mengodekan WebP, tetapi tidak memeriksa MIME yang dikembalikan. Nama dasar file dipertahankan dan ekstensinya diganti.

## Tanya jawab

### Bolehkah saya mengganti file sumber dengan hasil ini?

Simpan sumber sampai Anda membuka hasil dan memastikan salinannya sesuai kebutuhan.

### Apakah ukuran yang ditampilkan sama dengan byte persis?

Label dapat dibulatkan. Periksa file unduhan jika ada batas yang ketat.

### Apa yang perlu diperiksa sebelum mengirim file?

Periksa ekstensi, ukuran, tampilan, dan isi atau urutan halaman yang dibutuhkan.

### Mengapa gambar atau dokumen lain dapat memberi hasil berbeda?

Isi, transparansi, dan susunan halaman dapat menghasilkan ukuran terkode yang berbeda.

Panduan terkait: [panduan terkait 1](https://www.freeeimageresizer.com/id/blog/cara-mengubah-png-ke-jpg), [panduan terkait 2](https://www.freeeimageresizer.com/id/blog/jpg-vs-png-vs-webp-format-gambar-mana), [panduan terkait 3](https://www.freeeimageresizer.com/id/blog/cara-mengecilkan-ukuran-foto-menjadi-50-kb).
