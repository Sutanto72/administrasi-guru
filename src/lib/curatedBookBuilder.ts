import type {
  BahanAjarIllustrationMotif,
  BahanAjarIllustrationPalette,
  BahanAjarModule,
  PkwuBookField,
  PkwuCoverKey,
} from './bahanAjarTypes';

export interface CuratedBookSpec {
  id: string;
  subjectName: string;
  grade: 'X' | 'XI' | 'XII';
  semester: 'Ganjil' | 'Genap';
  chapterNumber: number;
  field: PkwuBookField;
  title: string;
  theme: string;
  subtitle: string;
  minutes?: number;
  coverKey?: PkwuCoverKey;
  palette: BahanAjarIllustrationPalette;
  motif: BahanAjarIllustrationMotif;
  eyebrow: string;
  chips: [string, string, string];
  objectives: string[];
  summary: string;
  sections: Array<{
    heading: string;
    body: string;
    highlights: [string, string, string];
    caption: string;
  }>;
  concepts: Array<[string, string]>;
  workedExample: string;
  reflections: string[];
  practiceTask: string;
  sourceLabel?: string;
}

export function buildCuratedBooks(specs: CuratedBookSpec[]): BahanAjarModule[] {
  return specs.map((s) => ({
    id: s.id,
    subjectName: s.subjectName,
    chapterNumber: s.chapterNumber,
    chapterLabel: `${s.field} · ${s.subjectName} Kelas ${s.grade} (${s.semester})`,
    title: s.title,
    bookField: s.field,
    bookGrade: s.grade,
    bookTheme: s.theme,
    bookSubtitle: s.subtitle,
    coverKey: s.coverKey,
    fase: s.grade === 'X' ? 'Fase E' : 'Fase F',
    semester: s.semester,
    estimatedMinutes: s.minutes ?? 45,
    sourceLabel: s.sourceLabel ?? `Buku Bacaan Bergambar ${s.subjectName} Kelas ${s.grade}`,
    illustration: {
      palette: s.palette,
      motif: s.motif,
      eyebrow: s.eyebrow,
      headline: s.title,
      chips: s.chips,
    },
    learningObjectives: s.objectives,
    summary: s.summary,
    sections: s.sections.map((sec) => ({
      heading: sec.heading,
      body: sec.body,
      highlights: sec.highlights,
      imageCaption: sec.caption,
    })),
    artCards: s.sections.slice(0, 3).map((sec, i) => ({
      badge: s.chips[i] || `Poin ${i + 1}`,
      title: sec.heading.replace(/^\d+\.\s*/, ''),
      detail: sec.caption,
    })),
    keyConcepts: s.concepts.map(([term, definition]) => ({ term, definition })),
    workedExample: s.workedExample,
    reflectionQuestions: s.reflections,
    practiceTask: s.practiceTask,
  }));
}
