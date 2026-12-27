export interface VideoScene {
  heading: string;
  keyPoints: string[];
  narration: string;
  durationSeconds: number;
}

export interface VideoLesson {
  id: string;
  subjectName: string;
  episodeNumber: number;
  title: string;
  semester: 'Ganjil' | 'Genap';
  fase: string;
  durationMinutes: number;
  summary: string;
  learningObjectives: string[];
  scenes: VideoScene[];
  keyTakeaways: string[];
  reflectionQuestion: string;
  externalVideoUrl?: string;
  externalVideoTitle?: string;
  sourceLabel?: string;
  isAiGenerated?: boolean;
}

export interface VideoEpisodeSeed {
  title: string;
  durationMinutes: number;
  summary: string;
  objectives: string[];
  hook: { points: string[]; narration: string };
  concept: { heading: string; points: string[]; narration: string };
  example: { heading: string; points: string[]; narration: string };
  tips: { points: string[]; narration: string };
  takeaways: string[];
  reflection: string;
}

export interface VideoSubjectSeedSpec {
  fase: string;
  ganjil: VideoEpisodeSeed;
  genap: VideoEpisodeSeed;
}

export interface VideoPublishedItem extends VideoLesson {
  gradeLevel: 'X' | 'XI' | 'XII' | 'Semua';
  targetClass: string;
  academicYear: string;
  publishedByName: string;
  publishedByEmail?: string;
  publishedAt: string;
}

export interface VideoWatchRecord {
  id: string;
  videoId: string;
  videoTitle: string;
  subjectName: string;
  semester: 'Ganjil' | 'Genap';
  studentName: string;
  className: string;
  nisn?: string;
  summaryText: string;
  watchedAt: string;
}
