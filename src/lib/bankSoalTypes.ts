export type BankSoalPresetId =
  | 'kuis'
  | 'uji_kompetensi'
  | 'remedial'
  | 'pengayaan'
  | 'uts'
  | 'uas_ganjil'
  | 'uas_genap'
  | 'tka';

export type BankSoalQuestionType = 'PG' | 'Uraian';
export type BankSoalDifficulty = 'Mudah' | 'Sedang' | 'Sulit';
export type BankSoalOptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface BankSoalOption {
  key: BankSoalOptionKey;
  text: string;
}

export interface BankSoalQuestion {
  id: string;
  subjectName: string;
  type: BankSoalQuestionType;
  difficulty: BankSoalDifficulty;
  topic: string;
  tpCode?: string;
  semesterTag: 'Ganjil' | 'Genap' | 'Semua';
  questionText: string;
  options?: BankSoalOption[];
  correctAnswer?: BankSoalOptionKey;
  explanation?: string;
  rubric?: string;
  modelAnswer?: string;
  isAiGenerated?: boolean;
}

/** Bentuk soal tanpa kunci jawaban — aman dikirim ke browser siswa saat asesmen aktif */
export interface BankSoalStudentQuestion {
  id: string;
  subjectName: string;
  type: BankSoalQuestionType;
  difficulty: BankSoalDifficulty;
  topic: string;
  tpCode?: string;
  questionText: string;
  options?: BankSoalOption[];
}

export interface SubjectSeedEntry {
  fase: string;
  topics: string[];
  pg: Array<{
    q: string;
    o: [string, string, string, string, string];
    a: BankSoalOptionKey;
    e: string;
    d: BankSoalDifficulty;
    t: string;
    s?: 'Ganjil' | 'Genap' | 'Semua';
  }>;
  uraian: Array<{
    q: string;
    m: string;
    r: string;
    d: BankSoalDifficulty;
    t: string;
    s?: 'Ganjil' | 'Genap' | 'Semua';
  }>;
}

export interface BankSoalPublishedPacket {
  id: string;
  title: string;
  subjectName: string;
  presetId: BankSoalPresetId;
  presetLabel: string;
  gradeLevel: 'X' | 'XI' | 'XII' | 'Semua';
  targetClass: string; // ringkasan tampilan ('Semua Kelas' | 'X1, X2' | '5 Kelas (...)')
  targetClasses?: string[]; // daftar checklist kelas sasaran
  semester: 'Ganjil' | 'Genap';
  academicYear: string;
  durationMinutes: number;
  kktp: number;
  instructions: string;
  showExplanationAfterSubmit: boolean;
  publishedByName: string;
  publishedByEmail?: string;
  publishedAt: string;
  questions: BankSoalQuestion[];
}

export interface BankSoalPublicPacket {
  id: string;
  title: string;
  subjectName: string;
  presetId: BankSoalPresetId;
  presetLabel: string;
  gradeLevel: 'X' | 'XI' | 'XII' | 'Semua';
  targetClass: string;
  targetClasses?: string[];
  semester: 'Ganjil' | 'Genap';
  academicYear: string;
  durationMinutes: number;
  kktp: number;
  instructions: string;
  showExplanationAfterSubmit: boolean;
  publishedByName: string;
  publishedAt: string;
  questionCount: number;
  pgCount: number;
  uraianCount: number;
  requiresToken?: boolean;
  questions: BankSoalStudentQuestion[];
}

export interface BankSoalSubmissionItemResult {
  questionId: string;
  type: BankSoalQuestionType;
  selectedAnswer?: string;
  isCorrect?: boolean;
  correctAnswer?: string;
  explanation?: string;
  modelAnswer?: string;
}

export interface BankSoalSubmissionRecord {
  id: string;
  packetId: string;
  packetTitle: string;
  subjectName: string;
  presetId?: BankSoalPresetId;
  presetLabel: string;
  semester?: 'Ganjil' | 'Genap';
  publishedByName?: string;
  studentName: string;
  className: string;
  nisn?: string;
  examNumber?: string;
  pgTotal: number;
  pgCorrect: number;
  uraianTotal: number;
  score: number;
  kktp: number;
  status: 'Tuntas (Pengayaan)' | 'Perlu Remedial';
  pgAnswers: Record<string, string>;
  uraianAnswers: Record<string, string>;
  submittedAt: string;
  durationUsedSeconds?: number;
  feedback?: BankSoalSubmissionItemResult[];
}
