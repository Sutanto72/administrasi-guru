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
  targetPg: number;
  targetUraian: number;
  targetKompleks?: number;
  targetKategori?: number;
  defaultDurationMinutes: number;
  defaultSemester: 'Ganjil' | 'Genap' | 'Otomatis';
  defaultKktp: number;
  requiresToken: boolean;
  isBookOnly: boolean;
  gradeXiiOnly?: boolean;
  instructions: string;
  description: string;
}

export const TKA_REFERENCE_URL = 'https://pusmendik.kemendikdasmen.go.id/tka/kerangka/sma/';

export const BANK_SOAL_PRESET_META: BankSoalPresetMeta[] = [
  {
    id: 'kuis',
    label: 'Quiz',
    shortLabel: 'Quiz',
    spec: '10 PG (A–E) · Isi buku · 15 menit',
    targetPg: 10,
    targetUraian: 0,
    defaultDurationMinutes: 15,
    defaultSemester: 'Otomatis',
    defaultKktp: 75,
    requiresToken: false,
    isBookOnly: true,
    instructions:
      'Bacalah setiap soal berdasarkan buku bacaan siswa, lalu pilih satu jawaban paling tepat (A–E). Kerjakan secara jujur. Waktu: 15 menit.',
    description: '10 soal PG dari isi buku bacaan saja lengkap kunci & pembahasan.',
  },
  {
    id: 'uji_kompetensi',
    label: 'Uji Kompetensi',
    shortLabel: 'Uji Komp.',
    spec: '25 PG + 5 Essay · Isi buku · 60 menit',
    targetPg: 25,
    targetUraian: 5,
    defaultDurationMinutes: 60,
    defaultSemester: 'Otomatis',
    defaultKktp: 75,
    requiresToken: false,
    isBookOnly: true,
    instructions:
      'Kerjakan 25 soal Pilihan Ganda (nilai otomatis) dan 5 soal Essay berdasarkan isi buku bacaan secara jelas dan runtut. Waktu: 60 menit.',
    description: '25 PG + 5 Essay dari isi buku bacaan lengkap kunci, pembahasan & rubrik.',
  },
  {
    id: 'remedial',
    label: 'Remedial',
    shortLabel: 'Remedial',
    spec: '10 Essay (Lebih Mudah) · Isi buku · 45 menit',
    targetPg: 0,
    targetUraian: 10,
    defaultDurationMinutes: 45,
    defaultSemester: 'Otomatis',
    defaultKktp: 75,
    requiresToken: false,
    isBookOnly: true,
    instructions:
      'Paket penguatan konsep level lebih mudah berdasarkan isi buku bacaan. Jawab 10 soal Essay secara singkat, jelas, dan tepat. Waktu: 45 menit.',
    description: '10 Essay level dasar/mudah dari isi buku bacaan untuk pemulihan KKTP.',
  },
  {
    id: 'pengayaan',
    label: 'Pengayaan',
    shortLabel: 'Pengayaan',
    spec: '10 Essay (HOTS / Sulit) · Isi buku · 45 menit',
    targetPg: 0,
    targetUraian: 10,
    defaultDurationMinutes: 45,
    defaultSemester: 'Otomatis',
    defaultKktp: 80,
    requiresToken: false,
    isBookOnly: true,
    instructions:
      'Paket tantangan tingkat lanjut (HOTS) berdasarkan isi buku bacaan. Berikan analisis mendalam, argumen logis, dan contoh nyata. Waktu: 45 menit.',
    description: '10 Essay level sulit/HOTS dari isi buku bacaan untuk siswa tuntas KKTP.',
  },
  {
    id: 'uts',
    label: 'Ujian Tengah Semester (UTS)',
    shortLabel: 'UTS',
    spec: '50 PG (50% Buku + 50% Nasional) · 90 mnt · Token',
    targetPg: 50,
    targetUraian: 0,
    defaultDurationMinutes: 90,
    defaultSemester: 'Otomatis',
    defaultKktp: 75,
    requiresToken: true,
    isBookOnly: false,
    instructions:
      'Ujian Tengah Semester (UTS). Wajib memasukkan Token 6 Digit dari Pengawas. Pilih satu jawaban paling tepat (A–E). Waktu: 90 menit.',
    description: '50 PG (50% isi buku + 50% materi umum/taraf nasional). Wajib Token 6 Digit Pengawas.',
  },
  {
    id: 'uas_ganjil',
    label: 'Ujian Semester Ganjil',
    shortLabel: 'UAS Ganjil',
    spec: '50 PG (50% Buku + 50% Nasional) · 90 mnt · Token',
    targetPg: 50,
    targetUraian: 0,
    defaultDurationMinutes: 90,
    defaultSemester: 'Ganjil',
    defaultKktp: 75,
    requiresToken: true,
    isBookOnly: false,
    instructions:
      'Penilaian Sumatif Akhir Semester Ganjil. Wajib memasukkan Token 6 Digit dari Pengawas. Hasil otomatis terkirim ke Guru Mapel & Panitia Ujian. Waktu: 90 menit.',
    description: '50 PG (50% isi buku + 50% materi nasional). Wajib Token & otomatis ke Panitia + Drive.',
  },
  {
    id: 'uas_genap',
    label: 'Ujian Semester Genap',
    shortLabel: 'UAS Genap',
    spec: '50 PG (50% Buku + 50% Nasional) · 90 mnt · Token',
    targetPg: 50,
    targetUraian: 0,
    defaultDurationMinutes: 90,
    defaultSemester: 'Genap',
    defaultKktp: 75,
    requiresToken: true,
    isBookOnly: false,
    instructions:
      'Penilaian Sumatif Akhir Semester Genap. Wajib memasukkan Token 6 Digit dari Pengawas. Hasil otomatis terkirim ke Guru Mapel & Panitia Ujian. Waktu: 90 menit.',
    description: '50 PG (50% isi buku + 50% materi nasional). Wajib Token & otomatis ke Panitia + Drive.',
  },
  {
    id: 'tka',
    label: 'Latihan TKA (Khusus Kelas XII)',
    shortLabel: 'Latihan TKA',
    spec: '20 Soal TKA (PG, Kompleks & Kategori) · 60 mnt',
    targetPg: 10,
    targetKompleks: 5,
    targetKategori: 5,
    targetUraian: 0,
    defaultDurationMinutes: 60,
    defaultSemester: 'Otomatis',
    defaultKktp: 75,
    requiresToken: false,
    isBookOnly: false,
    gradeXiiOnly: true,
    instructions:
      'Latihan Tes Kemampuan Akademik (TKA) Khusus Kelas XII mengacu Kerangka Asesmen Pusmendik Kemendikdasmen (PG Biasa, PG Kompleks MCMA, dan PG Kategori Benar/Salah). Waktu: 60 menit.',
    description: 'Khusus Kelas XII — mengikuti kerangka asesmen TKA SMA Kemendikdasmen.',
  },
];

