import { SUBJECT_NAMES } from './constants';
import { BANK_SOAL_PART_1 } from './bankSoalDataPart1';
import { BANK_SOAL_PART_2 } from './bankSoalDataPart2';
import { BANK_SOAL_PART_3 } from './bankSoalDataPart3';
import type {
  BankSoalOptionKey,
  BankSoalPresetId,
  BankSoalQuestion,
  SubjectSeedEntry,
} from './bankSoalTypes';

export interface BankSoalPresetMeta {
  id: BankSoalPresetId;
  label: string;
  shortLabel: string;
  spec: string;
  defaultDurationMinutes: number;
  defaultSemester: 'Ganjil' | 'Genap' | 'Otomatis';
  defaultKktp: number;
  instructions: string;
  description: string;
}

export const BANK_SOAL_PRESET_META: BankSoalPresetMeta[] = [
  {
    id: 'kuis',
    label: 'Kuis',
    shortLabel: 'Kuis',
    spec: '8 PG siap pakai (opsi A–E)',
    defaultDurationMinutes: 25,
    defaultSemester: 'Otomatis',
    defaultKktp: 75,
    instructions:
      'Bacalah setiap soal dengan teliti, lalu pilih satu jawaban paling tepat (A–E). Kerjakan secara jujur dan mandiri.',
    description: 'Cek pemahaman cepat materi esensial untuk latihan harian di Ruang Murid.',
  },
  {
    id: 'uji_kompetensi',
    label: 'Uji Kompetensi',
    shortLabel: 'Uji Komp.',
    spec: '8 PG + 4 Uraian siap pakai',
    defaultDurationMinutes: 60,
    defaultSemester: 'Otomatis',
    defaultKktp: 75,
    instructions:
      'Kerjakan bagian Pilihan Ganda (nilai otomatis) serta jawab soal Uraian dengan jelas, runtut, dan menggunakan konsep materi.',
    description: 'Asesmen ketercapaian Tujuan Pembelajaran per bab lengkap dengan rubrik uraian.',
  },
  {
    id: 'remedial',
    label: 'Remedial',
    shortLabel: 'Remedial',
    spec: '5 Uraian penguatan konsep',
    defaultDurationMinutes: 45,
    defaultSemester: 'Otomatis',
    defaultKktp: 75,
    instructions:
      'Paket penguatan bagi siswa yang belum mencapai KKTP. Uraikan jawaban dengan kata-kata sendiri secara singkat, jelas, dan tepat.',
    description: 'Fokus pemulihan konsep dasar sesuai kriteria ketuntasan KKTP.',
  },
  {
    id: 'pengayaan',
    label: 'Pengayaan',
    shortLabel: 'Pengayaan',
    spec: '5 Uraian HOTS & aplikasi',
    defaultDurationMinutes: 50,
    defaultSemester: 'Otomatis',
    defaultKktp: 80,
    instructions:
      'Paket tantangan tingkat lanjut bagi siswa yang sudah tuntas KKTP. Berikan analisis, contoh nyata, dan alasan logis.',
    description: 'Pendalaman materi tingkat tinggi (HOTS), analisis kasus, dan proyek mini.',
  },
  {
    id: 'uts',
    label: 'Ujian Tengah Semester',
    shortLabel: 'UTS',
    spec: '10 PG terstruktur + kisi-kisi',
    defaultDurationMinutes: 60,
    defaultSemester: 'Otomatis',
    defaultKktp: 75,
    instructions:
      'Ujian Tengah Semester. Pilih satu jawaban paling tepat dari opsi A–E. Pastikan seluruh nomor terisi sebelum mengirim jawaban.',
    description: 'Paket asesmen tengah semester seimbang Mudah, Sedang, dan Sulit.',
  },
  {
    id: 'uas_ganjil',
    label: 'Ujian Semester Ganjil',
    shortLabel: 'UAS Ganjil',
    spec: '10 PG + 2 Uraian (Semester Ganjil)',
    defaultDurationMinutes: 90,
    defaultSemester: 'Ganjil',
    defaultKktp: 75,
    instructions:
      'Penilaian Sumatif Akhir Semester Ganjil. Kerjakan Pilihan Ganda dan Uraian secara jujur sesuai alokasi waktu yang ditentukan.',
    description: 'Paket evaluasi akhir Semester Ganjil siap cetak maupun kirim ke Ruang Murid.',
  },
  {
    id: 'uas_genap',
    label: 'Ujian Semester Genap',
    shortLabel: 'UAS Genap',
    spec: '10 PG + 2 Uraian (Semester Genap)',
    defaultDurationMinutes: 90,
    defaultSemester: 'Genap',
    defaultKktp: 75,
    instructions:
      'Penilaian Sumatif Akhir Semester Genap. Kerjakan Pilihan Ganda dan Uraian dengan teliti dan periksa kembali sebelum dikirim.',
    description: 'Paket evaluasi akhir Semester Genap siap cetak maupun kirim ke Ruang Murid.',
  },
  {
    id: 'tka',
    label: 'Latihan TKA',
    shortLabel: 'Latihan TKA',
    spec: '10 PG penalaran (Latihan/Prediksi)',
    defaultDurationMinutes: 45,
    defaultSemester: 'Otomatis',
    defaultKktp: 75,
    instructions:
      'Latihan/Prediksi Tes Kemampuan Akademik (TKA) — bukan soal resmi penyelenggara. Fokus pada penalaran, pemahaman konsep, dan analisis.',
    description: 'Persiapan TKA berbasis penalaran literasi/numerasi/konseptual lengkap pembahasan.',
  },
];

