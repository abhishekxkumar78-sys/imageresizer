---
title: "Ubah gambar menjadi PDF dengan ukuran target"
slug: "ubah-gambar-ke-pdf-dengan-ukuran-target"
groupId: "images-to-pdf-with-a-target-file-size"
date: "2026-12-17"
author: "Tim ImageResizer"
category: "Panduan"
metaTitle: "Ubah gambar menjadi PDF dengan ukuran target"
metaDescription: "Buat PDF dari gambar dan masukkan ukuran dalam KB atau MB jika formulir atau email memiliki batas; panduan ini merangkum langkahnya."
readingTime: "3"
---

Buat PDF dari gambar dan masukkan ukuran dalam KB atau MB jika formulir atau email memiliki batas. Alat ini mencoba mendekati target dan menyimpan hasil terdekat jika target tidak tercapai.

## Kapan ini membantu

Alur ini dapat membantu saat formulir, lampiran email, atau folder bersama memiliki aturan format atau ukuran. Baca petunjuk layanan penerima lebih dulu, karena file yang diterima di satu tempat dapat ditolak di tempat lain. Simpan file sumber sampai Anda membuka hasil unduhan dan memeriksa isinya. Ekstensi nama saja tidak memastikan format sebenarnya, dan ukuran yang dibulatkan bukan jumlah byte yang tepat. Anggap hasil sebagai salinan baru yang tetap perlu diperiksa.

## Langkah

1. Pilih gambar.
2. Tambahkan gambar sesuai urutan yang diinginkan.
3. Masukkan nilai di Ukuran PDF target (opsional), lalu periksa hasilnya.
4. Unduh hasilnya dan pastikan sesuai kebutuhan.
5. Buka salinan hasil unduhan dan periksa jenis file serta tampilannya sebelum dikirim.
6. Simpan file sumber sampai layanan penerima menerima salinan yang dibuat.

## Hasil pengukuran

Angka berikut berasal dari tes kami dengan tiga gambar uji sintetis yang berbeda, masing-masing JPEG 4000x3000, lalu dibuat menjadi PDF tiga halaman bernama converted-images.pdf. Dalam tes kami, total input 15.363.593 B dan PDF tanpa target 15.368.044 B. Dalam tes kami, target 8 MB menghasilkan 8.422.612 B, 0,4% di atas dan tidak tercapai; target 4 MB menghasilkan 4.298.894 B, 2,5% di atas dan tidak tercapai. Dalam tes kami, target 2 MB menghasilkan 2.060.748 B, 1,7% di bawah dan tercapai; target 1 MB menghasilkan 1.029.749 B, 1,8% di bawah; target 500 KB menghasilkan 498.021 B, 2,7% di bawah. Dalam tes kami, target 2000 KB menghasilkan 2.060.748 B, 0,6% di atas dan tidak tercapai. Ini gambar uji sintetis, bukan foto biasa.

## Pengaturan yang dipilih

Mulai dari aturan format, lalu gunakan pengaturan ukuran hanya jika ada batas. Kualitas dan target menjawab hal berbeda: kualitas memilih tingkat pengodean, sedangkan target meminta alat mendekati jumlah byte tertentu. Keduanya tidak menggantikan pemeriksaan hasil unduhan. Label KB dan MB yang dibulatkan membantu pemeriksaan cepat, tetapi jumlah byte lebih berguna saat ada batas ketat. Jika hasil sedikit melewati target, bandingkan byte sebenarnya dengan aturan layanan sebelum memutuskan langkah berikutnya.

Alur yang teliti memisahkan file sumber, pengaturan, dan hasil unduhan. Catat nama file sumber dan simpan file itu. Setelah itu ubah satu pengaturan saja agar terlihat opsi mana yang memengaruhi hasil. Periksa satuan di dekat kolom angka, terutama ketika halaman menyediakan KB dan MB. Setelah proses selesai, bandingkan ekstensi, ukuran yang ditampilkan, dan file unduhan dengan aturan formulir. Jika ada yang belum sesuai, jangan kirim salinan tersebut. Kembali ke file sumber dan buat versi lain dengan pengaturan berbeda.

## Perlu diketahui

Tanpa target, kode menyertakan byte gambar asli. Dengan target, gambar dikodekan ulang sebagai JPEG dan kandidat terdekat dicari; jika target tidak tercapai, kandidat terdekat tetap dikembalikan. Halaman memakai A4 dan menyediakan orientasi Otomatis, Potret, atau Lanskap serta Tanpa margin atau Margin kecil. Urutan halaman dapat diubah. Nama unduhan adalah converted-images.pdf. Halaman bahasa Inggris juga menerima PDF; enam halaman bahasa lain hanya menerima gambar.

## Tanya jawab

### Bolehkah saya mengganti file sumber dengan hasil ini?

Simpan sumber sampai Anda membuka hasil dan memastikan salinannya sesuai kebutuhan.

### Apakah ukuran yang ditampilkan sama dengan byte persis?

Label dapat dibulatkan. Periksa file unduhan jika ada batas yang ketat.

### Apa yang perlu diperiksa sebelum mengirim file?

Periksa ekstensi, ukuran, tampilan, dan isi atau urutan halaman yang dibutuhkan.

### Mengapa gambar atau dokumen lain dapat memberi hasil berbeda?

Isi, transparansi, dan susunan halaman dapat menghasilkan ukuran terkode yang berbeda.

Panduan terkait: [panduan terkait 1](https://www.freeeimageresizer.com/id/blog/cara-menggabungkan-foto-jpg-menjadi-satu-pdf), [panduan terkait 2](https://www.freeeimageresizer.com/id/blog/cara-menyimpan-satu-halaman-pdf-sebagai-jpg-atau-png), [panduan terkait 3](https://www.freeeimageresizer.com/id/blog/cara-mengecilkan-ukuran-foto-menjadi-50-kb).
