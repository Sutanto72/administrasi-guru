import { apiFetch } from './api';
import { SCHOOL_IDENTITY } from './constants';
import { uploadBlobToUserDrive, type DriveUploadResult } from './googleDrive';

export type EkskulUnit = 'UKS' | 'PMR' | 'Rohis' | 'Pramuka';
export type EkskulInfoDocType = 'program_kerja' | 'rab';

export interface EkskulInfoDoc {
  id: string;
  unit: EkskulUnit;
  docType: EkskulInfoDocType;
  title: string;
  academicYear: string;
  content: string;
  publishedByName: string;
  publishedAt: string;
  source?: 'server' | 'local' | 'sample';
}

const LOCAL_EKSKUL_INFO_KEY = 'sman2bb_ekskul_pembina_info_v1';

export const EKSKUL_INFO_TYPE_LABELS: Record<EkskulInfoDocType, string> = {
  program_kerja: 'Program Kerja',
  rab: 'RAB (Rencana Anggaran Biaya)',
};

export function getDefaultEkskulDocTitle(unit: EkskulUnit, docType: EkskulInfoDocType): string {
  return docType === 'program_kerja'
    ? `Program Kerja Ekstrakurikuler ${unit} ${SCHOOL_IDENTITY.schoolName}`
    : `RAB Ekstrakurikuler ${unit} ${SCHOOL_IDENTITY.schoolName}`;
}

