import { SUBJECT_NAMES } from './constants';
import { BAHAN_AJAR_PART_1 } from './bahanAjarDataPart1';
import { BAHAN_AJAR_PART_2 } from './bahanAjarDataPart2';
import { BAHAN_AJAR_PART_3 } from './bahanAjarDataPart3';
import type { BahanAjarModule, BahanAjarSeedEntry } from './bahanAjarTypes';

const ALL_SEED_DATA: Record<string, BahanAjarSeedEntry> = {
  ...BAHAN_AJAR_PART_1,
  ...BAHAN_AJAR_PART_2,
  ...BAHAN_AJAR_PART_3,
};

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function getDefaultBahanAjarModules(subjectName: string): BahanAjarModule[] {
  const entry = ALL_SEED_DATA[subjectName];
  if (!entry) return [];
  const slug = slugify(subjectName);
  return entry.modules.map((m) => ({
    id: `ba-${slug}-bab-${m.chapterNumber}`,
    subjectName,
    chapterNumber: m.chapterNumber,
    chapterLabel: m.chapterLabel,
    title: m.title,
    fase: entry.fase,
    semester: m.semester,
    estimatedMinutes: m.estimatedMinutes,
    learningObjectives: m.learningObjectives,
    summary: m.summary,
    sections: m.sections,
    keyConcepts: m.keyConcepts,
    workedExample: m.workedExample,
    reflectionQuestions: m.reflectionQuestions,
    practiceTask: m.practiceTask,
    sourceLabel: 'Acuan Standar Sekolah',
  }));
}

export function getAllCuratedBahanAjarModules(): BahanAjarModule[] {
  return SUBJECT_NAMES.flatMap((subject) => getDefaultBahanAjarModules(subject));
}

export function getBahanAjarSummaryStats() {
  const coveredSubjects = SUBJECT_NAMES.filter((s) => Boolean(ALL_SEED_DATA[s]));
  const totalModules = coveredSubjects.reduce(
    (sum, s) => sum + (ALL_SEED_DATA[s]?.modules.length || 0),
    0,
  );
  const ganjilCount = coveredSubjects.reduce(
    (sum, s) => sum + (ALL_SEED_DATA[s]?.modules.filter((m) => m.semester === 'Ganjil').length || 0),
    0,
  );
  const genapCount = totalModules - ganjilCount;
  return {
    subjectCount: coveredSubjects.length,
    totalModules,
    ganjilCount,
    genapCount,
  };
}

export function formatBahanAjarForExport(module: BahanAjarModule, options?: {
  gradeLevel?: string;
  academicYear?: string;
  teacherName?: string;
  teacherNip?: string;
}): string {
  const lines: string[] = [];
  lines.push(`BAHAN AJAR / BAHAN BACAAN SISWA`);
  lines.push(`${module.title}`);
  lines.push(`Mata Pelajaran: ${module.subjectName}`);
  lines.push(`Semester / Fase: ${module.semester} (${module.fase})${options?.gradeLevel ? ` · Kelas ${options.gradeLevel}` : ''}`);
  if (options?.academicYear) lines.push(`Tahun Ajaran: ${options.academicYear}`);
  lines.push(`Estimasi Waktu Baca: ±${module.estimatedMinutes} menit`);
  if (options?.teacherName) {
    lines.push(`Guru Penyusun: ${options.teacherName}${options.teacherNip ? ` (NIP. ${options.teacherNip})` : ''}`);
  }
  lines.push('');
  lines.push('A. TUJUAN PEMBELAJARAN');
  module.learningObjectives.forEach((obj, i) => lines.push(`${i + 1}. ${obj}`));
  lines.push('');
  lines.push('B. PENGANTAR / RINGKASAN');
  lines.push(module.summary);
  lines.push('');
  lines.push('C. URAIAN MATERI BACAAN');
  module.sections.forEach((sec) => {
    lines.push(sec.heading);
    lines.push(sec.body);
    lines.push('');
  });
  if (module.keyConcepts.length > 0) {
    lines.push('D. ISTILAH & KONSEP KUNCI');
    module.keyConcepts.forEach((kc) => lines.push(`- ${kc.term}: ${kc.definition}`));
    lines.push('');
  }
  if (module.workedExample) {
    lines.push('E. CONTOH PENERAPAN / STUDI KASUS');
    lines.push(module.workedExample);
    lines.push('');
  }
  if (module.reflectionQuestions.length > 0) {
    lines.push('F. PERTANYAAN REFLEKSI / CEK PEMAHAMAN');
    module.reflectionQuestions.forEach((q, i) => lines.push(`${i + 1}. ${q}`));
    lines.push('');
  }
  lines.push('G. AKTIVITAS MANDIRI / LATIHAN SISWA');
  lines.push(module.practiceTask);
  return lines.join('\n');
}
