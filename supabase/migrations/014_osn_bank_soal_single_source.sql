-- =============================================================================
-- ADMINISTRASI GURU SMAN 2 BUAY BAHUGA
-- Migrasi 014: Penyimpanan Tunggal Bank Soal OSN 2025 (osn_bank_soal)
-- Satu sumber tunggal untuk Ruang Pembimbing OSN & Ruang Murid OSN (tanpa ganda).
-- Mencakup 9 cabang OSN x 4 tahap (OSNK, OSNP, SEMIFINAL Jilid 1, NASIONAL Jilid 2).
-- Aman dijalankan ulang (idempoten).
-- =============================================================================

create table if not exists public.osn_bank_soal (
  id text primary key,
  branch_name text not null,
  stage text not null check (stage in ('OSNK', 'OSNP', 'SEMIFINAL', 'NASIONAL')),
  volume text not null check (volume in ('Jilid 1', 'Jilid 2')),
  title text not null,
  academic_year text not null default '2025/2026',
  duration_minutes integer not null default 90,
  kktp integer not null default 75,
  instructions text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published')),
  show_explanation_after_submit boolean not null default true,
  pdf_url text not null,
  pdf_page integer not null default 1,
  source_label text not null default '',
  key_verification_note text,
  seed_version text not null default '2025-jilid-1-2-v1',
  questions_json jsonb not null default '[]'::jsonb,
  published_by_name text,
  published_by_email text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_osn_bank_soal_branch_stage_status
  on public.osn_bank_soal (branch_name, stage, status, updated_at desc);

create index if not exists idx_osn_bank_soal_status
  on public.osn_bank_soal (status, branch_name);

alter table public.osn_bank_soal enable row level security;

-- Akses penuh tabel dikelola oleh Guru Pembina / Waka / Admin (server API menyaring kunci untuk Murid)
drop policy if exists "osn_bank_soal_staff_all" on public.osn_bank_soal;
create policy "osn_bank_soal_staff_all"
  on public.osn_bank_soal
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
