import { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  Globe,
} from 'lucide-react';
import { SCHOOL_IDENTITY } from '../../lib/constants';
import { exportDocumentToPdf, exportDocumentToWord } from '../../lib/exports';

interface PerangkatReferensiPanelProps {
  selectedGrade: 'X' | 'XI' | 'XII';
  selectedSubject: string;
  selectedSemester: 'Ganjil' | 'Genap';
  chapter: string;
  docType: string;
  authorName?: string;
  authorNip?: string;
}

interface DriveReferenceFolder {
  grade: 'X' | 'XI' | 'XII';
  fase: 'Fase E' | 'Fase F';
  title: string;
  description: string;
  url: string;
  coverage: string[];
}

const DRIVE_REFERENCE_FOLDERS: DriveReferenceFolder[] = [
  {
    grade: 'X',
    fase: 'Fase E',
    title: 'Folder Perangkat Pembelajaran Kelas X (Fase E)',
    description:
      'Kumpulan acuan perangkat pembelajaran & Modul Ajar Kurikulum Merdeka jenjang SMA Kelas X.',
    url: 'https://drive.google.com/drive/folders/1XqL6vmJhqKrM-H7L3HfleoSx_IuN4fcx?usp=drive_link',
    coverage: ['Modul Ajar / RPP', 'Referensi Materi', 'Perangkat Kelas X'],
  },
  {
    grade: 'XI',
    fase: 'Fase F',
    title: 'Folder Perangkat Pembelajaran Kelas XI (Fase F)',
    description:
      'Kumpulan acuan perangkat pembelajaran & Modul Ajar Kurikulum Merdeka jenjang SMA Kelas XI.',
    url: 'https://drive.google.com/drive/folders/1QteyS4eFrpOcG_j5cU8Z_K91bGvA2tAp?usp=drive_link',
    coverage: ['Modul Ajar / RPP', 'Referensi Materi', 'Perangkat Kelas XI'],
  },
  {
    grade: 'XII',
    fase: 'Fase F',
    title: 'Folder Perangkat Pembelajaran Kelas XII (Fase F)',
    description:
      'Kumpulan acuan perangkat pembelajaran & Modul Ajar Kurikulum Merdeka jenjang SMA Kelas XII.',
    url: 'https://drive.google.com/drive/folders/1CYRGeB9O13zNjqy-MFGwcdxp23u6cnHh',
    coverage: ['Modul Ajar / RPP', 'Referensi Materi', 'Perangkat Kelas XII'],
  },
];

const OFFICIAL_PORTAL_LINKS = [
  {
    id: 'kurikulum-kemdikbud',
    title: 'Portal Kurikulum Merdeka (Kemendikbud)',
    subtitle: 'Dokumen resmi Capaian Pembelajaran (CP), panduan penyusunan TP/ATP, dan prinsip asesmen.',
    url: 'https://kurikulum.kemdikbud.go.id',
    tags: ['CP Resmi', 'Panduan TP & ATP', 'Kurikulum Merdeka'],
  },
  {
    id: 'ruang-gtk',
    title: 'Ruang GTK (Kemendikdasmen)',
    subtitle: 'Bank Perangkat Ajar terkurasi: contoh Modul Ajar, ATP, Prota, Promes, dan rubrik asesmen SMA Fase E & F.',
    url: 'https://guru.kemendikdasmen.go.id',
    tags: ['Modul Ajar', 'ATP & Prota/Promes', 'Rubrik Asesmen'],
  },
];

interface BuiltTemplate {
  summary: string;
  checklist: string[];
  body: string;
}

