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
import { FISIKA_PDF_UPDATED_BOOKS } from './fisikaUpdateBooksData';
import { BIOLOGI_KELAS_X_GANJIL_BOOKS } from './biologiXGanjilBooksData';
import { BIOLOGI_KELAS_X_GENAP_BOOKS } from './biologiXGenapBooksData';
import { BIOLOGI_KELAS_XI_GANJIL_BOOKS } from './biologiXiGanjilBooksData';
import { BIOLOGI_KELAS_XI_GENAP_BOOKS } from './biologiXiGenapBooksData';
import { BIOLOGI_KELAS_XII_GANJIL_BOOKS } from './biologiXiiGanjilBooksData';
import { BIOLOGI_KELAS_XII_GENAP_BOOKS } from './biologiXiiGenapBooksData';
import { SOSIOLOGI_BOOKS } from './sosiologiBooksData';
import { GEOGRAFI_BOOKS } from './geografiBooksData';
import { MATEMATIKA_UMUM_BOOKS } from './matematikaUmumBooksData';
import { MATEMATIKA_LANJUT_BOOKS } from './matematikaLanjutBooksData';
import { SEJARAH_BOOKS } from './sejarahBooksData';
import { SEJARAH_LANJUT_BOOKS } from './sejarahLanjutBooksData';
import { BAHASA_INGGRIS_BOOKS } from './bahasaInggrisBooksData';
import { BAHASA_INGGRIS_LANJUT_BOOKS } from './bahasaInggrisLanjutBooksData';
import { PJOK_BOOKS } from './pjokBooksData';
import { PENDIDIKAN_ANTIKORUPSI_BOOKS } from './pendidikanAntikorupsiBooksData';
import { BIMBINGAN_KONSELING_BOOKS } from './bimbinganKonselingBooksData';
import { INFORMATIKA_BOOKS } from './informatikaBooksData';
import { KKA_BOOKS } from './kkaBooksData';
import { BAHASA_LAMPUNG_BOOKS } from './bahasaLampungBooksData';
import { KIMIA_BOOKS } from './kimiaBooksData';
import type { BahanAjarModule, BahanAjarSeedEntry } from './bahanAjarTypes';

const ALL_SEED_DATA: Record<string, BahanAjarSeedEntry> = {
  ...BAHAN_AJAR_PART_1,
  ...BAHAN_AJAR_PART_2,
  ...BAHAN_AJAR_PART_3,
};

