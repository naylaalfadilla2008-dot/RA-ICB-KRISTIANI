# Tahap 5: Dashboard admin, login, dan database

Dashboard admin yang benar-benar terhubung ke database, dengan login Supabase dan pengelolaan seluruh data website.

## Login dan keamanan

- **Login**: `/admin/login` (Supabase Auth email + kata sandi). Tidak ada pendaftaran publik.
- **Akun admin dibuat manual**: di Supabase buat user (Authentication > Users > Add user), lalu daftarkan UID-nya di tabel `admin_users` (contoh SQL ada di akhir `supabase/migrations/0002_admin.sql`).
- **Penjagaan akses**: layout `src/app/admin/(shell)/layout.tsx` memeriksa sesi login **dan** keanggotaan di `admin_users`. Tanpa itu, di production pengunjung dialihkan ke `/admin/login`. Setiap Server Action memanggil `requireAdmin()` lagi, jadi aksi tidak bisa dipanggil langsung tanpa login.
- **Sesi disegarkan** oleh `src/proxy.ts` (file pengganti `middleware.ts` di Next.js 16).
- **Tanpa Supabase**: saat `npm run dev` shell admin tetap bisa dibuka untuk pratinjau tampilan (dengan pemberitahuan). Di production tanpa login, admin tertutup.
- **Dokumen PPDB**: file tetap privat. Admin membukanya lewat *signed URL* 5 menit (`getDocumentLinks`), bukan tautan permanen.
- **Service role** hanya dipakai di server (`src/lib/supabase/admin.ts` dengan `server-only`).

## Modul yang berfungsi

| Menu | Fitur | Tabel |
| --- | --- | --- |
| Dashboard | Statistik RA A / RA B / total dari database, pendaftar terbaru, jumlah menunggu verifikasi | `students`, `ppdb_registrations` |
| Pendaftaran | Daftar dengan cari dan filter status, detail pendaftar, buka dokumen (signed URL), ubah status + catatan | `ppdb_registrations` |
| Data Siswa | Daftar, tambah, ubah, hapus, tanda DEMO | `students` |
| Profil Sekolah | Visi, misi (satu per baris), ringkasan sambutan, Kepala RA | `school_profile` |
| Guru | Tambah, ubah, hapus, foto, urutan, tanda Kepala RA | `teachers` |
| Program | Program unggulan dan keunggulan | `programs` |
| Fasilitas | Tambah, ubah, hapus, foto opsional | `facilities` |
| Kurikulum | Bagian kurikulum berisi paragraf dan tautan dokumen | `curriculum_sections` |
| Berita | Tambah, ubah, hapus, tayangkan/sembunyikan, unggulan, tanggal | `news` |
| Galeri | Album dengan kategori dan daftar ID foto | `gallery_albums` |
| Pengaturan PPDB | Buka/tutup, periode, patokan usia, dokumen wajib, kuota | `ppdb_settings` |
| Pengaturan Akun | Nama tampilan dan ubah kata sandi | `admin_users`, auth |

Tombol hanya aktif bila benar-benar menyimpan. Semua form memvalidasi ulang di server (Zod) dan menampilkan pesan hasil.

## Halaman publik membaca database

`src/lib/content/sources.ts` membaca database lebih dulu, lalu **jatuh ke file statis** di `src/content/` bila database kosong atau belum diatur. Jadi website tetap tampil sebelum Supabase diisi, dan berubah saat admin menyimpan (dibantu `revalidatePath`).

## Data siswa

- Migration mengisi 15 siswa **DEMO** (9 RA A, 6 RA B) sesuai jumlah dari sekolah, dengan nama sintetis dan tanda `is_demo = true`.
- Hapus atau ganti dengan data asli lewat menu Data Siswa. Jangan menampilkan data anak asli tanpa izin.

## Cara memasang

1. Isi `.env.local` dengan kunci Supabase (lihat `docs/PANDUAN-SUPABASE.md`).
2. Jalankan `supabase/migrations/0001_ppdb.sql` lalu `0002_admin.sql` di SQL Editor.
3. Buat akun admin di Supabase Auth dan daftarkan UID-nya di `admin_users`.
4. `npm run dev`, buka http://localhost:3000/admin lalu login.

## Pengujian yang dilakukan

- `npm run typecheck`, `npm run lint`, `npm test` (33 tes), `npm run build`: lolos.
- Semua rute admin dibuka di Chrome: tanpa galat konsol dan tanpa overflow di desktop (1280 px) dan HP (390 px).
- Production (`npm run start`): `/admin` tanpa sesi diarahkan ke `/admin/login` (terbukti dari payload redirect `NEXT_REDIRECT;replace;/admin/login`).
- Tanpa Supabase terisi: setiap halaman admin menampilkan pemberitahuan "Database belum disiapkan" dan data cadangan, bukan error.

## Yang belum diuji di sini

Lingkungan ini tidak punya Supabase/PostgreSQL, jadi login sungguhan, penyimpanan CRUD ke database, dan policy storage belum diuji end-to-end. Migration juga belum dijalankan di database nyata. Uji di project Supabase Anda dan laporkan pesan error bila ada.

## Tahap 6

Integrasi akhir, pengujian menyeluruh, keamanan, dan finalisasi.
