# Tahap 4: Sistem PPDB online

Pendaftaran peserta didik baru secara online: halaman informasi, formulir bertahap, unggah dokumen,
nomor pendaftaran, dan cek status.

## Yang dibangun

| Bagian | File |
| --- | --- |
| Informasi PPDB (alur, usia, dokumen) | `src/app/(public)/ppdb/page.tsx` |
| Formulir bertahap (3 langkah) | `src/components/public/RegistrationForm.tsx` |
| Halaman formulir | `src/app/(public)/ppdb/daftar/page.tsx` |
| Halaman setelah daftar | `src/app/(public)/ppdb/berhasil/page.tsx` |
| Cek status | `src/components/public/StatusChecker.tsx`, `src/app/(public)/ppdb/cek-status/page.tsx` |
| Server Actions (simpan, cek status) | `src/app/(public)/ppdb/actions.ts` |
| Validasi dan helper (usia, kelompok, WA) | `src/lib/validations/ppdb.ts` |
| Helper server (nomor pendaftaran, hash IP) | `src/lib/ppdb/server-utils.ts` |
| Skema database + RLS + storage | `supabase/migrations/0001_ppdb.sql` |
| Tes helper | `tests/ppdb.test.mjs` (`npm test`) |

## Alur pendaftaran

1. **Langkah 1 - Data anak**: nama, nama panggilan, jenis kelamin, tempat/tanggal lahir, kelompok, alamat, catatan kesehatan.
   Usia dihitung per 1 Juli tahun ajaran, lalu kelompok disarankan otomatis (RA A 4-5, RA B 5-6).
2. **Langkah 2 - Data wali**: nama, hubungan, nomor WhatsApp (wajib), email (opsional).
3. **Langkah 3 - Dokumen**: pas foto 3x4 (wajib), akta kelahiran (opsional), Kartu Keluarga (opsional), persetujuan wali.
4. Setelah terkirim: nomor pendaftaran `PPDB-TAHUN-XXXXXX` dan tombol WhatsApp ke admin dengan pesan terisi.
5. Cek status dengan nomor pendaftaran: menunggu, diverifikasi, diterima, atau ditolak.

## Nomor pendaftaran dan biaya

- Nomor pendaftaran dibuat acak di server (huruf tanpa 0/O/1/I agar mudah dibaca ulang) dan dijamin unik oleh database.
- Biaya tidak ditulis di website. Halaman PPDB mengarahkan wali ke WhatsApp admin setelah mendaftar.
- Pesan WhatsApp tidak bisa terkirim otomatis tanpa ditekan wali (batasan WhatsApp). Tombol menyiapkan pesannya.

## Keamanan

- Tabel `ppdb_registrations` dan `ppdb_settings` memakai RLS tanpa policy publik: anon/authenticated tidak bisa baca/tulis.
- Semua akses data lewat Server Action di server memakai **service role key** (tidak pernah ke browser; ada `import "server-only"`).
- Bucket `ppdb-documents` privat; dokumen bernama acak per nomor pendaftaran.
- Validasi ulang di server (Zod) selain validasi browser.
- Pembatas laju 5 pendaftaran per 10 menit per alamat IP (disimpan sebagai hash, bukan IP mentah).
- Cek status hanya menampilkan nama anak, kelompok, tanggal daftar, dan status. Alamat, nomor HP, dan dokumen tidak ditampilkan.
- Ukuran unggahan dibatasi 2 MB per file (JPG/PNG/WebP), dan Server Action dibatasi 8 MB di `next.config.ts`.
- Dokumen yang bisa diunggah: pas foto 3x4 (wajib), akta kelahiran, Kartu Keluarga, KTP ayah, KTP ibu (opsional). Syarat resmi dari sekolah ditampilkan di /ppdb.

## Pengaturan PPDB (tabel `ppdb_settings`)

Satu baris berisi: tahun ajaran, buka/tutup pendaftaran, tanggal buka/tutup, patokan usia (bulan/hari),
kewajiban akta/KK, dan kuota. Admin dapat mengubahnya lewat dashboard (Tahap 5).

## Pengujian yang dilakukan

- `npm run typecheck`, `npm run lint`, `npm run build`: lolos.
- `npm test`: 33 tes helper (usia, kelompok, peringatan usia, nomor WA, format nama/HP).
- Di Chrome: langkah formulir, validasi kosong, validasi nomor HP, validasi foto wajib, tanpa galat konsol.
- Tidak ada horizontal overflow di 390 px dan 1440 px (diukur dengan browser).
- Cek status dengan Supabase kosong menampilkan pesan "Layanan cek status belum aktif".

## Yang belum diuji di sini

Lingkungan pengembangan ini tidak punya Supabase maupun PostgreSQL, jadi **migration SQL dan penyimpanan
pendaftaran belum diuji end-to-end**. Ikuti `docs/PANDUAN-SUPABASE.md` lalu coba satu pendaftaran;
laporkan pesan error bila ada.

## Lalu (Tahap 5)

Dashboard admin: login, daftar pendaftar, detail, ubah status, unduh dokumen, data siswa, dan pengelolaan konten.