function buildDocTemplate(params: {
  docType: string;
  subject: string;
  grade: 'X' | 'XI' | 'XII';
  fase: 'Fase E' | 'Fase F';
  semester: 'Ganjil' | 'Genap';
  chapter: string;
  academicYear: string;
  teacherName: string;
}): BuiltTemplate {
  const { docType, subject, grade, fase, semester, chapter, academicYear, teacherName } = params;
  const header = [
    `Satuan Pendidikan : ${SCHOOL_IDENTITY.schoolName}`,
    `Mata Pelajaran    : ${subject}`,
    `Kelas / Fase      : ${grade} / ${fase}`,
    `Semester          : ${semester}`,
    `Tahun Ajaran      : ${academicYear}`,
    `Materi / BAB      : ${chapter}`,
    `Guru Penyusun     : ${teacherName}`,
  ].join('\n');

  switch (docType) {
    case 'Capaian Pembelajaran (CP)':
      return {
        summary: 'Format acuan analisis dan pemetaan CP resmi Kemendikdasmen per elemen mata pelajaran.',
        checklist: [
          'Ambil rumusan CP terbaru sesuai Kepka BSKAP pada Portal Kurikulum Merdeka.',
          'Pecah CP per elemen (mis. Pemahaman Konsep & Keterampilan Proses).',
          'Identifikasi kompetensi (kata kerja) dan konten/materi esensial.',
        ],
        body: [
          'ACUAN CAPAIAN PEMBELAJARAN (CP)',
          '================================',
          header,
          '',
          'A. Rasional Mata Pelajaran',
          `   [Tuliskan peran dan relevansi ${subject} bagi murid ${SCHOOL_IDENTITY.schoolName} pada ${fase}.]`,
          '',
          'B. Tujuan Mata Pelajaran',
          '   1. Menguasai konsep esensial sesuai perkembangan peserta didik.',
          '   2. Menerapkan bernalar kritis, kreatif, dan kolaboratif dalam pemecahan masalah.',
          '   3. Menunjukkan karakter sesuai Dimensi Profil Pelajar Pancasila.',
          '',
          'C. Pemetaan Elemen Capaian Pembelajaran',
          '   | Elemen | Deskripsi CP Resmi (BSKAP) | Kompetensi Kunci | Lingkup Materi |',
          `   | 1. Pemahaman Konsep | [Salin CP resmi ${subject} ${fase}] | [Memahami/Menganalisis/dll.] | ${chapter} |`,
          `   | 2. Keterampilan Proses | [Salin CP resmi ${subject} ${fase}] | [Mengamati/Menalar/Mengomunikasikan] | ${chapter} |`,
          '',
          'D. Sumber Rujukan Resmi',
          '   - Portal Kurikulum Merdeka: https://kurikulum.kemdikbud.go.id',
          '   - Ruang GTK Kemendikdasmen: https://guru.kemendikdasmen.go.id',
        ].join('\n'),
      };

    case 'Tujuan Pembelajaran (TP)':
      return {
        summary: 'Template penurunan CP menjadi Tujuan Pembelajaran (TP) yang terukur (Kompetensi + Lingkup Materi).',
        checklist: [
          'Pastikan setiap TP memuat Kompetensi + Lingkup Materi yang spesifik.',
          'Urutkan tingkat kesulitan dari sederhana ke kompleks (Taksonomi Bloom/Solo).',
          'Kaitkan dengan Dimensi Profil Pelajar Pancasila dan kriteria ketuntasan (KKTP).',
        ],
        body: [
          'ACUAN TUJUAN PEMBELAJARAN (TP)',
          '==============================',
          header,
          '',
          'Komponen Perumusan TP: Kompetensi + Lingkup Materi (+ Variasi/Konteks jika diperlukan).',
          '',
          '| Kode TP | Elemen CP | Rumusan Tujuan Pembelajaran | Dimensi P5 | Alokasi JP |',
          `| TP-${grade}.1 | Pemahaman Konsep | Peserta didik mampu menjelaskan konsep dasar pada ${chapter} secara tepat. | Bernalar Kritis | 2 JP |`,
          `| TP-${grade}.2 | Pemahaman Konsep | Peserta didik mampu menganalisis hubungan antarkonsep pada ${chapter}. | Bernalar Kritis | 2 JP |`,
          `| TP-${grade}.3 | Keterampilan Proses | Peserta didik mampu menyajikan hasil diskusi/praktik terkait ${chapter}. | Gotong Royong, Kreatif | 2 JP |`,
          '',
          'Catatan Kriteria Ketercapaian (KKTP):',
          '- Gunakan interval nilai atau rubrik deskriptif (Perlu Bimbingan, Cukup, Baik, Sangat Baik).',
          '- Tentukan tindak lanjut remedial bagi peserta didik yang belum tuntas.',
        ].join('\n'),
      };

    case 'Alur Tujuan Pembelajaran (ATP)':
      return {
        summary: 'Template pengurutan TP selama 1 tahun ajaran beserta alokasi JP dan asesmen per semester.',
        checklist: [
          'Pastikan alur logis dari kompetensi prasyarat menuju kompetensi puncak.',
          'Cocokkan total Jam Pelajaran (JP) dengan struktur kurikulum & kalender pendidikan Lampung.',
          'Cantumkan kata kunci, glosarium, dan asesmen formatif/sumatif tiap lingkup.',
        ],
        body: [
          'ACUAN ALUR TUJUAN PEMBELAJARAN (ATP)',
          '====================================',
          header,
          '',
          'Prinsip Penyusunan ATP:',
          '1. Sederhana dan informatif  2. Esensial dan kontekstual  3. Berkesinambungan  4. Merdeka belajar.',
          '',
          '| No | Semester | Kode TP | Rumusan Tujuan Pembelajaran | Kata Kunci | JP | Bentuk Asesmen |',
          `| 1 | Ganjil | TP-${grade}.1 | Mengidentifikasi konsep dasar ${chapter} | Konsep dasar | 2 | Formatif (Diagnostik/Tanya jawab) |`,
          `| 2 | Ganjil | TP-${grade}.2 | Menganalisis studi kasus terkait ${chapter} | Analisis kasus | 4 | Formatif (LKPD/Presentasi) |`,
          `| 3 | Ganjil | TP-${grade}.3 | Menyelesaikan proyek/evaluasi ${chapter} | Evaluasi | 2 | Sumatif Lingkup Materi |`,
          `| 4 | Genap | TP-${grade}.4 | [Tambahkan TP lanjutan semester genap] | [Kata kunci] | 4 | Formatif & Sumatif |`,
          '',
          'Glosarium & Sumber Belajar:',
          `- Buku Teks Kemendikdasmen (${subject} Kelas ${grade})`,
          '- Ruang GTK: https://guru.kemendikdasmen.go.id',
          `- Bank Perangkat Sekolah (Google Drive Kelas ${grade})`,
        ].join('\n'),
      };

    case 'Program Tahunan':
      return {
        summary: 'Template distribusi alokasi JP Semester Ganjil & Genap dalam 1 tahun ajaran (berbasis kalender Lampung).',
        checklist: [
          'Hitung pekan efektif per semester berdasarkan Kalender Pendidikan Provinsi Lampung.',
          'Sediakan alokasi cadangan untuk UTS/PTS, UAS/PAS/SAS, remedial, dan pengayaan.',
          'Total JP Semester Ganjil + Genap harus selaras dengan ATP.',
        ],
        body: [
          'PROGRAM TAHUNAN (PROTA)',
          '=======================',
          header,
          '',
          '| No | Semester | BAB / Lingkup Materi | Kode TP | Alokasi JP | Keterangan |',
          `| 1 | Ganjil | ${chapter} | TP-${grade}.1–${grade}.3 | [isi] JP | Intrakurikuler |`,
          '| 2 | Ganjil | Bab 2 [Isi materi] | [Kode TP] | [isi] JP | Intrakurikuler |',
          '| 3 | Ganjil | Sumatif Tengah & Akhir Semester | - | [isi] JP | Asesmen |',
          '| 4 | Ganjil | Cadangan / Remedial / Pengayaan | - | [isi] JP | Fleksibel |',
          '| 5 | Genap | [Isi materi semester genap] | [Kode TP] | [isi] JP | Intrakurikuler |',
          '| 6 | Genap | Sumatif Tengah & Akhir Tahun | - | [isi] JP | Asesmen |',
          '| 7 | Genap | Cadangan / Projek Penguatan P5 | - | [isi] JP | Kokurikuler |',
          '',
          'Total Jam Pelajaran Efektif 1 Tahun : [isi] JP',
        ].join('\n'),
      };

    case 'Program Semester':
      return {
        summary: 'Template pemetaan minggu efektif per bulan (Juli–Desember untuk Ganjil, Januari–Juni untuk Genap).',
        checklist: [
          'Tandai pekan libur sekolah, MPLS (Juli), PTS/STS, PAS/SAS, dan pembagian rapor.',
          'Distribusikan JP tiap BAB secara merata ke minggu efektif.',
          'Cocokkan awal tahun ajaran pada hari Senin rentang 12–18 Juli.',
        ],
        body: [
          `PROGRAM SEMESTER (PROMES) — ${semester.toUpperCase()}`,
          '==============================================',
          header,
          '',
          semester === 'Ganjil'
            ? 'Rentang Bulan: Juli (mulai pertengahan Juli) – Agustus – September – Oktober – November – Desember'
            : 'Rentang Bulan: Januari – Februari – Maret – April – Mei – Juni',
          '',
          '| No | Materi / Kode TP | JP | Minggu 1–4 Bulan 1 | Minggu 1–4 Bulan 2 | Minggu 1–4 Bulan 3 | Minggu 1–4 Bulan 4–6 |',
          `| 1 | ${chapter} | [isi] | [v] | [ ] | [ ] | [ ] |`,
          '| 2 | Asesmen Formatif / Sumatif | [isi] | [ ] | [v] | [ ] | [ ] |',
          '| 3 | Bab Lanjutan | [isi] | [ ] | [ ] | [v] | [v] |',
          '| 4 | Cadangan / Remedial | [isi] | [ ] | [ ] | [ ] | [v] |',
          '',
          'Perhitungan Pekan Efektif:',
          '- Jumlah Pekan Total     : [isi] pekan',
          '- Jumlah Pekan Tidak Efektif (MPLS/Libur/Ujian/Rapor) : [isi] pekan',
          '- Jumlah Pekan Efektif   : [isi] pekan x [JP/minggu] = [total] JP',
        ].join('\n'),
      };

    case 'Rubrik Penilaian Kelompok':
      return {
        summary: 'Rubrik penilaian kolaborasi, presentasi, dan hasil kerja kelompok skala 1–4 siap cetak/modifikasi.',
        checklist: [
          'Gunakan 4 aspek inti: Penguasaan Materi, Kerja Sama Tim, Kreativitas/Produk, dan Komunikasi Presentasi.',
          'Bagikan rubrik kepada siswa sebelum diskusi kelompok dimulai agar ekspektasi jelas.',
          'Konversikan total skor ke nilai 0–100: (Skor Perolehan / Skor Maksimal 16) × 100.',
        ],
        body: [
          'RUBRIK PENILAIAN KERJA KELOMPOK & PRESENTASI',
          '=============================================',
          header,
          '',
          'Skala Penilaian: 4 = Sangat Baik | 3 = Baik | 2 = Cukup | 1 = Perlu Bimbingan',
          '',
          '| Aspek | 4 (Sangat Baik) | 3 (Baik) | 2 (Cukup) | 1 (Perlu Bimbingan) |',
          '| 1. Penguasaan Materi | Konsep tepat, lengkap, dan mampu menjawab pertanyaan kritis. | Konsep tepat namun penjelasan kurang mendalam. | Sebagian konsep masih kurang tepat. | Banyak miskonsepsi dan belum memahami materi. |',
          '| 2. Kerja Sama & Peran | Semua anggota aktif, berbagi peran secara adil. | Sebagian besar anggota aktif berkontribusi. | Hanya sebagian kecil anggota yang bekerja. | Tidak ada pembagian peran yang jelas. |',
          '| 3. Kualitas Produk / LKPD | Rapi, sistematis, kreatif, dan sesuai instruksi. | Rapi dan sesuai instruksi utama. | Kurang sistematis atau belum lengkap. | Tidak rapi dan tidak sesuai instruksi. |',
          '| 4. Komunikasi Presentasi | Jelas, percaya diri, runtut, dan tepat waktu. | Cukup jelas dan runtut meski perlu bantuan catatan. | Kurang lancar atau melewati batas waktu. | Sulit dipahami dan kurang siap presentasi. |',
          '',
          'Rumus Nilai Akhir Kelompok:',
          'Nilai = (Total Skor ÷ 16) × 100',
          '',
          'Lembar Rekap Nilai:',
          '| Kelompok | Nama Anggota | Materi | Kerja Sama | Produk | Komunikasi | Total | Nilai Akhir |',
          '| Kelompok 1 | ... | | | | | | |',
          '| Kelompok 2 | ... | | | | | | |',
          '| Kelompok 3 | ... | | | | | | |',
        ].join('\n'),
      };

    default:
      return {
        summary: 'Kerangka lengkap Modul Ajar / RPP Kurikulum Merdeka (Identitas, Komponen Inti, Langkah Pembelajaran, Asesmen, dan Lampiran).',
        checklist: [
          'Lengkapi informasi umum, kompetensi awal, dan sarana/prasarana.',
          'Terapkan kegiatan Pendahuluan, Inti (aktif & diferensiasi), dan Penutup (refleksi).',
          'Sertakan asesmen diagnostik, formatif, sumatif, LKPD, serta remedial/pengayaan.',
        ],
        body: [
          'KERANGKA MODUL AJAR / RPP KURIKULUM MERDEKA',
          '===========================================',
          header,
          '',
          'I. INFORMASI UMUM',
          '   - Kompetensi Awal          : [Pengetahuan prasyarat peserta didik]',
          '   - Profil Pelajar Pancasila : Bernalar Kritis, Kreatif, Gotong Royong, Mandiri',
          '   - Sarana & Prasarana       : Buku paket, proyektor/LCD, LKPD, jaringan internet',
          '   - Model Pembelajaran       : Problem Based Learning (PBL) / Project Based Learning / Discovery Learning',
          '   - Target Peserta Didik     : Reguler / Diferensiasi sesuai kesiapan belajar',
          '',
          'II. KOMPONEN INTI',
          `   - Tujuan Pembelajaran      : Peserta didik mampu memahami dan menerapkan konsep ${chapter}.`,
          '   - Pemahaman Bermakna       : [Manfaat nyata materi dalam kehidupan sehari-hari]',
          '   - Pertanyaan Pemantik      : [1–2 pertanyaan terbuka pembuka diskusi]',
          '',
          'III. KEGIATAN PEMBELAJARAN',
          '   1. Pendahuluan (15 menit)  : Salam, doa, presensi, apersepsi, penyampaian TP & asesmen awal.',
          '   2. Kegiatan Inti (60 menit): Eksplorasi konsep, diskusi kelompok/LKPD, presentasi, penguatan guru.',
          '   3. Penutup (15 menit)      : Kesimpulan bersama, refleksi pembelajaran, umpan balik, doa.',
          '',
          'IV. ASESMEN, REMEDIAL & PENGAYAAN',
          '   - Diagnostik : Tanya jawab/kuis singkat awal pembelajaran.',
          '   - Formatif   : Observasi sikap, LKPD, dan keaktifan diskusi kelompok.',
          '   - Sumatif    : Tes tertulis / produk / proyek akhir BAB.',
          '   - Remedial   : Pendampingan ulang bagi peserta didik di bawah KKTP.',
          '   - Pengayaan  : Tugas tantangan/eksplorasi lanjut bagi peserta didik tuntas cepat.',
          '',
          'V. LAMPIRAN',
          '   - Lembar Kerja Peserta Didik (LKPD)',
          '   - Bahan Bacaan Guru & Peserta Didik',
          '   - Glosarium & Daftar Pustaka',
        ].join('\n'),
      };
  }
}

