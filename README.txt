NADINE — A LITTLE BIRTHDAY GARDEN
=================================

CARA MENJALANKAN
1. Ekstrak nadine-birthday-website.zip.
2. Buka folder nadine-birthday di VS Code.
3. Buka index.html dengan Live Server atau browser.

FOTO GALERI
Enam foto yang kamu kirim sudah dimasukkan ke folder img:
- foto-1.webp: ilustrasi avatar yang kamu kirim (dipakai sebagai visual hero).
- foto-2.webp: selfie dengan aksesori bebek.
- foto-3.webp: foto sweater pink.
- foto-4.webp: kolase dua foto.
- foto-5.webp: foto bersama teman-teman di rooftop.
- foto-6.webp: foto hijab putih.

AUDIO
Tambahkan file musik milikmu dengan nama:
audio/lagu-ulang-tahun.mp3
File lagu sudah disertakan. Tombol Music digunakan untuk memutar atau menjeda musik. Audio menggunakan atribut loop sehingga lagu akan mengulang otomatis setelah selesai.

FITUR
- Animasi elemen saat discroll.
- Surat rahasia interaktif.
- Galeri scrapbook dengan lightbox.
- Mini game mengumpulkan lima bintang.
- Dekorasi dan layout responsif untuk ponsel/desktop.

TANDA TANGAN
Dari seseorang yang selalu mendoakanmu - Rifqi

Catatan: website ini berjalan secara lokal di browser. Untuk membagikannya sebagai tautan publik, unggah folder hasil ekstrak ke layanan hosting statis.


TEMA WARNA
Website menggunakan palet Warm Cocoa & Honey:
- Dark Cocoa: #493321
- Chocolate Brown: #68421f
- Golden Honey: #dda936
- Butter Cream: #f5d978
- Warm Beige: #967254
- Cream background: #fff8e8
Palet ini diterapkan pada latar, navbar, tombol, amplop surat, galeri, dekorasi, dan footer.


MODE INTERACTIVE STORY (MOBILE-FIRST)
Website kini disusun menjadi 6 slide layar penuh:
1. Ucapan pembuka untuk Nadine.
2. Harapan ulang tahun.
3. Surat rahasia dari Rifqi.
4. Galeri scrapbook enam foto.
5. Mini game mengumpulkan lima bintang.
6. Halaman penutup.

Navigasi:
- Ketuk tombol panah bawah untuk maju/mundur.
- Geser layar ke kiri/kanan untuk berpindah slide.
- Di desktop, gunakan tombol panah keyboard.
- Bar progres menunjukkan posisi slide.
- Pada slide terakhir, tombol kanan mengulang dari awal.

Tampilan dirancang mobile-first untuk layar ponsel, dengan ukuran elemen dan galeri yang menyesuaikan viewport.


PENGEMBANGAN 3D & MINI GAME TAMBAHAN
- Hadiah 3D di halaman pembuka: kotak hadiah melayang, dapat disentuh untuk membuka tutupnya.
- Slide harapan ulang tahun diperluas dengan beberapa kalimat personal dan kutipan penyemangat.
- Game kedua: 3D Memory Match, cocokkan tiga pasang simbol dengan membalik kartu.
- Total menjadi 7 slide: pembuka, harapan, surat, galeri, tangkap bintang, memory match, dan penutup.
- Semua interaksi dioptimalkan untuk sentuhan pada layar HP.


VERSION 3 — ARCADE & REAL-LIFE GIFT
- Tambahan game Catch the Good Things: sentuh 10 simbol hati/bintang/bunga.
- Halaman hadiah nyata dari Rifqi.
- Hadiah memakai pemeriksaan lokasi browser (geolocation) untuk memperkirakan apakah pengunjung berada dalam radius 35 km dari pusat Bandung.
- Browser akan meminta izin lokasi. Koordinat hanya dipakai sementara di perangkat untuk perhitungan dan tidak disimpan/dikirim oleh kode halaman.
- Saat berada di luar radius, hadiah tetap terkunci dan bisa diperiksa lagi setelah tiba.
- Total 9 slide.
PENTING: pemeriksaan lokasi hanya perkiraan area Bandung dan bukan sistem keamanan anti-pemalsuan GPS. Website sebaiknya di-host melalui HTTPS agar geolocation berfungsi di HP.


MUSIK LATAR
File musik yang digunakan: audio/lagu-ulang-tahun.mp3 (Happy Birthday Instrumental).
Musik diatur autoplay dan loop. Browser tertentu memblokir autoplay dengan suara;
jika itu terjadi, musik akan mulai saat pengunjung pertama kali menyentuh/menekan halaman.
Tombol Music di kanan atas dapat digunakan untuk jeda atau memutar kembali musik.
