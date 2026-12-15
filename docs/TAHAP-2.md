# Tahap 2 - Website inti

Selesai: Beranda lengkap (hero berfoto + parallax, pita kata berjalan, pengantar + angka naik, sambutan, visi/nilai, guru, galeri bento, banner PPDB dengan usia, kontak); /profil (identitas, sambutan penuh, nilai); /profil/visi-misi; /guru; tombol WhatsApp melayang dan tautan wa.me berisi pesan awal; animasi baru: marquee, count-up, parallax, ken-burns, bintang melayang, pulse WA (semua mati bila reduced-motion); data resmi dari sekolah (alamat, WA, sosial, naskah, izin foto).
Sengaja belum: section Program/Fasilitas/Berita di beranda (belum ada data terverifikasi; masuk Tahap 3 dan otomatis tampil bila data ada), /profil/sejarah (menunggu naskah).
File baru: src/content/{profile,teachers}.ts; komponen CountUp, Parallax, Photo, Marquee, WhatsAppFab, SectionHead, TeacherCard, GalleryBento. File berubah: site.ts, media.ts, globals.css, layout publik, footer, halaman beranda/profil/visi-misi/guru/sejarah.
