-- =============================================================================
-- ADMINISTRASI GURU SMAN 2 BUAY BAHUGA
-- Migrasi 005: Operasional Harian (Jurnal Mengajar, Jadwal, Pengumuman,
-- Kalender Akademik, Tugas & Pengumpulan Siswa) — Aman Dijalankan Ulang (Idempoten)
-- PENTING: Jalankan setelah 001–004 (khusus pengguna lama cukup jalankan file ini).
-- =============================================================================

-- Penambahan kolom opsional yang aman pada tabel eksisting
alter table public.assignments
  add column if not exists created_by_name text;

alter table public.academic_calendars
  add column if not exists notes text;

-- -----------------------------------------------------------------------------
-- 1. JURNAL MENGAJAR HARIAN GURU
-- -----------------------------------------------------------------------------
create table if not exists public.teaching_journals (
  id uuid primary key default gen_random_uuid(),
  journal_date date not null default current_date,
  lesson_period text not null default '1-2',
  class_name text not null,
  subject_name text not null,
  semester_name text not null default 'Ganjil' check (semester_name in ('Ganjil', 'Genap')),
  academic_year_label text not null default '2026/2027',
  topic text not null,
  learning_summary text not null,
  present_count integer not null default 0 check (present_count >= 0),
  sick_count integer not null default 0 check (sick_count >= 0),
  permit_count integer not null default 0 check (permit_count >= 0),
  alpha_count integer not null default 0 check (alpha_count >= 0),
  notes text,
  created_by uuid references public.profiles(id) on delete set null,
  created_by_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_teaching_journals_date
  on public.teaching_journals (journal_date desc);
create index if not exists idx_teaching_journals_class_subject
  on public.teaching_journals (class_name, subject_name);

drop trigger if exists trg_teaching_journals_updated on public.teaching_journals;
create trigger trg_teaching_journals_updated
  before update on public.teaching_journals
  for each row execute function public.set_updated_at();

alter table public.teaching_journals enable row level security;

drop policy if exists "teaching_journals_staff_read" on public.teaching_journals;
create policy "teaching_journals_staff_read" on public.teaching_journals
  for select using (public.is_staff());

drop policy if exists "teaching_journals_teacher_insert" on public.teaching_journals;
create policy "teaching_journals_teacher_insert" on public.teaching_journals
  for insert with check (
    auth.uid() is not null
    and created_by = auth.uid()
    and public.has_role(array['admin_sekolah', 'guru_mapel', 'wali_kelas', 'guru_piket', 'waka_kurikulum'])
  );

drop policy if exists "teaching_journals_owner_update" on public.teaching_journals;
create policy "teaching_journals_owner_update" on public.teaching_journals
  for update using (
    created_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'waka_kurikulum'])
  )
  with check (
    created_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'waka_kurikulum'])
  );

drop policy if exists "teaching_journals_owner_delete" on public.teaching_journals;
create policy "teaching_journals_owner_delete" on public.teaching_journals
  for delete using (
    created_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'waka_kurikulum'])
  );

