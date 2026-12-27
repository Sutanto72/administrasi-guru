export type TugasKelompokCategory = 'proyek_praktik' | 'presentasi';

export interface TugasKelompokRole {
  role: string;
  responsibility: string;
}

export interface TugasKelompokRubricItem {
  criterion: string;
  weight: number;
  indicator: string;
}

export interface TugasKelompokTask {
  id: string;
  subjectName: string;
  category: TugasKelompokCategory;
  categoryLabel: 'Tugas Proyek / Praktik' | 'Tugas Presentasi';
  title: string;
  semester: 'Ganjil' | 'Genap';
  fase: string;
  durationLabel: string;
  groupSizeLabel: string;
  objective: string;
  toolsAndMaterials: string[];
  steps: string[];
  roles: TugasKelompokRole[];
  deliverable: string;
  rubric: TugasKelompokRubricItem[];
  sourceLabel?: string;
  isAiGenerated?: boolean;
}

export interface TugasKelompokSeedSpec {
  fase: string;
  proyek: {
    title: string;
    objective: string;
    tools: string[];
    steps: string[];
    deliverable: string;
    focusCriterion: string;
  };
  presentasi: {
    title: string;
    objective: string;
    tools: string[];
    steps: string[];
    deliverable: string;
    focusCriterion: string;
  };
}

export interface TugasKelompokPublishedItem extends TugasKelompokTask {
  gradeLevel: 'X' | 'XI' | 'XII' | 'Semua';
  targetClass: string;
  dueDate?: string;
  academicYear: string;
  publishedByName: string;
  publishedByEmail?: string;
  publishedAt: string;
}

export interface TugasKelompokSubmissionRecord {
  id: string;
  taskId: string;
  taskTitle: string;
  category: TugasKelompokCategory;
  categoryLabel: string;
  subjectName: string;
  groupName: string;
  leaderName: string;
  className: string;
  membersText: string;
  summaryText: string;
  artifactUrl?: string;
  submittedAt: string;
}
