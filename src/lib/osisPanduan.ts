import { apiFetch } from './api';
import { SCHOOL_IDENTITY } from './constants';
import { uploadBlobToUserDrive, type DriveUploadResult } from './googleDrive';

export type OsisInfoDocType = 'panduan_pemilihan' | 'agenda_tahunan';

export interface OsisInfoDoc {
  id: string;
  docType: OsisInfoDocType;
  title: string;
  academicYear: string;
  content: string;
  publishedByName: string;
  publishedAt: string;
  source?: 'server' | 'local' | 'sample';
}

const LOCAL_INFO_KEY = 'sman2bb_osis_pembina_info_v1';

export const OSIS_INFO_TYPE_LABELS: Record<OsisInfoDocType, string> = {
  panduan_pemilihan: 'Panduan Pemilihan OSIS',
  agenda_tahunan: 'Agenda Utama Tahunan OSIS',
};

export function getDefaultPanduanPemilihanText(academicYear: string): string {
  return [
    `PANDUAN DIGITAL PEMILIHAN KETUA & WAKIL KETUA OSIS`,
    `${SCHOOL_IDENTITY.schoolName} — TAHUN AJARAN ${academicYear}`,
    `${SCHOOL_IDENTITY.location}`,
    '',
    '1. TUJUAN & ASAS PEMILIHAN',
    '- Mewujudkan proses demokrasi sekolah yang jujur, adil, langsung, bebas, dan rahasia (Luber Jurdil).',
    '- Menerapkan prinsip SATU PEMILIH SATU SUARA (one person, one vote) dengan kerahasiaan penuh.',
    '- Melatih kepemimpinan, tanggung jawab, dan kedewasaan berorganisasi bagi seluruh peserta didik.',
    '',
    '2. PEMBENTUKAN PANITIA (KPPO / MPK)',
    '- Kepala Sekolah menetapkan Pembina OSIS dan Komisi Pemilihan Pengurus OSIS (KPPO).',
    '- Unsur panitia: Pembina OSIS, perwakilan MPK/perwakilan kelas, serta siswa non-kandidat yang netral.',
    '- Pembagian tugas: Ketua Panitia, Sekretaris, Bendahara, Sie Pendaftaran & Verifikasi, Sie Acara & Debat, Sie Logistik/TPS, dan Sie Dokumentasi.',
    '',
    '3. SYARAT & PENDAFTARAN PASANGAN CALON',
    '- Siswa aktif kelas X atau XI SMAN 2 Buay Bahuga.',
    '- Berakhlak mulia, disiplin, memiliki catatan kehadiran baik, serta tidak sedang dalam sanksi pelanggaran berat.',
    '- Mendapat surat izin orang tua/wali dan rekomendasi wali kelas.',
    '- Mengumpulkan berkas: formulir pendaftaran, pasfoto terbaru bersama pasangan, CV singkat, serta dokumen visi-misi & program kerja unggulan.',
    '',
    '4. VERIFIKASI & PENETAPAN NOMOR URUT',
    '- KPPO memverifikasi kelengkapan berkas, rekam jejak disiplin, dan kesediaan pasangan calon.',
    '- Pengundian nomor urut (01, 02, 03, 04, dst.) dilakukan terbuka disaksikan Pembina OSIS dan perwakilan kelas.',
    '- Nomor urut yang ditetapkan digunakan secara seragam pada media kampanye dan surat suara resmi.',
    '',
    '5. MASA KAMPANYE & DEBAT KANDIDAT',
    '- Kampanye dilakukan secara santun, kreatif, bebas SARA, bebas perundungan, dan tanpa politik uang/hadiah.',
    '- Penyampaian visi-misi terbuka & sesi debat kandidat dipimpin moderator di lapangan/aula sekolah.',
    '- Ditetapkan minimal 1 hari Masa Tenang sebelum hari pemungutan suara (semua atribut kampanye diturunkan).',
    '',
    '6. DENAH & ALUR TPS SEKOLAH',
    'Alur masuk pemilih dibuat satu arah agar tertib:',
    '  [Meja Registrasi & Cek DPT] -> [Ambil Surat Suara Berparaf Panitia] -> [Bilik Suara Rahasia]',
    '  -> [Kotak Suara Tersegel] -> [Celup Tinta Bukti Memilih] -> [Pintu Keluar].',
    '- Bilik suara diberi sekat agar pilihan pemilih tidak dapat dilihat orang lain.',
    '- Disediakan pengawas netral dan meja saksi dari perwakilan masing-masing pasangan calon.',
    '',
    '7. KRITERIA SURAT SUARA SAH & TIDAK SAH',
    '- SAH: Surat suara resmi berlogo SMAN 2 Buay Bahuga & berparaf panitia; tanda coblos/silang hanya berada pada SATU kolom pasangan calon (tepat pada nomor urut, foto, atau nama pasangan calon).',
    '- TIDAK SAH: Surat suara tidak berparaf panitia, sobek rusak disengaja, tidak ada tanda pilihan, mencoblos lebih dari satu pasangan calon, atau terdapat coretan/identitas pemilih.',
    '',
    '8. PENGHITUNGAN SUARA, BERITA ACARA & PELANTIKAN',
    '- Kotak suara dibuka secara terbuka di hadapan saksi, Pembina OSIS, dan perwakilan siswa.',
    '- Setiap surat suara dibacakan jelas dan dicatat pada papan plano rekapitulasi.',
    '- Hasil akhir dituangkan dalam Berita Acara Pemilihan yang ditandatangani Ketua KPPO, para saksi, Pembina OSIS, dan diketahui Kepala Sekolah.',
    '- Pasangan terpilih dilantik resmi pada upacara bendera hari Senin.',
  ].join('\n');
}

