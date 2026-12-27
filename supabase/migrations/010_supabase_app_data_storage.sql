-- =============================================================================
-- ADMINISTRASI GURU SMAN 2 BUAY BAHUGA
-- Migrasi 010: Penyimpanan Data Aplikasi & Laporan di Supabase
-- Khusus akun Dedi Sutanto, S.E. (d2m.kirana@gmail.com &
-- dedisutanto72@guru.sma.belajar.id) agar seluruh data pembagian tugas,
-- jadwal, tugas tambahan, serta laporan tersimpan permanen di Supabase.
-- Aman dijalankan ulang (idempoten).
-- =============================================================================

-- 1. State terpusat Pembagian Tugas, Jadwal (Reguler/Ramadhan/Revisi),
--    Tugas Tambahan (Waka, Wali Kelas X1-XII10+, Guru Piket)
create table if not exists public.curriculum_workspace_state (
  workspace_key text primary key,
  owner_group text,
  owner_email text,
  revision_code text not null default '1B',
  state_json jsonb not null default '{}'::jsonb,
  updated_by uuid references auth.users(id) on delete set null,
  updated_by_email text,
  updated_at timestamptz not null default now()
);

alter table public.curriculum_workspace_state enable row level security;

drop policy if exists "curriculum_state_auth_read" on public.curriculum_workspace_state;
create policy "curriculum_state_auth_read"
  on public.curriculum_workspace_state
  for select
  using (auth.uid() is not null);

drop policy if exists "curriculum_state_owner_or_staff_write" on public.curriculum_workspace_state;
create policy "curriculum_state_owner_or_staff_write"
  on public.curriculum_workspace_state
  for all
  using (
    public.has_role(array['admin_sekolah', 'waka_kurikulum', 'tata_usaha'])
    or lower(coalesce(auth.jwt() ->> 'email', '')) in (
      'd2m.kirana@gmail.com',
      'dedisutanto72@guru.sma.belajar.id'
    )
  )
  with check (
    public.has_role(array['admin_sekolah', 'waka_kurikulum', 'tata_usaha'])
    or lower(coalesce(auth.jwt() ->> 'email', '')) in (
      'd2m.kirana@gmail.com',
      'dedisutanto72@guru.sma.belajar.id'
    )
  );

-- 2. Penyimpanan dokumen/laporan aplikasi di Supabase (Laporan Wali Kelas,
--    Laporan Guru Piket, Notulen, Perjanjian, dll.)
create table if not exists public.app_user_documents (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid references auth.users(id) on delete set null,
  owner_email text not null,
  owner_group text,
  doc_type text not null,
  title text not null,
  class_name text,
  academic_year text,
  content_json jsonb not null default '{}'::jsonb,
  content_text text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_app_user_documents_owner_group
  on public.app_user_documents (owner_group, doc_type, updated_at desc);

create index if not exists idx_app_user_documents_owner_email
  on public.app_user_documents (lower(owner_email), doc_type, updated_at desc);

alter table public.app_user_documents enable row level security;

drop policy if exists "app_docs_owner_read" on public.app_user_documents;
create policy "app_docs_owner_read"
  on public.app_user_documents
  for select
  using (
    owner_user_id = auth.uid()
    or lower(owner_email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    or (
      owner_group = 'dedi_sutanto'
      and lower(coalesce(auth.jwt() ->> 'email', '')) in (
        'd2m.kirana@gmail.com',
        'dedisutanto72@guru.sma.belajar.id'
      )
    )
    or public.has_role(array['admin_sekolah'])
  );

drop policy if exists "app_docs_owner_write" on public.app_user_documents;
create policy "app_docs_owner_write"
  on public.app_user_documents
  for all
  using (
    owner_user_id = auth.uid()
    or lower(owner_email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    or (
      owner_group = 'dedi_sutanto'
      and lower(coalesce(auth.jwt() ->> 'email', '')) in (
        'd2m.kirana@gmail.com',
        'dedisutanto72@guru.sma.belajar.id'
      )
    )
    or public.has_role(array['admin_sekolah'])
  )
  with check (
    auth.uid() is not null
  );
