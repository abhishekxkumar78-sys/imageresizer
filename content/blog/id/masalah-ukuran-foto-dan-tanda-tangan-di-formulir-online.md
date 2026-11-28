---
title: "Masalah Ukuran Foto dan Tanda Tangan di Formulir Online (Solusinya)"
slug: "masalah-ukuran-foto-dan-tanda-tangan-di-formulir-online"
groupId: "photo-and-signature-size-problems-on-online-forms"
date: "2026-11-28"
author: "Tim ImageResizer"
category: "Panduan"
metaTitle: "Masalah Ukuran Foto dan Tanda Tangan di Formulir Online"
metaDescription: "Atasi gagal unggah foto dan tanda tangan di formulir: PNG membengkak usai dipotong, batas ketat KB, hitung 1.024 byte, dan ukuran piksel salah."
readingTime: "6"
---

Saat formulir daring menolak foto atau pindaian tanda tangan Anda, penyebabnya hampir selalu bermuara pada lima masalah teknis nyata: ukuran berkas sedikit melampaui batas KB atau berada di bawah syarat minimal, pemotongan gambar menghasilkan berkas PNG berukuran sangat besar, memakai PNG atau WebP alih-alih JPG, perbedaan cara menghitung kilobyte (properti berkas Windows dan alat ini menghitung 1 KB sebagai 1.024 byte sedangkan sebagian portal memakai 1.000 byte), atau ukuran Lebar dan Tinggi piksel tidak tepat. Semua kendala tersebut bisa Anda bereskan langsung di peramban lewat alat [Ubah Ukuran Gambar](https://www.freeeimageresizer.com/id/) tanpa mengirim dokumen pribadi ke server luar.

Banyak portal pendaftaran hanya menampilkan pesan singkat seperti "Berkas tidak sesuai" atau "Ukuran di luar batas" tanpa menjelaskan letak kekeliruannya. Mengetahui cara sistem formulir memeriksa byte, format, dan resolusi piksel membantu Anda menyelesaikan unggahan dalam sekali coba.

## Masalah 1: Ukuran melewati batas sedikit saja atau kurang dari ukuran minimal

Properti berkas Windows menghitung 1 KB sebagai 1.024 byte dan alat ini melakukan hal sama, sehingga target 20 KB berarti 20.480 byte dan target 50 KB berarti 51.200 byte apabila portal menghitung 1 KB sebagai 1.024 byte. Sebuah portal bisa menghitung 1 KB secara berbeda (ada yang memakai 1.000 byte), maka sisakan batas aman dan periksa ketentuan di pengumuman formulir alih-alih mengandalkan angka pembulatan galeri.

Pengujian kami memakai satu foto JPG kamera 4000×3000 piksel sebesar 1.453.802 byte memperlihatkan rincian angka berikut:

- Target 20 KB pada JPG: 19.152 byte (1216×912 piksel)
- Target 30 KB pada JPG: 31.001 byte (1753×1314 piksel)
- Target 50 KB pada JPG: 52.862 byte (2662×1996 piksel)
- Target 100 KB pada JPG: 100.609 byte
- Target 200 KB pada JPG: 204.074 byte

Karena kompresor menguji tingkat mutu JPG serta skala piksel tertentu ketimbang memotong byte secara paksa, hasil seluruh pengujian JPG dan WebP berkisar mulai dari 12% di bawah hingga 6,8% di atas target yang diketik. Terlihat bahwa 52.862 byte melewati 51.200 byte (50 KB jika portal menghitung 1 KB sebagai 1.024 byte) meski target disetel ke 50 KB, dan 31.001 byte sedikit melampaui 30.720 byte (30 KB jika portal menghitung 1 KB sebagai 1.024 byte).

Cara mengatasi berkas yang sedikit kebesaran: Ketik angka batas aman sedikit lebih kecil di kolom Target file size (optional). Masukkan 18 atau 19 untuk batas 20 KB ketat, 45 untuk batas 50 KB, atau 90 untuk batas 100 KB pada satuan KB lalu klik Proses gambar. Panduan terperinci per batas ukuran tersedia di artikel [cara mengecilkan ukuran foto menjadi 20 KB](https://www.freeeimageresizer.com/id/blog/cara-mengecilkan-ukuran-foto-menjadi-20-kb), [cara mengecilkan ukuran foto menjadi 50 KB](https://www.freeeimageresizer.com/id/blog/cara-mengecilkan-ukuran-foto-menjadi-50-kb), dan [cara mengubah ukuran foto menjadi 100 KB](https://www.freeeimageresizer.com/id/blog/cara-mengubah-ukuran-foto-menjadi-100-kb).

Cara mengatasi berkas di bawah batas minimal: Sejumlah formulir mewajibkan ukuran paling tidak 10 KB atau 20 KB agar dokumen terbaca jelas. Target file size (optional) tidak akan membesarkan gambar yang sudah kecil. Dalam pengujian kami, sebuah tangkapan layar PNG kecil berukuran 163.499 byte, saat disimpan sebagai JPG dengan target 500 KB lalu diulang dengan target 1 MB, keluar menjadi 242.571 byte pada kedua percobaan: alat ini tidak menambah data pada gambar kecil untuk mencapai target lebih besar. Bila tanda tangan Anda terlalu ringan, potret ulang dalam pencahayaan cerah dan resolusi lebih tinggi sebelum memotong bagian tepinya.

## Masalah 2: Pemotongan gambar justru memperbesar ukuran berkas berkali lipat

Membuang tepian kosong sekeliling wajah mestinya membuat foto menjadi ringan, sehingga banyak orang bingung ketika hasil potongan malah membengkak jauh lebih besar dari berkas awal. Lonjakan tersebut terjadi saat alat pemotong mengekspor format PNG tanpa kehilangan detail dari foto JPG yang sebelumnya sudah terkompresi.

Alat [Potong Gambar](https://www.freeeimageresizer.com/id/crop) kami berguna membingkai potret maupun tanda tangan dengan rapi: klik Unggah gambar, pilih rasio seperti 1:1 atau Bebas, sesuaikan area bingkai lalu klik Unduh hasil pangkas. Utilitas ini selalu menyimpan hasil sebagai cropped-image.png dalam PNG murni agar garis dan tepian tidak rusak oleh artefak kompresi tambahan.

Inilah perbedaan nyata yang kami ukur saat memangkas dua contoh berbeda:

- Memotong dan menyimpannya ke 400×400 piksel menghasilkan cropped-image.png berukuran 15.402 byte
- Memotong foto JPG 4000×3000 piksel kami (1.453.802 byte) ke rasio persegi 1:1 menghasilkan PNG 3000×3000 piksel sebesar 4.713.869 byte

Beralih dari JPG terkompresi ke PNG 3000×3000 tanpa kehilangan data melambungkan ukuran berkas hingga tiga kali lipat lebih menjadi 4.713.869 byte. Mengunggah cropped-image.png tersebut langsung ke portal pendaftaran pasti memicu penolakan ukuran berkas.

Solusinya: Jadikan pemotongan sebagai tahap awal, bukan berkas akhir. Usai menekan Unduh hasil pangkas, muat cropped-image.png di alat Ubah Ukuran Gambar memakai Pilih gambar, ubah Format menjadi JPG pada Output, atur target ukuran atau dimensi piksel lalu simpan berkas JPG final lewat tombol Unduh.

## Masalah 3: PNG gagal mengecil di batas ketat dan WebP ditolak sistem

Format berkas yang tidak didukung menjadi sumber galat umum. Sistem formulir lama umumnya hanya menerima JPG atau JPEG dan menolak unggahan WebP meskipun WebP tampil tajam dengan ukuran kecil (di pengujian 20 KB, WebP memberi hasil 20.576 byte pada 1267×950 piksel).

Sebaliknya, memaksa foto berwarna dikompresi dalam format PNG membuat ukurannya tersangkut jauh di atas target:

- Target 100 KB dalam PNG pada foto 4000×3000 memangkas resolusi hingga 392×294 piksel dan masih menyisakan 194.225 byte
- Target 20 KB dalam PNG pada foto yang sama menyusut sampai 205×153 piksel namun tetap berukuran 61.667 byte

Karena peramban tidak menyediakan kontrol penurunan mutu pada format PNG, alat hanya bisa menurunkan lebar dan tinggi piksel sehingga gambar tampak mungil tetapi tetap melebihi batas KB.

Solusinya: Pada Output, pilih JPG di bagian Format selama portal mengizinkan JPG atau JPEG. Apabila berkas berasal dari tangkapan layar PNG atau kiriman pesan WebP, ubah langsung saat ekspor atau lebih dulu memakai alat [Konversi Gambar](https://www.freeeimageresizer.com/id/convert) kami.

## Masalah 4: Proporsi gambar melar, ukuran piksel ditolak, atau tanda tangan kabur

Sekalipun ukuran KB sudah sesuai, banyak formulir memeriksa Lebar, Tinggi, serta rasio piksel secara ketat. Mengetik angka lebar dan tinggi tanpa menjaga perbandingan asli dapat membuat wajah tampak tertarik atau tanda tangan gepeng.

Opsi Ubah ukuran berdasarkan menangani bagian ini secara akurat. Di kolom Ubah Ukuran, buka Ubah ukuran berdasarkan untuk mengatur Lebar dan Tinggi piksel. Ketika kami menjaga rasio asli dan mengetik Lebar 2000 pada foto 4000×3000, hasil keluaran tampil rapi pada 2000×1500 piksel tanpa distorsi sama sekali. Bila formulir mensyaratkan bentuk khusus semacam kotak 400×400 atau bidang tanda tangan memanjang, pangkas dulu foto sesuai rasio tersebut di Potong Gambar (pakai pilihan rasio atau Bebas) sebelum mengisi Lebar dan Tinggi.

Agar pindaian tanda tangan selalu tegas terbaca:

- Tulis dengan tinta hitam atau biru tua di atas kertas putih polos tanpa garis
- Ambil foto tepat dari atas di bawah cahaya terang merata supaya bayangan tidak menggelapkan latar kertas
- Pangkas ketat sisa kertas putih di Potong Gambar sebelum kompresi sehingga jatah KB fokus pada guratan tinta, dan mulailah selalu dari berkas asli beresolusi tinggi alih-alih mengompresi ulang salinan lama

## Masalah 5: Membedakan kolom foto dengan lampiran dokumen PDF

Kadang portal meminta foto dalam JPG sementara dokumen pendukung lain diminta sebagai PDF berbobot kecil. Halaman berbahasa Inggris pada [Kompres Gambar](https://www.freeeimageresizer.com/compress) memakai kolom Target file size (optional) yang sama untuk memadatkan berkas gambar maupun dokumen PDF per halaman langsung di peramban Anda.

## Privasi dokumen terjaga di memori perangkat

Foto pendaftaran dan tanda tangan pribadi memerlukan perlindungan kerahasiaan penuh. Setiap langkah pemangkasan, penskalaan piksel, dan pemadatan dijalankan seluruhnya di memori peramban Anda tanpa pernah mengirimkan dokumen ke server luar. Kenali seluruh alat gratis yang tersedia dengan membaca [panduan selamat datang](https://www.freeeimageresizer.com/id/blog/selamat-datang-di-freeeimageresizer) kami.

## Pertanyaan umum

### Mengapa gambar hasil potongan saya malah jauh lebih besar daripada foto JPG asli?

Alat Potong Gambar menyimpan cropped-image.png dalam format PNG tanpa kehilangan data agar tepian potongan tetap tajam. Saat foto JPG 4000×3000 berukuran 1.453.802 byte dipotong ke rasio 1:1, berkas PNG 3000×3000 hasilnya mencapai 4.713.869 byte. Muat berkas cropped-image.png tersebut di Ubah Ukuran Gambar lewat Pilih gambar lalu pilih Format JPG di Output sebelum menyimpan.

### Mengapa Target file size tidak membesarkan tangkapan layar kecil menjadi 500 KB atau 1 MB?

Alat ini memadatkan berkas besar ke bawah, tetapi tidak menambah data pada gambar kecil agar mencapai target yang lebih besar. Seperti terlihat pada uji tangkapan layar PNG di bagian atas, menyimpan PNG kecil sebagai JPG dengan target 500 KB lalu mengulanginya dengan target 1 MB menghasilkan bobot byte JPG yang persis sama pada kedua percobaan. Apabila portal meminta ukuran minimal lebih besar, ambil ulang foto atau pindaian dengan resolusi lebih tinggi.

### Mengapa portal masih menolak berkas saya meski sudah mengisi 20 atau 50 KB?

Properti berkas Windows menghitung 1 KB sebagai 1.024 byte dan alat ini menghitung demikian, jadi target 20 KB berarti 20.480 byte dan 50 KB berarti 51.200 byte jika portal juga memakai 1.024 byte per KB; portal lain dapat menghitung 1 KB secara berbeda (sebagian memakai 1.000 byte). Selain itu, langkah mutu dan skala bertahap membuat hasil JPG serta WebP berkisar dari 12% di bawah hingga 6,8% di atas target (seperti 52.862 byte saat target 50 KB, atau 20.576 byte pada WebP 20 KB). Sisakan batas aman dengan memasukkan target lebih rendah seperti 18 atau 19 untuk 20 KB, 45 untuk 50 KB, atau 90 untuk 100 KB, lalu cek ketentuan di pengumuman formulir bersama properti berkas.

### Apakah foto atau tanda tangan saya dikirimkan ke server?

Tidak, semua proses pemotongan, ubah ukuran, dan pemadatan berjalan langsung di memori peramban Anda tanpa pernah mengunggah berkas ke server mana pun.
