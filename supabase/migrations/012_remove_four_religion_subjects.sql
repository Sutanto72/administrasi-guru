-- =============================================================================
-- ADMINISTRASI GURU SMAN 2 BUAY BAHUGA
-- Migrasi 012: Hapus 4 Mata Pelajaran Pendidikan Agama (Kristen, Katolik, Buddha, Hindu)
-- Menyisakan 23 Mata Pelajaran (Pendidikan Agama Islam tetap utuh).
-- Aman dijalankan ulang (idempoten).
-- =============================================================================

delete from public.subjects
where code in ('PAK', 'PAKT', 'PAB', 'PAH')
   or name in (
     'Pendidikan Agama Kristen',
     'Pendidikan Agama Katolik',
     'Pendidikan Agama Buddha',
     'Pendidikan Agama Hindu'
   );
