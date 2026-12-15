-- ============================================================
-- Tahap 5b: izin akses untuk service_role
-- Jalankan setelah 0001_ppdb.sql dan 0002_admin.sql.
--
-- Kenapa perlu: Row Level Security (RLS) dilewati oleh service_role, tetapi
-- izin tabel (GRANT) tetap wajib ada. Tanpa ini REST API menolak dengan
-- "permission denied for table ..." sehingga dashboard admin gagal membaca database.
--
-- anon dan authenticated TIDAK diberi izin: semua akses data lewat server.
-- ============================================================

grant usage on schema public to service_role;

do $$
declare
  t text;
begin
  foreach t in array array[
    'ppdb_settings', 'ppdb_registrations',
    'admin_users', 'students', 'school_profile', 'teachers', 'programs',
    'facilities', 'curriculum_sections', 'news', 'gallery_albums'
  ]
  loop
    if to_regclass('public.' || t) is not null then
      execute format('grant all privileges on table public.%I to service_role', t);
    end if;
  end loop;
end $$;
