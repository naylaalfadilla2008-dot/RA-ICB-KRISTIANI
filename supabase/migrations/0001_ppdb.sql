-- ============================================================
-- PPDB online RA Islamic Cendekia Bojonegoro (Tahap 4)
-- Jalankan di Supabase Dashboard > SQL Editor (satu kali).
-- Aman dijalankan ulang: semua perintah memakai IF NOT EXISTS / ON CONFLICT.
--
-- Prinsip keamanan:
--  - Tabel pendaftaran TIDAK dapat dibaca/ditulis publik (RLS aktif tanpa policy).
--  - Hanya server (service role key) yang mengakses data pendaftaran.
--  - Dokumen pribadi disimpan di bucket privat.
-- ============================================================

-- ---------- 1. Pengaturan PPDB (satu baris) ----------
create table if not exists public.ppdb_settings (
  id boolean primary key default true check (id),
  academic_year text not null default '2026/2027',
  registration_open boolean not null default true,
  opens_at date,
  closes_at date,
  age_cutoff_month integer not null default 7 check (age_cutoff_month between 1 and 12),
  age_cutoff_day integer not null default 1 check (age_cutoff_day between 1 and 31),
  require_birth_certificate boolean not null default false,
  require_family_card boolean not null default false,
  quota integer check (quota is null or quota > 0),
  updated_at timestamptz not null default now()
);

insert into public.ppdb_settings (id) values (true) on conflict (id) do nothing;

alter table public.ppdb_settings enable row level security;
revoke all on public.ppdb_settings from anon, authenticated;

-- ---------- 2. Pendaftaran ----------
create table if not exists public.ppdb_registrations (
  id uuid primary key default gen_random_uuid(),
  registration_number text not null unique
    check (registration_number ~ '^PPDB-[0-9]{4}-[0-9A-Z]{6}$'),
  academic_year text not null,

  -- Data calon siswa
  child_name text not null,
  child_nickname text,
  gender text not null check (gender in ('L', 'P')),
  birth_place text not null,
  birth_date date not null,
  group_target text not null check (group_target in ('RA A', 'RA B')),
  address text not null,
  health_notes text,

  -- Data orang tua / wali
  parent_name text not null,
  parent_relation text not null check (parent_relation in ('Ayah', 'Ibu', 'Wali')),
  parent_phone text not null,
  parent_email text,

  -- Dokumen (path di bucket privat ppdb-documents)
  photo_path text not null,
  birth_certificate_path text,
  family_card_path text,
  father_ktp_path text,
  mother_ktp_path text,

  -- Status yang diubah admin
  status text not null default 'menunggu'
    check (status in ('menunggu', 'diverifikasi', 'diterima', 'ditolak')),
  status_note text,

  consented_at timestamptz not null,
  ip_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists ppdb_registrations_created_at_idx on public.ppdb_registrations (created_at desc);
create index if not exists ppdb_registrations_status_idx on public.ppdb_registrations (status);
create index if not exists ppdb_registrations_ip_hash_idx on public.ppdb_registrations (ip_hash, created_at desc);

alter table public.ppdb_registrations enable row level security;
revoke all on public.ppdb_registrations from anon, authenticated;

-- Tidak ada policy sama sekali: anon/authenticated tidak bisa membaca atau menulis.
-- Service role (hanya di server) melewati RLS.
-- Tahap 5: tambahkan policy SELECT untuk admin yang sudah login bila diperlukan.

-- ---------- 3. Perbarui updated_at otomatis ----------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists ppdb_settings_updated_at on public.ppdb_settings;
create trigger ppdb_settings_updated_at
  before update on public.ppdb_settings
  for each row execute function public.set_updated_at();

drop trigger if exists ppdb_registrations_updated_at on public.ppdb_registrations;
create trigger ppdb_registrations_updated_at
  before update on public.ppdb_registrations
  for each row execute function public.set_updated_at();

-- ---------- 4. Storage dokumen (bucket privat) ----------
insert into storage.buckets (id, name, public)
values ('ppdb-documents', 'ppdb-documents', false)
on conflict (id) do nothing;

-- Tidak ada policy storage.objects untuk bucket ini:
-- anon/authenticated tidak dapat membaca atau mengunggah. Hanya service role.
-- Tahap 5: admin yang login boleh membaca lewat policy SELECT yang memeriksa role admin.

-- ---------- 5. Catatan retensi data ----------
-- Dokumen pendaftar disarankan dihapus setelah proses PPDB selesai atau
-- setelah anak tidak melanjutkan pendaftaran. Admin dapat melakukannya di Tahap 5.
