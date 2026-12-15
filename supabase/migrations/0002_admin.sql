-- ============================================================
-- Tahap 5: dashboard admin RA Islamic Cendekia Bojonegoro
-- Jalankan setelah 0001_ppdb.sql (Supabase Dashboard > SQL Editor).
-- Aman dijalankan ulang: IF NOT EXISTS / ON CONFLICT / DROP POLICY IF EXISTS.
--
-- Keamanan:
--  - anon/authenticated TIDAK punya akses langsung ke tabel ini (RLS tanpa policy).
--  - Semua akses dashboard lewat server memakai service role setelah mengecek
--    tabel admin_users. Dokumen PPDB dibuka lewat signed URL berbatas waktu.
-- ============================================================

-- ---------- 1. Daftar admin ----------
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  email text not null,
  name text not null default 'Admin',
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
revoke all on public.admin_users from anon, authenticated;

-- ---------- 2. Data siswa ----------
create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  group_name text not null check (group_name in ('RA A', 'RA B')),
  gender text not null check (gender in ('L', 'P')),
  birth_date date,
  parent_name text,
  parent_phone text,
  photo_path text,
  status text not null default 'aktif' check (status in ('aktif', 'lulus', 'pindah', 'nonaktif')),
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists students_group_idx on public.students (group_name, status);

alter table public.students enable row level security;
revoke all on public.students from anon, authenticated;

-- ---------- 3. Konten profil (satu baris) ----------
create table if not exists public.school_profile (
  id boolean primary key default true check (id),
  vision text not null default '',
  missions text[] not null default '{}',
  welcome_excerpt text not null default '',
  headmaster_name text not null default '',
  headmaster_role text not null default '',
  updated_at timestamptz not null default now()
);

insert into public.school_profile (id) values (true) on conflict (id) do nothing;

alter table public.school_profile enable row level security;
revoke all on public.school_profile from anon, authenticated;

-- ---------- 4. Guru ----------
create table if not exists public.teachers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null default 'Guru',
  photo_id text,
  is_head boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.teachers enable row level security;
revoke all on public.teachers from anon, authenticated;

-- ---------- 5. Program unggulan ----------
create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  kind text not null default 'unggulan' check (kind in ('unggulan', 'keunggulan')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.programs enable row level security;
revoke all on public.programs from anon, authenticated;

-- ---------- 6. Fasilitas ----------
create table if not exists public.facilities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  photo_id text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.facilities enable row level security;
revoke all on public.facilities from anon, authenticated;

-- ---------- 7. Kurikulum ----------
create table if not exists public.curriculum_sections (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  paragraphs text[] not null default '{}',
  document_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.curriculum_sections enable row level security;
revoke all on public.curriculum_sections from anon, authenticated;

-- ---------- 8. Berita ----------
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  body text[] not null default '{}',
  category text not null default 'Kegiatan',
  cover_photo_id text,
  album_slug text,
  published_at date,
  is_published boolean not null default true,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.news enable row level security;
revoke all on public.news from anon, authenticated;

-- ---------- 9. Album galeri ----------
create table if not exists public.gallery_albums (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null default 'Belajar',
  description text,
  photo_ids text[] not null default '{}',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.gallery_albums enable row level security;
revoke all on public.gallery_albums from anon, authenticated;

-- ---------- 10. Trigger updated_at ----------
drop trigger if exists students_updated_at on public.students;
create trigger students_updated_at before update on public.students
  for each row execute function public.set_updated_at();

drop trigger if exists school_profile_updated_at on public.school_profile;
create trigger school_profile_updated_at before update on public.school_profile
  for each row execute function public.set_updated_at();

drop trigger if exists news_updated_at on public.news;
create trigger news_updated_at before update on public.news
  for each row execute function public.set_updated_at();

-- ---------- 11. Dokumen PPDB: hanya admin yang boleh membaca ----------
-- File tetap privat. Policy ini mengizinkan pengguna login yang terdaftar admin
-- membuat signed URL untuk dokumen pendaftar. Anon tetap tidak bisa.
drop policy if exists "ppdb_documents_admin_read" on storage.objects;
create policy "ppdb_documents_admin_read" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'ppdb-documents'
    and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
  );

-- ---------- 12. Contoh data siswa (DEMO) ----------
-- 15 anak sesuai data sekolah (9 RA A + 6 RA B), nama sintetis.
-- Hapus atau ganti dengan data asli lewat dashboard (menu Data Siswa).
insert into public.students (name, group_name, gender, is_demo)
select v.name, v.grp, v.gender, true
from (values
  ('Aisyah Putri', 'RA A', 'P'),
  ('Muhammad Rizky', 'RA A', 'L'),
  ('Fatimah Azzahra', 'RA A', 'P'),
  ('Ahmad Fauzan', 'RA A', 'L'),
  ('Khadijah Salsabila', 'RA A', 'P'),
  ('Yusuf Ibrahim', 'RA A', 'L'),
  ('Maryam Aulia', 'RA A', 'P'),
  ('Hasan Al-Farizi', 'RA A', 'L'),
  ('Zahra Nabila', 'RA A', 'P'),
  ('Abdullah Hakim', 'RA B', 'L'),
  ('Siti Hajar', 'RA B', 'P'),
  ('Umar Faruq', 'RA B', 'L'),
  ('Salma Kamila', 'RA B', 'P'),
  ('Ali Zainal', 'RA B', 'L'),
  ('Nafisa Zahia', 'RA B', 'P')
) as v(name, grp, gender)
where not exists (select 1 from public.students);

-- ---------- 13. Cara membuat akun admin pertama ----------
-- 1) Supabase Dashboard > Authentication > Users > Add user (isi email + kata sandi).
-- 2) Salin User UID, lalu jalankan:
--    insert into public.admin_users (user_id, email, name)
--    values ('<user-uid>', 'email@contoh.com', 'Nama Admin');
