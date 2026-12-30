export type BahanAjarVisualKey = 'wirausaha' | '6m' | 'produksi_k3' | 'hpp' | 'pemasaran';
export type PkwuBookField =
  | 'Kerajinan'
  | 'Rekayasa'
  | 'Budidaya'
  | 'Pengolahan'
  | 'Seni Rupa'
  | 'Seni Musik'
  | 'Seni Tari'
  | 'Seni Teater'
  | 'Bab 1'
  | 'Bab 2'
  | 'Bab 3'
  | 'Bab 4'
  | 'Tema 1'
  | 'Tema 2'
  | 'Tema 3';
export type PkwuCoverKey =
  | 'kerajinan'
  | 'rekayasa'
  | 'budidaya'
  | 'pengolahan'
  | 'kerajinan_genap'
  | 'rekayasa_genap'
  | 'budidaya_genap'
  | 'pengolahan_genap'
  | 'kerajinan_xi_ganjil'
  | 'rekayasa_xi_ganjil'
  | 'budidaya_xi_ganjil'
  | 'pengolahan_xi_ganjil'
  | 'kerajinan_xi_genap'
  | 'rekayasa_xi_genap'
  | 'budidaya_xi_genap'
  | 'pengolahan_xi_genap'
  | 'kerajinan_xii_ganjil'
  | 'rekayasa_xii_ganjil'
  | 'budidaya_xii_ganjil'
  | 'pengolahan_xii_ganjil'
  | 'kerajinan_xii_genap'
  | 'rekayasa_xii_genap'
  | 'budidaya_xii_genap'
  | 'pengolahan_xii_genap'
  | 'seni_rupa_xii_ganjil'
  | 'seni_musik_xii_ganjil'
  | 'seni_tari_xii_ganjil'
  | 'seni_teater_xii_ganjil'
  | 'seni_rupa_xii_genap'
  | 'seni_musik_xii_genap'
  | 'seni_tari_xii_genap'
  | 'seni_teater_xii_genap'
  | 'ekonomi_x_ganjil_bab1'
  | 'ekonomi_x_ganjil_bab2'
  | 'ekonomi_x_ganjil_bab3'
  | 'ekonomi_x_ganjil_bab4'
  | 'ekonomi_x_genap_tema1'
  | 'ekonomi_x_genap_tema2'
  | 'ekonomi_x_genap_tema3';

export interface BahanAjarSection {
  heading: string;
  body: string;
  visualKey?: BahanAjarVisualKey;
  highlights?: string[];
  imageCaption?: string;
}

export interface BahanAjarKeyConcept {
  term: string;
  definition: string;
}

export interface BahanAjarSixMItem {
  key: 'Man' | 'Money' | 'Material' | 'Machine' | 'Method' | 'Market';
  label: string;
  detail: string;
}

export interface BahanAjarProductionStep {
  step: number;
  title: string;
  detail: string;
  k3Note: string;
}

export interface BahanAjarHppData {
  unitLabel: string;
  batchSize: number;
  fixedCost: number;
  variableCostPerUnit: number;
  marginPerUnit: number;
  breakdown: Array<{
    item: string;
    amount: number;
    category: 'Tetap' | 'Variabel';
  }>;
}

export interface BahanAjarMarketingData {
  channels: string[];
  evaluation: Array<{
    aspect: 'Pasar' | 'Teknis' | 'Keuangan';
    indicator: string;
    target: string;
  }>;
}

export interface BahanAjarSwotData {
  strength: string[];
  weakness: string[];
  opportunity: string[];
  threat: string[];
}

export interface BahanAjarPackagingLevels {
  primer: string;
  sekunder: string;
  tersier: string;
  labelInfo: string;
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
  bookField?: PkwuBookField;
  bookGrade?: 'X' | 'XI' | 'XII';
  bookTheme?: string;
  bookSubtitle?: string;
  coverKey?: PkwuCoverKey;
  coverImage?: string;
  sixMData?: BahanAjarSixMItem[];
  productionSteps?: BahanAjarProductionStep[];
  packagingLevels?: BahanAjarPackagingLevels;
  hppData?: BahanAjarHppData;
  marketingData?: BahanAjarMarketingData;
  swotData?: BahanAjarSwotData;
  reportChecklist?: string[];
  artCards?: Array<{
    badge: string;
    title: string;
    detail: string;
  }>;
  econDiagram?:
    | 'circular_flow'
    | 'equilibrium'
    | 'payment_flow'
    | 'financial_pillars'
    | 'financial_ecosystem';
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