export function getDefaultEkskulProgramKerjaText(unit: EkskulUnit, academicYear: string): string {
  const header = [
    `PROGRAM KERJA EKSTRAKURIKULER ${unit.toUpperCase()}`,
    `${SCHOOL_IDENTITY.schoolName} — TAHUN AJARAN ${academicYear}`,
    `${SCHOOL_IDENTITY.location}`,
    '',
  ];

  if (unit === 'UKS') {
    return [
      ...header,
      '1. TUJUAN PROGRAM',
      '- Meningkatkan kesadaran hidup bersih dan sehat (PHBS) bagi seluruh warga sekolah.',
      '- Menyediakan pelayanan pertolongan pertama ringan serta pemantauan kesehatan dasar siswa.',
      '- Memperkuat kemitraan sekolah dengan Puskesmas Sukabumi, Kecamatan Buay Bahuga, Kabupaten Way Kanan, Lampung.',
      '',
      '2. SUSUNAN ORGANISASI & JADWAL LATIHAN',
      '- Penanggung Jawab: Kepala Sekolah | Pembina: Guru Pembina UKS',
      '- Pengurus: Ketua, Sekretaris, Bendahara, Sie Kesehatan & Obat, Sie Kebersihan & Lingkungan, Sie Dokumentasi.',
      '- Jadwal rutin: Setiap hari Rabu pukul 15.00 – 16.30 WIB di Ruang UKS.',
      '',
      '3. PROGRAM KERJA SEMESTER GANJIL (JULI – DESEMBER)',
      '- Juli: Rekrutmen anggota baru kelas X, pendataan alergi/riwayat kesehatan dasar siswa, penataan ulang ruang UKS.',
      '- Agustus: Edukasi PHBS & gizi seimbang bersama petugas Puskesmas Sukabumi; siaga kesehatan upacara & lomba HUT RI.',
      '- September: Pemeriksaan kesehatan berkala (tinggi badan, berat badan, kebersihan kuku/gigi) & pemantauan jentik nyamuk.',
      '- Oktober: Kampanye sekolah bebas asap rokok, poster edukasi sanitasi toilet, dan pelatihan pencatatan buku kunjungan UKS.',
      '- November: Lomba kebersihan kelas & pengelolaan sampah terpilah bekerja sama dengan OSIS.',
      '- Desember: Stok opname kotak P3K/obat-obatan, evaluasi semester ganjil, dan laporan pembina.',
      '',
      '4. PROGRAM KERJA SEMESTER GENAP (JANUARI – JUNI)',
      '- Januari: Pengisian ulang logistik P3K dan pembaruan jadwal piket ruang UKS.',
      '- Februari: Edukasi kesehatan remaja & pencegahan anemia (rematri) bersama mitra kesehatan.',
      '- Maret: Bakti sosial kebersihan lingkungan sekolah menyambut HUT SMAN 2 Buay Bahuga.',
      '- April: Siaga kesehatan kegiatan ujian sekolah & pelepasan siswa kelas XII.',
      '- Mei: Penyuluhan pencegahan demam berdarah (PSN 3M Plus) menjelang musim hujan.',
      '- Juni: Laporan Pertanggungjawaban (LPJ) tahunan dan penyerahan dokumentasi kegiatan.',
      '',
      '5. PELAPORAN & ARSIP',
      '- Setiap selesai kegiatan, anggota menempel tautan foto/video dokumentasi pada Ruang Murid -> Ekstrakurikuler UKS.',
      '- Semua dokumen program kerja, absensi, dan bukti kunjungan disimpan di Google Drive dan perangkat pembina.',
    ].join('\n');
  }

  if (unit === 'PMR') {
    return [
      ...header,
      '1. TUJUAN PROGRAM',
      '- Membentuk relawan muda sekolah yang tanggap, peduli kemanusiaan, dan terampil memberikan pertolongan pertama.',
      '- Menanamkan nilai Tri Bakti PMR (meningkatkan keterampilan hidup sehat, berkarya dan berbakti di masyarakat, mempererat persahabatan).',
      '- Menjamin kesiapsiagaan tim kesehatan saat upacara, olahraga, lomba, dan kegiatan besar sekolah.',
      '',
      '2. SUSUNAN ORGANISASI & JADWAL LATIHAN',
      '- Penanggung Jawab: Kepala Sekolah | Pembina: Guru Pembina PMR Wira',
      '- Pengurus: Ketua, Wakil Ketua, Sekretaris, Bendahara, Divisi Pertolongan Pertama, Divisi Tandu & Evakuasi, Divisi Dokumentasi.',
      '- Jadwal rutin: Setiap hari Kamis pukul 15.00 – 16.45 WIB di Lapangan/Ruang PMR.',
      '',
      '3. PROGRAM KERJA SEMESTER GANJIL (JULI – DESEMBER)',
      '- Juli: Sosialisasi & penerimaan anggota baru PMR Wira kelas X serta pembagian regu piket upacara.',
      '- Agustus: Latihan pembalutan luka, pembidaian, dan siaga tim medis saat upacara & lomba 17 Agustus.',
      '- September: Pelatihan pembuatan tandu darurat & teknik evakuasi cepat bersama narasumber/PMI setempat.',
      '- Oktober: Simulasi tanggap darurat sekolah (evakuasi bencana gempa/kebakaran skala sekolah).',
      '- November: Kegiatan bakti sosial/donor darah sukarela atau kunjungan kemanusiaan (setelah koordinasi resmi).',
      '- Desember: Ujian kenaikan kecakapan internal PMR, evaluasi semester, dan pelaporan kegiatan.',
      '',
      '4. PROGRAM KERJA SEMESTER GENAP (JANUARI – JUNI)',
      '- Januari: Rapat kerja semester genap & pengecekan kelengkapan tas P3K lapangan.',
      '- Februari: Pelatihan kesehatan remaja & pencegahan kecelakaan ringan di lingkungan sekolah.',
      '- Maret: Kolaborasi posko kesehatan pada acara HUT SMAN 2 Buay Bahuga.',
      '- April: Siaga medis kegiatan Class Meeting/olahraga & Pelepasan Kelas XII.',
      '- Mei: Latihan gabungan / persiapan lomba PMR tingkat kecamatan atau kabupaten (jika tersedia).',
      '- Juni: Penyusunan LPJ tahunan dan regenerasi calon pengurus periode berikutnya.',
      '',
      '5. PELAPORAN & ARSIP',
      '- Setiap latihan/simulasi didokumentasikan dan dikirim tautannya melalui Ruang Murid -> Ekstrakurikuler PMR.',
      '- Daftar hadir, jurnal latihan, dan arsip RAB disimpan rapi di Google Drive dan perangkat pembina.',
    ].join('\n');
  }

  if (unit === 'Rohis') {
    return [
      ...header,
      '1. TUJUAN PROGRAM',
      '- Membina karakter pelajar yang beriman, bertakwa, berakhlak mulia, dan gemar membaca Al-Qur\'an.',
      '- Menghidupkan budaya religius sekolah melalui kajian rutin, tadarus Jumat, dan aksi kepedulian sosial.',
      '- Melatih kemampuan dakwah santun, kepemimpinan, dan kerja sama organisasi bagi anggota Rohis.',
      '',
      '2. SUSUNAN ORGANISASI & JADWAL KEGIATAN',
      '- Penanggung Jawab: Kepala Sekolah | Pembina: Guru PAI / Pembina Rohis',
      '- Pengurus: Ketua, Sekretaris, Bendahara, Sie Ibadah & Tadarus, Sie Kajian & Dakwah, Sie Sosial & Takjil, Sie Dokumentasi.',
      '- Jadwal rutin: Setiap hari Jumat (tadarus & kajian singkat) serta pertemuan pembinaan Rabu/Jumat sore.',
      '',
      '3. PROGRAM KERJA SEMESTER GANJIL (JULI – DESEMBER)',
      '- Juli: Ta\'aruf & rekrutmen anggota baru kelas X, pendataan kelompok tadarus kelas.',
      '- Agustus: Doa bersama & refleksi kebangsaan HUT RI; pelatihan MC keagamaan dan sari tilawah.',
      '- September: Program rutin membaca Al-Qur\'an setiap Jumat dengan target 1 juz sesuai pembagian kelompok.',
      '- Oktober: Kajian akhlak remaja & peringatan Maulid Nabi Muhammad SAW tingkat sekolah.',
      '- November: Lomba tartil, adzan, kaligrafi, atau pidato islami antar-kelas.',
      '- Desember: Evaluasi program tadarus Jumat, pemeliharaan inventaris mushola sekolah, dan laporan semester.',
      '',
      '4. PROGRAM KERJA SEMESTER GENAP (JANUARI – JUNI)',
      '- Januari: Penguatan kembali jadwal tadarus Jumat 1 juz & pelatihan bacaan tajwid dasar.',
      '- Februari: Peringatan Isra Mi\'raj dan kajian persiapan menyambut bulan suci Ramadan.',
      '- Maret (Ramadan): Pesantren kilat, tadarus bersama, penghimpunan infak/santunan, serta BERBAGI TAKJIL kepada masyarakat sekitar.',
      '- April: Halal bihalal warga sekolah dan aksi bersih-bersih mushola.',
      '- Mei: Doa bersama & pembekalan spiritual bagi siswa kelas XII yang lulus.',
      '- Juni: Penyusunan LPJ tahunan dan serah terima amanah kepengurusan.',
      '',
      '5. PELAPORAN & ARSIP',
      '- Setiap dokumentasi kajian, tadarus, dan berbagi takjil dikirim melalui tautan di Ruang Murid -> Ekstrakurikuler Rohis.',
      '- Arsip program kerja, daftar pembagian juz, dan catatan kas sosial disimpan di Google Drive/perangkat pembina.',
    ].join('\n');
  }

  return [
    ...header,
    '1. TUJUAN PROGRAM',
    '- Membina kedisiplinan, kemandirian, gotong royong, dan jiwa kepemimpinan siswa melalui Gerakan Pramuka.',
    '- Melaksanakan pembinaan golongan Penegak (Bantara & Laksana) serta pencapaian SKK/TKK sesuai jenjang.',
    '- Mempererat kerja sama lintas satuan termasuk koordinasi resmi dengan Kwarran / Saka Wira Kartika / Koramil setempat.',
    '',
    '2. STRUKTUR DEWAN AMBALAN & JADWAL LATIHAN',
    '- Kamabigus: Kepala Sekolah | Pembina Gudep: Guru Pembina Pramuka',
    '- Dewan Ambalan: Pradana, Kerani, Juru Uang, Pemangku Adat, Sie Teknik Kepramukaan, Sie Dokumentasi.',
    '- Jadwal rutin: Setiap hari Jumat sore pukul 15.00 – 17.00 WIB di lapangan SMAN 2 Buay Bahuga.',
    '',
    '3. PROGRAM KERJA SEMESTER GANJIL (JULI – DESEMBER)',
    '- Juli: Penerimaan Tamu Ambalan (PTA) bagi siswa baru kelas X dan pengenalan adat ambalan.',
    '- Agustus: Latihan persiapan & pelaksanaan Kemah Hari Pramuka (sekitar 14 Agustus) serta partisipasi upacara HUT RI.',
    '- September: Materi PBB, tali-temali (pionering), sandi, dan kompas/navigasi darat.',
    '- Oktober: Pengisian buku SKU Penegak Bantara & latihan pertolongan pertama lapangan.',
    '- November: Pelantikan Penegak Bantara dan uji SKK/TKK pilihan.',
    '- Desember: Bakti lingkungan sekitar sekolah, evaluasi semester ganjil, dan laporan pembina.',
    '',
    '4. PROGRAM KERJA SEMESTER GENAP (JANUARI – JUNI)',
    '- Januari: Rapat kerja Dewan Ambalan & penyegaran jadwal latihan semester genap.',
    '- Februari: Latihan kepemimpinan lapangan, pioneering menara/jembatan mini, dan outbound ringan.',
    '- Maret: Koordinasi kegiatan Saka Wira Kartika / Koramil setempat (setelah persetujuan resmi sekolah).',
    '- April: Pengisian SKU & persiapan pelantikan Penegak Laksana.',
    '- Mei: Latihan gabungan / lomba kepramukaan tingkat kecamatan/kabupaten (bila terjadwal).',
    '- Juni: Musyawarah Ambalan, penyusunan LPJ tahunan, dan pergantian pengurus.',
    '',
    '5. PELAPORAN & ARSIP',
    '- Setiap kegiatan latihan, perkemahan, dan pelantikan dikirim tautan dokumentasinya melalui Ruang Murid -> Ekstrakurikuler Pramuka.',
    '- Arsip SK Dewan Ambalan, daftar SKU/SKK, dan laporan keuangan disimpan di Google Drive/perangkat pembina.',
  ].join('\n');
}

