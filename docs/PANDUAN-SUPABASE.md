# Mengatur Supabase untuk PPDB (panduan pemula)

PPDB online menyimpan data di **Supabase** (database + penyimpanan file). Pada Tahap 4, website
tetap bisa dibuka tanpa Supabase, tetapi pendaftaran dan cek status hanya bekerja setelah Supabase diisi.
Ikuti langkah ini sekali saja.

## 1. Buat akun dan project

1. Buka https://supabase.com lalu klik **Start your project** dan daftar dengan email atau GitHub.
2. Klik **New project**. Isi:
   - **Name**: `ra-icb` (atau nama lain).
   - **Database Password**: kata sandi kuat. **Simpan** di tempat aman.
   - **Region**: pilih Singapore (terdekat).
3. Tunggu 1-2 menit sampai project selesai dibuat.

## 2. Ambil kunci API

1. Di project, buka **Project Settings** (ikon roda gigi) > **API**.
2. Salin dua nilai:
   - **Project URL** (contoh `https://abcdefgh.supabase.co`).
   - **anon public** key (kunci aman untuk browser).
3. Di halaman yang sama, di bagian **service_role**, klik **Reveal** lalu salin.
   Kunci ini **RAHASIA**: hanya untuk server, jangan dibagikan atau dimasukkan ke kode browser.

## 3. Isi file `.env.local`

Buka file `.env.local` di VS Code (kalau belum ada: `copy .env.example .env.local` di PowerShell), lalu isi:

```
NEXT_PUBLIC_SUPABASE_URL=https://abcdefgh.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=isi-anon-key
SUPABASE_SERVICE_ROLE_KEY=isi-service-role-key
```

Simpan file, lalu hentikan server dev (Ctrl + C) dan jalankan lagi `npm run dev`.

## 4. Buat tabel dan penyimpanan file

1. Di Supabase, buka **SQL Editor** > **New query**.
2. Buka file `supabase/migrations/0001_ppdb.sql` di VS Code, salin seluruh isinya.
3. Tempel ke SQL Editor, lalu klik **Run**. Harusnya muncul "Success. No rows returned".
4. Periksa di **Table Editor**: ada tabel `ppdb_settings` dan `ppdb_registrations`.
5. Periksa di **Storage**: ada bucket privat `ppdb-documents`.

## 4b. Siapkan dashboard admin (Tahap 5)

1. Jalankan juga `supabase/migrations/0002_admin.sql` lalu `supabase/migrations/0003_grants.sql` di SQL Editor (berurutan setelah `0001_ppdb.sql`).
2. Buat akun admin: Supabase > **Authentication** > **Users** > **Add user**, isi email dan kata sandi.
3. Salin **User UID** akun itu, lalu di SQL Editor jalankan (ganti nilainya):
   `insert into public.admin_users (user_id, email, name) values ('<user-uid>', 'email@contoh.com', 'Nama Admin');`
4. Buka http://localhost:3000/admin/login dan masuk dengan akun tadi.

Tanpa akun admin, area /admin di production tetap tertutup (dialihkan ke login). Saat `npm run dev` tampilannya bisa dibuka untuk pratinjau.

## 5. Uji

1. Jalankan `npm run dev`, buka http://localhost:3000/ppdb/daftar.
2. Isi formulir, unggah pas foto 3x4 (JPG/PNG/WebP, maks 2 MB), lalu kirim.
3. Nomor pendaftaran muncul. Coba cek di /ppdb/cek-status.
4. Lihat data di Supabase: **Table Editor** > `ppdb_registrations`. File ada di **Storage** > `ppdb-documents`.

## Keamanan (sudah diatur di migration)

- Tabel pendaftaran **tidak bisa dibaca publik**. Row Level Security aktif tanpa policy.
- Bucket dokumen **privat**. Hanya server (service role) yang bisa mengunggah dan membaca.
- Dokumen diberi nama acak (`PPDB-2026-XXXXXX/pas-foto.jpg`), bukan nama anak.
- Data pendaftaran hanya ditampilkan ke admin di dashboard (Tahap 5).

## Bila ada error

| Pesan | Arti | Solusi |
| --- | --- | --- |
| `relation "ppdb_registrations" does not exist` | Migration belum dijalankan | Ulangi langkah 4 |
| `new row violates row-level security policy` | Tabel diakses tanpa service role | Pastikan `SUPABASE_SERVICE_ROLE_KEY` terisi |
| `Bucket not found` | Bucket belum dibuat | Jalankan migration lagi (bagian storage) |
| `Invalid API key` | Kunci salah atau ada spasi | Salin ulang kunci dari Supabase |
| Pendaftaran menampilkan "PPDB belum siap" | `ppdb_settings` kosong | Jalankan migration (membuat baris pengaturan otomatis) |
| Admin: "Gagal membaca database" / `permission denied for table` | Izin tabel belum diberikan | Jalankan `supabase/migrations/0003_grants.sql` |
