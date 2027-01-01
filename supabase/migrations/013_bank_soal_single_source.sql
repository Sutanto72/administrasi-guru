-- =============================================================================
-- ADMINISTRASI GURU SMAN 2 BUAY BAHUGA
-- Migrasi 013: Penyimpanan Tunggal Bank Soal (bank_soal)
-- Satu sumber tunggal untuk Ruang Guru & Ruang Murid (tanpa duplikasi).
-- Mencakup sesi ujian auto-save/pause/resume, kunci per siswa, dan status kirim nilai.
-- Aman dijalankan ulang (idempoten).
-- =============================================================================

-- 1. Tabel tunggal paket Bank Soal (draf + dipublikasikan dalam 1 tabel)
create table if not exists public.bank_soal (
  id text primary key,
  title text not null,
  subject_name text not null,
  preset_id text not null check (preset_id in ('kuis', 'uji_kompetensi', 'remedial', 'pengayaan', 'uts', 'uas_ganjil', 'uas_genap', 'tka')),
  preset_label text not null,
  status text not null default 'draft' check (status in ('draft', 'published')),
  grade_level text not null default 'X',
  target_class text not null default 'Semua Kelas',
  target_classes jsonb not null default '[]'::jsonb,
  semester text not null default 'Ganjil' check (semester in ('Ganjil', 'Genap')),
  academic_year text not null default '2026/2027',
  book_id text not null,
  book_title text not null,
  book_chapter_label text not null default 'Bab 1',
  book_grade_level text not null default 'X',
  book_semester text not null default 'Ganjil',
  duration_minutes integer not null default 15,
  kktp integer not null default 75,
  instructions text not null default '',
  show_explanation_after_submit boolean not null default true,
  requires_token boolean not null default false,
  questions_json jsonb not null default '[]'::jsonb,
  created_by_name text not null default 'Guru',
  created_by_email text,
  published_by_name text,
  published_by_email text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_bank_soal_subject_status
  on public.bank_soal (subject_name, status, grade_level, semester, updated_at desc);

create index if not exists idx_bank_soal_book
  on public.bank_soal (book_id);

-- 2. Sesi ujian aktif / jeda (auto-save tiap 10 detik, pause & resume)
create table if not exists public.bank_soal_attempts (
  id text primary key,
  packet_id text not null references public.bank_soal(id) on delete cascade,
  student_key text not null,
  student_name text not null,
  class_name text not null,
  nisn text,
  exam_number text,
  remaining_seconds integer not null default 0,
  total_seconds integer not null default 0,
  status text not null default 'in_progress' check (status in ('in_progress', 'paused', 'submitted', 'unlocked')),
  pg_answers jsonb not null default '{}'::jsonb,
  uraian_answers jsonb not null default '{}'::jsonb,
  complex_answers jsonb not null default '{}'::jsonb,
  kategori_answers jsonb not null default '{}'::jsonb,
  flagged_ids jsonb not null default '{}'::jsonb,
  paused_at timestamptz,
  last_saved_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (packet_id, student_key)
);

create index if not exists idx_bank_soal_attempts_lookup
  on public.bank_soal_attempts (packet_id, student_key, status);

-- 3. Hasil pengumpulan jawaban, kunci per siswa, dan status pengiriman otomatis
create table if not exists public.bank_soal_submissions (
  id text primary key,
  packet_id text not null,
  packet_title text not null,
  subject_name text not null,
  preset_id text not null,
  preset_label text not null,
  semester text not null default 'Ganjil',
  academic_year text not null default '2026/2027',
  book_id text,
  book_title text,
  student_key text not null,
  student_name text not null,
  class_name text not null,
  nisn text,
  exam_number text,
  pg_total integer not null default 0,
  pg_correct integer not null default 0,
  uraian_total integer not null default 0,
  score integer not null default 0,
  kktp integer not null default 75,
  status text not null default 'Perlu Remedial',
  is_locked boolean not null default true,
  unlocked_at timestamptz,
  unlocked_by_name text,
  unlocked_by_email text,
  sent_to_teacher boolean not null default true,
  sent_to_committee boolean not null default false,
  drive_synced boolean not null default false,
  drive_file_url text,
  drive_synced_at timestamptz,
  teacher_name text,
  teacher_email text,
  duration_used_seconds integer,
  content_json jsonb not null default '{}'::jsonb,
  submitted_at timestamptz not null default now()
);

create index if not exists idx_bank_soal_submissions_packet
  on public.bank_soal_submissions (packet_id, student_key, is_locked);

create index if not exists idx_bank_soal_submissions_subject
  on public.bank_soal_submissions (subject_name, class_name, submitted_at desc);

alter table public.bank_soal enable row level security;
alter table public.bank_soal_attempts enable row level security;
alter table public.bank_soal_submissions enable row level security;

-- Kebijakan baca publik hanya untuk metadata (akses penuh butir soal & kunci dijaga server API)
drop policy if exists "bank_soal_staff_all" on public.bank_soal;
create policy "bank_soal_staff_all"
  on public.bank_soal
  for all
  using (
    public.has_role(array[
      'admin_sekolah',
      'kepala_sekolah',
      'waka_kurikulum',
      'waka_kesiswaan',
      'waka_humas',
      'waka_sarpras',
      'tata_usaha',
      'guru',
      'wali_kelas',
      'bk'
    ])
    or lower(coalesce(auth.jwt() ->> 'email', '')) in (
      'd2m.kirana@gmail.com',
      'dedisutanto72@guru.sma.belajar.id'
    )
  )
  with check (
    public.has_role(array[
      'admin_sekolah',
      'kepala_sekolah',
      'waka_kurikulum',
      'waka_kesiswaan',
      'waka_humas',
      'waka_sarpras',
      'tata_usaha',
      'guru',
      'wali_kelas',
      'bk'
    ])
    or lower(coalesce(auth.jwt() ->> 'email', '')) in (
      'd2m.kirana@gmail.com',
      'dedisutanto72@guru.sma.belajar.id'
    )
  );

drop policy if exists "bank_soal_attempts_staff_read" on public.bank_soal_attempts;
create policy "bank_soal_attempts_staff_read"
  on public.bank_soal_attempts
  for select
  using (
    public.has_role(array['admin_sekolah', 'kepala_sekolah', 'waka_kurikulum', 'guru', 'wali_kelas', 'bk'])
    or lower(coalesce(auth.jwt() ->> 'email', '')) in (
      'd2m.kirana@gmail.com',
      'dedisutanto72@guru.sma.belajar.id'
    )
  );

drop policy if exists "bank_soal_submissions_staff_all" on public.bank_soal_submissions;
create policy "bank_soal_submissions_staff_all"
  on public.bank_soal_submissions
  for all
  using (
    public.has_role(array['admin_sekolah', 'kepala_sekolah', 'waka_kurikulum', 'guru', 'wali_kelas', 'bk', 'tata_usaha'])
    or lower(coalesce(auth.jwt() ->> 'email', '')) in (
      'd2m.kirana@gmail.com',
      'dedisutanto72@guru.sma.belajar.id'
    )
  )
  with check (
    public.has_role(array['admin_sekolah', 'kepala_sekolah', 'waka_kurikulum', 'guru', 'wali_kelas', 'bk', 'tata_usaha'])
    or lower(coalesce(auth.jwt() ->> 'email', '')) in (
      'd2m.kirana@gmail.com',
      'dedisutanto72@guru.sma.belajar.id'
    )
  );
