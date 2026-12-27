-- =============================================================================
-- ADMINISTRASI GURU SMAN 2 BUAY BAHUGA
-- Migrasi 009: Kolom Penugasan Guru (Wali Kelas & Mata Pelajaran)
-- Aman dijalankan ulang (idempoten).
-- =============================================================================

alter table public.teachers
  add column if not exists homeroom_class text;

alter table public.teachers
  add column if not exists subject_names text[] not null default array[]::text[];

-- Cegah duplikasi baris guru aktif untuk akun login yang sama
create unique index if not exists idx_teachers_active_user_id
  on public.teachers (user_id)
  where deleted_at is null and user_id is not null;
