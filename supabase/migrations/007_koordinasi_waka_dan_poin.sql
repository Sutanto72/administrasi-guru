-- =============================================================================
-- ADMINISTRASI GURU SMAN 2 BUAY BAHUGA
-- Migrasi 007: Tata Tertib & Poin Siswa, Monitoring Waka Kesiswaan/Walas/BK,
-- Laporan Sarpras Kelas (Walas <-> Waka Sarpras), dan Kunjungan/Penjengukan
-- Siswa Sakit (Walas <-> Waka Humas).
-- Aman dijalankan ulang (Idempoten).
-- PENTING: Jalankan setelah 001–006 (khusus pengguna lama cukup jalankan ini).
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. MASTER TATA TERTIB & POIN SISWA (Diimpor / Dikelola oleh TU)
-- -----------------------------------------------------------------------------
create table if not exists public.discipline_rules (
  id uuid primary key default gen_random_uuid(),
  code text,
  category text not null check (category in ('Pelanggaran', 'Prestasi')),
  rule_group text default 'Umum',
  title text not null,
  description text,
  points integer not null default 0 check (points >= 0 and points <= 1000),
  handling_note text,
  is_active boolean not null default true,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_discipline_rules_category
  on public.discipline_rules (category);

drop trigger if exists trg_discipline_rules_updated on public.discipline_rules;
create trigger trg_discipline_rules_updated
  before update on public.discipline_rules
  for each row execute function public.set_updated_at();

alter table public.discipline_rules enable row level security;

drop policy if exists "discipline_rules_authenticated_read" on public.discipline_rules;
create policy "discipline_rules_authenticated_read" on public.discipline_rules
  for select using (true);

drop policy if exists "discipline_rules_tu_write" on public.discipline_rules;
create policy "discipline_rules_tu_write" on public.discipline_rules
  for all using (
    public.has_role(array['admin_sekolah', 'tata_usaha', 'waka_kesiswaan'])
  )
  with check (
    public.has_role(array['admin_sekolah', 'tata_usaha', 'waka_kesiswaan'])
  );

-- -----------------------------------------------------------------------------
-- 2. CATATAN POIN PELANGGARAN & PRESTASI SISWA
--    Terhubung: Waka Kesiswaan <-> Wali Kelas <-> BK -> Notifikasi Otomatis Siswa
-- -----------------------------------------------------------------------------
create table if not exists public.student_points (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  rule_id uuid references public.discipline_rules(id) on delete set null,
  category text not null check (category in ('Pelanggaran', 'Prestasi')),
  title text not null,
  points integer not null default 0 check (points >= 0 and points <= 1000),
  record_date date not null default current_date,
  description text,
  follow_up text,
  academic_year_label text not null default '2026/2027',
  student_acknowledged_at timestamptz,
  recorded_by uuid references public.profiles(id) on delete set null,
  recorded_by_name text not null default 'Waka Kesiswaan',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_student_points_student
  on public.student_points (student_id, record_date desc);

create index if not exists idx_student_points_category
  on public.student_points (category);

drop trigger if exists trg_student_points_updated on public.student_points;
create trigger trg_student_points_updated
  before update on public.student_points
  for each row execute function public.set_updated_at();

alter table public.student_points enable row level security;

drop policy if exists "student_points_read" on public.student_points;
create policy "student_points_read" on public.student_points
  for select using (
    public.is_staff()
    or exists (
      select 1 from public.students s
      where s.id = student_points.student_id and s.user_id = auth.uid()
    )
  );

drop policy if exists "student_points_staff_insert" on public.student_points;
create policy "student_points_staff_insert" on public.student_points
  for insert with check (
    auth.uid() is not null
    and public.has_role(array['admin_sekolah', 'waka_kesiswaan', 'wali_kelas', 'guru_bk', 'guru_piket', 'tata_usaha'])
  );

drop policy if exists "student_points_staff_update" on public.student_points;
create policy "student_points_staff_update" on public.student_points
  for update using (
    recorded_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'waka_kesiswaan', 'wali_kelas', 'guru_bk', 'tata_usaha'])
    or exists (
      select 1 from public.students s
      where s.id = student_points.student_id and s.user_id = auth.uid()
    )
  );

drop policy if exists "student_points_admin_delete" on public.student_points;
create policy "student_points_admin_delete" on public.student_points
  for delete using (
    recorded_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'waka_kesiswaan', 'tata_usaha'])
  );

