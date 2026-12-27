import { SUBJECT_NAMES } from './constants';
import { VIDEO_DATA_A } from './videoPembelajaranDataA';
import { VIDEO_DATA_B } from './videoPembelajaranDataB';
import type {
  VideoEpisodeSeed,
  VideoLesson,
  VideoScene,
  VideoSubjectSeedSpec,
} from './videoPembelajaranTypes';

const ALL_VIDEO_DATA: Record<string, VideoSubjectSeedSpec> = {
  ...VIDEO_DATA_A,
  ...VIDEO_DATA_B,
};

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function buildVideoScenes(ep: VideoEpisodeSeed): VideoScene[] {
  return [
    {
      heading: '1. Pembuka & Tujuan Belajar',
      keyPoints: ep.hook.points,
      narration: ep.hook.narration,
      durationSeconds: 18,
    },
    {
      heading: `2. ${ep.concept.heading}`,
      keyPoints: ep.concept.points,
      narration: ep.concept.narration,
      durationSeconds: 22,
    },
    {
      heading: `3. ${ep.example.heading}`,
      keyPoints: ep.example.points,
      narration: ep.example.narration,
      durationSeconds: 22,
    },
    {
      heading: '4. Tips Praktis & Cara Cepat Paham',
      keyPoints: ep.tips.points,
      narration: ep.tips.narration,
      durationSeconds: 18,
    },
    {
      heading: '5. Rangkuman & Refleksi Singkat',
      keyPoints: ep.takeaways,
      narration: `Sebagai penutup, mari kita ingat poin utama video ini. ${ep.takeaways.join(' ')} Pertanyaan refleksi untukmu: ${ep.reflection}`,
      durationSeconds: 20,
    },
  ];
}

export function getDefaultVideoLessons(subjectName: string): VideoLesson[] {
  const spec = ALL_VIDEO_DATA[subjectName];
  if (!spec) return [];
  const slug = slugify(subjectName);

  return [
    {
      id: `vid-${slug}-ganjil`,
      subjectName,
      episodeNumber: 1,
      title: spec.ganjil.title,
      semester: 'Ganjil',
      fase: spec.fase,
      durationMinutes: spec.ganjil.durationMinutes,
      summary: spec.ganjil.summary,
      learningObjectives: spec.ganjil.objectives,
      scenes: buildVideoScenes(spec.ganjil),
      keyTakeaways: spec.ganjil.takeaways,
      reflectionQuestion: spec.ganjil.reflection,
      sourceLabel: 'Acuan Video Interaktif Sekolah',
    },
    {
      id: `vid-${slug}-genap`,
      subjectName,
      episodeNumber: 2,
      title: spec.genap.title,
      semester: 'Genap',
      fase: spec.fase,
      durationMinutes: spec.genap.durationMinutes,
      summary: spec.genap.summary,
      learningObjectives: spec.genap.objectives,
      scenes: buildVideoScenes(spec.genap),
      keyTakeaways: spec.genap.takeaways,
      reflectionQuestion: spec.genap.reflection,
      sourceLabel: 'Acuan Video Interaktif Sekolah',
    },
  ];
}

export function getVideoLibrarySummaryStats() {
  const covered = SUBJECT_NAMES.filter((s) => Boolean(ALL_VIDEO_DATA[s]));
  return {
    subjectCount: covered.length,
    totalVideos: covered.length * 2,
    ganjilCount: covered.length,
    genapCount: covered.length,
  };
}

export function formatVideoScriptForExport(
  video: VideoLesson,
  options?: { gradeLevel?: string; academicYear?: string; teacherName?: string; teacherNip?: string },
): string {
  const lines: string[] = [];
  lines.push(`NASKAH VIDEO PEMBELAJARAN — EPISODE ${video.episodeNumber}`);
  lines.push(video.title);
  lines.push(`Mata Pelajaran: ${video.subjectName}`);
  lines.push(
    `Fase / Semester: ${video.fase} · Semester ${video.semester}${options?.gradeLevel ? ` · Kelas ${options.gradeLevel}` : ''}`,
  );
  if (options?.academicYear) lines.push(`Tahun Ajaran: ${options.academicYear}`);
  lines.push(`Estimasi Durasi: ±${video.durationMinutes} menit`);
  if (options?.teacherName) {
    lines.push(`Guru Pengampu: ${options.teacherName}${options.teacherNip ? ` (NIP. ${options.teacherNip})` : ''}`);
  }
  if (video.externalVideoUrl) {
    lines.push(`Link Video Guru: ${video.externalVideoUrl}`);
  }
  lines.push('');
  lines.push('RINGKASAN VIDEO');
  lines.push(video.summary);
  lines.push('');
  lines.push('TUJUAN PEMBELAJARAN');
  video.learningObjectives.forEach((o, i) => lines.push(`${i + 1}. ${o}`));
  lines.push('');
  lines.push('URUTAN ADEGAN & NARASI');
  video.scenes.forEach((sc) => {
    lines.push(sc.heading);
    lines.push('Poin Layar:');
    sc.keyPoints.forEach((pt) => lines.push(`  • ${pt}`));
    lines.push(`Narasi: ${sc.narration}`);
    lines.push('');
  });
  lines.push('RANGKUMAN INTI');
  video.keyTakeaways.forEach((t, i) => lines.push(`${i + 1}. ${t}`));
  lines.push('');
  lines.push('PERTANYAAN REFLEKSI SISWA');
  lines.push(video.reflectionQuestion);
  return lines.join('\n');
}