export function getDefaultAgendaTahunanText(academicYear: string): string {
  return [
    `AGENDA UTAMA TAHUNAN OSIS`,
    `${SCHOOL_IDENTITY.schoolName} — TAHUN AJARAN ${academicYear}`,
    `${SCHOOL_IDENTITY.location}`,
    '',
    '=== SEMESTER GANJIL (JULI – DESEMBER) ===',
    '1. Juli — Masa Pengenalan Lingkungan Sekolah (MPLS)',
    '   - Pendampingan siswa baru, pengenalan tata tertib, profil ekstrakurikuler, dan tur kampus.',
    '   - Dokumen: SK Panitia, Rundown, Daftar Hadir, Laporan Dokumentasi.',
    '',
    '2. Agustus — Peringatan HUT Kemerdekaan RI (17 Agustus)',
    '   - Upacara bendera khidmat, lomba antar-kelas (estafet, pidato, kebersihan kelas, tarik tambang), dan pembagian hadiah.',
    '   - Dokumen: Proposal, RAB, Jadwal Lomba, Spanduk Acara, Video Dokumentasi.',
    '',
    '3. September — Latihan Dasar Kepemimpinan Siswa (LDKS) & Pemilihan OSIS',
    '   - Pembekalan manajemen organisasi, public speaking, dan regenerasi kepengurusan OSIS.',
    '   - Pelaksanaan Pemilu OSIS dengan surat suara resmi berlogo sekolah.',
    '',
    '4. Oktober — Peringatan Hari Sumpah Pemuda & Bulan Bahasa',
    '   - Lomba baca puisi, debat Bahasa Indonesia/Inggris, literasi mading, dan pentas seni singkat.',
    '',
    '5. November — Peringatan Hari Pahlawan & Hari Guru Nasional',
    '   - Upacara peringatan, apresiasi karya siswa untuk guru, dan refleksi karakter pelajar Pancasila.',
    '',
    '6. Desember — Class Meeting Semester Ganjil & Evaluasi Tengah Tahun',
    '   - Turnamen olahraga/e-sport sehat, seni, bazar kelas, dan rapat evaluasi program OSIS semester ganjil.',
    '',
    '=== SEMESTER GENAP (JANUARI – JUNI) ===',
    '7. Januari — Rapat Kerja & Penguatan Disiplin Sekolah',
    '   - Penyelarasan kalender kegiatan semester genap bersama Waka Kesiswaan dan Pembina Ekstrakurikuler.',
    '',
    '8. Februari / Maret — Peringatan HUT SMAN 2 Buay Bahuga',
    '   - Jalan sehat, pentas seni & budaya Lampung, donor darah/bakti sosial bersama UKS & PMR, serta bazar kewirausahaan siswa.',
    '   - Dokumen: Proposal, RAB, Surat Undangan, Desain Spanduk, Laporan Keuangan & Dokumentasi.',
    '',
    '9. Ramadan / Kegiatan Keagamaan (Menyesuaikan Kalender Hijriah)',
    '   - Pesantren kilat, tadarus bersama (sinergi Rohis), pengumpulan zakat/santunan, dan berbagi takjil bersama masyarakat sekitar.',
    '',
    '10. April / Mei — Pelepasan & Perpisahan Siswa Kelas XII',
    '    - Susunan acara resmi, sambutan Kepala Sekolah/Komite/Perwakilan Siswa, penampilan seni, penyerahan kenang-kenangan, dan doa bersama.',
    '    - Dokumen: SK Panitia, Proposal & RAB, Undangan Orang Tua/Tamu, Rundown, Spanduk Acara, Berita Acara.',
    '',
    '11. Juni — Class Meeting Semester Genap & Laporan Pertanggungjawaban (LPJ)',
    '    - Pertandingan antar-kelas pasca-SAS/SAT, penyerahan LPJ seluruh seksi OSIS kepada Pembina & Waka Kesiswaan.',
    '',
    'CATATAN PELAPORAN:',
    '- Setiap selesai kegiatan, Sie Dokumentasi wajib menempel tautan video/foto/materi pada menu Ruang Murid -> Ruang OSIS agar masuk otomatis ke Ruang Guru.',
    '- Seluruh arsip proposal, RAB, dan LPJ disimpan rapi di Google Drive dan perangkat masing-masing.',
  ].join('\n');
}

