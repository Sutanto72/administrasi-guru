-- =============================================================================
-- ADMINISTRASI GURU SMAN 2 BUAY BAHUGA
-- Migrasi 002: Row Level Security (RLS) & Kebijakan RBAC (Idempoten)
-- PENTING: Jalankan 001_initial_schema.sql TERLEBIH DAHULU sebelum file ini.
-- =============================================================================

-- Fungsi bantu untuk memeriksa peran pengguna yang sedang login
create or replace function public.has_role(target_roles text[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid()
      and role = any(target_roles)
  );
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.has_role(array[
    'admin_sekolah', 'tata_usaha', 'guru_mapel', 'guru_piket',
    'wali_kelas', 'guru_bk', 'waka_kurikulum', 'waka_kesiswaan',
    'waka_sarpras', 'waka_humas', 'pengawas_ujian', 'pembimbing_osn',
    'pembina_osis', 'pembina_ekskul'
  ]);
$$;

-- Aktifkan RLS di semua tabel utama
alter table public.schools enable row level security;
alter table public.academic_years enable row level security;
alter table public.semesters enable row level security;
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.subjects enable row level security;
alter table public.classrooms enable row level security;
alter table public.teachers enable row level security;
alter table public.students enable row level security;
alter table public.guardians enable row level security;
alter table public.attendance_daily enable row level security;
alter table public.attendance_lessons enable row level security;
alter table public.late_arrivals enable row level security;
alter table public.leave_permissions enable row level security;
alter table public.discipline_incidents enable row level security;
alter table public.student_interventions enable row level security;
alter table public.parent_summons enable row level security;
alter table public.teaching_modules enable row level security;
alter table public.learning_materials enable row level security;
alter table public.lesson_videos enable row level security;
alter table public.assignments enable row level security;
alter table public.student_groups enable row level security;
alter table public.group_members enable row level security;
alter table public.grades enable row level security;
alter table public.questions enable row level security;
alter table public.question_answer_keys enable row level security;
alter table public.exam_schedules enable row level security;
alter table public.exam_tokens enable row level security;
alter table public.exam_attempts enable row level security;
alter table public.exam_answers enable row level security;
alter table public.exam_results enable row level security;
alter table public.tka_registrations enable row level security;
alter table public.osn_participants enable row level security;
alter table public.organization_programs enable row level security;
alter table public.extracurriculars enable row level security;
alter table public.extracurricular_members enable row level security;
alter table public.extracurricular_reports enable row level security;
alter table public.information_articles enable row level security;
alter table public.information_sources enable row level security;
alter table public.audit_logs enable row level security;
alter table public.app_settings enable row level security;

-- Data publik sekolah (tidak memuat data pribadi)
drop policy if exists "schools_public_read" on public.schools;
create policy "schools_public_read" on public.schools for select using (true);

drop policy if exists "schools_admin_write" on public.schools;
create policy "schools_admin_write" on public.schools for all
  using (public.has_role(array['admin_sekolah', 'tata_usaha']))
  with check (public.has_role(array['admin_sekolah', 'tata_usaha']));

drop policy if exists "academic_years_read" on public.academic_years;
create policy "academic_years_read" on public.academic_years for select using (true);

drop policy if exists "academic_years_admin_write" on public.academic_years;
create policy "academic_years_admin_write" on public.academic_years for all
  using (public.has_role(array['admin_sekolah', 'tata_usaha', 'waka_kurikulum']))
  with check (public.has_role(array['admin_sekolah', 'tata_usaha', 'waka_kurikulum']));

drop policy if exists "subjects_read" on public.subjects;
create policy "subjects_read" on public.subjects for select using (true);

drop policy if exists "subjects_admin_write" on public.subjects;
create policy "subjects_admin_write" on public.subjects for all
  using (public.has_role(array['admin_sekolah', 'tata_usaha', 'waka_kurikulum']))
  with check (public.has_role(array['admin_sekolah', 'tata_usaha', 'waka_kurikulum']));

drop policy if exists "info_articles_public_read" on public.information_articles;
create policy "info_articles_public_read" on public.information_articles for select using (is_public = true);

drop policy if exists "info_sources_public_read" on public.information_sources;
create policy "info_sources_public_read" on public.information_sources for select using (true);

-- Profiles & Roles
drop policy if exists "profiles_own_read" on public.profiles;
create policy "profiles_own_read" on public.profiles for select
  using (id = auth.uid() or public.has_role(array['admin_sekolah', 'tata_usaha']));

drop policy if exists "profiles_own_update" on public.profiles;
create policy "profiles_own_update" on public.profiles for update
  using (id = auth.uid())
  with check (id = auth.uid());

drop policy if exists "user_roles_read" on public.user_roles;
create policy "user_roles_read" on public.user_roles for select
  using (user_id = auth.uid() or public.has_role(array['admin_sekolah', 'tata_usaha']));

drop policy if exists "user_roles_admin_write" on public.user_roles;
create policy "user_roles_admin_write" on public.user_roles for all
  using (public.has_role(array['admin_sekolah']))
  with check (public.has_role(array['admin_sekolah']));

-- Guru: hanya staff yang bisa membaca; TU/Admin yang mengelola
drop policy if exists "teachers_staff_read" on public.teachers;
create policy "teachers_staff_read" on public.teachers for select using (public.is_staff());

drop policy if exists "teachers_tu_write" on public.teachers;
create policy "teachers_tu_write" on public.teachers for all
  using (public.has_role(array['admin_sekolah', 'tata_usaha']))
  with check (public.has_role(array['admin_sekolah', 'tata_usaha']));

-- Siswa: siswa hanya melihat dirinya sendiri; staff sesuai kewenangan
drop policy if exists "students_select_scoped" on public.students;
create policy "students_select_scoped" on public.students for select
  using (
    user_id = auth.uid()
    or public.has_role(array['admin_sekolah', 'tata_usaha', 'waka_kesiswaan', 'waka_kurikulum', 'guru_piket', 'guru_bk', 'wali_kelas', 'guru_mapel', 'pengawas_ujian', 'pembimbing_osn', 'pembina_osis', 'pembina_ekskul'])
  );

drop policy if exists "students_tu_write" on public.students;
create policy "students_tu_write" on public.students for all
  using (public.has_role(array['admin_sekolah', 'tata_usaha']))
  with check (public.has_role(array['admin_sekolah', 'tata_usaha']));

-- Kehadiran, Terlambat, Izin Pulang
drop policy if exists "attendance_daily_select" on public.attendance_daily;
create policy "attendance_daily_select" on public.attendance_daily for select
  using (
    public.is_staff()
    or exists (select 1 from public.students s where s.id = student_id and s.user_id = auth.uid())
  );

drop policy if exists "attendance_daily_staff_write" on public.attendance_daily;
create policy "attendance_daily_staff_write" on public.attendance_daily for all
  using (public.has_role(array['admin_sekolah', 'tata_usaha', 'guru_piket', 'wali_kelas', 'waka_kesiswaan']))
  with check (public.has_role(array['admin_sekolah', 'tata_usaha', 'guru_piket', 'wali_kelas', 'waka_kesiswaan']));

-- Kedisiplinan & BK (catatan konseling sensitif HANYA BK/Admin)
drop policy if exists "discipline_incidents_select" on public.discipline_incidents;
create policy "discipline_incidents_select" on public.discipline_incidents for select
  using (
    (not is_confidential_bk and public.has_role(array['admin_sekolah', 'tata_usaha', 'guru_piket', 'wali_kelas', 'waka_kesiswaan', 'guru_bk']))
    or (is_confidential_bk and public.has_role(array['admin_sekolah', 'guru_bk']))
    or (visible_to_student and exists (select 1 from public.students s where s.id = student_id and s.user_id = auth.uid()))
  );

drop policy if exists "discipline_incidents_staff_insert" on public.discipline_incidents;
create policy "discipline_incidents_staff_insert" on public.discipline_incidents for insert
  with check (public.has_role(array['admin_sekolah', 'guru_piket', 'wali_kelas', 'waka_kesiswaan', 'guru_bk', 'guru_mapel']));

drop policy if exists "interventions_bk_only" on public.student_interventions;
create policy "interventions_bk_only" on public.student_interventions for all
  using (
    (is_confidential and public.has_role(array['admin_sekolah', 'guru_bk']))
    or (not is_confidential and public.has_role(array['admin_sekolah', 'guru_bk', 'wali_kelas', 'waka_kesiswaan']))
  )
  with check (public.has_role(array['admin_sekolah', 'guru_bk', 'wali_kelas', 'waka_kesiswaan']));

-- Surat Panggilan Orang Tua
drop policy if exists "parent_summons_staff" on public.parent_summons;
create policy "parent_summons_staff" on public.parent_summons for all
  using (public.has_role(array['admin_sekolah', 'tata_usaha', 'wali_kelas', 'guru_bk', 'waka_kesiswaan']))
  with check (public.has_role(array['admin_sekolah', 'tata_usaha', 'wali_kelas', 'guru_bk', 'waka_kesiswaan']));

-- Perangkat Ajar, Materi & Video
drop policy if exists "teaching_modules_staff" on public.teaching_modules;
create policy "teaching_modules_staff" on public.teaching_modules for all
  using (public.is_staff())
  with check (public.has_role(array['admin_sekolah', 'guru_mapel', 'waka_kurikulum']));

drop policy if exists "learning_materials_select" on public.learning_materials;
create policy "learning_materials_select" on public.learning_materials for select
  using (public.is_staff() or is_published = true);

-- Nilai: siswa hanya melihat nilainya sendiri yang sudah dipublikasikan
drop policy if exists "grades_select_scoped" on public.grades;
create policy "grades_select_scoped" on public.grades for select
  using (
    public.has_role(array['admin_sekolah', 'tata_usaha', 'guru_mapel', 'wali_kelas', 'waka_kurikulum'])
    or (is_published = true and exists (select 1 from public.students s where s.id = student_id and s.user_id = auth.uid()))
  );

drop policy if exists "grades_teacher_write" on public.grades;
create policy "grades_teacher_write" on public.grades for all
  using (public.has_role(array['admin_sekolah', 'guru_mapel', 'wali_kelas']))
  with check (public.has_role(array['admin_sekolah', 'guru_mapel', 'wali_kelas']));

-- Bank Soal & KUNCI JAWABAN (Kunci jawaban TERTUTUP rapat untuk murid!)
drop policy if exists "questions_staff_all" on public.questions;
create policy "questions_staff_all" on public.questions for all
  using (public.has_role(array['admin_sekolah', 'guru_mapel', 'waka_kurikulum', 'pengawas_ujian', 'pembimbing_osn']))
  with check (public.has_role(array['admin_sekolah', 'guru_mapel', 'waka_kurikulum', 'pembimbing_osn']));

drop policy if exists "answer_keys_strict_staff_only" on public.question_answer_keys;
create policy "answer_keys_strict_staff_only" on public.question_answer_keys for all
  using (public.has_role(array['admin_sekolah', 'guru_mapel', 'waka_kurikulum', 'pembimbing_osn']))
  with check (public.has_role(array['admin_sekolah', 'guru_mapel', 'waka_kurikulum', 'pembimbing_osn']));

-- Token Ujian hanya dapat dilihat pengawas & admin
drop policy if exists "exam_tokens_proctor_only" on public.exam_tokens;
create policy "exam_tokens_proctor_only" on public.exam_tokens for all
  using (public.has_role(array['admin_sekolah', 'pengawas_ujian', 'waka_kurikulum']))
  with check (public.has_role(array['admin_sekolah', 'pengawas_ujian', 'waka_kurikulum']));

-- Upaya & Jawaban Ujian: siswa hanya milik sendiri
drop policy if exists "exam_attempts_scoped" on public.exam_attempts;
create policy "exam_attempts_scoped" on public.exam_attempts for all
  using (
    public.has_role(array['admin_sekolah', 'pengawas_ujian', 'guru_mapel', 'waka_kurikulum'])
    or exists (select 1 from public.students s where s.id = student_id and s.user_id = auth.uid())
  );

drop policy if exists "exam_answers_scoped" on public.exam_answers;
create policy "exam_answers_scoped" on public.exam_answers for all
  using (
    public.has_role(array['admin_sekolah', 'guru_mapel', 'pengawas_ujian'])
    or exists (
      select 1 from public.exam_attempts a
      join public.students s on s.id = a.student_id
      where a.id = attempt_id and s.user_id = auth.uid()
    )
  );

-- Audit Logs hanya admin & TU
drop policy if exists "audit_logs_admin_read" on public.audit_logs;
create policy "audit_logs_admin_read" on public.audit_logs for select
  using (public.has_role(array['admin_sekolah', 'tata_usaha', 'waka_kurikulum', 'waka_kesiswaan']));

drop policy if exists "audit_logs_insert_any_auth" on public.audit_logs;
create policy "audit_logs_insert_any_auth" on public.audit_logs for insert
  with check (auth.uid() is not null);
