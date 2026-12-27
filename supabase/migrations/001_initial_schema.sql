-- =============================================================================
-- ADMINISTRASI GURU SMAN 2 BUAY BAHUGA
-- Migrasi 001: Skema Database Inti PostgreSQL (Supabase)
-- Prinsip: Satu Data Sekolah, Terhubung ke Seluruh Ruang Aplikasi
-- =============================================================================

create extension if not exists "pgcrypto";

-- Helper untuk updated_at otomatis
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- 1. IDENTITAS SEKOLAH, TAHUN AJARAN, PENGGUNA & HAK AKSES
-- -----------------------------------------------------------------------------
create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'SMAN 2 Buay Bahuga',
  npsn text,
  district text not null default 'Buay Bahuga',
  regency text not null default 'Way Kanan',
  province text not null default 'Lampung',
  country text not null default 'Indonesia',
  address text,
  phone text,
  email text,
  website text,
  principal_name text,
  principal_nip text,
  logo_url text,
  letterhead_header text,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.academic_years (
  id uuid primary key default gen_random_uuid(),
  label text not null unique, -- Contoh: 2026/2027
  is_active boolean not null default false,
  is_archived boolean not null default false,
  start_date date,
  end_date date,
  calendar_source text,
  verified_by uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.semesters (
  id uuid primary key default gen_random_uuid(),
  academic_year_id uuid not null references public.academic_years(id) on delete cascade,
  name text not null check (name in ('Ganjil', 'Genap')),
  is_active boolean not null default false,
  start_date date,
  end_date date,
  unique (academic_year_id, name)
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text,
  nip text,
  phone text,
  avatar_url text,
  must_change_password boolean not null default true,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in (
    'admin_sekolah',
    'tata_usaha',
    'guru_mapel',
    'guru_piket',
    'wali_kelas',
    'guru_bk',
    'waka_kurikulum',
    'waka_kesiswaan',
    'waka_sarpras',
    'waka_humas',
    'pengawas_ujian',
    'pembimbing_osn',
    'pembina_osis',
    'pembina_ekskul',
    'murid'
  )),
  scope_ref text not null default '', -- opsional: classroom_id / subject_id / ekskul_id / osn_branch
  assigned_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  unique (user_id, role, scope_ref)
);

create table if not exists public.role_permissions (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  resource text not null,
  action text not null check (action in ('read', 'create', 'update', 'delete', 'export', 'approve')),
  unique (role, resource, action)
);

create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  code text unique,
  name text not null unique,
  category text not null default 'Wajib' check (category in ('Wajib', 'Pilihan', 'Muatan Lokal', 'Layanan')),
  phases text[] not null default array['E', 'F'],
  grades text[] not null default array['X', 'XI', 'XII'],
  kktp_default numeric(5,2),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.classrooms (
  id uuid primary key default gen_random_uuid(),
  academic_year_id uuid not null references public.academic_years(id) on delete cascade,
  name text not null, -- X1..X10, XI1..XI10, XII1..XII10
  grade_level text not null check (grade_level in ('X', 'XI', 'XII')),
  phase text not null check (phase in ('E', 'F')),
  room_number text,
  capacity integer not null default 36,
  homeroom_teacher_id uuid,
  created_at timestamptz not null default now(),
  unique (academic_year_id, name)
);

create table if not exists public.teachers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  full_name text not null,
  nip text,
  nuptk text,
  employment_status text not null default 'PNS' check (employment_status in ('PNS', 'PPPK', 'GTT', 'Honorer', 'Lainnya')),
  primary_subject_id uuid references public.subjects(id) on delete set null,
  assigned_classes text[] not null default array[]::text[],
  extra_positions text[] not null default array[]::text[],
  phone text,
  email text,
  academic_year_id uuid references public.academic_years(id) on delete set null,
  is_active boolean not null default true,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  full_name text not null,
  nis text not null,
  nisn text not null,
  gender text not null check (gender in ('L', 'P')),
  birth_place text,
  birth_date date,
  classroom_id uuid references public.classrooms(id) on delete set null,
  class_name text not null,
  academic_year_id uuid references public.academic_years(id) on delete set null,
  guardian_name text,
  guardian_phone text,
  address text,
  status text not null default 'Aktif' check (status in ('Aktif', 'Mutasi Masuk', 'Mutasi Keluar', 'Lulus', 'Alumni', 'Nonaktif')),
  account_activated boolean not null default false,
  activation_approved_by uuid references public.profiles(id) on delete set null,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Mencegah duplikasi NISN untuk siswa aktif
