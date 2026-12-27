-- =============================================================================
-- ADMINISTRASI GURU SMAN 2 BUAY BAHUGA
-- Migrasi 008: Tata Tertib Resmi TP. 2026–2027 (63 Aturan) & Pembinaan
-- Berjenjang Otomatis (Proses 1 Wali Kelas -> Proses 2 BK -> Proses 3 Waka
-- Kesiswaan -> Proses 4 Kepala Sekolah -> Proses 5 Rapat Dewan Guru).
-- Aman dijalankan ulang (Idempoten).
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. PERLUAS DAFTAR PERAN AGAR MENDUKUNG 'kepala_sekolah'
-- -----------------------------------------------------------------------------
alter table public.user_roles drop constraint if exists user_roles_role_check;
alter table public.user_roles add constraint user_roles_role_check check (role in (
  'admin_sekolah',
  'kepala_sekolah',
  'tata_usaha',
  'guru_mapel',
  'guru_piket',
  'wali_kelas',
  'guru_bk',
  'waka_kurikulum',
  'waka_kesiswaan',
  'waka_sarpras',
  'waka_humas',
  'pengawas_ujian',
  'pembimbing_osn',
  'pembina_osis',
  'pembina_ekskul',
  'murid'
));

-- Perbarui policy discipline_rules & student_points agar kepala_sekolah ikut terhubung penuh
drop policy if exists "discipline_rules_tu_write" on public.discipline_rules;
create policy "discipline_rules_tu_write" on public.discipline_rules
  for all using (
    public.has_role(array['admin_sekolah', 'kepala_sekolah', 'tata_usaha', 'waka_kesiswaan'])
  )
  with check (
    public.has_role(array['admin_sekolah', 'kepala_sekolah', 'tata_usaha', 'waka_kesiswaan'])
  );

drop policy if exists "student_points_staff_insert" on public.student_points;
create policy "student_points_staff_insert" on public.student_points
  for insert with check (
    auth.uid() is not null
    and public.has_role(array['admin_sekolah', 'kepala_sekolah', 'waka_kesiswaan', 'wali_kelas', 'guru_bk', 'guru_piket', 'tata_usaha'])
  );

drop policy if exists "student_points_staff_update" on public.student_points;
create policy "student_points_staff_update" on public.student_points
  for update using (
    recorded_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'kepala_sekolah', 'waka_kesiswaan', 'wali_kelas', 'guru_bk', 'tata_usaha'])
    or exists (
      select 1 from public.students s
      where s.id = student_points.student_id and s.user_id = auth.uid()
    )
  );

drop policy if exists "student_points_admin_delete" on public.student_points;
create policy "student_points_admin_delete" on public.student_points
  for delete using (
    recorded_by = auth.uid()
    or public.has_role(array['admin_sekolah', 'kepala_sekolah', 'waka_kesiswaan', 'tata_usaha'])
  );