export function getDefaultEkskulRabText(unit: EkskulUnit, academicYear: string): string {
  const header = [
    `RENCANA ANGGARAN BIAYA (RAB) — EKSTRAKURIKULER ${unit.toUpperCase()}`,
    `${SCHOOL_IDENTITY.schoolName} — TAHUN AJARAN ${academicYear}`,
    `${SCHOOL_IDENTITY.location}`,
    '(Catatan: Nominal berikut adalah CONTOH REFERENSI — silakan sesuaikan dengan harga & kebijakan sekolah.)',
    '',
    'NO | URAIAN KEBUTUHAN | VOLUME | HARGA SATUAN | JUMLAH',
    '------------------------------------------------------------------------',
  ];

  if (unit === 'UKS') {
    return [
      ...header,
      '1  | Paket isi ulang obat P3K dasar (betadine, kasa, plester, alkohol) | 2 paket  | Rp 250.000 | Rp 500.000',
      '2  | Perlengkapan kebersihan ruang UKS (sabun, tisu, cairan disinfektan) | 12 bln   | Rp  50.000 | Rp 600.000',
      '3  | Termometer digital & manset/alat ukur dasar tambahan               | 1 paket  | Rp 350.000 | Rp 350.000',
      '4  | Cetak poster edukasi PHBS, sanitasi & buku kunjungan UKS           | 1 paket  | Rp 200.000 | Rp 200.000',
      '5  | Konsumsi rapat & penyuluhan kesehatan bersama mitra Puskesmas      | 2 keg    | Rp 250.000 | Rp 500.000',
      '6  | Penggandaan laporan, absensi & administrasi                        | 1 paket  | Rp 100.000 | Rp 100.000',
      '------------------------------------------------------------------------',
      'TOTAL ANGGARAN CONTOH                                                : Rp 2.250.000',
      '',
      'SUMBER DANA & PERTANGGUNGJAWABAN:',
      '- Sumber Dana: Dana BOS / Anggaran Kesiswaan Sekolah (sesuai RKAS yang disetujui).',
      '- Setiap belanja wajib dilengkapi nota/kuitansi resmi dan dilaporkan pada LPJ semester.',
    ].join('\n');
  }

  if (unit === 'PMR') {
    return [
      ...header,
      '1  | Mitella (kain segitiga), perban elastis & bidai kayu latihan      | 1 paket  | Rp 400.000 | Rp 400.000',
      '2  | Tali & tongkat bambu latihan tandu darurat                         | 2 set    | Rp 150.000 | Rp 300.000',
      '3  | Isi ulang tas P3K lapangan (upacara & lomba sekolah)               | 2 paket  | Rp 225.000 | Rp 450.000',
      '4  | Konsumsi latihan gabungan & simulasi tanggap darurat               | 2 keg    | Rp 300.000 | Rp 600.000',
      '5  | Pengadaan rompi/tanda pengenal petugas PMR siaga                   | 10 pcs   | Rp  35.000 | Rp 350.000',
      '6  | Cetak materi pertolongan pertama, sertifikat & administrasi        | 1 paket  | Rp 200.000 | Rp 200.000',
      '------------------------------------------------------------------------',
      'TOTAL ANGGARAN CONTOH                                                : Rp 2.300.000',
      '',
      'SUMBER DANA & PERTANGGUNGJAWABAN:',
      '- Sumber Dana: Dana BOS / Kesiswaan Sekolah (sesuai RKAS) dan kas internal sukarela jika diperlukan.',
      '- Setiap pengeluaran disertai nota sah dan dicatat pada buku kas PMR.',
    ].join('\n');
  }

  if (unit === 'Rohis') {
    return [
      ...header,
      '1  | Penggandaan lembar panduan tajwid & jadwal tadarus Jumat (1 juz)  | 1 paket  | Rp 200.000 | Rp 200.000',
      '2  | Perlengkapan & kebersihan mushola sekolah (pewangi, alat kebersihan)| 6 paket  | Rp  60.000 | Rp 360.000',
      '3  | Konsumsi kajian rutin & peringatan hari besar Islam (PHBI)         | 3 keg    | Rp 300.000 | Rp 900.000',
      '4  | Paket kegiatan berbagi takjil bulan Ramadan                        | 100 pkt  | Rp  10.000 | Rp 1.000.000',
      '5  | Hadiah pembinaan lomba keagamaan antar-kelas                       | 1 paket  | Rp 350.000 | Rp 350.000',
      '6  | Cetak sertifikat, undangan & administrasi                          | 1 paket  | Rp 140.000 | Rp 140.000',
      '------------------------------------------------------------------------',
      'TOTAL ANGGARAN CONTOH                                                : Rp 2.950.000',
      '',
      'SUMBER DANA & PERTANGGUNGJAWABAN:',
      '- Sumber Dana: Anggaran Kesiswaan/BOS (kegiatan sekolah) & infak/donasi sukarela siswa (khusus berbagi takjil/santunan).',
      '- Rekapitulasi pemasukan infak & penyaluran takjil diumumkan secara transparan.',
    ].join('\n');
  }

  return [
    ...header,
    '1  | Tali pramuka, pasak & perlengkapan latihan pionering              | 1 paket  | Rp 450.000 | Rp 450.000',
    '2  | Atribut pelantikan Penegak Bantara/Laksana & tanda SKU/SKK         | 25 set   | Rp  20.000 | Rp 500.000',
    '3  | Dukungan kegiatan Kemah Hari Pramuka (sekitar 14 Agustus)          | 1 keg    | Rp 1.200.000 | Rp 1.200.000',
    '4  | Penerimaan Tamu Ambalan (PTA) — konsumsi & perlengkapan acara      | 1 keg    | Rp 600.000 | Rp 600.000',
    '5  | Konsumsi latihan gabungan / koordinasi pembinaan luar              | 2 keg    | Rp 250.000 | Rp 500.000',
    '6  | Cetak buku panduan SKU, absensi & administrasi laporan             | 1 paket  | Rp 200.000 | Rp 200.000',
    '------------------------------------------------------------------------',
    'TOTAL ANGGARAN CONTOH                                                : Rp 3.450.000',
    '',
    'SUMBER DANA & PERTANGGUNGJAWABAN:',
    '- Sumber Dana: Dana BOS / Anggaran Kesiswaan Sekolah sesuai RKAS yang disetujui.',
    '- Seluruh bukti pembelian dilampirkan dalam LPJ Dewan Ambalan kepada Pembina & Waka Kesiswaan.',
  ].join('\n');
}

