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
  | 'Bab 5'
  | 'Bab 6'
  | 'Bab 7'
  | 'Bab 8'
  | 'Bab 9'
  | 'Bab 10'
  | 'Tema 1'
  | 'Tema 2'
  | 'Tema 3'
  | 'Topik 1'
  | 'Topik 2'
  | 'Topik 3'
  | 'Topik 4'
  | 'Topik 5';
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
  | 'seni_rupa_x_ganjil'
  | 'seni_musik_x_ganjil'
  | 'seni_tari_x_ganjil'
  | 'seni_teater_x_ganjil'
  | 'seni_rupa_x_genap'
  | 'seni_musik_x_genap'
  | 'seni_tari_x_genap'
  | 'seni_teater_x_genap'
  | 'seni_rupa_xi_ganjil'
  | 'seni_musik_xi_ganjil'
  | 'seni_tari_xi_ganjil'
  | 'seni_teater_xi_ganjil'
  | 'seni_rupa_xi_genap'
  | 'seni_musik_xi_genap'
  | 'seni_tari_xi_genap'
  | 'seni_teater_xi_genap'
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
  | 'ekonomi_x_genap_tema3'
  | 'ekonomi_xi_ganjil_topik1'
  | 'ekonomi_xi_ganjil_topik2'
  | 'ekonomi_xi_ganjil_topik3'
  | 'ekonomi_xi_ganjil_topik4'
  | 'ekonomi_xi_ganjil_topik5'
  | 'ekonomi_xi_genap_topik1'
  | 'ekonomi_xi_genap_topik2'
  | 'ekonomi_xi_genap_topik3'
  | 'ekonomi_xii_ganjil_bab1'
  | 'ekonomi_xii_ganjil_bab2'
  | 'ekonomi_xii_genap_topik1'
  | 'ekonomi_xii_genap_topik2'
  | 'ekonomi_xii_genap_topik3'
  | 'bindo_x_ganjil_bab1'
  | 'bindo_x_ganjil_bab2'
  | 'bindo_x_ganjil_bab3'
  | 'bindo_x_genap_bab4'
  | 'bindo_x_genap_bab5'
  | 'bindo_x_genap_bab6'
  | 'bindo_x_genap_bab7'
  | 'bindo_xi_ganjil_bab1'
  | 'bindo_xi_ganjil_bab2'
  | 'bindo_xi_ganjil_bab3'
  | 'bindo_xi_genap_bab4'
  | 'bindo_xi_genap_bab5'
  | 'bindo_xi_genap_bab6'
  | 'bindo_xii_ganjil_bab1'
  | 'bindo_xii_ganjil_bab2'
  | 'bindo_xii_ganjil_bab3'
  | 'bindo_xii_ganjil_rev1'
  | 'bindo_xii_ganjil_rev2'
  | 'bindo_xii_genap_bab4'
  | 'bindo_xii_genap_bab5'
  | 'bindo_xii_genap_bab6'
  | 'pai_x_ganjil_bab1'
  | 'pai_x_ganjil_bab2'
  | 'pai_x_ganjil_bab3'
  | 'pai_x_ganjil_bab4'
  | 'pai_x_ganjil_bab5'
  | 'pai_x_genap_bab6'
  | 'pai_x_genap_bab7'
  | 'pai_x_genap_bab8'
  | 'pai_x_genap_bab9'
  | 'pai_x_genap_bab10'
  | 'pai_xi_ganjil_bab1'
  | 'pai_xi_ganjil_bab2'
  | 'pai_xi_ganjil_bab3'
  | 'pai_xi_ganjil_bab4'
  | 'pai_xi_ganjil_bab5'
  | 'pai_xi_genap_bab6'
  | 'pai_xi_genap_bab7'
  | 'pai_xi_genap_bab8'
  | 'pai_xi_genap_bab9'
  | 'pai_xi_genap_bab10'
  | 'pai_xii_ganjil_bab1'
  | 'pai_xii_ganjil_bab2'
  | 'pai_xii_ganjil_bab3'
  | 'pai_xii_ganjil_bab4'
  | 'pai_xii_ganjil_bab5'
  | 'pai_xii_genap_bab6'
  | 'pai_xii_genap_bab7'
  | 'pai_xii_genap_bab8'
  | 'pai_xii_genap_bab9'
  | 'pai_xii_genap_bab10'
  | 'pkn_x_ganjil_bab1'
  | 'pkn_x_ganjil_bab2'
  | 'pkn_x_ganjil_bab3'
  | 'pkn_x_ganjil_bab4'
  | 'pkn_x_genap_bab1'
  | 'pkn_x_genap_bab2'
  | 'pkn_x_genap_bab3'
  | 'pkn_xi_ganjil_bab1'
  | 'pkn_xi_ganjil_bab2'
  | 'pkn_xi_genap_bab1'
  | 'pkn_xi_genap_bab2'
  | 'pkn_xi_genap_bab3'
  | 'pkn_xii_ganjil_bab1'
  | 'pkn_xii_ganjil_bab2'
  | 'pkn_xii_ganjil_bab3'
  | 'pkn_xii_ganjil_bab4'
  | 'pkn_xii_genap_bab1'
  | 'pkn_xii_genap_bab2'
  | 'fisika_x_ganjil_bab1'
  | 'fisika_x_ganjil_bab2'
  | 'fisika_x_ganjil_bab3'
  | 'fisika_x_ganjil_bab4'
  | 'fisika_x_genap_bab5'
  | 'fisika_x_genap_bab6'
  | 'fisika_x_genap_bab7'
  | 'fisika_x_genap_bab8'
  | 'fisika_xi_ganjil_bab1'
  | 'fisika_xi_ganjil_bab2'
  | 'fisika_xi_ganjil_bab3'
  | 'fisika_xi_ganjil_bab4'
  | 'fisika_xi_genap_bab5'
  | 'fisika_xi_genap_bab6'
  | 'fisika_xi_genap_bab7'
  | 'fisika_xii_ganjil_bab1'
  | 'fisika_xii_ganjil_bab2'
  | 'fisika_xii_ganjil_bab3'
  | 'fisika_xii_ganjil_bab4'
  | 'fisika_xii_ganjil_bab5'
  | 'fisika_xii_genap_bab6'
  | 'fisika_xii_genap_bab7'
  | 'fisika_xii_genap_bab8'
  | 'fisika_xii_genap_bab9'
  | 'biologi_x_ganjil_bab1'
  | 'biologi_x_ganjil_bab2'
  | 'biologi_x_ganjil_bab3'
  | 'biologi_x_ganjil_bab4'
  | 'biologi_x_ganjil_bab5'
  | 'biologi_x_genap_bab6'
  | 'biologi_x_genap_bab7'
  | 'biologi_x_genap_bab8'
  | 'biologi_x_genap_bab9'
  | 'biologi_xi_ganjil_bab1'
  | 'biologi_xi_ganjil_bab2'
  | 'biologi_xi_ganjil_bab3'
  | 'biologi_xi_ganjil_bab4'
  | 'biologi_xi_genap_bab5'
  | 'biologi_xi_genap_bab6'
  | 'biologi_xi_genap_bab7'
  | 'biologi_xi_genap_bab8'
  | 'biologi_xii_ganjil_bab1'
  | 'biologi_xii_ganjil_bab2'
  | 'biologi_xii_genap_bab3'
  | 'biologi_xii_genap_bab4';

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