export function isTokenProtectedExamPreset(presetId?: string): boolean {
  return presetId === 'uts' || presetId === 'uas_ganjil' || presetId === 'uas_genap';
}

export function isSemesterExamPreset(presetId?: string): boolean {
  return presetId === 'uas_ganjil' || presetId === 'uas_genap';
}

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
 * Semua 23 mata pelajaran × 8 paket memiliki soal nyata sesuai Kurikulum Merdeka.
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
    lines.push(`A. PILIHAN GANDA / PG KOMPLEKS / KATEGORI (${pgItems.length} Butir)`);
    lines.push('');
    pgItems.forEach((q, idx) => {
      const fmt = q.questionFormat === 'PG_KOMPLEKS'
        ? 'PG Kompleks (Pilih lebih dari 1)'
        : q.questionFormat === 'PG_KATEGORI'
          ? 'PG Kategori (Benar/Salah)'
          : 'PG';
      const src = q.sourceScope === 'nasional' ? ' · Materi Nasional' : q.sourceScope === 'buku' ? ' · Isi Buku' : '';
      lines.push(`${idx + 1}. [${fmt} · ${q.topic} · ${q.difficulty}${src}] ${q.questionText}`);
      if (q.questionFormat === 'PG_KATEGORI' && q.statements?.length) {
        q.statements.forEach((st, si) => {
          lines.push(`   ${si + 1}) ${st.text}${includeKeys ? ` [${st.isTrue ? 'BENAR' : 'SALAH'}]` : ' [ B / S ]'}`);
        });
      } else {
        (q.options || []).forEach((opt) => {
          lines.push(`   ${opt.key}. ${opt.text}`);
        });
      }
      if (includeKeys) {
        if (q.questionFormat === 'PG_KOMPLEKS' && q.correctAnswers?.length) {
          lines.push(`   => KUNCI JAWABAN: ${q.correctAnswers.join(', ')}`);
        } else if (q.questionFormat !== 'PG_KATEGORI') {
          lines.push(`   => KUNCI JAWABAN: ${q.correctAnswer || '-'}`);
        }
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