function loadLocalEkskulInfoDocs(): EkskulInfoDoc[] {
  try {
    const raw = localStorage.getItem(LOCAL_EKSKUL_INFO_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as EkskulInfoDoc[]) : [];
  } catch {
    return [];
  }
}

function saveLocalEkskulInfoDocs(items: EkskulInfoDoc[]): void {
  try {
    localStorage.setItem(LOCAL_EKSKUL_INFO_KEY, JSON.stringify(items.slice(0, 80)));
  } catch {
    // ignore storage errors
  }
}

export async function fetchEkskulInfoDocs(unit?: EkskulUnit): Promise<EkskulInfoDoc[]> {
  try {
    const query = unit ? `?unit=${encodeURIComponent(unit)}` : '';
    const res = await apiFetch<{ data: EkskulInfoDoc[] }>(`/api/ekskul/info${query}`);
    const list = (res.data || []).map((item) => ({ ...item, source: 'server' as const }));
    if (list.length > 0) {
      const others = unit
        ? loadLocalEkskulInfoDocs().filter((i) => i.unit !== unit)
        : [];
      saveLocalEkskulInfoDocs([...list, ...others]);
    }
    return list;
  } catch {
    const local = loadLocalEkskulInfoDocs().map((item) => ({ ...item, source: 'local' as const }));
    return unit ? local.filter((i) => i.unit === unit) : local;
  }
}

