# Website RA Islamic Cendekia Bojonegoro

Website profil sekolah + PPDB online + dashboard admin.
**Tahap saat ini: 5 dari 6 (Dashboard admin, login, database).**

Teknologi: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Supabase (PPDB dan dashboard admin), React Hook Form, Zod, Lucide React.
Kebutuhan: **Node.js 20.9 atau lebih baru** (disarankan 22 LTS) dan npm 10+.

---

## Panduan untuk pemula (langkah demi langkah)

### 1. Unduh dan ekstrak ZIP

1. Unduh `RA-ICB-Tahap-5.zip`.
2. Klik kanan > **Extract All / Ekstrak** ke folder baru, misalnya `Documents/RA-ICB-Tahap-5` (folder BARU, jangan menimpa folder tahap sebelumnya).
3. Pastikan di dalam folder ada file `package.json` (bukan folder bertingkat kosong).

### 2. Pasang alat yang dibutuhkan (sekali saja)

- **Node.js**: unduh versi LTS di https://nodejs.org lalu install. Cek di terminal: `node -v` (harus v20.9 ke atas).
- **VS Code**: https://code.visualstudio.com

### 3. Buka di VS Code

Buka VS Code > **File > Open Folder** > pilih folder hasil ekstrak (yang berisi `package.json`).

### 4. Buka terminal dan pasang dependency

Di VS Code: menu **Terminal > New Terminal**, lalu jalankan:

```bash
npm install
```

Tunggu sampai selesai (1-3 menit). Folder `node_modules` akan muncul. Itu normal.

### 5. Siapkan file lingkungan

```bash
cp .env.example .env.local
```

(Windows PowerShell: `copy .env.example .env.local`.) Untuk melihat website Anda **tidak perlu mengisi apa pun**.

Untuk mencoba **PPDB dan dashboard admin**, isi Supabase mengikuti `docs/PANDUAN-SUPABASE.md` (termasuk membuat akun admin). Tanpa Supabase, halaman tetap terbuka; pendaftaran belum bisa disimpan dan admin hanya bisa dipratinjau saat `npm run dev`.

### 6. Jalankan website

```bash
npm run dev
```

Buka http://localhost:3000 di browser. Untuk berhenti: tekan `Ctrl + C` di terminal.

### 7. Periksa hasilnya (checklist)

- [ ] Beranda lengkap: hero berfoto, pita kata berjalan, pengantar (angka 9/6/15 menghitung naik), sambutan Kepala RA, visi dan nilai, guru, galeri kegiatan, banner PPDB (usia RA A 4-5, RA B 5-6), kontak, footer.
- [ ] Halaman **Profil**, **Visi dan Misi**, dan **Kepala RA dan Guru** tampil lengkap.
- [ ] Tombol hijau WhatsApp (pojok kiri bawah), tombol "Chat via WhatsApp", dan nomor di footer membuka chat ke 0858-5219-3561.
- [ ] **Galeri**: 11 album, filter kategori bekerja; klik album lalu klik foto membuka lightbox (tombol panah kiri/kanan, Esc menutup, di HP geser jari).
- [ ] **Program** menampilkan kegiatan dari dokumentasi sekolah per kelompok, setiap kartu membuka albumnya.
- [ ] **Kontak**: alamat (tautan Google Maps), WhatsApp, Facebook, YouTube.
- [ ] **Berita**: 4 berita awal dari dokumentasi foto (juara lomba hias payung, Gernasratik, lomba mewarnai, upgrading guru), tanpa tanggal karena tanggalnya belum diketahui. Tiap berita punya tombol "Lihat album foto".
- [ ] **Sejarah** (menu Profil): tanggal berdiri 6 November 2023 + daftar jejak kegiatan. Naskah sejarah panjang belum ada, jadi tidak dikarang.
- [ ] **Fasilitas dan Kurikulum**: pesan "segera tersedia" karena sekolah belum memberi data resmi. Tampilan lengkapnya sudah diuji dan muncul otomatis saat data diisi (Tahap 5 lewat dashboard).
- [ ] **PPDB**: /ppdb menampilkan alur pendaftaran, usia RA A 4-5 dan RA B 5-6, dan dokumen yang disiapkan.
- [ ] /ppdb/daftar: formulir 3 langkah (data anak, data wali, dokumen). Usia dan kelompok disarankan otomatis dari tanggal lahir. Pas foto 3x4 wajib (JPG/PNG/WebP, maks 2 MB).
- [ ] Setelah kirim: nomor pendaftaran tampil dan tombol WhatsApp admin dengan pesan terisi.
- [ ] /ppdb/cek-status: masukkan nomor pendaftaran lalu lihat statusnya.
- [ ] Halaman PPDB di atas butuh Supabase terisi (lihat `docs/PANDUAN-SUPABASE.md`). Tanpa Supabase, website tetap jalan; pendaftaran menampilkan pesan belum siap.
- [ ] **Admin** (setelah Supabase + migration + akun admin disiapkan): buka http://localhost:3000/admin/login, masuk, lalu coba:
  - Dashboard menampilkan angka RA A / RA B / total dari database dan pendaftar terbaru.
  - Pendaftaran: cari/filter, buka detail, "Buka dokumen" (tautan 5 menit), ubah status.
  - Data Siswa: tambah, ubah, hapus (15 siswa DEMO dari migration).
  - Berita/Galeri/Guru/Program/Fasilitas/Kurikulum/Profil: tambah lalu lihat perubahan di website publik.
  - Pengaturan PPDB: tutup pendaftaran lalu coba daftar di /ppdb/daftar (ditolak).
  - Pengaturan Akun: ubah nama dan kata sandi.
