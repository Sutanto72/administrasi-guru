import { SUBJECT_NAMES } from './constants';
import { TUGAS_KELOMPOK_DATA_A } from './tugasKelompokDataA';
import { TUGAS_KELOMPOK_DATA_B } from './tugasKelompokDataB';
import type {
  TugasKelompokRole,
  TugasKelompokRubricItem,
  TugasKelompokSeedSpec,
  TugasKelompokTask,
} from './tugasKelompokTypes';

const ALL_TASK_DATA: Record<string, TugasKelompokSeedSpec> = {
  ...TUGAS_KELOMPOK_DATA_A,
  ...TUGAS_KELOMPOK_DATA_B,
};

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function buildStandardGroupRoles(category: 'proyek_praktik' | 'presentasi'): TugasKelompokRole[] {
  if (category === 'proyek_praktik') {
    return [
      { role: 'Ketua / Koordinator', responsibility: 'Membagi tugas, memantau jadwal, dan memastikan seluruh anggota aktif.' },
      { role: 'Sekretaris / Pencatat', responsibility: 'Menyusun rencana kerja, mencatat data hasil, dan merapikan laporan.' },
      { role: 'Penyiap Alat & Bahan', responsibility: 'Mengkoordinasi ketersediaan perlengkapan, keamanan, dan kerapian.' },
      { role: 'Pelaksana Utama (2 siswa)', responsibility: 'Mengerjakan inti praktik/pembuatan produk sesuai langkah kerja.' },
      { role: 'Dokumentasi & Evaluasi', responsibility: 'Mengambil bukti proses, memeriksa kualitas hasil, dan mengecek rubrik.' },
      { role: 'Juru Bicara / Penyaji', responsibility: 'Menjelaskan hasil proyek dan menjawab pertanyaan guru/teman.' },
    ];
  }
  return [
    { role: 'Ketua / Moderator', responsibility: 'Membuka presentasi, mengatur alur waktu, dan memoderatori tanya jawab.' },
    { role: 'Peneliti Materi (2 siswa)', responsibility: 'Mengumpulkan fakta, sumber tepercaya, dan memverifikasi kebenaran isi.' },
    { role: 'Desainer Slide / Poster', responsibility: 'Menata visual presentasi agar ringkas, rapi, kontras, dan mudah dibaca.' },
    { role: 'Penyaji Utama (2 siswa)', responsibility: 'Menyampaikan poin inti dan contoh penerapan dengan intonasi jelas.' },
    { role: 'Notulis Tanya Jawab', responsibility: 'Mencatat pertanyaan audiens, jawaban kelompok, dan simpulan akhir.' },
  ];
}

export function buildStandardRubric(
  category: 'proyek_praktik' | 'presentasi',
  focusCriterion: string,
): TugasKelompokRubricItem[] {
  if (category === 'proyek_praktik') {
    return [
      { criterion: focusCriterion, weight: 35, indicator: 'Hasil sesuai konsep mata pelajaran, lengkap, dan akurat.' },
      { criterion: 'Kreativitas & Kerapian Produk/Laporan', weight: 25, indicator: 'Tampilan sistematis, orisinal, dan mudah dipahami.' },
      { criterion: 'Proses Kerja & Kolaborasi Tim', weight: 25, indicator: 'Seluruh anggota berkontribusi sesuai peran yang disepakati.' },
      { criterion: 'Ketepatan Waktu & Refleksi', weight: 15, indicator: 'Dikumpulkan tepat waktu disertai refleksi pembelajaran jujur.' },
    ];
  }
  return [
    { criterion: focusCriterion, weight: 35, indicator: 'Penguasaan materi tepat, didukung contoh/data yang dapat diuji.' },
    { criterion: 'Kualitas Media Tayang / Poster', weight: 20, indicator: 'Slide ringkas, visual menarik, tidak penuh teks panjang.' },
    { criterion: 'Penyampaian Lisan & Tanya Jawab', weight: 25, indicator: 'Suara jelas, santun, dan jawaban sesuai konteks pertanyaan.' },
    { criterion: 'Kekompakan & Pembagian Peran', weight: 20, indicator: 'Semua anggota berperan seimbang sesuai alokasi waktu.' },
  ];
}