function loadLocalInfoDocs(): OsisInfoDoc[] {
  try {
    const raw = localStorage.getItem(LOCAL_INFO_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as OsisInfoDoc[]) : [];
  } catch {
    return [];
  }
}

function saveLocalInfoDocs(items: OsisInfoDoc[]): void {
  try {
    localStorage.setItem(LOCAL_INFO_KEY, JSON.stringify(items.slice(0, 40)));
  } catch {
    // ignore storage errors
  }
}

export async function fetchOsisInfoDocs(): Promise<OsisInfoDoc[]> {
  try {
    const res = await apiFetch<{ data: OsisInfoDoc[] }>('/api/osis/info');
    const list = (res.data || []).map((item) => ({ ...item, source: 'server' as const }));
    if (list.length > 0) saveLocalInfoDocs(list);
    return list;
  } catch {
    return loadLocalInfoDocs().map((item) => ({ ...item, source: 'local' as const }));
  }
}

export async function publishOsisInfoDoc(payload: {
  docType: OsisInfoDocType;
  title: string;
  academicYear: string;
  content: string;
  publishedByName?: string;
}): Promise<{ data: OsisInfoDoc; source: 'server' | 'local'; message: string }> {
  try {
    const res = await apiFetch<{ data: OsisInfoDoc; message: string }>('/api/osis/info', {
      method: 'POST',
      body: JSON.stringify({
        docType: payload.docType,
        title: payload.title,
        academicYear: payload.academicYear,
        content: payload.content,
      }),
    });
    const record: OsisInfoDoc = { ...res.data, source: 'server' };
    const existing = loadLocalInfoDocs().filter(
      (i) => !(i.docType === record.docType && i.academicYear === record.academicYear),
    );
    saveLocalInfoDocs([record, ...existing]);
    return {
      data: record,
      source: 'server',
      message: res.message || `"${record.title}" berhasil dikirim ke Ruang Murid.`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    const localDoc: OsisInfoDoc = {
      id: `osis-info-local-${payload.docType}-${Date.now()}`,
      docType: payload.docType,
      title: payload.title.trim(),
      academicYear: payload.academicYear.trim(),
      content: payload.content.trim(),
      publishedByName: payload.publishedByName || 'Pembina OSIS',
      publishedAt: new Date().toISOString(),
      source: 'local',
    };
    const existing = loadLocalInfoDocs().filter(
      (i) => !(i.docType === localDoc.docType && i.academicYear === localDoc.academicYear),
    );
    saveLocalInfoDocs([localDoc, ...existing]);
    return {
      data: localDoc,
      source: 'local',
      message: msg
        ? `Tersimpan di perangkat ini (${msg}). Masuk sebagai akun Guru terhubung Supabase agar langsung tampil di semua HP siswa.`
        : 'Tersimpan di perangkat ini untuk pratinjau lokal.',
    };
  }
}

export async function deleteOsisInfoDoc(id: string): Promise<string> {
  const nextLocal = loadLocalInfoDocs().filter((i) => i.id !== id);
  saveLocalInfoDocs(nextLocal);
  try {
    const res = await apiFetch<{ message: string }>(`/api/osis/info/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    return res.message || 'Informasi OSIS berhasil dihapus.';
  } catch {
    return 'Arsip lokal informasi OSIS telah dihapus.';
  }
}

export async function saveOsisInfoDocToDrive(doc: {
  title: string;
  academicYear: string;
  content: string;
}): Promise<DriveUploadResult> {
  const safeName =
    doc.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '_')
      .replace(/^_|_$/g, '')
      .slice(0, 48) || 'panduan_osis';
  const stamp = new Date().toISOString().slice(0, 10);
  return uploadBlobToUserDrive({
    blob: new Blob([doc.content], { type: 'text/plain;charset=utf-8' }),
    fileName: `${safeName}_${stamp}.txt`,
    mimeType: 'text/plain',
    category: 'dokumen',
    description: `${doc.title} (${doc.academicYear}) — ${SCHOOL_IDENTITY.schoolName}`,
  });
}