-- -----------------------------------------------------------------------------
-- 2. TABEL KOORDINASI & NOTIFIKASI PEMBINAAN BERJENJANG (PROSES 1–5)
-- -----------------------------------------------------------------------------
create table if not exists public.discipline_escalations (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  proses_number integer not null check (proses_number between 1 and 5),
  call_label text not null,
  threshold_points integer not null check (threshold_points >= 50),
  total_points_at_trigger integer not null default 0,
  handler_role text not null check (handler_role in ('wali_kelas', 'guru_bk', 'waka_kesiswaan', 'kepala_sekolah', 'rapat_dewan_guru')),
  target_roles text[] not null default '{}',
  warning_level text not null default 'Pembinaan',
  action_required text not null,
  status text not null default 'Menunggu Tindak Lanjut'
    check (status in ('Menunggu Tindak Lanjut', 'Dalam Pembinaan', 'Orang Tua Dihubungi', 'Surat Diterbitkan', 'Selesai')),
  meeting_date date,
  notes text,
  acknowledged_roles jsonb not null default '{}'::jsonb,
  academic_year_label text not null default '2026/2027',
  triggered_by uuid references public.profiles(id) on delete set null,
  triggered_by_name text not null default 'Sistem Pembinaan',
  handled_by uuid references public.profiles(id) on delete set null,
  handled_by_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists idx_discipline_escalations_unique_stage
  on public.discipline_escalations (student_id, threshold_points, academic_year_label);

create index if not exists idx_discipline_escalations_proses
  on public.discipline_escalations (proses_number, status, created_at desc);

drop trigger if exists trg_discipline_escalations_updated on public.discipline_escalations;
create trigger trg_discipline_escalations_updated
  before update on public.discipline_escalations
  for each row execute function public.set_updated_at();

alter table public.discipline_escalations enable row level security;

drop policy if exists "discipline_escalations_read" on public.discipline_escalations;
create policy "discipline_escalations_read" on public.discipline_escalations
  for select using (
    public.is_staff()
    or exists (
      select 1 from public.students s
      where s.id = discipline_escalations.student_id and s.user_id = auth.uid()
    )
  );

drop policy if exists "discipline_escalations_staff_insert" on public.discipline_escalations;
create policy "discipline_escalations_staff_insert" on public.discipline_escalations
  for insert with check (
    auth.uid() is not null
    and public.has_role(array['admin_sekolah', 'kepala_sekolah', 'waka_kesiswaan', 'wali_kelas', 'guru_bk', 'guru_piket', 'tata_usaha'])
  );

drop policy if exists "discipline_escalations_staff_update" on public.discipline_escalations;
create policy "discipline_escalations_staff_update" on public.discipline_escalations
  for update using (
    public.is_staff()
  );

drop policy if exists "discipline_escalations_admin_delete" on public.discipline_escalations;
create policy "discipline_escalations_admin_delete" on public.discipline_escalations
  for delete using (
    public.has_role(array['admin_sekolah', 'kepala_sekolah', 'waka_kesiswaan', 'tata_usaha'])
  );

-- -----------------------------------------------------------------------------
-- 3. SEED 63 ATURAN TATA TERTIB RESMI SMAN 2 BUAY BAHUGA (TP. 2026–2027)
--    Idempoten: hanya menyisipkan kode aturan yang belum ada.
-- -----------------------------------------------------------------------------
insert into public.discipline_rules (code, category, rule_group, title, points, handling_note)
select v.code, v.category, v.rule_group, v.title, v.points, v.handling_note
from (values
  ('AD-01','Pelanggaran','Adap Terhadap Guru','Melawan guru secara fisik, lisan dan tertulis baik secara langsung maupun di media sosial.',100,'Proses 1–5 sesuai akumulasi poin; pencatatan langsung Wali Kelas, BK & Waka Kesiswaan.'),
  ('AD-02','Pelanggaran','Adap Terhadap Guru','Menghina, mengejek, mempermalukan, merendahkan, orang tua/guru/karyawan/TU/Kepala Sekolah/Pemerintah.',100,'Proses 1–5 sesuai akumulasi poin; pencatatan langsung Wali Kelas, BK & Waka Kesiswaan.'),
  ('UP-01','Pelanggaran','Upacara','Peserta didik yang terlambat dan tidak mengikuti upacara pada hari senin tanpa seizin guru piket, wajib berdiri dan mengikuti upacara di lapangan depan sekolah.',5,'Berdiri & mengikuti upacara di lapangan depan sekolah; dicatat Guru Piket.'),
  ('PS-01','Pelanggaran','Pakaian / Seragam','Tidak mengenakan topi atau dasi pada saat upacara bendera.',5,'Teguran, pembinaan & pencatatan Guru Piket / Wali Kelas.'),
  ('PS-02','Pelanggaran','Pakaian / Seragam','Tidak lengkap atribut baju seperti lambang OSIS, logo sekolah, lokasi, ikat pinggang, dasi dan papan nama.',5,'Wajib melengkapi atribut sesuai ketentuan seragam sekolah.'),
  ('PS-03','Pelanggaran','Pakaian / Seragam','Berpakaian yang tidak sesuai dengan jadwal yang telah ditetapkan sekolah.',5,'Pembinaan Wali Kelas & Guru Piket.'),
  ('PS-04','Pelanggaran','Pakaian / Seragam','Peserta didik muslimah yang berjilbab disesuaikan dengan seragam yang diberikan sekolah, untuk baju batik dan baju muslim putih untuk seragam abu putih, dan coklat untuk pramuka.',5,'Pembinaan kerapian seragam muslimah sesuai ketentuan.'),
  ('PS-05','Pelanggaran','Pakaian / Seragam','Rok untuk seragam perempuan adalah rok plisket bukan rok span, dan rok span digunakan untuk kegiatan pramuka atas izin dari pembina pramuka.',5,'Pembinaan seragam oleh Wali Kelas / Pembina Pramuka.'),
  ('PS-06','Pelanggaran','Pakaian / Seragam','Baju yang tidak dimasukkan kecuali pakaian melayu dan olah raga.',5,'Dirapikan langsung di tempat & pencatatan poin.'),
  ('PS-07','Pelanggaran','Pakaian / Seragam','Warna sepatu minimal 90% hitam.',5,'Pembinaan & wajib menyesuaikan warna sepatu minimal 90% hitam.'),
  ('KB-01','Pelanggaran','Tatib KBM','Peserta didik yang terlambat masuk ruangan setelah bel berbunyi lebih dari 5 menit tanpa izin guru mata pelajaran (lapor ke Piket).',5,'Lapor ke Guru Piket untuk mendapatkan surat izin masuk.'),
  ('KB-02','Pelanggaran','Tatib KBM','Peserta didik yang keluar pada saat KBM berlangsung tidak sesuai dengan izin keperluannya dari guru mata pelajaran.',10,'Dicatat Guru Mapel / Guru Piket dan diteruskan ke Wali Kelas.'),
  ('KB-03','Pelanggaran','Tatib KBM','Penggunaan alat komunikasi pada saat KBM berlangsung akan disita sekolah dengan menandatangani surat sita dari guru mata pelajaran, dan diketahui wali kelas.',5,'Disita sekolah dengan surat sita dari Guru Mapel diketahui Wali Kelas.'),
  ('KB-04','Pelanggaran','Tatib KBM','Peserta didik yang dengan sengaja tidak mengikuti proses pembelajaran mata pelajaran tertentu dianggap alfa pada mata pelajaran tersebut.',20,'Dicatat alfa pada mata pelajaran terkait & dilaporkan ke Wali Kelas.'),
  ('KB-05','Pelanggaran','Tatib KBM','Keterlambatan seluruh kelas dalam mengikuti KBM karena alasan tertentu (misal: TIK, olah raga, dll.) dibicarakan dengan guru yang bersangkutan.',0,'Dibicarakan bersama guru mata pelajaran terkait (tanpa poin otomatis).'),
  ('IZ-01','Pelanggaran','Perizinan','Siswa yang tidak masuk tanpa keterangan dianggap alpa.',20,'Dicatat alpa oleh Guru Piket / Wali Kelas.'),
  ('IZ-02','Pelanggaran','Perizinan','Peserta didik hanya diberikan izin untuk alasan apapun paling lama 3 hari dan selebihnya akan diberikan sanksi alfa, kecuali musibah.',10,'Izin lebih dari 3 hari dikenakan sanksi alfa kecuali musibah.'),
  ('IZ-03','Pelanggaran','Perizinan','Peserta didik yang sudah ditugaskan mewakili sekolah tetapi tidak melaksanakan kegiatan tersebut akan dipanggil walikelas dan waka kesiswaan.',10,'Pemanggilan oleh Wali Kelas dan Waka Kesiswaan.'),
  ('IZ-04','Pelanggaran','Perizinan','Peserta didik yang tidak masuk dikarenakan sakit lebih dari 2 hari wajib menyertakan surat dokter.',0,'Ketentuan wajib: lampirkan surat dokter jika sakit lebih dari 2 hari.'),
  ('KT-01','Pelanggaran','Keterlambatan','Peserta didik yang terlambat tanpa konfirmasi kepada wali kelas diperbolehkan mengikuti KBM setelah menyelesaikan tugas dari guru piket setelah jam pelajaran pertama dengan membawa surat izin masuk, apabila diulangi 3 kali akan dipulangkan pada keterlambatan ke-4 dengan pemberitahuan kepada orang tua (diusahakan untuk dijemput orang tua).',5,'Tugas Guru Piket + surat izin masuk. Terlambat ke-4 dipulangkan dengan pemberitahuan/dijemput orang tua.'),
  ('KT-02','Pelanggaran','Keterlambatan','Peserta didik yang terlambat dengan konfirmasi (sebelum pukul 07.15 WIB) kepada wali kelas diperbolehkan mengikuti KBM setelah membawa surat izin masuk.',0,'Wajib konfirmasi sebelum 07.15 WIB & membawa surat izin masuk.'),
  ('KT-03','Pelanggaran','Keterlambatan','Keterlambatan karena hal-hal tertentu (misal: hujan, banjir, bencana alam lainnya, demonstrasi, dll.) akan diputuskan sesuai dengan kesepakatan dari majelis guru.',0,'Diputuskan sesuai kesepakatan majelis guru.'),
  ('BR-01','Pelanggaran','Kebersihan','Siswa yang tidak melaksanakan piket sesuai jadwal yang telah ditentukan akan dipanggil wali kelas untuk pembinaan.',5,'Pemanggilan dan pembinaan oleh Wali Kelas.'),
  ('BR-02','Pelanggaran','Kebersihan','Kelas yang tidak menjaga kebersihannya akan diberitahukan kepada walikelas untuk mendapatkan sanksi dari wali kelas.',5,'Diberitahukan kepada Wali Kelas untuk pembinaan/sanksi kelas.'),
  ('BR-03','Pelanggaran','Kebersihan','Membuang atau meninggalkan sampah sembarangan.',5,'Ambil sampah, buang ke tempatnya & pencatatan poin.'),
  ('AG-01','Pelanggaran','Kegiatan Keagamaan','Peserta didik wajib menjalankan ibadah sesuai dengan agamanya masing-masing (sholat dhuhur berjamaah).',0,'Kewajiban ibadah harian (pembinaan karakter keagamaan).'),
  ('AG-02','Pelanggaran','Kegiatan Keagamaan','15 menit sebelum pembelajaran wajib membaca kitab suci Al Qur''an dipandu oleh guru jam pertama (non muslim menyesuaikan).',0,'Pembiasaan literasi kitab suci sebelum jam pertama.'),
  ('AG-03','Pelanggaran','Kegiatan Keagamaan','Pada hari Jum''at peserta didik laki-laki wajib mengikuti sholat Jum''at berjamaah dan perempuan mengikuti kajian keagamaan di sekolah (non muslim menyesuaikan).',0,'Kewajiban kegiatan keagamaan hari Jumat.'),
  ('AG-04','Pelanggaran','Kegiatan Keagamaan','Pada bulan suci Ramadhan seluruh peserta didik wajib mengikuti kegiatan pesantren kilat (non muslim menyesuaikan).',0,'Kewajiban kegiatan pesantren kilat bulan Ramadhan.'),
  ('PG-01','Pelanggaran','Tata Tertib Pergaulan','Peserta didik SMA Negeri 2 Buay Bahuga yang mengkonsumsi narkoba, minum-minuman keras, ngelem dan sebagai provokator perkelahian yang berdampak besar akan dipanggil orang tua dan dikeluarkan dari sekolah.',450,'SANKSI LANGSUNG: KELUAR. Dipanggil orang tua & dikembalikan kepada orang tua melalui Kepala Sekolah dan Rapat Dewan Guru (Proses 5 — Panggilan Terakhir).'),
  ('PG-02','Pelanggaran','Tata Tertib Pergaulan','Pergaulan seks bebas, hamil atau menghamili, dipanggil orang tua.',450,'SANKSI LANGSUNG: KELUAR. Dipanggil orang tua & dikembalikan kepada orang tua melalui Kepala Sekolah dan Rapat Dewan Guru (Proses 5 — Panggilan Terakhir).'),
  ('PG-03','Pelanggaran','Tata Tertib Pergaulan','Merokok atau kedapatan mengenakan seragam sekolah baik di dalam maupun di luar sekolah dengan pemberitahuan orang tua / wali.',20,'Pemberitahuan kepada orang tua / wali dan pembinaan berjenjang.'),
  ('PG-04','Pelanggaran','Tata Tertib Pergaulan','Melakukan perkelahian/tawuran baik di dalam maupun di luar sekolah.',0,'Kolom poin kosong pada dokumen resmi: diproses & diberi poin sesuai tingkat kesalahan dan dampak (NB Tatib).'),
  ('PG-05','Pelanggaran','Tata Tertib Pergaulan','Mencemarkan nama baik SMA NEGERI 2 BUAY BAHUGA.',0,'Kolom poin kosong pada dokumen resmi: diproses & diberi poin sesuai tingkat kesalahan dan dampak (NB Tatib).'),
  ('PG-06','Pelanggaran','Tata Tertib Pergaulan','Membawa senjata tajam yang tidak berhubungan dengan KBM akan disita dan tidak dikembalikan.',50,'Senjata tajam disita dan tidak dikembalikan; eskalasi minimal Proses 1.'),
  ('PG-07','Pelanggaran','Tata Tertib Pergaulan','Memanjat pagar sekolah untuk tujuan yang tidak baik/tidak ber-etika.',50,'Pembinaan Wali Kelas / BK / Waka Kesiswaan (eskalasi minimal Proses 1).'),
  ('PG-08','Pelanggaran','Tata Tertib Pergaulan','Memberikan keterangan palsu atau berbohong dalam suatu kesaksian.',50,'Pembinaan Wali Kelas / BK / Waka Kesiswaan (eskalasi minimal Proses 1).'),
  ('PG-09','Pelanggaran','Tata Tertib Pergaulan','Membawa tamu tanpa seizin guru piket atau pihak sekolah.',50,'Pembinaan oleh Guru Piket, Wali Kelas & Waka Kesiswaan.'),
  ('PG-10','Pelanggaran','Tata Tertib Pergaulan','Siswa yang tidak menjaga etika dan pergaulan akan dipanggil orang tua oleh BK/Waka kesiswaan, sepengetahuan wali kelas.',0,'Pemanggilan orang tua oleh BK/Waka Kesiswaan sepengetahuan Wali Kelas (poin sesuai tingkat kesalahan).'),
  ('PG-11','Pelanggaran','Tata Tertib Pergaulan','Peserta didik yang melakukan pemerasan/pemalakan/intimidasi terhadap peserta didik lain baik di lingkungan sekolah maupun di luar.',25,'Penanganan Wali Kelas, BK & Waka Kesiswaan.'),
  ('PG-12','Pelanggaran','Tata Tertib Pergaulan','Peserta didik yang melakukan tindakan pencurian baik di lingkungan sekolah maupun di luar.',100,'Penanganan langsung Wali Kelas, BK, Waka Kesiswaan & pemberitahuan orang tua.'),
  ('PG-13','Pelanggaran','Tata Tertib Pergaulan','Memfoto atau membuat konten yang bersifat pornografi.',75,'Penanganan BK & Waka Kesiswaan serta pemanggilan orang tua.'),
  ('PG-14','Pelanggaran','Tata Tertib Pergaulan','Mengupload atau mengunggah konten-konten yang bersifat asusila.',75,'Penanganan BK & Waka Kesiswaan serta pemanggilan orang tua.'),
  ('PD-01','Pelanggaran','Penampilan Diri','Rambut peserta didik laki-laki yang tidak berukuran 3, 2, dan 1 cm akan dipotong pihak sekolah.',5,'Dipangkas/dipotong pihak sekolah sesuai ukuran 3-2-1 cm.'),
  ('PD-02','Pelanggaran','Penampilan Diri','Rambut yang dicat selain warna hitam diwajibkan untuk menghitamkan kembali.',5,'Wajib menghitamkan rambut kembali.'),
  ('PD-03','Pelanggaran','Penampilan Diri','Rambut peserta didik perempuan yang panjang wajib dirapikan/diikat.',0,'Pembinaan kerapian penampilan diri.'),
  ('PD-04','Pelanggaran','Penampilan Diri','Peserta didik laki-laki yang memiliki kumis, jenggot dan jambang wajib dipotong.',0,'Wajib dipotong/dirapikan.'),
  ('PD-05','Pelanggaran','Penampilan Diri','Tidak diperkenankan pakai bulu mata, kuku tidak boleh dicat dan tidak boleh panjang.',5,'Wajib dibersihkan/dipotong sesuai ketentuan.'),
  ('PD-06','Pelanggaran','Penampilan Diri','Penggunaan make up tidak dibenarkan secara berlebihan (harus dibersihkannya).',5,'Wajib dibersihkan di sekolah.'),
  ('PD-07','Pelanggaran','Penampilan Diri','Pemakaian aksesoris untuk laki-laki tidak diperbolehkan selain jam tangan, bagi peserta didik perempuan aksesoris tidak boleh berlebihan, pihak sekolah akan menyitanya dan diambil oleh orang tua.',0,'Disita sekolah dan diambil oleh orang tua.'),
  ('PD-08','Pelanggaran','Penampilan Diri','Tidak boleh bertindik khusus untuk laki-laki, bertato atau lukisan lain pada tubuhnya.',0,'Pembinaan khusus Wali Kelas, BK & Waka Kesiswaan.'),
  ('PD-09','Pelanggaran','Penampilan Diri','Pemakaian seragam sekolah yang tidak sesuai dengan ketentuan yang berlaku di sekolah (terlalu ketat).',10,'Wajib mengganti/memperbaiki ukuran seragam sesuai ketentuan.'),
  ('IK-01','Pelanggaran','Informasi dan Komunikasi','Tidak diperkenankan membawa handphone di sekolah; jika ketahuan membawa akan disita dan yang boleh mengambil orang tua. (Smartphone diperbolehkan apabila mendapat izin Guru).',0,'Disita sekolah dan hanya boleh diambil oleh orang tua.'),
  ('IK-02','Pelanggaran','Informasi dan Komunikasi','Membawa komik, DVD, VCD, atau elektronik lain yang berisi pornografi dipanggil orang tua / wali.',100,'Disita dan dipanggil orang tua / wali.'),
  ('IK-03','Pelanggaran','Informasi dan Komunikasi','Pihak sekolah akan mengadakan razia sewaktu-waktu terhadap barang bawaan peserta didik, yang tidak berhubungan dengan KBM akan disita dan yang mengambil orang tua.',0,'Barang non-KBM disita saat razia dan diambil oleh orang tua.'),
  ('IK-04','Pelanggaran','Informasi dan Komunikasi','Kehilangan barang-barang berharga bukan tanggung jawab sekolah tetapi perlu dilaporkan untuk diproses lebih lanjut.',0,'Laporkan ke Guru Piket / Wali Kelas / Waka Kesiswaan untuk ditindaklanjuti.'),
  ('ST-01','Pelanggaran','Sarana Transportasi','Kendaraan peserta didik wajib dalam keadaan standart seperti knalpot, dan aksesoris lainnya. Khusus knalpot yang tidak standart akan dilepas dan disita, bisa diambil kembali oleh orang tuanya.',0,'Knalpot tidak standar dilepas, disita, dan hanya dapat diambil orang tua.'),
  ('ST-02','Pelanggaran','Sarana Transportasi','Peserta didik yang tidak memarkirkan kendaraannya tidak rapi dan tidak pada tempatnya akan dikempeskan oleh pihak sekolah.',0,'Ban dikempeskan oleh pihak sekolah & penertiban parkir.'),
  ('LK-01','Pelanggaran','Lingkungan Sekolah','Peserta didik wajib menjaga kebersihan lingkungan diri dan sekolah dengan semboyan LISA (Lihat Sampah Ambil) Buang ke Tempatnya.',0,'Pembiasaan budaya bersih LISA di lingkungan sekolah.'),
  ('LK-02','Pelanggaran','Lingkungan Sekolah','Peserta didik bertanggung jawab terhadap kebersihan lingkungan radius 2 m².',0,'Tanggung jawab kebersihan area belajar/radius 2 m².'),
  ('LK-03','Pelanggaran','Lingkungan Sekolah','Sewaktu-waktu akan dilaksanakan Gotong Royong Massal.',0,'Kewajiban partisipasi kegiatan Gotong Royong Massal.'),
  ('HS-01','Pelanggaran','Hubungan Sosial & Kemasyarakatan','Peserta didik mengamalkan 5S (Senyum, Sapa, Salam, Sopan dan Santun) kepada guru, tenaga kependidikan, tamu dan peserta didik lainnya.',0,'Pembiasaan karakter budaya 5S.'),
  ('HS-02','Pelanggaran','Hubungan Sosial & Kemasyarakatan','Peserta didik yang melakukan tindakan meresahkan masyarakat baik secara individu maupun kelompok, di luar jam sekolah (trek-trekan, nongkrong-nongkrong, corat-coret tempat umum, dll) dipanggil orang tuanya.',30,'Rentang 30 s/d 100 poin sesuai tingkat kesalahan dan dampak; dipanggil orang tua.')
) as v(code, category, rule_group, title, points, handling_note)
where not exists (
  select 1 from public.discipline_rules r where r.code = v.code
);