const CURATED_SUBJECT_BOOKS: Record<string, BahanAjarModule[]> = {
  'Prakarya dan Kewirausahaan': [
    ...PKWU_KELAS_X_GANJIL_BOOKS,
    ...PKWU_KELAS_X_GENAP_BOOKS,
    ...PKWU_KELAS_XI_GANJIL_BOOKS,
    ...PKWU_KELAS_XI_GENAP_BOOKS,
    ...PKWU_KELAS_XII_GANJIL_BOOKS,
    ...PKWU_KELAS_XII_GENAP_BOOKS,
  ],
  'Seni Budaya': [
    ...SENI_BUDAYA_KELAS_X_GANJIL_BOOKS,
    ...SENI_BUDAYA_KELAS_X_GENAP_BOOKS,
    ...SENI_BUDAYA_KELAS_XI_GANJIL_BOOKS,
    ...SENI_BUDAYA_KELAS_XI_GENAP_BOOKS,
    ...SENI_BUDAYA_KELAS_XII_GANJIL_BOOKS,
    ...SENI_BUDAYA_KELAS_XII_GENAP_BOOKS,
  ],
  Ekonomi: [
    ...EKONOMI_KELAS_X_GANJIL_BOOKS,
    ...EKONOMI_KELAS_X_GENAP_BOOKS,
    ...EKONOMI_KELAS_XI_GANJIL_BOOKS,
    ...EKONOMI_KELAS_XI_GENAP_BOOKS,
    ...EKONOMI_KELAS_XII_GANJIL_BOOKS,
    ...EKONOMI_KELAS_XII_GENAP_BOOKS,
  ],
  'Bahasa Indonesia': [
    ...BAHASA_INDONESIA_KELAS_X_GANJIL_BOOKS,
    ...BAHASA_INDONESIA_KELAS_X_GENAP_BOOKS,
    ...BAHASA_INDONESIA_KELAS_XI_GANJIL_BOOKS,
    ...BAHASA_INDONESIA_KELAS_XI_GENAP_BOOKS,
    ...BAHASA_INDONESIA_KELAS_XII_GANJIL_BOOKS,
    ...BAHASA_INDONESIA_KELAS_XII_GENAP_BOOKS,
  ],
  'Pendidikan Agama Islam': [
    ...PAI_KELAS_X_GANJIL_BOOKS,
    ...PAI_KELAS_X_GENAP_BOOKS,
    ...PAI_KELAS_XI_GANJIL_BOOKS,
    ...PAI_KELAS_XI_GENAP_BOOKS,
    ...PAI_KELAS_XII_GANJIL_BOOKS,
    ...PAI_KELAS_XII_GENAP_BOOKS,
  ],
  'Pendidikan Pancasila/PKn': [
    ...PKN_KELAS_X_GANJIL_BOOKS,
    ...PKN_KELAS_X_GENAP_BOOKS,
    ...PKN_KELAS_XI_GANJIL_BOOKS,
    ...PKN_KELAS_XI_GENAP_BOOKS,
    ...PKN_KELAS_XII_GANJIL_BOOKS,
    ...PKN_KELAS_XII_GENAP_BOOKS,
  ],
  Fisika: FISIKA_PDF_UPDATED_BOOKS,
  Biologi: [
    ...BIOLOGI_KELAS_X_GANJIL_BOOKS,
    ...BIOLOGI_KELAS_X_GENAP_BOOKS,
    ...BIOLOGI_KELAS_XI_GANJIL_BOOKS,
    ...BIOLOGI_KELAS_XI_GENAP_BOOKS,
    ...BIOLOGI_KELAS_XII_GANJIL_BOOKS,
    ...BIOLOGI_KELAS_XII_GENAP_BOOKS,
  ],
  Sosiologi: SOSIOLOGI_BOOKS,
  Geografi: GEOGRAFI_BOOKS,
  'Matematika (Umum)': MATEMATIKA_UMUM_BOOKS,
  'Matematika (Tingkat Lanjut)': MATEMATIKA_LANJUT_BOOKS,
  Sejarah: SEJARAH_BOOKS,
  'Sejarah (Tingkat Lanjut)': SEJARAH_LANJUT_BOOKS,
  'Bahasa Inggris': BAHASA_INGGRIS_BOOKS,
  'Bahasa Inggris (Tingkat Lanjut)': BAHASA_INGGRIS_LANJUT_BOOKS,
  'Pendidikan Jasmani, Olahraga, dan Kesehatan': PJOK_BOOKS,
  'Pendidikan Antikorupsi': PENDIDIKAN_ANTIKORUPSI_BOOKS,
  'Bimbingan Konseling': BIMBINGAN_KONSELING_BOOKS,
  Informatika: INFORMATIKA_BOOKS,
  'Koding dan Kecerdasan Artifisial': KKA_BOOKS,
  'Bahasa Lampung': BAHASA_LAMPUNG_BOOKS,
  Kimia: KIMIA_BOOKS,
};

export function isIllustratedBookSubject(subjectName: string): boolean {
  return Boolean(CURATED_SUBJECT_BOOKS[subjectName]);
}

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

  const curated = CURATED_SUBJECT_BOOKS[subjectName];
  if (curated) {
    const curatedIds = new Set(curated.map((b) => b.id));
    return [...curated, ...seeded.filter((m) => !curatedIds.has(m.id))];
  }

  return seeded;
}

export function getAllCuratedBahanAjarModules(): BahanAjarModule[] {
  return SUBJECT_NAMES.flatMap((subject) => getDefaultBahanAjarModules(subject));
}

export function getBahanAjarSummaryStats() {
  const coveredSubjects = SUBJECT_NAMES.filter(
    (s) => Boolean(ALL_SEED_DATA[s]) || isIllustratedBookSubject(s),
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
