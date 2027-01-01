import sql001 from '../../supabase/migrations/001_initial_schema.sql?raw';
import sql002 from '../../supabase/migrations/002_rls_policies.sql?raw';
import sql003 from '../../supabase/migrations/003_seed_reference.sql?raw';
import sql004 from '../../supabase/migrations/004_media_links.sql?raw';
import sql005 from '../../supabase/migrations/005_operasional_harian.sql?raw';
import sql006 from '../../supabase/migrations/006_absensi_guru.sql?raw';
import sql007 from '../../supabase/migrations/007_koordinasi_waka_dan_poin.sql?raw';
import sql008 from '../../supabase/migrations/008_tatib_dan_pembinaan_berjenjang.sql?raw';
import sql009 from '../../supabase/migrations/009_teacher_assignments_columns.sql?raw';
import sql010 from '../../supabase/migrations/010_supabase_app_data_storage.sql?raw';
import sql011 from '../../supabase/migrations/011_bahan_bacaan.sql?raw';
import sql012 from '../../supabase/migrations/012_remove_four_religion_subjects.sql?raw';
import { saveAs } from 'file-saver';

export interface MigrationItem {
  id: '001' | '002' | '003' | '004' | '005' | '006' | '007' | '008' | '009' | '010' | '011' | '012';
  file: string;
  title: string;
  desc: string;
  sql: string;
  isNew?: boolean;
}

