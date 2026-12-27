export interface BahanAjarSection {
  heading: string;
  body: string;
}

export interface BahanAjarKeyConcept {
  term: string;
  definition: string;
}

export interface BahanAjarModule {
  id: string;
  subjectName: string;
  chapterNumber: number;
  chapterLabel: string;
  title: string;
  fase: string;
  semester: 'Ganjil' | 'Genap';
  estimatedMinutes: number;
  learningObjectives: string[];
  summary: string;
  sections: BahanAjarSection[];
  keyConcepts: BahanAjarKeyConcept[];
  workedExample?: string;
  reflectionQuestions: string[];
  practiceTask: string;
  sourceLabel?: string;
  isAiGenerated?: boolean;
}

export interface BahanAjarSeedEntry {
  fase: string;
  modules: Array<{
    chapterNumber: number;
    chapterLabel: string;
    title: string;
    semester: 'Ganjil' | 'Genap';
    estimatedMinutes: number;
    learningObjectives: string[];
    summary: string;
    sections: BahanAjarSection[];
    keyConcepts: BahanAjarKeyConcept[];
    workedExample: string;
    reflectionQuestions: string[];
    practiceTask: string;
  }>;
}

export interface BahanAjarPublishedItem extends BahanAjarModule {
  gradeLevel: 'X' | 'XI' | 'XII' | 'Semua';
  targetClass: string;
  academicYear: string;
  publishedByName: string;
  publishedByEmail?: string;
  publishedAt: string;
}

export interface BahanAjarReadingRecord {
  id: string;
  moduleId: string;
  moduleTitle: string;
  subjectName: string;
  semester: 'Ganjil' | 'Genap';
  studentName: string;
  className: string;
  nisn?: string;
  reflectionAnswers: string[];
  practiceResponse?: string;
  submittedAt: string;
}