export function getDefaultTugasKelompok(subjectName: string): TugasKelompokTask[] {
  const spec = ALL_TASK_DATA[subjectName];
  if (!spec) return [];
  const slug = slugify(subjectName);

  return [
    {
      id: `tk-${slug}-proyek`,
      subjectName,
      category: 'proyek_praktik',
      categoryLabel: 'Tugas Proyek / Praktik',
      title: spec.proyek.title,
      semester: 'Ganjil',
      fase: spec.fase,
      durationLabel: '2 Minggu',
      groupSizeLabel: '5–7 siswa',
      objective: spec.proyek.objective,
      toolsAndMaterials: spec.proyek.tools,
      steps: spec.proyek.steps,
      roles: buildStandardGroupRoles('proyek_praktik'),
      deliverable: spec.proyek.deliverable,
      rubric: buildStandardRubric('proyek_praktik', spec.proyek.focusCriterion),
      sourceLabel: 'Acuan Standar Sekolah',
    },
    {
      id: `tk-${slug}-presentasi`,
      subjectName,
      category: 'presentasi',
      categoryLabel: 'Tugas Presentasi',
      title: spec.presentasi.title,
      semester: 'Genap',
      fase: spec.fase,
      durationLabel: '1–2 Pertemuan',
      groupSizeLabel: '5–7 siswa',
      objective: spec.presentasi.objective,
      toolsAndMaterials: spec.presentasi.tools,
      steps: spec.presentasi.steps,
      roles: buildStandardGroupRoles('presentasi'),
      deliverable: spec.presentasi.deliverable,
      rubric: buildStandardRubric('presentasi', spec.presentasi.focusCriterion),
      sourceLabel: 'Acuan Standar Sekolah',
    },
  ];
}

export function getTugasKelompokSummaryStats() {
  const covered = SUBJECT_NAMES.filter((s) => Boolean(ALL_TASK_DATA[s]));
  return {
    subjectCount: covered.length,
    totalTasks: covered.length * 2,
    proyekCount: covered.length,
    presentasiCount: covered.length,
  };
}

export function formatTugasKelompokForExport(
  task: TugasKelompokTask,
  options?: { gradeLevel?: string; academicYear?: string; teacherName?: string; teacherNip?: string },
): string {
  const lines: string[] = [];
  lines.push(`PANDUAN ${task.categoryLabel.toUpperCase()}`);
  lines.push(task.title);
  lines.push(`Mata Pelajaran: ${task.subjectName}`);
  lines.push(`Fase / Semester: ${task.fase} · Semester ${task.semester}${options?.gradeLevel ? ` · Kelas ${options.gradeLevel}` : ''}`);
  if (options?.academicYear) lines.push(`Tahun Ajaran: ${options.academicYear}`);
  lines.push(`Ukuran Kelompok: ${task.groupSizeLabel} · Estimasi Durasi: ${task.durationLabel}`);
  if (options?.teacherName) {
    lines.push(`Guru Pengampu: ${options.teacherName}${options.teacherNip ? ` (NIP. ${options.teacherNip})` : ''}`);
  }
  lines.push('');
  lines.push('A. TUJUAN TUGAS');
  lines.push(task.objective);
  lines.push('');
  lines.push('B. ALAT, BAHAN & MEDIA');
  task.toolsAndMaterials.forEach((t, i) => lines.push(`${i + 1}. ${t}`));
  lines.push('');
  lines.push('C. LANGKAH KERJA KELOMPOK');
  task.steps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
  lines.push('');
  lines.push('D. PEMBAGIAN PERAN ANGGOTA');
  task.roles.forEach((r) => lines.push(`- ${r.role}: ${r.responsibility}`));
  lines.push('');
  lines.push('E. PRODUK / HASIL AKHIR YANG DIKUMPULKAN');
  lines.push(task.deliverable);
  lines.push('');
  lines.push('F. RUBRIK PENILAIAN');
  task.rubric.forEach((rb) => lines.push(`- ${rb.criterion} (${rb.weight}%): ${rb.indicator}`));
  return lines.join('\n');
}
