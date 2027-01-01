import { SUBJECT_NAMES } from './constants';
import { BAHAN_AJAR_PART_1 } from './bahanAjarDataPart1';
import { BAHAN_AJAR_PART_2 } from './bahanAjarDataPart2';
import { BAHAN_AJAR_PART_3 } from './bahanAjarDataPart3';
import { PKWU_KELAS_X_GANJIL_BOOKS } from './pkwuBooksData';
import { PKWU_KELAS_X_GENAP_BOOKS } from './pkwuGenapBooksData';
import { PKWU_KELAS_XI_GANJIL_BOOKS } from './pkwuXiGanjilBooksData';
import { PKWU_KELAS_XI_GENAP_BOOKS } from './pkwuXiGenapBooksData';
import { PKWU_KELAS_XII_GANJIL_BOOKS } from './pkwuXiiGanjilBooksData';
import { PKWU_KELAS_XII_GENAP_BOOKS } from './pkwuXiiGenapBooksData';
import { SENI_BUDAYA_KELAS_X_GANJIL_BOOKS } from './seniBudayaXGanjilBooksData';
import { SENI_BUDAYA_KELAS_X_GENAP_BOOKS } from './seniBudayaXGenapBooksData';
import { SENI_BUDAYA_KELAS_XI_GANJIL_BOOKS } from './seniBudayaXiGanjilBooksData';
import { SENI_BUDAYA_KELAS_XI_GENAP_BOOKS } from './seniBudayaXiGenapBooksData';
import { SENI_BUDAYA_KELAS_XII_GANJIL_BOOKS } from './seniBudayaXiiGanjilBooksData';
import { SENI_BUDAYA_KELAS_XII_GENAP_BOOKS } from './seniBudayaXiiGenapBooksData';
import { EKONOMI_KELAS_X_GANJIL_BOOKS } from './ekonomiXGanjilBooksData';
import { EKONOMI_KELAS_X_GENAP_BOOKS } from './ekonomiXGenapBooksData';
import { EKONOMI_KELAS_XI_GANJIL_BOOKS } from './ekonomiXiGanjilBooksData';
import { EKONOMI_KELAS_XI_GENAP_BOOKS } from './ekonomiXiGenapBooksData';
import { EKONOMI_KELAS_XII_GANJIL_BOOKS } from './ekonomiXiiGanjilBooksData';
import { EKONOMI_KELAS_XII_GENAP_BOOKS } from './ekonomiXiiGenapBooksData';
import { BAHASA_INDONESIA_KELAS_X_GANJIL_BOOKS } from './bahasaIndonesiaXGanjilBooksData';
import { BAHASA_INDONESIA_KELAS_X_GENAP_BOOKS } from './bahasaIndonesiaXGenapBooksData';
import { BAHASA_INDONESIA_KELAS_XI_GANJIL_BOOKS } from './bahasaIndonesiaXiGanjilBooksData';
import { BAHASA_INDONESIA_KELAS_XI_GENAP_BOOKS } from './bahasaIndonesiaXiGenapBooksData';
import { BAHASA_INDONESIA_KELAS_XII_GANJIL_BOOKS } from './bahasaIndonesiaXiiGanjilBooksData';
import { BAHASA_INDONESIA_KELAS_XII_GENAP_BOOKS } from './bahasaIndonesiaXiiGenapBooksData';
import { PAI_KELAS_X_GANJIL_BOOKS } from './paiXGanjilBooksData';
import { PAI_KELAS_X_GENAP_BOOKS } from './paiXGenapBooksData';
import { PAI_KELAS_XI_GANJIL_BOOKS } from './paiXiGanjilBooksData';
import { PAI_KELAS_XI_GENAP_BOOKS } from './paiXiGenapBooksData';
import { PAI_KELAS_XII_GANJIL_BOOKS } from './paiXiiGanjilBooksData';
import { PAI_KELAS_XII_GENAP_BOOKS } from './paiXiiGenapBooksData';
import { PKN_KELAS_X_GANJIL_BOOKS } from './pknXGanjilBooksData';
import { PKN_KELAS_X_GENAP_BOOKS } from './pknXGenapBooksData';
import { PKN_KELAS_XI_GANJIL_BOOKS } from './pknXiGanjilBooksData';
import { PKN_KELAS_XI_GENAP_BOOKS } from './pknXiGenapBooksData';
import { PKN_KELAS_XII_GANJIL_BOOKS } from './pknXiiGanjilBooksData';
import { PKN_KELAS_XII_GENAP_BOOKS } from './pknXiiGenapBooksData';
import { FISIKA_KELAS_X_GANJIL_BOOKS } from './fisikaXGanjilBooksData';
import { FISIKA_KELAS_X_GENAP_BOOKS } from './fisikaXGenapBooksData';
import { FISIKA_KELAS_XI_GANJIL_BOOKS } from './fisikaXiGanjilBooksData';
import { FISIKA_KELAS_XI_GENAP_BOOKS } from './fisikaXiGenapBooksData';
import { FISIKA_KELAS_XII_GANJIL_BOOKS } from './fisikaXiiGanjilBooksData';
import { FISIKA_KELAS_XII_GENAP_BOOKS } from './fisikaXiiGenapBooksData';
import { BIOLOGI_KELAS_X_GANJIL_BOOKS } from './biologiXGanjilBooksData';
import { BIOLOGI_KELAS_X_GENAP_BOOKS } from './biologiXGenapBooksData';
import { BIOLOGI_KELAS_XI_GANJIL_BOOKS } from './biologiXiGanjilBooksData';
import { BIOLOGI_KELAS_XI_GENAP_BOOKS } from './biologiXiGenapBooksData';
import { BIOLOGI_KELAS_XII_GANJIL_BOOKS } from './biologiXiiGanjilBooksData';
import { BIOLOGI_KELAS_XII_GENAP_BOOKS } from './biologiXiiGenapBooksData';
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
  const slug = slugify(subjectName);
  const seeded: BahanAjarModule[] = entry
    ? entry.modules.map((m) => ({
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
      }))
    : [];

  if (subjectName === 'Prakarya dan Kewirausahaan') {
    const pkwuBooks = [
      ...PKWU_KELAS_X_GANJIL_BOOKS,
      ...PKWU_KELAS_X_GENAP_BOOKS,
      ...PKWU_KELAS_XI_GANJIL_BOOKS,
      ...PKWU_KELAS_XI_GENAP_BOOKS,
      ...PKWU_KELAS_XII_GANJIL_BOOKS,
      ...PKWU_KELAS_XII_GENAP_BOOKS,
    ];
    const pkwuIds = new Set(pkwuBooks.map((b) => b.id));
    return [
      ...pkwuBooks,
      ...seeded.filter((m) => !pkwuIds.has(m.id)),
    ];
  }

  if (subjectName === 'Seni Budaya') {
    const artBooks = [
      ...SENI_BUDAYA_KELAS_X_GANJIL_BOOKS,
      ...SENI_BUDAYA_KELAS_X_GENAP_BOOKS,
      ...SENI_BUDAYA_KELAS_XI_GANJIL_BOOKS,
      ...SENI_BUDAYA_KELAS_XI_GENAP_BOOKS,
      ...SENI_BUDAYA_KELAS_XII_GANJIL_BOOKS,
      ...SENI_BUDAYA_KELAS_XII_GENAP_BOOKS,
    ];
    const artIds = new Set(artBooks.map((b) => b.id));
    return [
      ...artBooks,
      ...seeded.filter((m) => !artIds.has(m.id)),
    ];
  }

  if (subjectName === 'Ekonomi') {
    const econBooks = [
      ...EKONOMI_KELAS_X_GANJIL_BOOKS,
      ...EKONOMI_KELAS_X_GENAP_BOOKS,
      ...EKONOMI_KELAS_XI_GANJIL_BOOKS,
      ...EKONOMI_KELAS_XI_GENAP_BOOKS,
      ...EKONOMI_KELAS_XII_GANJIL_BOOKS,
      ...EKONOMI_KELAS_XII_GENAP_BOOKS,
    ];
    const econIds = new Set(econBooks.map((b) => b.id));
    return [
      ...econBooks,
      ...seeded.filter((m) => !econIds.has(m.id)),
    ];
  }

  if (subjectName === 'Bahasa Indonesia') {
    const bindoBooks = [
      ...BAHASA_INDONESIA_KELAS_X_GANJIL_BOOKS,
      ...BAHASA_INDONESIA_KELAS_X_GENAP_BOOKS,
      ...BAHASA_INDONESIA_KELAS_XI_GANJIL_BOOKS,
      ...BAHASA_INDONESIA_KELAS_XI_GENAP_BOOKS,
      ...BAHASA_INDONESIA_KELAS_XII_GANJIL_BOOKS,
      ...BAHASA_INDONESIA_KELAS_XII_GENAP_BOOKS,
    ];
    const bindoIds = new Set(bindoBooks.map((b) => b.id));
    return [
      ...bindoBooks,
      ...seeded.filter((m) => !bindoIds.has(m.id)),
    ];
  }

  if (subjectName === 'Pendidikan Agama Islam') {
    const paiBooks = [
      ...PAI_KELAS_X_GANJIL_BOOKS,
      ...PAI_KELAS_X_GENAP_BOOKS,
      ...PAI_KELAS_XI_GANJIL_BOOKS,
      ...PAI_KELAS_XI_GENAP_BOOKS,
      ...PAI_KELAS_XII_GANJIL_BOOKS,
      ...PAI_KELAS_XII_GENAP_BOOKS,
    ];
    const paiIds = new Set(paiBooks.map((b) => b.id));
    return [
      ...paiBooks,
      ...seeded.filter((m) => !paiIds.has(m.id)),
    ];
  }

  if (subjectName === 'Pendidikan Pancasila/PKn') {
    const pknBooks = [
      ...PKN_KELAS_X_GANJIL_BOOKS,
      ...PKN_KELAS_X_GENAP_BOOKS,
      ...PKN_KELAS_XI_GANJIL_BOOKS,
      ...PKN_KELAS_XI_GENAP_BOOKS,
      ...PKN_KELAS_XII_GANJIL_BOOKS,
      ...PKN_KELAS_XII_GENAP_BOOKS,
    ];
    const pknIds = new Set(pknBooks.map((b) => b.id));
    return [
      ...pknBooks,
      ...seeded.filter((m) => !pknIds.has(m.id)),
    ];
  }

  if (subjectName === 'Fisika') {
    const fisikaBooks = [
      ...FISIKA_KELAS_X_GANJIL_BOOKS,
      ...FISIKA_KELAS_X_GENAP_BOOKS,
      ...FISIKA_KELAS_XI_GANJIL_BOOKS,
      ...FISIKA_KELAS_XI_GENAP_BOOKS,
      ...FISIKA_KELAS_XII_GANJIL_BOOKS,
      ...FISIKA_KELAS_XII_GENAP_BOOKS,
    ];
    const fisikaIds = new Set(fisikaBooks.map((b) => b.id));
    return [
      ...fisikaBooks,
      ...seeded.filter((m) => !fisikaIds.has(m.id)),
    ];
  }

  if (subjectName === 'Biologi') {
    const bioBooks = [
      ...BIOLOGI_KELAS_X_GANJIL_BOOKS,
      ...BIOLOGI_KELAS_X_GENAP_BOOKS,
      ...BIOLOGI_KELAS_XI_GANJIL_BOOKS,
      ...BIOLOGI_KELAS_XI_GENAP_BOOKS,
      ...BIOLOGI_KELAS_XII_GANJIL_BOOKS,
      ...BIOLOGI_KELAS_XII_GENAP_BOOKS,
    ];
    const bioIds = new Set(bioBooks.map((b) => b.id));
    return [
      ...bioBooks,
      ...seeded.filter((m) => !bioIds.has(m.id)),
    ];
  }

  return seeded;
}