-- -----------------------------------------------------------------------------
-- 3. LAPORAN SARPRAS KELAS (Wali Kelas <-> Waka Sarpras)
-- -----------------------------------------------------------------------------
create table if not exists public.sarpras_reports (
  id uuid primary key default gen_random_uuid(),
  class_name text not null,
  report_type text not null check (report_type in ('Kerusakan', 'Kebutuhan Kelas')),
  item_name text not null,
  quantity integer not null default 1 check (quantity >= 1 and quantity <= 500),
  urgency text not null default 'Sedang' check (urgency in ('Rendah', 'Sedang', 'Tinggi')),
  description text not null,
  status text not null default 'Menunggu' check (status in ('Menunggu', 'Diproses', 'Selesai', 'Ditolak')),
  sarpras_response text,
  academic_year_label text not null default '2026/2027',
  reported_by uuid references public.profiles(id) on delete set null,
  reported_by_name text not null default 'Wali Kelas',
  handled_by uuid references public.profiles(id) on delete set null,
  handled_by_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_sarpras_reports_status
  on public.sarpras_reports (status, created_at desc);

drop trigger if exists trg_sarpras_reports_updated on public.sarpras_reports;
create trigger trg_sarpras_reports_updated
  before update on public.sarpras_reports
  for each row execute function public.set_updated_at();

alter table public.sarpras_reports enable row level security;

drop policy if exists "sarpras_reports_staff_read" on public.sarpras_reports;
create policy "sarpras_reports_staff_read" on public.sarpras_reports
  for select using (public.is_staff());

drop policy if exists "sarpras_reports_staff_insert" on public.sarpras_reports;
create policy "sarpras_reports_staff_insert" on public.sarpras_reports
  for insert with check (
    auth.uid() is not null
    and public.has_role(array['admin_sekolah', 'wali_kelas', 'waka_sarpras', 'guru_mapel', 'guru_piket', 'tata_usaha'])
  );

drop policy if exists "sarpras_reports_write" on public.sarpras_reports;
create policy "sarpras_reports_write" on public.sarpras_reports
  for update using (
    reported_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'waka_sarpras', 'tata_usaha'])
  );

drop policy if exists "sarpras_reports_delete" on public.sarpras_reports;
create policy "sarpras_reports_delete" on public.sarpras_reports
  for delete using (
    reported_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'waka_sarpras', 'tata_usaha'])
  );

-- -----------------------------------------------------------------------------
-- 4. LAPORAN KUNJUNGAN / PENJENGUKAN SISWA (Wali Kelas <-> Waka Humas)
-- -----------------------------------------------------------------------------
create table if not exists public.humas_visits (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete set null,
  student_name text not null,
  class_name text not null,
  visit_type text not null default 'Penjengukan Siswa Sakit'
    check (visit_type in ('Penjengukan Siswa Sakit', 'Takziah / Duka', 'Kunjungan Rumah', 'Kegiatan Sosial Lainnya')),
  visit_date date not null default current_date,
  visit_time text,
  location_address text not null,
  reason_notes text not null,
  status text not null default 'Menunggu' check (status in ('Menunggu', 'Didampingi Waka', 'Diutus Guru', 'Selesai')),
  assigned_companion_name text,
  humas_response text,
  academic_year_label text not null default '2026/2027',
  reported_by uuid references public.profiles(id) on delete set null,
  reported_by_name text not null default 'Wali Kelas',
  handled_by uuid references public.profiles(id) on delete set null,
  handled_by_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_humas_visits_date
  on public.humas_visits (visit_date desc);

drop trigger if exists trg_humas_visits_updated on public.humas_visits;
create trigger trg_humas_visits_updated
  before update on public.humas_visits
  for each row execute function public.set_updated_at();

alter table public.humas_visits enable row level security;

drop policy if exists "humas_visits_staff_read" on public.humas_visits;
create policy "humas_visits_staff_read" on public.humas_visits
  for select using (public.is_staff());

drop policy if exists "humas_visits_staff_insert" on public.humas_visits;
create policy "humas_visits_staff_insert" on public.humas_visits
  for insert with check (
    auth.uid() is not null
    and public.has_role(array['admin_sekolah', 'wali_kelas', 'waka_humas', 'guru_bk', 'waka_kesiswaan', 'guru_mapel', 'tata_usaha'])
  );

drop policy if exists "humas_visits_write" on public.humas_visits;
create policy "humas_visits_write" on public.humas_visits
  for update using (
    reported_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'waka_humas', 'tata_usaha'])
  );

drop policy if exists "humas_visits_delete" on public.humas_visits;
create policy "humas_visits_delete" on public.humas_visits
  for delete using (
    reported_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'waka_humas', 'tata_usaha'])
  );