export const SQL_MIGRATIONS: MigrationItem[] = [
  {
    id: '001',
    file: '001_initial_schema.sql',
    title: 'Migrasi 001 — Skema Database Inti',
    desc: 'Membuat seluruh tabel sekolah, 30 rombel, guru, siswa, presensi, kedisiplinan, perangkat ajar, bank soal, CBT, TKA, OSN, OSIS, ekskul, informasi, dan audit log. Jalankan pertama.',
    sql: sql001,
  },
  {
    id: '002',
    file: '002_rls_policies.sql',
    title: 'Migrasi 002 — Row Level Security (RLS)',
    desc: 'Mengaktifkan keamanan akses berbasis peran (RBAC) agar data pribadi siswa, catatan rahasia BK, dan kunci jawaban ujian CBT terlindungi. Aman dijalankan ulang.',
    sql: sql002,
  },
  {
    id: '003',
    file: '003_seed_reference.sql',
    title: 'Migrasi 003 — Data Referensi Resmi',
    desc: 'Mengisi profil SMAN 2 Buay Bahuga, tahun ajaran 2026/2027, 30 rombel (X1–XII10), 23 mata pelajaran, 9 cabang OSN, dan ekskul inti tanpa data siswa fiktif.',
    sql: sql003,
  },
  {
    id: '004',
    file: '004_media_links.sql',
    title: 'Migrasi 004 — Link Video & Materi',
    desc: 'Menambahkan tabel terpusat media_links dengan aturan keamanan RLS: semua murid bisa menonton, dan hanya guru mata pelajaran pembuat link (atau Admin/Waka) yang dapat menghapus.',
    sql: sql004,
  },
  {
    id: '005',
    file: '005_operasional_harian.sql',
    title: 'Migrasi 005 — Operasional Harian',
    desc: 'Menambahkan tabel jurnal mengajar harian, jadwal pelajaran, papan pengumuman sekolah, serta aturan keamanan untuk kalender akademik, tugas, dan pengumpulan tugas siswa.',
    sql: sql005,
  },
  {
    id: '006',
    file: '006_absensi_guru.sql',
    title: 'Migrasi 006 — Kehadiran Guru Piket',
    desc: 'Menambahkan tabel teacher_attendance untuk pencatatan kehadiran guru oleh Guru Piket (Hadir, Sakit, Izin, Alpha, Dinas Keluar beserta keterangan & guru pengganti) yang terhubung langsung ke Waka Kurikulum.',
    sql: sql006,
  },
  {
    id: '007',
    file: '007_koordinasi_waka_dan_poin.sql',
    title: 'Migrasi 007 — Tata Tertib, Poin, Sarpras & Humas',
    desc: 'Menambahkan tabel tata tertib siswa (impor TU), poin pelanggaran & prestasi siswa (notifikasi otomatis siswa), laporan Sarpras kelas, dan kunjungan/penjengukan siswa Waka Humas.',
    sql: sql007,
  },
  {
    id: '008',
    file: '008_tatib_dan_pembinaan_berjenjang.sql',
    title: 'Migrasi 008 — Tatib Resmi 2026 & Pembinaan Berjenjang',
    desc: 'Memasukkan 63 aturan Tata Tertib resmi TP. 2026–2027, menambahkan peran Kepala Sekolah, dan membuat tabel koordinasi otomatis Proses 1–5 (Wali Kelas → BK → Waka Kesiswaan → Kepala Sekolah → Rapat Dewan Guru).',
    sql: sql008,
  },
  {
    id: '009',
    file: '009_teacher_assignments_columns.sql',
    title: 'Migrasi 009 — Wali Kelas & Mapel Guru',
    desc: 'Menambahkan kolom wali kelas (homeroom_class), daftar mata pelajaran (subject_names), serta indeks unik akun guru agar Nama & NIP tersimpan otomatis tanpa duplikasi saat guru masuk.',
    sql: sql009,
  },
  {
    id: '010',
    file: '010_supabase_app_data_storage.sql',
    title: 'Migrasi 010 — Simpan Data Aplikasi & Laporan di Supabase',
    desc: 'Menambahkan tabel curriculum_workspace_state dan app_user_documents agar seluruh jadwal, pembagian tugas, kelas tambahan, serta laporan akun Dedi Sutanto, S.E. (d2m.kirana@gmail.com & dedisutanto72@guru.sma.belajar.id) tersimpan permanen di Supabase.',
    sql: sql010,
  },
  {
    id: '011',
    file: '011_bahan_bacaan.sql',
    title: 'Migrasi 011 — Koleksi Tunggal Bahan Bacaan (Baru)',
    desc: 'Membuat 1 tabel tunggal bahan_bacaan dan bucket penyimpanan file bahan_bacaan untuk Ruang Guru & Ruang Murid tanpa duplikasi. Murid hanya bisa melihat, membaca, dan mengunduh langsung.',
    sql: sql011,
  },
  {
    id: '012',
    file: '012_remove_four_religion_subjects.sql',
    title: 'Migrasi 012 — Hapus 4 Mapel Agama (Baru)',
    desc: 'Menghapus Pendidikan Agama Kristen, Katolik, Buddha, dan Hindu dari tabel subjects sehingga tersisa 23 mata pelajaran (Pendidikan Agama Islam tetap utuh).',
    sql: sql012,
    isNew: true,
  },
];

export const COMBINED_SQL_FILE = 'sman2_buay_bahuga_semua_migrasi.sql';

export function getCombinedMigrationSql(): string {
  return [
    '-- =============================================================================',
    '-- ADMINISTRASI GURU SMAN 2 BUAY BAHUGA — SQL GABUNGAN LENGKAP (001–012)',
    '-- Jalankan sekali di Supabase SQL Editor untuk membuat skema, RLS, & referensi.',
    '-- =============================================================================',
    '',
    sql001.trim(),
    '',
    sql002.trim(),
    '',
    sql003.trim(),
    '',
    sql004.trim(),
    '',
    sql005.trim(),
    '',
    sql006.trim(),
    '',
    sql007.trim(),
    '',
    sql008.trim(),
    '',
    sql009.trim(),
    '',
    sql010.trim(),
    '',
    sql011.trim(),
    '',
    sql012.trim(),
    '',
  ].join('\n');
}

export function downloadSqlBlob(filename: string, sqlContent: string) {
  const blob = new Blob([sqlContent], { type: 'application/sql;charset=utf-8' });
  saveAs(blob, filename);
}