export function getAllCuratedBahanAjarModules(): BahanAjarModule[] {
  return SUBJECT_NAMES.flatMap((subject) => getDefaultBahanAjarModules(subject));
}

export function getBahanAjarSummaryStats() {
  const coveredSubjects = SUBJECT_NAMES.filter(
    (s) =>
      Boolean(ALL_SEED_DATA[s]) ||
      s === 'Prakarya dan Kewirausahaan' ||
      s === 'Seni Budaya' ||
      s === 'Ekonomi' ||
      s === 'Bahasa Indonesia' ||
      s === 'Pendidikan Agama Islam' ||
      s === 'Pendidikan Pancasila/PKn' ||
      s === 'Fisika' ||
      s === 'Biologi',
  );
  const allModules = coveredSubjects.flatMap((s) => getDefaultBahanAjarModules(s));
  const totalModules = allModules.length;
  const ganjilCount = allModules.filter((m) => m.semester === 'Ganjil').length;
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
  lines.push(
    module.bookField
      ? `BUKU BACAAN SISWA — ${module.subjectName.toUpperCase()} (${module.bookField.toUpperCase()})`
      : 'BAHAN AJAR / BAHAN BACAAN SISWA',
  );
  lines.push(`${module.title}`);
  if (module.bookTheme) lines.push(`Tema: ${module.bookTheme}`);
  if (module.bookSubtitle) lines.push(module.bookSubtitle);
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
  if (module.sixMData && module.sixMData.length > 0) {
    lines.push('C.1. PETA ANALISIS SUMBER DAYA 6M');
    module.sixMData.forEach((m) => lines.push(`- ${m.key} (${m.label}): ${m.detail}`));
    lines.push('');
  }
  if (module.productionSteps && module.productionSteps.length > 0) {
    lines.push('C.2. ALUR PRODUKSI & KESELAMATAN KERJA (K3)');
    module.productionSteps.forEach((s) =>
      lines.push(`${s.step}. ${s.title}: ${s.detail} | K3: ${s.k3Note}`),
    );
    lines.push('');
  }
  if (module.packagingLevels) {
    lines.push('C.2b. SISTEM PENGEMASAN 3 LAPIS & LABEL IDENTITAS PRODUK');
    lines.push(`- Kemasan Primer: ${module.packagingLevels.primer}`);
    lines.push(`- Kemasan Sekunder: ${module.packagingLevels.sekunder}`);
    lines.push(`- Kemasan Tersier: ${module.packagingLevels.tersier}`);
    lines.push(`- Label Identitas: ${module.packagingLevels.labelInfo}`);
    lines.push('');
  }
  if (module.hppData && module.hppData.breakdown.length > 0) {
    lines.push(`C.3. RINCIAN BIAYA CONTOH (${module.hppData.batchSize} ${module.hppData.unitLabel})`);
    module.hppData.breakdown.forEach((b) =>
      lines.push(`- ${b.item} [${b.category}]: Rp${b.amount.toLocaleString('id-ID')}`),
    );
    lines.push('');
  }
  if (module.marketingData) {
    lines.push('C.4. SALURAN PEMASARAN LANGSUNG & EVALUASI');
    module.marketingData.channels.forEach((ch) => lines.push(`- ${ch}`));
    module.marketingData.evaluation.forEach((ev) =>
      lines.push(`- Evaluasi ${ev.aspect}: ${ev.indicator} (Target: ${ev.target})`),
    );
    lines.push('');
  }
  if (module.swotData) {
    lines.push('C.5. ANALISIS SWOT USAHA');
    lines.push(`- Strength (Kekuatan): ${module.swotData.strength.join('; ')}`);
    lines.push(`- Weakness (Kelemahan): ${module.swotData.weakness.join('; ')}`);
    lines.push(`- Opportunity (Peluang): ${module.swotData.opportunity.join('; ')}`);
    lines.push(`- Threat (Ancaman): ${module.swotData.threat.join('; ')}`);
    lines.push('');
  }
  if (module.reportChecklist && module.reportChecklist.length > 0) {
    lines.push('C.6. STRUKTUR LAPORAN KEGIATAN USAHA');
    module.reportChecklist.forEach((item, i) => lines.push(`${i + 1}. ${item}`));
    lines.push('');
  }
  if (module.artCards && module.artCards.length > 0) {
    lines.push('C.7. RINGKASAN KONSEP & ANALISIS ESTETIKA');
    module.artCards.forEach((c) => lines.push(`- [${c.badge}] ${c.title}: ${c.detail}`));
    lines.push('');
  }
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
