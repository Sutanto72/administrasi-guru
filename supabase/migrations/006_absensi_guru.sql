-- =============================================================================
-- ADMINISTRASI GURU SMAN 2 BUAY BAHUGA
-- Migrasi 006: Kehadiran Guru Harian (Guru Piket -> Waka Kurikulum)
-- Aman dijalankan ulang (Idempoten).
-- PENTING: Jalankan setelah 001–005 (khusus pengguna lama cukup jalankan file ini).
-- =============================================================================

create table if not exists public.teacher_attendance (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid references public.teachers(id) on delete set null,
  teacher_name text not null,
  teacher_nip text,
  attendance_date date not null default current_date,
  period_info text default 'Seharian',
  status text not null check (status in ('Hadir', 'Sakit', 'Izin', 'Alpha', 'Dinas Keluar')),
  notes text,
  substitute_info text,
  academic_year_label text not null default '2026/2027',
  recorded_by uuid references public.profiles(id) on delete set null,
  recorded_by_name text not null default 'Guru Piket',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_teacher_attendance_date
  on public.teacher_attendance (attendance_date desc);

create index if not exists idx_teacher_attendance_status
  on public.teacher_attendance (status);

create index if not exists idx_teacher_attendance_teacher
  on public.teacher_attendance (teacher_id);

drop trigger if exists trg_teacher_attendance_updated on public.teacher_attendance;
create trigger trg_teacher_attendance_updated
  before update on public.teacher_attendance
  for each row execute function public.set_updated_at();

alter table public.teacher_attendance enable row level security;

drop policy if exists "teacher_attendance_staff_read" on public.teacher_attendance;
create policy "teacher_attendance_staff_read" on public.teacher_attendance
  for select using (public.is_staff());

drop policy if exists "teacher_attendance_piket_insert" on public.teacher_attendance;
create policy "teacher_attendance_piket_insert" on public.teacher_attendance
  for insert with check (
    auth.uid() is not null
    and public.has_role(array['admin_sekolah', 'guru_piket', 'waka_kurikulum', 'tata_usaha'])
  );

drop policy if exists "teacher_attendance_piket_update" on public.teacher_attendance;
create policy "teacher_attendance_piket_update" on public.teacher_attendance
  for update using (
    recorded_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'waka_kurikulum', 'tata_usaha'])
  )
  with check (
    recorded_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'waka_kurikulum', 'tata_usaha'])
  );

drop policy if exists "teacher_attendance_admin_delete" on public.teacher_attendance;
create policy "teacher_attendance_admin_delete" on public.teacher_attendance
  for delete using (
    recorded_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'waka_kurikulum', 'tata_usaha'])
  );