export function PerangkatReferensiPanel({
  selectedGrade,
  selectedSubject,
  selectedSemester,
  chapter,
  docType,
  authorName,
  authorNip,
}: PerangkatReferensiPanelProps) {
  const [expandedTemplate, setExpandedTemplate] = useState(true);
  const [copied, setCopied] = useState(false);
  const fase: 'Fase E' | 'Fase F' = selectedGrade === 'X' ? 'Fase E' : 'Fase F';
  const academicYear = SCHOOL_IDENTITY.defaultAcademicYear;

  const template = useMemo(
    () =>
      buildDocTemplate({
        docType,
        subject: selectedSubject,
        grade: selectedGrade,
        fase,
        semester: selectedSemester,
        chapter: chapter || 'Bab 1',
        academicYear,
        teacherName: authorName || '____________________________',
      }),
    [docType, selectedSubject, selectedGrade, fase, selectedSemester, chapter, academicYear, authorName]
  );

  function handleDownloadPdf() {
    exportDocumentToPdf(
      `Acuan ${docType} - ${selectedSubject}`,
      `Kelas ${selectedGrade} (${fase}) · Semester ${selectedSemester} · Tahun Ajaran ${academicYear}`,
      template.body,
      {
        teacherName: authorName,
        teacherNip: authorNip,
      }
    );
  }

  async function handleDownloadWord() {
    await exportDocumentToWord(
      `Acuan ${docType} - ${selectedSubject}`,
      `Kelas ${selectedGrade} (${fase}) · Semester ${selectedSemester} · Tahun Ajaran ${academicYear}`,
      template.body,
      {
        teacherName: authorName,
        teacherNip: authorNip,
      }
    );
  }

  async function handleCopyTemplate() {
    try {
      await navigator.clipboard.writeText(template.body);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-4">
      {/* Bank Referensi Google Drive Sekolah (Kelas X, XI, XII) */}
      <section className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FolderOpen className="h-4 w-4 text-navy-900" />
            <h3 className="text-sm font-bold text-navy-900">
              Bank Acuan Perangkat Pembelajaran Sekolah (Google Drive)
            </h3>
          </div>
          <span className="text-[11px] font-medium text-slate-500">
            Menampilkan folder sesuai Kelas X, XI, XII
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {DRIVE_REFERENCE_FOLDERS.map((folder) => {
            const isActive = folder.grade === selectedGrade;
            return (
              <div
                key={folder.grade}
                className={`flex flex-col justify-between rounded-lg border p-3.5 transition-colors ${
                  isActive
                    ? 'border-navy-900 bg-navy-50/40 ring-1 ring-navy-900/15'
                    : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-navy-900">
                      Kelas {folder.grade} · {folder.fase}
                    </span>
                    {isActive && (
                      <span className="rounded bg-navy-900 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                        Aktif
                      </span>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">{folder.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {folder.coverage.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href={folder.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-3 inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-navy-900 text-white hover:bg-navy-800'
                      : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <FolderOpen className="h-3.5 w-3.5" />
                  Buka Drive Kelas {folder.grade}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Portal Resmi Kemendikdasmen & Template Acuan Lengkap */}
      <section className="rounded-lg border border-slate-200 bg-white p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-navy-900" />
            <h3 className="text-sm font-bold text-navy-900">
              Sumber Resmi Kemendikdasmen & Template Acuan Lengkap
            </h3>
          </div>
          <span className="text-[11px] font-medium text-slate-500">
            Pelengkap CP, TP, ATP, Prota, Promes & Rubrik
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {OFFICIAL_PORTAL_LINKS.map((portal) => (
            <div
              key={portal.id}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/50 p-3.5"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-navy-900">{portal.title}</p>
                <p className="text-xs leading-relaxed text-slate-600">{portal.subtitle}</p>
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {portal.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <a
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-100"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Buka Portal Resmi
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          ))}
        </div>

        {/* Acuan & Template Dokumen Aktif (siap unduh PDF/Word) */}
        <div className="rounded-lg border border-slate-200 bg-slate-50/70">
          <button
            type="button"
            onClick={() => setExpandedTemplate((v) => !v)}
            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer"
          >
            <div className="flex items-center gap-2 min-w-0">
              <FileText className="h-4 w-4 shrink-0 text-navy-900" />
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-navy-900">
                  Template Acuan: {docType} — {selectedSubject} (Kelas {selectedGrade} / {fase})
                </p>
                <p className="text-[11px] text-slate-600">{template.summary}</p>
              </div>
            </div>
            {expandedTemplate ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-slate-500" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" />
            )}
          </button>

          {expandedTemplate && (
            <div className="border-t border-slate-200 px-4 py-3 space-y-3 bg-white rounded-b-lg">
              <ul className="list-disc space-y-1 pl-4 text-xs text-slate-700">
                {template.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  Unduh Acuan PDF (Kop Resmi)
                </button>
                <button
                  type="button"
                  onClick={handleDownloadWord}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Unduh Word (.docx)
                </button>
                <button
                  type="button"
                  onClick={handleCopyTemplate}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Disalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Salin Template
                    </>
                  )}
                </button>
              </div>

              <pre className="max-h-72 overflow-auto rounded-md border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] leading-relaxed text-slate-800 whitespace-pre-wrap">
                {template.body}
              </pre>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