export type BahanAjarIllustrationPalette =
  | 'emerald'
  | 'teal'
  | 'blue'
  | 'indigo'
  | 'purple'
  | 'rose'
  | 'amber'
  | 'orange'
  | 'cyan'
  | 'slate';

export type BahanAjarIllustrationMotif =
  | 'bio_growth'
  | 'bio_heredity'
  | 'sosiologi_network'
  | 'sosiologi_scale'
  | 'sosiologi_digital'
  | 'geografi_globe'
  | 'geografi_layers'
  | 'geografi_map'
  | 'geografi_hazard'
  | 'math_algebra'
  | 'math_geometry'
  | 'math_stats'
  | 'math_calculus'
  | 'sejarah_timeline'
  | 'sejarah_nusantara'
  | 'sejarah_world'
  | 'english_book'
  | 'english_media'
  | 'pjok_ball'
  | 'pjok_track'
  | 'pjok_health'
  | 'antikorupsi_integrity'
  | 'bk_compass'
  | 'bk_mind'
  | 'info_code'
  | 'info_network'
  | 'ai_neural'
  | 'ai_data'
  | 'lampung_tapis'
  | 'lampung_aksara'
  | 'phys_wave'
  | 'phys_energy'
  | 'phys_modern'
  | 'chem_green'
  | 'chem_atom'
  | 'chem_bond'
  | 'chem_reaction'
  | 'chem_organic';

export interface BahanAjarIllustration {
  palette: BahanAjarIllustrationPalette;
  motif: BahanAjarIllustrationMotif;
  eyebrow: string;
  headline: string;
  chips: [string, string, string];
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
  illustration?: BahanAjarIllustration;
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
    | 'financial_ecosystem'
    | 'business_entities'
    | 'lorenz_gini'
    | 'growth_development'
    | 'labor_unemployment'
    | 'inflation_ihk'
    | 'monetary_fiscal'
    | 'international_trade'
    | 'growth_theories_rostow'
    | 'trade_policy_bop'
    | 'trading_accounting_cycle'
    | 'apbn_apbd_fiscal'
    | 'intl_coop_fx';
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
  updatedAt?: string;
  fileName?: string;
  fileMime?: string;
  fileSize?: number;
  fileStorageProvider?: 'supabase' | 'disk';
  fileStorageKey?: string;
  hasDirectFile?: boolean;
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