const OPTION_KEYS: BankSoalOptionKey[] = ['A', 'B', 'C', 'D', 'E'];

const ALL_SEED_ENTRIES: Record<string, SubjectSeedEntry> = {
  ...BANK_SOAL_PART_1,
  ...BANK_SOAL_PART_2,
  ...BANK_SOAL_PART_3,
};

function slugifySubject(subject: string): string {
  return subject
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function toPgQuestion(
  subjectName: string,
  presetId: BankSoalPresetId,
  item: SubjectSeedEntry['pg'][number],
  index: number,
): BankSoalQuestion {
  return {
    id: `${slugifySubject(subjectName)}-${presetId}-pg-${index + 1}`,
    subjectName,
    type: 'PG',
    difficulty: item.d,
    topic: item.t,
    tpCode: `TP.${index + 1}`,
    semesterTag: item.s || 'Semua',
    questionText: item.q,
    options: OPTION_KEYS.map((key, optIdx) => ({ key, text: item.o[optIdx] })),
    correctAnswer: item.a,
    explanation: item.e,
  };
}

function toUraianQuestion(
  subjectName: string,
  presetId: BankSoalPresetId,
  item: SubjectSeedEntry['uraian'][number],
  index: number,
): BankSoalQuestion {
  return {
    id: `${slugifySubject(subjectName)}-${presetId}-ur-${index + 1}`,
    subjectName,
    type: 'Uraian',
    difficulty: item.d,
    topic: item.t,
    tpCode: `TP.${index + 1}`,
    semesterTag: item.s || 'Semua',
    questionText: item.q,
    modelAnswer: item.m,
    rubric: item.r,
  };
}

export function getSubjectSeed(subjectName: string): SubjectSeedEntry | null {
  return ALL_SEED_ENTRIES[subjectName] || null;
}

export function getPresetMeta(presetId: BankSoalPresetId): BankSoalPresetMeta {
  return BANK_SOAL_PRESET_META.find((p) => p.id === presetId) || BANK_SOAL_PRESET_META[0];
}

/**
 * Menghasilkan paket soal siap pakai untuk mata pelajaran & jenis asesmen tertentu.
 * Semua 27 mata pelajaran × 8 paket memiliki soal nyata sesuai Kurikulum Merdeka.
 */
export function buildDefaultPacketQuestions(
  subjectName: string,
  presetId: BankSoalPresetId,
): BankSoalQuestion[] {
  const seed = ALL_SEED_ENTRIES[subjectName];
  if (!seed) return [];

  const pgAll = seed.pg;
  const urAll = seed.uraian;

  switch (presetId) {
    case 'kuis': {
      // Utamakan Mudah–Sedang agar cocok sebagai kuis harian
      const sorted = [...pgAll].sort((a, b) => {
        const order = { Mudah: 0, Sedang: 1, Sulit: 2 };
        return order[a.d] - order[b.d];
      });
      return sorted.slice(0, 8).map((item, idx) => toPgQuestion(subjectName, presetId, item, idx));
    }
    case 'uji_kompetensi': {
      return [
        ...pgAll.slice(0, 8).map((item, idx) => toPgQuestion(subjectName, presetId, item, idx)),
        ...urAll.slice(0, 4).map((item, idx) => toUraianQuestion(subjectName, presetId, item, idx)),
      ];
    }
    case 'remedial': {
      const sorted = [...urAll].sort((a, b) => {
        const order = { Mudah: 0, Sedang: 1, Sulit: 2 };
        return order[a.d] - order[b.d];
      });
      return sorted.map((item, idx) => toUraianQuestion(subjectName, presetId, item, idx));
    }
    case 'pengayaan': {
      const sorted = [...urAll].sort((a, b) => {
        const order = { Sulit: 0, Sedang: 1, Mudah: 2 };
        return order[a.d] - order[b.d];
      });
      return sorted.map((item, idx) => toUraianQuestion(subjectName, presetId, item, idx));
    }
    case 'uts': {
      return pgAll.map((item, idx) => toPgQuestion(subjectName, presetId, item, idx));
    }
    case 'uas_ganjil': {
      const ganjilFirst = [...pgAll].sort((a, b) => (a.s === 'Ganjil' ? -1 : b.s === 'Ganjil' ? 1 : 0));
      const urGanjil = [...urAll].sort((a, b) => (a.s === 'Ganjil' ? -1 : b.s === 'Ganjil' ? 1 : 0));
      return [
        ...ganjilFirst.map((item, idx) => toPgQuestion(subjectName, presetId, item, idx)),
        ...urGanjil.slice(0, 2).map((item, idx) => toUraianQuestion(subjectName, presetId, item, idx)),
      ];
    }
    case 'uas_genap': {
      const genapFirst = [...pgAll].sort((a, b) => (a.s === 'Genap' ? -1 : b.s === 'Genap' ? 1 : 0));
      const urGenap = [...urAll].sort((a, b) => (a.s === 'Genap' ? -1 : b.s === 'Genap' ? 1 : 0));
      return [
        ...genapFirst.map((item, idx) => toPgQuestion(subjectName, presetId, item, idx)),
        ...urGenap.slice(0, 2).map((item, idx) => toUraianQuestion(subjectName, presetId, item, idx)),
      ];
    }
    case 'tka': {
      // Utamakan Sedang & Sulit untuk latihan penalaran TKA
      const sorted = [...pgAll].sort((a, b) => {
        const order = { Sulit: 0, Sedang: 1, Mudah: 2 };
        return order[a.d] - order[b.d];
      });
      return sorted.map((item, idx) => toPgQuestion(subjectName, presetId, item, idx));
    }
  }
}

export function getBankSoalSummaryStats(): {
  subjectCount: number;
  presetCount: number;
  uniqueQuestionsTotal: number;
  totalPg: number;
  totalUraian: number;
} {
  let totalPg = 0;
  let totalUraian = 0;
  for (const name of SUBJECT_NAMES) {
    const entry = ALL_SEED_ENTRIES[name];
    if (entry) {
      totalPg += entry.pg.length;
      totalUraian += entry.uraian.length;
    }
  }
  return {
    subjectCount: SUBJECT_NAMES.filter((n) => Boolean(ALL_SEED_ENTRIES[n])).length,
    presetCount: BANK_SOAL_PRESET_META.length,
    uniqueQuestionsTotal: totalPg + totalUraian,
    totalPg,
    totalUraian,
  };
}

/**
 * Format dokumen siap cetak/unduh ke Word atau PDF.
 * includeKeys=false -> Naskah Soal Siswa (tanpa kunci & pembahasan).
 * includeKeys=true  -> Naskah Pegangan Guru (lengkap kunci, pembahasan, dan rubrik).
 */
export function formatPacketForExport(params: {
  title: string;
  subjectName: string;
  presetLabel: string;
  gradeLevel: string;
  semester: string;
  academicYear: string;
  durationMinutes: number;
  kktp: number;
  instructions: string;
  questions: BankSoalQuestion[];
  includeKeys: boolean;
  teacherName?: string;
  teacherNip?: string;
}): string {
  const {
    title,
    subjectName,
    presetLabel,
    gradeLevel,
    semester,
    academicYear,
    durationMinutes,
    kktp,
    instructions,
    questions,
    includeKeys,
    teacherName,
    teacherNip,
  } = params;

  const pgItems = questions.filter((q) => q.type === 'PG');
  const uraianItems = questions.filter((q) => q.type === 'Uraian');

  const lines: string[] = [
    includeKeys ? `${title} (PEGANGAN GURU — KUNCI & PEMBAHASAN)` : `${title} (NASKAH SOAL SISWA)`,
    `Satuan Pendidikan : SMAN 2 Buay Bahuga`,
    `Mata Pelajaran    : ${subjectName}`,
    `Jenis Asesmen     : ${presetLabel}`,
    `Kelas / Semester  : ${gradeLevel} / ${semester} · Tahun Ajaran ${academicYear}`,
    `Alokasi Waktu     : ${durationMinutes} menit   |   KKTP: ${kktp}`,
    teacherName ? `Guru Pengampu     : ${teacherName}${teacherNip ? ` (NIP. ${teacherNip})` : ''}` : '',
    '',
    'PETUNJUK PENGERJAAN:',
    instructions,
    '',
  ].filter((l, idx) => idx !== 6 || Boolean(l));

  if (pgItems.length > 0) {
    lines.push(`A. PILIHAN GANDA (${pgItems.length} Butir)`);
    lines.push('Pilihlah satu jawaban yang paling tepat (A, B, C, D, atau E).');
    lines.push('');
    pgItems.forEach((q, idx) => {
      lines.push(`${idx + 1}. [${q.topic} · ${q.difficulty}] ${q.questionText}`);
      (q.options || []).forEach((opt) => {
        lines.push(`   ${opt.key}. ${opt.text}`);
      });
      if (includeKeys) {
        lines.push(`   => KUNCI JAWABAN: ${q.correctAnswer || '-'}`);
        if (q.explanation) lines.push(`   => PEMBAHASAN: ${q.explanation}`);
      }
      lines.push('');
    });
  }

  if (uraianItems.length > 0) {
    lines.push(`B. URAIAN / ESAI (${uraianItems.length} Butir)`);
    lines.push('Jawablah pertanyaan berikut dengan jelas, lengkap, dan runtut.');
    lines.push('');
    uraianItems.forEach((q, idx) => {
      lines.push(`${idx + 1}. [${q.topic} · ${q.difficulty}] ${q.questionText}`);
      if (includeKeys) {
        if (q.modelAnswer) lines.push(`   => CONTOH JAWABAN IDEAL: ${q.modelAnswer}`);
        if (q.rubric) lines.push(`   => RUBRIK PENILAIAN: ${q.rubric}`);
      } else {
        lines.push('   Jawaban: ........................................................................');
        lines.push('   .................................................................................');
      }
      lines.push('');
    });
  }

  return lines.join('\n');
}
