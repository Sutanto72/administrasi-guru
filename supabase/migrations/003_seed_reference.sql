-- =============================================================================
-- ADMINISTRASI GURU SMAN 2 BUAY BAHUGA
-- Migrasi 003: Data Referensi Resmi Awal (BUKAN DATA SISWA/GURU FIKTIF)
-- Berisi: Profil sekolah, Tahun Ajaran 2026/2027, 30 Rombel, 27 Mata Pelajaran,
-- 9 Cabang OSN, 4 Ekstrakurikuler Inti, dan Ambang Peringatan Alpa.
-- =============================================================================

insert into public.schools (name, district, regency, province, country, address)
select
  'SMAN 2 Buay Bahuga',
  'Buay Bahuga',
  'Way Kanan',
  'Lampung',
  'Indonesia',
  'Kecamatan Buay Bahuga, Kabupaten Way Kanan, Provinsi Lampung'
where not exists (
  select 1 from public.schools where name = 'SMAN 2 Buay Bahuga'
);

insert into public.academic_years (label, is_active, is_archived, start_date, end_date)
values ('2026/2027', true, false, '2026-07-13', '2027-06-25')
on conflict (label) do nothing;

insert into public.semesters (academic_year_id, name, is_active)
select id, 'Ganjil', true from public.academic_years where label = '2026/2027'
on conflict do nothing;

insert into public.semesters (academic_year_id, name, is_active)
select id, 'Genap', false from public.academic_years where label = '2026/2027'
on conflict do nothing;

-- 30 Rombongan Belajar: X1..X10, XI1..XI10, XII1..XII10
do $$
declare
  ay_id uuid;
  i integer;
begin
  select id into ay_id from public.academic_years where label = '2026/2027' limit 1;
  if ay_id is not null then
    for i in 1..10 loop
      insert into public.classrooms (academic_year_id, name, grade_level, phase)
      values (ay_id, 'X' || i, 'X', 'E') on conflict do nothing;
      insert into public.classrooms (academic_year_id, name, grade_level, phase)
      values (ay_id, 'XI' || i, 'XI', 'F') on conflict do nothing;
      insert into public.classrooms (academic_year_id, name, grade_level, phase)
      values (ay_id, 'XII' || i, 'XII', 'F') on conflict do nothing;
    end loop;
  end if;
end $$;

-- 27 Mata Pelajaran
insert into public.subjects (code, name, category) values
  ('PAI', 'Pendidikan Agama Islam', 'Wajib'),
  ('PAK', 'Pendidikan Agama Kristen', 'Wajib'),
  ('PAKT', 'Pendidikan Agama Katolik', 'Wajib'),
  ('PAB', 'Pendidikan Agama Buddha', 'Wajib'),
  ('PAH', 'Pendidikan Agama Hindu', 'Wajib'),
  ('PPKN', 'Pendidikan Pancasila/PKn', 'Wajib'),
  ('BIN', 'Bahasa Indonesia', 'Wajib'),
  ('MTK', 'Matematika Umum', 'Wajib'),
  ('SEJ', 'Sejarah', 'Wajib'),
  ('BIG', 'Bahasa Inggris', 'Wajib'),
  ('SBD', 'Seni Budaya', 'Wajib'),
  ('BLP', 'Bahasa Lampung', 'Muatan Lokal'),
  ('PJOK', 'Pendidikan Jasmani, Olahraga, dan Kesehatan', 'Wajib'),
  ('KIM', 'Kimia', 'Pilihan'),
  ('BIO', 'Biologi', 'Pilihan'),
  ('FIS', 'Fisika', 'Pilihan'),
  ('EKO', 'Ekonomi', 'Pilihan'),
  ('GEO', 'Geografi', 'Pilihan'),
  ('SOS', 'Sosiologi', 'Pilihan'),
  ('BK', 'Bimbingan Konseling', 'Layanan'),
  ('MTKL', 'Matematika Tingkat Lanjut', 'Pilihan'),
  ('PKWU', 'Prakarya dan Kewirausahaan', 'Wajib'),
  ('BIGL', 'Bahasa Inggris Tingkat Lanjut', 'Pilihan'),
  ('PAKOR', 'Pendidikan Antikorupsi', 'Muatan Lokal'),
  ('INF', 'Informatika', 'Pilihan'),
  ('SEJL', 'Sejarah Tingkat Lanjut', 'Pilihan'),
  ('KKA', 'Koding dan Kecerdasan Artifisial', 'Pilihan')
on conflict (name) do nothing;

-- 9 Cabang OSN
insert into public.osn_branches (name) values
  ('Matematika'),
  ('Fisika'),
  ('Kimia'),
  ('Biologi'),
  ('Informatika/Komputer'),
  ('Astronomi'),
  ('Ekonomi'),
  ('Kebumian'),
  ('Geografi')
on conflict (name) do nothing;

-- Organisasi & Ekstrakurikuler Inti
insert into public.student_organizations (name, description) values
  ('OSIS', 'Organisasi Siswa Intra Sekolah SMAN 2 Buay Bahuga')
on conflict (name) do nothing;

insert into public.extracurriculars (code, name, partner_info, description) values
  ('UKS', 'Usaha Kesehatan Sekolah (UKS)', 'Puskesmas Sukabumi, Kec. Buay Bahuga, Way Kanan, Lampung (verifikasi kontak resmi sebelum publikasi)', 'Program kesehatan, kebersihan lingkungan, dan edukasi siswa'),
  ('PMR', 'Palang Merah Remaja (PMR)', null, 'Pertolongan pertama, simulasi, dan kegiatan sosial kemanusiaan'),
  ('ROHIS', 'Rohani Islam (Rohis)', null, 'Kajian, tadarus Al-Qur''an Jumat (target 1 juz), berbagi takjil Ramadan, dan sosial keagamaan'),
  ('PRAMUKA', 'Pramuka Penegak', 'Koordinasi Saka Wira Kartika / Koramil setempat (setelah izin resmi)', 'Latihan Bantara, Laksana, SKK/TKK, Dewan Ambalan, dan Kemah Hari Pramuka')
on conflict (name) do nothing;

-- Pengaturan Ambang Peringatan Alpa (dapat diubah administrator)
insert into public.app_settings (key, value) values
  ('attendance_alert_thresholds', '{"monthly_alpa_limit": 7, "consecutive_alpa_limit": 4}'::jsonb)
on conflict (key) do nothing;
