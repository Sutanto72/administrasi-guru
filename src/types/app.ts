export type ConnectionState = 'Terhubung' | 'Belum dikonfigurasi' | 'Gagal terhubung';

export interface SystemStatus {
  school: {
    name: string;
    appTitle: string;
    subtitle: string;
    district: string;
    regency: string;
    province: string;
    country: string;
    defaultAcademicYear: string;
    youtubeChannelUrl: string;
    youtubeChannelId: string;
  };
  supabase: {
    status: ConnectionState;
    urlConfigured: boolean;
    anonKeyConfigured: boolean;
    serviceRoleConfigured: boolean;
    message: string;
    requiredVars: string[];
    projectHost: string | null;
    checkedAt: string;
  };
  gemini: {
    configured: boolean;
    status: string;
    model: string;
  };
  youtube: {
    configured: boolean;
    status: 'Terhubung' | 'Belum Terhubung' | 'Gagal terhubung';
    channelUrl: string;
    channelId: string;
    verifiedChannelId?: string | null;
    verifiedChannelTitle?: string | null;
    channelMatched?: boolean;
    clientIdConfigured?: boolean;
    clientSecretConfigured?: boolean;
    refreshTokenConfigured?: boolean;
    channelIdConfigured?: boolean;
    message?: string;
    checkedAt?: string;
  };
  activationCodesConfigured: {
    tataUsaha: boolean;
    guru: boolean;
  };
  showSqlMigrations?: boolean;
}

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  nip?: string | null;
  mustChangePassword?: boolean;
  roles: string[];
  isPrimaryOwner?: boolean;
  storageMode?: 'supabase' | 'default';
}

export interface StudentRecord {
  id: string;
  full_name: string;
  nis: string;
  nisn: string;
  gender: 'L' | 'P';
  birth_place?: string | null;
  birth_date?: string | null;
  class_name: string;
  guardian_name?: string | null;
  guardian_phone?: string | null;
  address?: string | null;
  status: string;
  account_activated?: boolean;
}

export interface TeacherRecord {
  id: string;
  user_id?: string | null;
  full_name: string;
  nip?: string | null;
  nuptk?: string | null;
  employment_status: string;
  homeroom_class?: string | null;
  subject_names?: string[];
  assigned_classes: string[];
  extra_positions: string[];
  phone?: string | null;
  email?: string | null;
  is_active: boolean;
}

export interface ParentSummonsRecord {
  id: string;
  student_id: string;
  letter_number?: string | null;
  parent_name: string;
  reason: string;
  trigger_rule?: string | null;
  meeting_date?: string | null;
  meeting_time?: string | null;
  meeting_place?: string | null;
  signatory_name?: string | null;
  signatory_nip?: string | null;
  status: string;
  follow_up_notes?: string | null;
  students?: {
    full_name: string;
    nisn: string;
    class_name: string;
    guardian_phone?: string | null;
  } | null;
}

export interface TeachingModuleRecord {
  id: string;
  subject_name: string;
  grade_level: string;
  phase: string;
  semester_name: string;
  academic_year_label: string;
  doc_type: string;
  chapter: string;
  title: string;
  content_markdown: string;
  author_name?: string | null;
  author_nip?: string | null;
  is_ai_assisted: boolean;
  created_at: string;
}

export interface QuestionRecord {
  id: string;
  subject_name: string;
  grade_level: string;
  semester_name: string;
  chapter: string;
  question_type: 'PG' | 'Uraian';
  difficulty: string;
  assessment_type: string;
  question_text: string;
  options?: Array<{ key: string; text: string }>;
  is_ai_assisted: boolean;
  is_verified: boolean;
  question_answer_keys?: {
    correct_answer: string;
    explanation?: string | null;
  } | null;
}

export type PageRoute =
  | 'beranda'
  | 'login'
  | 'pengaturan-supabase'
  | 'tata-usaha'
  | 'ruang-guru'
  | 'ruang-murid'
  | 'seputar-informasi'
  | 'ai-studio'
  | 'arsip-hp'
  | 'bantuan';