-- -----------------------------------------------------------------------------
-- 2. JADWAL PELAJARAN
-- -----------------------------------------------------------------------------
create table if not exists public.class_schedules (
  id uuid primary key default gen_random_uuid(),
  day_name text not null check (day_name in ('Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu')),
  period_label text not null,
  start_time text not null,
  end_time text not null,
  class_name text not null,
  subject_name text not null,
  teacher_name text not null,
  room text,
  semester_name text not null default 'Ganjil' check (semester_name in ('Ganjil', 'Genap')),
  academic_year_label text not null default '2026/2027',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_class_schedules_class_day
  on public.class_schedules (class_name, day_name);

drop trigger if exists trg_class_schedules_updated on public.class_schedules;
create trigger trg_class_schedules_updated
  before update on public.class_schedules
  for each row execute function public.set_updated_at();

alter table public.class_schedules enable row level security;

drop policy if exists "class_schedules_public_read" on public.class_schedules;
create policy "class_schedules_public_read" on public.class_schedules
  for select using (true);

drop policy if exists "class_schedules_staff_write" on public.class_schedules;
create policy "class_schedules_staff_write" on public.class_schedules
  for all using (
    public.has_role(array['admin_sekolah', 'tata_usaha', 'waka_kurikulum'])
    or created_by = auth.uid()
  )
  with check (
    public.has_role(array['admin_sekolah', 'tata_usaha', 'waka_kurikulum', 'guru_mapel'])
  );

-- -----------------------------------------------------------------------------
-- 3. PAPAN PENGUMUMAN SEKOLAH
-- -----------------------------------------------------------------------------
create table if not exists public.school_announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  category text not null default 'Umum' check (category in ('Umum', 'Akademik', 'Tugas', 'Ujian', 'Kegiatan')),
  audience text not null default 'semua' check (audience in ('semua', 'guru', 'murid')),
  target_class text,
  is_pinned boolean not null default false,
  expires_at date,
  created_by uuid references public.profiles(id) on delete set null,
  created_by_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_school_announcements_created
  on public.school_announcements (is_pinned desc, created_at desc);

drop trigger if exists trg_school_announcements_updated on public.school_announcements;
create trigger trg_school_announcements_updated
  before update on public.school_announcements
  for each row execute function public.set_updated_at();

alter table public.school_announcements enable row level security;

drop policy if exists "school_announcements_scoped_read" on public.school_announcements;
create policy "school_announcements_scoped_read" on public.school_announcements
  for select using (
    audience = 'semua'
    or (audience = 'murid' and (auth.uid() is not null))
    or public.is_staff()
  );

drop policy if exists "school_announcements_staff_insert" on public.school_announcements;
create policy "school_announcements_staff_insert" on public.school_announcements
  for insert with check (
    auth.uid() is not null
    and created_by = auth.uid()
    and public.is_staff()
  );

drop policy if exists "school_announcements_owner_delete" on public.school_announcements;
create policy "school_announcements_owner_delete" on public.school_announcements
  for delete using (
    created_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'tata_usaha', 'waka_kurikulum', 'waka_kesiswaan'])
  );

-- -----------------------------------------------------------------------------
-- 4. KEBIJAKAN RLS TAMBAHAN UNTUK TABEL EKSISTING (Kalender, Tugas, Pengumpulan)
-- -----------------------------------------------------------------------------
alter table public.academic_calendars enable row level security;

drop policy if exists "academic_calendars_public_read" on public.academic_calendars;
create policy "academic_calendars_public_read" on public.academic_calendars
  for select using (true);

drop policy if exists "academic_calendars_admin_write" on public.academic_calendars;
create policy "academic_calendars_admin_write" on public.academic_calendars
  for all using (
    public.has_role(array['admin_sekolah', 'tata_usaha', 'waka_kurikulum', 'waka_kesiswaan'])
  )
  with check (
    public.has_role(array['admin_sekolah', 'tata_usaha', 'waka_kurikulum', 'waka_kesiswaan'])
  );

drop policy if exists "assignments_scoped_read" on public.assignments;
create policy "assignments_scoped_read" on public.assignments
  for select using (public.is_staff() or is_published = true);

drop policy if exists "assignments_teacher_write" on public.assignments;
create policy "assignments_teacher_write" on public.assignments
  for all using (
    public.has_role(array['admin_sekolah', 'waka_kurikulum'])
    or created_by = auth.uid()
  )
  with check (
    public.has_role(array['admin_sekolah', 'waka_kurikulum', 'guru_mapel', 'wali_kelas', 'pembimbing_osn'])
  );

alter table public.assignment_submissions enable row level security;

drop policy if exists "submissions_scoped_read" on public.assignment_submissions;
create policy "submissions_scoped_read" on public.assignment_submissions
  for select using (
    public.is_staff()
    or exists (
      select 1 from public.students s
      where s.id = student_id and s.user_id = auth.uid()
    )
  );

drop policy if exists "submissions_student_insert" on public.assignment_submissions;
create policy "submissions_student_insert" on public.assignment_submissions
  for insert with check (
    exists (
      select 1 from public.students s
      where s.id = student_id and s.user_id = auth.uid()
    )
  );

drop policy if exists "submissions_teacher_update" on public.assignment_submissions;
create policy "submissions_teacher_update" on public.assignment_submissions
  for update using (
    public.has_role(array['admin_sekolah', 'guru_mapel', 'waka_kurikulum', 'wali_kelas'])
  )
  with check (
    public.has_role(array['admin_sekolah', 'guru_mapel', 'waka_kurikulum', 'wali_kelas'])
  );
