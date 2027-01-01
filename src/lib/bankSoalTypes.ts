export type BankSoalPresetId =
  | 'kuis'
  | 'uji_kompetensi'
  | 'remedial'
  | 'pengayaan'
  | 'uts'
  | 'uas_ganjil'
  | 'uas_genap'
  | 'tka';

export type BankSoalPacketStatus = 'draft' | 'published';
export type BankSoalQuestionType = 'PG' | 'Uraian';
export type BankSoalQuestionFormat = 'PG' | 'PG_KOMPLEKS' | 'PG_KATEGORI' | 'Uraian';
export type BankSoalDifficulty = 'Mudah' | 'Sedang' | 'Sulit';
export type BankSoalOptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface BankSoalOption {
  key: BankSoalOptionKey;
  text: string;
}

export interface BankSoalStatement {
  id: string;
  text: string;
  /** Hanya tersimpan di server & tampilan Guru — dibuang saat dikirim ke Murid */
  isTrue?: boolean;
}

export interface BankSoalQuestion {
  id: string;
  subjectName: string;
  type: BankSoalQuestionType;
  /** Format rinci sesuai kerangka TKA Pusmendik Kemendikdasmen */
  questionFormat?: BankSoalQuestionFormat;
  difficulty: BankSoalDifficulty;
  topic: string;
  tpCode?: string;
  semesterTag: 'Ganjil' | 'Genap' | 'Semua';
  /** Penanda sumber butir soal */
  sourceScope?: 'buku' | 'nasional' | 'tka';
  /** Level kognitif TKA */
  cognitiveLevel?: 'Pemahaman' | 'Aplikasi' | 'Penalaran';
  questionText: string;
  options?: BankSoalOption[];
  correctAnswer?: BankSoalOptionKey;
  /** Untuk Pilihan Ganda Kompleks (MCMA / >1 jawaban benar) */
  correctAnswers?: BankSoalOptionKey[];
  /** Untuk Pilihan Ganda Kategori (Benar/Salah atau Sesuai/Tidak Sesuai) */
  statements?: BankSoalStatement[];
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
  questionFormat?: BankSoalQuestionFormat;
  difficulty: BankSoalDifficulty;
  topic: string;
  tpCode?: string;
  sourceScope?: 'buku' | 'nasional' | 'tka';
  cognitiveLevel?: 'Pemahaman' | 'Aplikasi' | 'Penalaran';
  questionText: string;
  options?: BankSoalOption[];
  statements?: Array<{ id: string; text: string }>;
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
  status?: BankSoalPacketStatus;
  gradeLevel: 'X' | 'XI' | 'XII' | 'Semua';
  targetClass: string; // ringkasan tampilan ('Semua Kelas' | 'X1, X2' | '5 Kelas (...)')
  targetClasses?: string[]; // daftar checklist kelas sasaran
  semester: 'Ganjil' | 'Genap';
  academicYear: string;
  /** Wajib terhubung ke 1 Buku Bacaan Siswa (bahan_bacaan) */
  bookId: string;
  bookTitle: string;
  bookChapterLabel: string;
  bookGradeLevel?: string;
  bookSemester?: string;
  durationMinutes: number;
  kktp: number;
  instructions: string;
  showExplanationAfterSubmit: boolean;
  requiresToken?: boolean;
  publishedByName: string;
  publishedByEmail?: string;
  publishedAt: string;
  updatedAt?: string;
  questions: BankSoalQuestion[];
}

export interface BankSoalPublicPacket {
  id: string;
  title: string;
  subjectName: string;
  presetId: BankSoalPresetId;
  presetLabel: string;
  status?: BankSoalPacketStatus;
  gradeLevel: 'X' | 'XI' | 'XII' | 'Semua';
  targetClass: string;
  targetClasses?: string[];
  semester: 'Ganjil' | 'Genap';
  academicYear: string;
  bookId?: string;
  bookTitle?: string;
  bookChapterLabel?: string;
  bookGradeLevel?: string;
  bookSemester?: string;
  durationMinutes: number;
  kktp: number;
  instructions: string;
  showExplanationAfterSubmit: boolean;
  publishedByName: string;
  publishedAt: string;
  updatedAt?: string;
  questionCount: number;
  pgCount: number;
  uraianCount: number;
  requiresToken?: boolean;
  questions: BankSoalStudentQuestion[];
}

export interface BankSoalAttemptRecord {
  id: string;
  packetId: string;
  studentKey: string;
  studentName: string;
  className: string;
  nisn?: string;
  examNumber?: string;
  remainingSeconds: number;
  totalSeconds: number;
  status: 'in_progress' | 'paused' | 'submitted' | 'unlocked';
  pgAnswers: Record<string, string>;
  uraianAnswers: Record<string, string>;
  complexAnswers: Record<string, string[]>;
  kategoriAnswers: Record<string, Record<string, boolean>>;
  flaggedIds: Record<string, boolean>;
  pausedAt?: string;
  lastSavedAt: string;
}

export interface BankSoalDeliveryStatus {
  sentToTeacher: boolean;
  savedTeacherDevice: boolean;
  sentToCommittee: boolean;
  savedCommitteeDevice: boolean;
  savedKetuaDrive: boolean;
  driveFileUrl?: string;
  driveSyncedAt?: string;
}

export interface BankSoalSubmissionItemResult {
  questionId: string;
  type: BankSoalQuestionType;
  questionFormat?: BankSoalQuestionFormat;
  selectedAnswer?: string;
  selectedAnswers?: string[];
  selectedKategori?: Record<string, boolean>;
  isCorrect?: boolean;
  correctAnswer?: string;
  correctAnswers?: string[];
  correctStatements?: Array<{ id: string; text: string; isTrue: boolean }>;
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
  academicYear?: string;
  bookId?: string;
  bookTitle?: string;
  publishedByName?: string;
  publishedByEmail?: string;
  studentKey?: string;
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
  isLocked?: boolean;
  unlockedAt?: string;
  unlockedByName?: string;
  deliveryStatus?: BankSoalDeliveryStatus;
  pgAnswers: Record<string, string>;
  uraianAnswers: Record<string, string>;
  complexAnswers?: Record<string, string[]>;
  kategoriAnswers?: Record<string, Record<string, boolean>>;
  submittedAt: string;
  durationUsedSeconds?: number;
  feedback?: BankSoalSubmissionItemResult[];
}
