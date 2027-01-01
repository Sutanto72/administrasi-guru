-- =============================================================================
-- ADMINISTRASI GURU SMAN 2 BUAY BAHUGA
-- Migrasi 011: Penyimpanan Tunggal Bahan Bacaan Siswa (bahan_bacaan)
-- Satu koleksi/tabel tunggal untuk Ruang Guru & Ruang Murid (tanpa duplikasi).
-- Aman dijalankan ulang (idempoten).
-- =============================================================================

-- 1. Tabel tunggal bahan_bacaan
create table if not exists public.bahan_bacaan (
  id text primary key,
  subject_name text not null,
  grade_level text not null default 'X',
  semester text not null default 'Ganjil' check (semester in ('Ganjil', 'Genap')),
  target_class text not null default 'Semua Kelas',
  chapter_number integer not null default 1,
  chapter_label text not null default 'Bab 1',
  title text not null,
  summary text not null default '',
  file_name text,
  file_mime text,
  file_size bigint,
  file_storage_provider text check (file_storage_provider in ('supabase', 'disk')),
  file_storage_key text,
  content_json jsonb not null default '{}'::jsonb,
  academic_year text not null default '2026/2027',
  published_by_name text not null default 'Guru',
  published_by_email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_bahan_bacaan_subject
  on public.bahan_bacaan (subject_name, grade_level, semester, updated_at desc);

alter table public.bahan_bacaan enable row level security;

-- Murid & pengguna umum boleh LIHAT, BACA, dan UNDUH (read-only)
drop policy if exists "bahan_bacaan_public_read" on public.bahan_bacaan;
create policy "bahan_bacaan_public_read"
  on public.bahan_bacaan
  for select
  using (true);

-- Hanya Guru / Staf / Admin yang boleh TAMBAH, UBAH, HAPUS
drop policy if exists "bahan_bacaan_staff_write" on public.bahan_bacaan;
create policy "bahan_bacaan_staff_write"
  on public.bahan_bacaan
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

-- 2. Bucket Supabase Storage tunggal: bahan_bacaan (untuk file PDF/DOCX/PPT/gambar)
insert into storage.buckets (id, name, public, file_size_limit)
values ('bahan_bacaan', 'bahan_bacaan', false, 15728640)
on conflict (id) do nothing;