create unique index if not exists idx_students_active_nisn
  on public.students (nisn)
  where deleted_at is null and status = 'Aktif';

create table if not exists public.guardians (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  full_name text not null,
  relationship text not null default 'Orang Tua',
  phone text,
  email text,
  address text,
  created_at timestamptz not null default now()
);

create table if not exists public.class_memberships (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  classroom_id uuid not null references public.classrooms(id) on delete cascade,
  academic_year_id uuid not null references public.academic_years(id) on delete cascade,
  status text not null default 'Aktif',
  joined_at timestamptz not null default now(),
  unique (student_id, academic_year_id)
);

create table if not exists public.teacher_assignments (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.teachers(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete cascade,
  classroom_id uuid not null references public.classrooms(id) on delete cascade,
  academic_year_id uuid not null references public.academic_years(id) on delete cascade,
  semester_name text not null check (semester_name in ('Ganjil', 'Genap')),
  hours_per_week integer default 2,
  unique (teacher_id, subject_id, classroom_id, academic_year_id, semester_name)
);

create table if not exists public.homeroom_assignments (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.teachers(id) on delete cascade,
  classroom_id uuid not null references public.classrooms(id) on delete cascade,
  academic_year_id uuid not null references public.academic_years(id) on delete cascade,
  unique (classroom_id, academic_year_id)
);

-- -----------------------------------------------------------------------------
-- 2. ADMINISTRASI SEKOLAH, PRESENSI, KEDISIPLINAN & SURAT PANGGILAN
-- -----------------------------------------------------------------------------
create table if not exists public.attendance_daily (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  classroom_id uuid references public.classrooms(id) on delete set null,
  academic_year_id uuid references public.academic_years(id) on delete set null,
  attendance_date date not null,
  status text not null check (status in ('H', 'S', 'I', 'A', 'T')),
  notes text,
  recorded_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  unique (student_id, attendance_date)
);

create table if not exists public.attendance_lessons (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  subject_id uuid references public.subjects(id) on delete set null,
  classroom_id uuid references public.classrooms(id) on delete set null,
  academic_year_id uuid references public.academic_years(id) on delete set null,
  semester_name text check (semester_name in ('Ganjil', 'Genap')),
  lesson_date date not null,
  lesson_period integer not null default 1,
  status text not null check (status in ('Hadir', 'Sakit', 'Izin', 'Alpa', 'Terlambat')),
  notes text,
  recorded_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  unique (student_id, subject_id, lesson_date, lesson_period)
);

create table if not exists public.attendance_events (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  event_date date not null,
  event_type text not null,
  source_module text not null,
  description text,
  recorded_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.late_arrivals (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  classroom_id uuid references public.classrooms(id) on delete set null,
  arrival_date date not null default current_date,
  arrival_time time not null default current_time,
  reason text,
  action_taken text,
  duty_teacher_name text,
  recorded_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.leave_permissions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  classroom_id uuid references public.classrooms(id) on delete set null,
  leave_date date not null default current_date,
  leave_time time not null default current_time,
  return_time time,
  purpose text not null,
  destination text,
  approved_by_name text not null,
  notes text,
  recorded_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.discipline_incidents (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  classroom_id uuid references public.classrooms(id) on delete set null,
  incident_date date not null default current_date,
  incident_time time,
  incident_type text not null,
  location text,
  chronology text not null,
  initial_action text,
  follow_up_status text not null default 'Belum Ditindaklanjuti' check (follow_up_status in ('Belum Ditindaklanjuti', 'Dalam Pembinaan', 'Selesai')),
  ai_recommendation text,
  visible_to_student boolean not null default false,
  student_clarification text,
  is_confidential_bk boolean not null default false,
  recorded_by_name text,
  recorded_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.student_interventions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  incident_id uuid references public.discipline_incidents(id) on delete set null,
  intervention_type text not null check (intervention_type in ('Wali Kelas', 'BK Individu', 'BK Kelompok', 'BK Akademik', 'Bimbingan Karier', 'Bimbingan Sosial', 'Waka Kesiswaan')),
  summary text not null,
  action_plan text,
  progress_notes text,
  is_confidential boolean not null default true,
  handled_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.parent_summons (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  classroom_id uuid references public.classrooms(id) on delete set null,
  letter_number text,
  parent_name text not null,
  reason text not null,
  trigger_rule text, -- contoh: 'Alpa > 7 hari/bulan' atau 'Alpa 4 hari berturut-turut'
  meeting_date date,
  meeting_time text,
  meeting_place text default 'Ruang BK / Wali Kelas SMAN 2 Buay Bahuga',
  signatory_name text,
  signatory_nip text,
  status text not null default 'Draft' check (status in ('Draft', 'Menunggu Persetujuan', 'Disetujui', 'Diberikan', 'Selesai', 'Dibatalkan')),
  approved_by uuid references public.profiles(id),
  approved_at timestamptz,
  follow_up_notes text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.official_documents (
  id uuid primary key default gen_random_uuid(),
  doc_type text not null,
  doc_number text,
  title text not null,
  owner_unit text not null, -- TU / Waka Kurikulum / Waka Kesiswaan / Sarpras / Humas
  academic_year_id uuid references public.academic_years(id) on delete set null,
  content_text text,
  storage_path text,
  status text not null default 'Draft',
  is_ai_assisted boolean not null default false,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  message text not null,
  severity text not null default 'info' check (severity in ('info', 'warning', 'danger', 'success')),
  source_module text not null,
  related_student_id uuid references public.students(id) on delete set null,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.notification_recipients (
  id uuid primary key default gen_random_uuid(),
  notification_id uuid not null references public.notifications(id) on delete cascade,
  recipient_user_id uuid references public.profiles(id) on delete cascade,
  recipient_role text,
  is_read boolean not null default false,
  read_at timestamptz
);

-- -----------------------------------------------------------------------------
-- 3. PEMBELAJARAN, KURIKULUM, TUGAS, KELOMPOK & NILAI
-- -----------------------------------------------------------------------------
create table if not exists public.academic_calendars (
  id uuid primary key default gen_random_uuid(),
  academic_year_id uuid not null references public.academic_years(id) on delete cascade,
  event_date date not null,
  title text not null,
  category text not null default 'Hari Sekolah' check (category in ('Hari Sekolah', 'Libur Resmi', 'Ujian', 'Kegiatan Sekolah', 'Rapor')),
  source_document text,
  is_verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.curriculum_references (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid references public.subjects(id) on delete set null,
  phase text not null,
  title text not null,
  official_source text,
  content text not null,
  is_verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.learning_outcomes (
  id uuid primary key default gen_random_uuid(),
  curriculum_ref_id uuid references public.curriculum_references(id) on delete set null,
  subject_id uuid references public.subjects(id) on delete cascade,
  phase text not null,
  element text not null,
  description text not null,
  is_verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.learning_objectives (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid references public.subjects(id) on delete cascade,
  grade_level text not null,
  chapter text not null,
  code text,
  description text not null,
  kktp numeric(5,2),
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.learning_sequences (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid references public.subjects(id) on delete cascade,
  academic_year_id uuid references public.academic_years(id) on delete set null,
  semester_name text check (semester_name in ('Ganjil', 'Genap')),
  grade_level text not null,
  title text not null,
  content jsonb not null default '{}'::jsonb,
  is_ai_assisted boolean not null default false,
  status text not null default 'Draft',
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.teaching_modules (
  id uuid primary key default gen_random_uuid(),
  subject_name text not null,
  subject_id uuid references public.subjects(id) on delete set null,
  grade_level text not null check (grade_level in ('X', 'XI', 'XII')),
  phase text not null default 'E',
  semester_name text not null check (semester_name in ('Ganjil', 'Genap')),
  academic_year_label text not null default '2026/2027',
  doc_type text not null default 'Modul Ajar/RPP',
  chapter text not null,
  title text not null,
  content_markdown text not null,
  author_name text,
  author_nip text,
  is_ai_assisted boolean not null default true,
  is_verified boolean not null default false,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.learning_materials (
  id uuid primary key default gen_random_uuid(),
  subject_name text not null,
  class_name text not null,
  chapter text not null,
  title text not null,
  summary text,
  content_text text not null,
  is_published boolean not null default false,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_videos (
  id uuid primary key default gen_random_uuid(),
  subject_name text not null,
  grade_level text not null,
  chapter text not null,
  title text not null,
  script_text text,
  storyboard_text text,
  narration_text text,
  subtitle_text text,
  youtube_channel_id text default 'UCx5qfIEFl1SgQOZUfq_ppfQ',
  youtube_url text,
  status text not null default 'Draft' check (status in ('Draft', 'Dalam proses', 'Menunggu persetujuan', 'Siap unggah', 'Berhasil diunggah', 'Gagal')),
  approved_by uuid references public.profiles(id),
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.yearly_programs (
  id uuid primary key default gen_random_uuid(),
  academic_year_id uuid references public.academic_years(id) on delete set null,
  subject_name text not null,
  grade_level text not null,
  content jsonb not null default '{}'::jsonb,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.semester_programs (
  id uuid primary key default gen_random_uuid(),
  academic_year_id uuid references public.academic_years(id) on delete set null,
  semester_name text not null check (semester_name in ('Ganjil', 'Genap')),
  subject_name text not null,
  grade_level text not null,
  content jsonb not null default '{}'::jsonb,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  subject_name text not null,
  class_name text not null,
  category text not null check (category in ('Proyek/Praktik', 'Presentasi', 'Individu', 'Remedial', 'Pengayaan')),
  title text not null,
  instructions text,
  rubric_text text,
  due_date timestamptz,
  is_published boolean not null default false,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.student_groups (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid references public.assignments(id) on delete cascade,
  class_name text not null,
  subject_name text not null,
  group_number integer not null,
  group_name text not null,
  topic text,
  is_locked boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.group_members (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.student_groups(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  role_in_group text default 'Anggota',
  unique (group_id, student_id)
);

create table if not exists public.assignment_submissions (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments(id) on delete cascade,
  student_id uuid references public.students(id) on delete cascade,
  group_id uuid references public.student_groups(id) on delete set null,
  submission_text text,
  file_url text,
  score numeric(5,2),
  feedback text,
  submitted_at timestamptz not null default now()
);

create table if not exists public.assessment_rubrics (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subject_name text not null,
  criteria jsonb not null default '[]'::jsonb,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.grade_components (
  id uuid primary key default gen_random_uuid(),
  subject_name text not null,
  class_name text not null,
  semester_name text not null check (semester_name in ('Ganjil', 'Genap')),
  name text not null,
  weight numeric(5,2) not null default 100,
  kktp numeric(5,2) not null default 75
);

create table if not exists public.grades (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  subject_name text not null,
  class_name text not null,
  academic_year_label text not null default '2026/2027',
  semester_name text not null check (semester_name in ('Ganjil', 'Genap')),
  component_name text not null,
  score numeric(5,2) not null check (score >= 0 and score <= 100),
  kktp numeric(5,2),
  is_published boolean not null default false,
  notes text,
  recorded_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.report_cards (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  academic_year_label text not null,
  semester_name text not null check (semester_name in ('Ganjil', 'Genap')),
  homeroom_notes text,
  attendance_summary jsonb not null default '{}'::jsonb,
  final_status text not null default 'Draft',
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  unique (student_id, academic_year_label, semester_name)
);

-- -----------------------------------------------------------------------------
-- 4. BANK SOAL & COMPUTER BASED TEST (CBT)
-- -----------------------------------------------------------------------------
create table if not exists public.question_banks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subject_name text not null,
  grade_level text not null,
  semester_name text not null check (semester_name in ('Ganjil', 'Genap')),
  chapter text,
  assessment_type text not null,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  bank_id uuid references public.question_banks(id) on delete set null,
  subject_name text not null,
  grade_level text not null,
  semester_name text not null check (semester_name in ('Ganjil', 'Genap')),
  chapter text not null,
  learning_objective text,
  question_type text not null check (question_type in ('PG', 'Uraian')),
  difficulty text not null default 'Sedang' check (difficulty in ('Mudah', 'Sedang', 'Sulit', 'Olimpiade')),
  assessment_type text not null default 'Kuis',
  question_text text not null,
  image_url text,
  options jsonb default '[]'::jsonb, -- [{ key: 'A', text: '...' }, ...]
  is_ai_assisted boolean not null default false,
  is_verified boolean not null default false,
  needs_review boolean not null default false,
  source_label text not null default 'Guru',
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Kunci jawaban & pembahasan dipisah agar RLS dapat menguncinya ketat dari siswa!
create table if not exists public.question_answer_keys (
  question_id uuid primary key references public.questions(id) on delete cascade,
  correct_answer text not null,
  explanation text,
  rubric_text text,
  updated_at timestamptz not null default now()
);

create table if not exists public.question_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  option_key text not null check (option_key in ('A', 'B', 'C', 'D', 'E')),
  option_text text not null,
  unique (question_id, option_key)
);

create table if not exists public.question_versions (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  version_number integer not null default 1,
  snapshot jsonb not null,
  edited_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.exam_packages (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subject_name text not null,
  grade_level text not null,
  semester_name text not null check (semester_name in ('Ganjil', 'Genap')),
  exam_type text not null,
  duration_minutes integer not null default 120,
  shuffle_questions boolean not null default true,
  shuffle_options boolean not null default true,
  status text not null default 'Draft',
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.exam_package_questions (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.exam_packages(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  order_no integer not null default 1,
  weight numeric(5,2) not null default 1,
  unique (package_id, question_id)
);

create table if not exists public.exam_schedules (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.exam_packages(id) on delete cascade,
  class_name text not null,
  proctor_name text,
  proctor_user_id uuid references public.profiles(id),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  duration_minutes integer not null default 120,
  status text not null default 'Terjadwal' check (status in ('Terjadwal', 'Berlangsung', 'Selesai', 'Dibatalkan')),
  created_at timestamptz not null default now()
);

create table if not exists public.exam_sessions (
  id uuid primary key default gen_random_uuid(),
  schedule_id uuid not null references public.exam_schedules(id) on delete cascade,
  started_at timestamptz,
  ended_at timestamptz,
  is_active boolean not null default false
);

create table if not exists public.exam_tokens (
  id uuid primary key default gen_random_uuid(),
  schedule_id uuid not null references public.exam_schedules(id) on delete cascade,
  token_code text not null,
  expires_at timestamptz not null,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.exam_participants (
  id uuid primary key default gen_random_uuid(),
  schedule_id uuid not null references public.exam_schedules(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  participant_number text not null,
  status text not null default 'Belum Masuk' check (status in ('Belum Masuk', 'Hadir', 'Mengerjakan', 'Terputus', 'Selesai')),
  unique (schedule_id, student_id)
);

create table if not exists public.exam_attempts (
  id uuid primary key default gen_random_uuid(),
  schedule_id uuid not null references public.exam_schedules(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  status text not null default 'Mengerjakan',
  tab_switch_count integer not null default 0,
  focus_lost_count integer not null default 0,
  allow_resume boolean not null default false,
  unique (schedule_id, student_id)
);

create table if not exists public.exam_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.exam_attempts(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  selected_answer text,
  essay_answer text,
  ai_suggested_score numeric(5,2),
  teacher_verified_score numeric(5,2),
  updated_at timestamptz not null default now(),
  unique (attempt_id, question_id)
);

create table if not exists public.exam_results (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid unique references public.exam_attempts(id) on delete cascade,
  schedule_id uuid references public.exam_schedules(id) on delete cascade,
  student_id uuid references public.students(id) on delete cascade,
  objective_score numeric(5,2) default 0,
  essay_score numeric(5,2) default 0,
  total_score numeric(5,2) default 0,
  is_finalized boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.exam_incidents (
  id uuid primary key default gen_random_uuid(),
  schedule_id uuid not null references public.exam_schedules(id) on delete cascade,
  student_id uuid references public.students(id) on delete set null,
  incident_type text not null,
  notes text,
  recorded_at timestamptz not null default now()
);

create table if not exists public.exam_minutes (
  id uuid primary key default gen_random_uuid(),
  schedule_id uuid not null references public.exam_schedules(id) on delete cascade,
  school_name text not null default 'SMAN 2 Buay Bahuga',
  total_participants integer not null default 0,
  present_count integer not null default 0,
  absent_count integer not null default 0,
  notes text,
  proctor_name text,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 5. TKA, OSN, OSIS & EKSTRAKURIKULER
-- -----------------------------------------------------------------------------
create table if not exists public.tka_registrations (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  subject_name text not null,
  target_major text,
  status text not null default 'Terdaftar',
  created_at timestamptz not null default now(),
  unique (student_id, subject_name)
);

create table if not exists public.tka_exams (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid references public.tka_registrations(id) on delete cascade,
  student_id uuid references public.students(id) on delete cascade,
  subject_name text not null,
  score numeric(5,2),
  ai_recommendation text,
  taken_at timestamptz not null default now()
);

create table if not exists public.osn_branches (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text
);

create table if not exists public.osn_participants (
  id uuid primary key default gen_random_uuid(),
  branch_id uuid not null references public.osn_branches(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  ability_group text default 'Dasar',
  progress_notes text,
  created_at timestamptz not null default now(),
  unique (branch_id, student_id)
);

create table if not exists public.osn_mentors (
  id uuid primary key default gen_random_uuid(),
  branch_id uuid not null references public.osn_branches(id) on delete cascade,
  teacher_id uuid not null references public.teachers(id) on delete cascade,
  unique (branch_id, teacher_id)
);

create table if not exists public.osn_training_sessions (
  id uuid primary key default gen_random_uuid(),
  branch_id uuid not null references public.osn_branches(id) on delete cascade,
  topic text not null,
  session_date date not null,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.osn_assessments (
  id uuid primary key default gen_random_uuid(),
  participant_id uuid not null references public.osn_participants(id) on delete cascade,
  title text not null,
  score numeric(5,2),
  ai_analysis text,
  source_label text not null default 'Latihan/Prediksi AI',
  created_at timestamptz not null default now()
);

create table if not exists public.mentor_messages (
  id uuid primary key default gen_random_uuid(),
  branch_id uuid references public.osn_branches(id) on delete cascade,
  sender_user_id uuid references public.profiles(id),
  message_text text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.student_organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text
);

create table if not exists public.organization_members (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.student_organizations(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  role_title text not null default 'Anggota',
  academic_year_label text default '2026/2027',
  unique (organization_id, student_id, academic_year_label)
);

create table if not exists public.organization_programs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.student_organizations(id) on delete cascade,
  title text not null,
  category text,
  schedule_text text,
  budget_estimate numeric(14,2) default 0,
  proposal_text text,
  status text not null default 'Perencanaan',
  created_at timestamptz not null default now()
);

create table if not exists public.activity_schedules (
  id uuid primary key default gen_random_uuid(),
  owner_type text not null,
  owner_id uuid,
  title text not null,
  activity_date timestamptz not null,
  location text
);

create table if not exists public.activity_attendance (
  id uuid primary key default gen_random_uuid(),
  schedule_id uuid references public.activity_schedules(id) on delete cascade,
  student_id uuid references public.students(id) on delete cascade,
  status text not null default 'Hadir'
);

create table if not exists public.activity_budgets (
  id uuid primary key default gen_random_uuid(),
  program_id uuid references public.organization_programs(id) on delete cascade,
  item_name text not null,
  qty integer not null default 1,
  unit_price numeric(14,2) not null default 0,
  total_price numeric(14,2) generated always as (qty * unit_price) stored
);

create table if not exists public.activity_reports (
  id uuid primary key default gen_random_uuid(),
  program_id uuid references public.organization_programs(id) on delete cascade,
  summary text not null,
  documentation_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.elections (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  academic_year_label text not null default '2026/2027',
  status text not null default 'Persiapan',
  voting_date date,
  created_at timestamptz not null default now()
);

create table if not exists public.election_candidates (
  id uuid primary key default gen_random_uuid(),
  election_id uuid not null references public.elections(id) on delete cascade,
  candidate_number integer not null,
  chair_name text not null,
  vice_name text,
  vision_mission text,
  unique (election_id, candidate_number)
);

-- Prinsip satu pemilih satu suara dengan kerahasiaan pilihan
create table if not exists public.election_votes (
  id uuid primary key default gen_random_uuid(),
  election_id uuid not null references public.elections(id) on delete cascade,
  voter_user_id uuid not null references public.profiles(id) on delete cascade,
  voted_at timestamptz not null default now(),
  unique (election_id, voter_user_id)
);

create table if not exists public.extracurriculars (
  id uuid primary key default gen_random_uuid(),
  code text unique,
  name text not null unique,
  mentor_name text,
  partner_info text,
  schedule_text text,
  description text
);

create table if not exists public.extracurricular_members (
  id uuid primary key default gen_random_uuid(),
  extracurricular_id uuid not null references public.extracurriculars(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  role_title text default 'Anggota',
  joined_at timestamptz not null default now(),
  unique (extracurricular_id, student_id)
);

create table if not exists public.extracurricular_reports (
  id uuid primary key default gen_random_uuid(),
  extracurricular_id uuid not null references public.extracurriculars(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  semester_name text not null check (semester_name in ('Ganjil', 'Genap')),
  predicate text not null default 'Baik',
  notes text,
  sent_to_homeroom boolean not null default true,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 6. INFORMASI PUBLIK, AI, VIDEO & AUDIT KEAMANAN
-- -----------------------------------------------------------------------------
create table if not exists public.information_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text
);

create table if not exists public.information_sources (
  id uuid primary key default gen_random_uuid(),
  category_slug text not null,
  title text not null,
  url text not null,
  is_verified boolean not null default false,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.information_articles (
  id uuid primary key default gen_random_uuid(),
  category_slug text not null,
  title text not null,
  body_text text not null,
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  feature_name text not null,
  prompt_summary text,
  model_used text default 'gemini-helium',
  created_at timestamptz not null default now()
);

create table if not exists public.ai_generated_documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  doc_category text not null,
  title text not null,
  content_markdown text not null,
  is_verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_video_projects (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  title text not null,
  script_text text,
  storyboard_text text,
  narration_text text,
  status text not null default 'Draft',
  youtube_url text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_video_jobs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.ai_video_projects(id) on delete cascade,
  status text not null default 'Antrean',
  provider text,
  error_message text,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_usage_limits (
  id uuid primary key default gen_random_uuid(),
  role text not null unique,
  daily_request_limit integer not null default 100
);

create table if not exists public.integration_settings (
  id uuid primary key default gen_random_uuid(),
  provider_key text not null unique,
  display_name text not null,
  is_configured boolean not null default false,
  public_config jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references public.profiles(id) on delete set null,
  actor_name text,
  action text not null,
  entity_name text not null,
  entity_id text,
  detail jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.security_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  severity text not null default 'info',
  detail text,
  created_at timestamptz not null default now()
);

create table if not exists public.consent_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  consent_type text not null,
  accepted_at timestamptz not null default now()
);

create table if not exists public.data_access_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  resource text not null,
  record_id text,
  accessed_at timestamptz not null default now()
);

create table if not exists public.app_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Index performa
create index if not exists idx_students_class on public.students(class_name);
create index if not exists idx_attendance_daily_date on public.attendance_daily(attendance_date);
create index if not exists idx_attendance_daily_student on public.attendance_daily(student_id);
create index if not exists idx_grades_student on public.grades(student_id);
create index if not exists idx_questions_subject on public.questions(subject_name, grade_level);
create index if not exists idx_audit_logs_created on public.audit_logs(created_at desc);

-- Triggers updated_at (aman dijalankan ulang / idempoten)
drop trigger if exists trg_schools_updated on public.schools;
create trigger trg_schools_updated before update on public.schools for each row execute function public.set_updated_at();

drop trigger if exists trg_profiles_updated on public.profiles;
create trigger trg_profiles_updated before update on public.profiles for each row execute function public.set_updated_at();

drop trigger if exists trg_teachers_updated on public.teachers;
create trigger trg_teachers_updated before update on public.teachers for each row execute function public.set_updated_at();

drop trigger if exists trg_students_updated on public.students;
create trigger trg_students_updated before update on public.students for each row execute function public.set_updated_at();

drop trigger if exists trg_incidents_updated on public.discipline_incidents;
create trigger trg_incidents_updated before update on public.discipline_incidents for each row execute function public.set_updated_at();

drop trigger if exists trg_summons_updated on public.parent_summons;
create trigger trg_summons_updated before update on public.parent_summons for each row execute function public.set_updated_at();

drop trigger if exists trg_modules_updated on public.teaching_modules;
create trigger trg_modules_updated before update on public.teaching_modules for each row execute function public.set_updated_at();
