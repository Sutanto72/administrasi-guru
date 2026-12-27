-- =============================================================================
-- ADMINISTRASI GURU SMAN 2 BUAY BAHUGA
-- Migrasi 004: Tabel Link Video & Materi Pembelajaran Terpusat (Idempoten)
-- Tujuan: Link yang ditempel guru mata pelajaran langsung tampil di perangkat murid.
-- PENTING: Jalankan setelah 001_initial_schema.sql dan 002_rls_policies.sql.
-- =============================================================================

create table if not exists public.media_links (
  id uuid primary key default gen_random_uuid(),
  section text not null check (section in (
    'modul-ajar',
    'video-pembelajaran',
    'bank-soal',
    'ruang-murid',
    'osn-tka',
    'ekskul-osis',
    'informasi'
  )),
  subject_name text,
  grade_level text,
  title text not null,
  notes text,
  url text not null check (url ~* '^https?://'),
  provider text not null default 'link' check (provider in (
    'youtube',
    'gdrive',
    'vimeo',
    'direct-video',
    'link'
  )),
  embed_url text,
  created_by uuid references public.profiles(id) on delete set null,
  created_by_name text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_media_links_section on public.media_links(section);
create index if not exists idx_media_links_subject on public.media_links(subject_name);
create index if not exists idx_media_links_created_at on public.media_links(created_at desc);
create index if not exists idx_media_links_created_by on public.media_links(created_by);

drop trigger if exists trg_media_links_updated on public.media_links;
create trigger trg_media_links_updated
  before update on public.media_links
  for each row execute function public.set_updated_at();

alter table public.media_links enable row level security;

-- Semua pengguna (termasuk murid) dapat membaca link materi yang sudah dipublikasikan
drop policy if exists "media_links_public_read" on public.media_links;
create policy "media_links_public_read" on public.media_links
  for select
  using (is_published = true or public.is_staff());

-- Hanya guru mata pelajaran & pejabat sekolah berwenang yang dapat menambah link
drop policy if exists "media_links_teacher_insert" on public.media_links;
create policy "media_links_teacher_insert" on public.media_links
  for insert
  with check (
    created_by = auth.uid()
    and public.has_role(array[
      'admin_sekolah',
      'waka_kurikulum',
      'waka_kesiswaan',
      'guru_mapel',
      'pembimbing_osn',
      'pembina_osis',
      'pembina_ekskul',
      'wali_kelas',
      'guru_bk',
      'guru_piket',
      'tata_usaha'
    ])
  );

-- Hanya guru pembuat link itu sendiri (atau Admin / Waka Kurikulum) yang dapat mengubah
drop policy if exists "media_links_owner_update" on public.media_links;
create policy "media_links_owner_update" on public.media_links
  for update
  using (
    created_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'waka_kurikulum'])
  )
  with check (
    created_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'waka_kurikulum'])
  );

-- Hanya guru pembuat link itu sendiri (atau Admin / Waka Kurikulum) yang dapat menghapus
drop policy if exists "media_links_owner_delete" on public.media_links;
create policy "media_links_owner_delete" on public.media_links
  for delete
  using (
    created_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'waka_kurikulum'])
  );