export async function publishEkskulInfoDoc(payload: {
  unit: EkskulUnit;
  docType: EkskulInfoDocType;
  title: string;
  academicYear: string;
  content: string;
  publishedByName?: string;
}): Promise<{ data: EkskulInfoDoc; source: 'server' | 'local'; message: string }> {
  try {
    const res = await apiFetch<{ data: EkskulInfoDoc; message: string }>('/api/ekskul/info', {
      method: 'POST',
      body: JSON.stringify({
        unit: payload.unit,
        docType: payload.docType,
        title: payload.title,
        academicYear: payload.academicYear,
        content: payload.content,
      }),
    });
    const record: EkskulInfoDoc = { ...res.data, source: 'server' };
    const existing = loadLocalEkskulInfoDocs().filter(
      (i) => !(i.unit === record.unit && i.docType === record.docType && i.academicYear === record.academicYear),
    );
    saveLocalEkskulInfoDocs([record, ...existing]);
    return {
      data: record,
      source: 'server',
      message: res.message || `"${record.title}" berhasil dikirim ke Ruang Murid.`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    const localDoc: EkskulInfoDoc = {
      id: `ekskul-info-local-${payload.unit.toLowerCase()}-${payload.docType}-${Date.now()}`,
      unit: payload.unit,
      docType: payload.docType,
      title: payload.title.trim(),
      academicYear: payload.academicYear.trim(),
      content: payload.content.trim(),
      publishedByName: payload.publishedByName || `Pembina ${payload.unit}`,
      publishedAt: new Date().toISOString(),
      source: 'local',
    };
    const existing = loadLocalEkskulInfoDocs().filter(
      (i) => !(i.unit === localDoc.unit && i.docType === localDoc.docType && i.academicYear === localDoc.academicYear),
    );
    saveLocalEkskulInfoDocs([localDoc, ...existing]);
    return {
      data: localDoc,
      source: 'local',
      message: msg
        ? `Tersimpan di perangkat ini (${msg}). Masuk sebagai akun Guru terhubung Supabase agar langsung tampil di semua HP siswa.`
        : 'Tersimpan di perangkat ini untuk pratinjau lokal.',
    };
  }
}

export async function deleteEkskulInfoDoc(id: string): Promise<string> {
  const nextLocal = loadLocalEkskulInfoDocs().filter((i) => i.id !== id);
  saveLocalEkskulInfoDocs(nextLocal);
  try {
    const res = await apiFetch<{ message: string }>(`/api/ekskul/info/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    return res.message || 'Informasi ekstrakurikuler berhasil dihapus.';
  } catch {
    return 'Arsip lokal informasi ekstrakurikuler telah dihapus.';
  }
}

export async function saveEkskulInfoDocToDrive(doc: {
  unit: EkskulUnit;
  title: string;
  academicYear: string;
  content: string;
}): Promise<DriveUploadResult> {
  const safeName =
    doc.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '_')
      .replace(/^_|_$/g, '')
      .slice(0, 48) || `program_rab_${doc.unit.toLowerCase()}`;
  const stamp = new Date().toISOString().slice(0, 10);
  return uploadBlobToUserDrive({
    blob: new Blob([doc.content], { type: 'text/plain;charset=utf-8' }),
    fileName: `${safeName}_${stamp}.txt`,
    mimeType: 'text/plain',
    category: 'dokumen',
    description: `${doc.title} (${doc.academicYear}) — ${SCHOOL_IDENTITY.schoolName}`,
  });
}