- [ ] Tanpa login (production), /admin dialihkan ke /admin/login.
- [ ] Menu **Profil** dan **Informasi** membuka dropdown; semua tautan membuka halaman (tidak 404).
- [ ] Perkecil jendela browser (atau buka di HP lewat alamat jaringan): muncul ikon menu; drawer terbuka/tutup, Escape menutupnya.
- [ ] Scroll turun: navbar menyusut dan muncul bayangan; tombol panah kembali-ke-atas muncul.
- [ ] Buka http://localhost:3000/admin : tampil dashboard admin (RA A 9, RA B 6, total 15) dan http://localhost:3000/admin/login.
- [ ] Label kuning "Menunggu konfirmasi sekolah" / "Draf" hanya tampil di mode `npm run dev`.

### 8. Pemeriksaan kualitas (opsional, sebelum lanjut)

```bash
npm run typecheck   # cek TypeScript
npm run lint        # cek gaya kode
npm test            # tes helper PPDB (usia, kelompok, nomor WhatsApp)
npm run build       # uji build production
```

Semuanya harus selesai tanpa error.

### 9. Mengatasi error umum

| Masalah                                | Solusi                                                                                       |
| -------------------------------------- | -------------------------------------------------------------------------------------------- |
| `'npm' is not recognized`              | Node.js belum terpasang / terminal perlu dibuka ulang setelah install.                       |
| `Unsupported engine` / versi Node lama | Perbarui Node.js ke LTS terbaru.                                                             |
| `Port 3000 is already in use`          | Jalankan `npm run dev -- -p 3001` lalu buka localhost:3001.                                  |
| Error aneh setelah ganti file          | Hapus folder `.next` lalu `npm run dev` lagi.                                                |
| `npm install` gagal / macet            | Hapus `node_modules` dan `package-lock.json`, lalu `npm install` ulang; periksa internet.    |
| /admin dialihkan ke login             | Normal bila belum login. Masuk lewat /admin/login. Akun admin dibuat manual (lihat panduan Supabase). |
| `relation "ppdb_registrations" does not exist` | Migration SQL belum dijalankan. Ikuti `docs/PANDUAN-SUPABASE.md` langkah 4.            |
| Pendaftaran bilang "PPDB belum siap"   | Supabase belum diisi / migration belum jalan. Lihat `docs/PANDUAN-SUPABASE.md`.              |

### 10. Lanjut ke tahap berikutnya

Kirim pesan **"Lanjut Tahap 6"** ke Claude. Sebelum itu, **cadangkan** folder project Anda (klik kanan folder > Copy > Paste > ganti nama salinan jadi cadangan). ZIP tahap berikutnya adalah project lengkap: ekstrak ke folder **baru**, salin kembali file `.env.local` Anda, lalu `npm install`.

---

## Struktur folder

```
src/app/(public)/     halaman publik (beranda, profil, guru, program, ppdb, ...)
src/app/(public)/ppdb/ informasi, formulir, berhasil, cek status + Server Actions PPDB
src/app/admin/        dashboard admin (login + shell)
src/components/       public/  admin/  ui/ (komponen yang dipakai ulang)
src/content/          data sekolah (site.ts), navigasi, daftar foto (media.ts)
src/lib/              utils, supabase (client/server/admin), auth, content (sumber data), validations (Zod), ppdb, admin
src/proxy.ts          penyegaran sesi Supabase (pengganti middleware di Next.js 16)
supabase/migrations/  SQL database (0001_ppdb.sql PPDB, 0002_admin.sql admin dan konten)
tests/                tes otomatis helper (npm test)
public/images/        logo + foto asli dari mentahan sekolah
docs/                 analisis, konfirmasi sekolah, panduan Supabase, catatan tahap
```

## Aturan konten (penting)

- Fakta sekolah ada di `src/content/site.ts`. Fakta yang belum dikonfirmasi bertanda `verified: false`: **tidak tampil di production**, hanya tampil saat `npm run dev` dengan label.
- Foto di `src/content/media.ts` bertanda `permission: true` (izin guru dan wali sudah dikonfirmasi pengelola). Ubah ke `false` bila ada yang menarik izin, maka foto itu otomatis hilang dari website.
- Visi-Misi dan Sambutan sudah tayang (naskah disetujui Kepala RA, lihat `src/content/profile.ts`). Halaman Sejarah tayang dengan fakta yang ada (tanggal berdiri + jejak kegiatan); tambahkan narasi bila sekolah sudah memberi naskah.
- Berita awal ada di `src/content/news.ts` (tambah `publishedAt` bila tanggal diketahui). `facilities.ts` dan `curriculum.ts` masih kosong. Album galeri di `gallery.ts`.
- Ganti nomor WhatsApp admin cukup di satu tempat: `contactInfo.phone` di `src/content/site.ts`.
- Area `/admin` wajib login admin (Supabase Auth + tabel `admin_users`). Di production tanpa sesi dialihkan ke /admin/login; saat `npm run dev` bisa dipratinjau.

## Keamanan

- `SUPABASE_SERVICE_ROLE_KEY` hanya di `.env.local`, hanya dipakai file `src/lib/supabase/admin.ts` (`server-only`).
- Jangan pernah commit `.env.local` atau membagikan key.
- Data pendaftaran PPDB tertutup dari publik (RLS tanpa policy), dokumen di bucket privat, dan hanya diakses server serta admin dashboard (Tahap 5). Detail: `docs/TAHAP-4.md`.
#   R A - I C B - K R I S T I A N I  
 