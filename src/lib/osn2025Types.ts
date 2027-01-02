import type { BankSoalQuestion, BankSoalStudentQuestion } from './bankSoalTypes';

export type OsnStageId = 'OSNK' | 'OSNP' | 'SEMIFINAL' | 'NASIONAL';
export type OsnVolume = 'Jilid 1' | 'Jilid 2';
export type OsnPacketStatus = 'draft' | 'published';

export const OSN_SEED_VERSION = '2025-jilid-1-2-v1';
export const OSN_PDF_JILID_1 = '/assets/aistudio/BANK_SOAL_OSN_SMA_1_compressed_a4655d76.pdf';
export const OSN_PDF_JILID_2 = '/assets/aistudio/BANK_SOAL_OSN_SMA_2_compressed_1ef791ce.pdf';

export interface OsnStageMeta {
  id: OsnStageId;
  label: string;
  shortLabel: string;
  volume: OsnVolume;
  pdfUrl: string;
  description: string;
  defaultDurationMinutes: number;
  defaultKktp: number;
}

export const OSN_STAGES: OsnStageMeta[] = [
  {
    id: 'OSNK',
    label: 'OSN-K (Kabupaten/Kota)',
    shortLabel: 'OSNK',
    volume: 'Jilid 1',
    pdfUrl: OSN_PDF_JILID_1,
    description: 'Paket seleksi tingkat Kabupaten/Kota 2025 dari Bank Soal OSN SMA Jilid 1.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    id: 'OSNP',
    label: 'OSN-P (Provinsi)',
    shortLabel: 'OSNP',
    volume: 'Jilid 1',
    pdfUrl: OSN_PDF_JILID_1,
    description: 'Paket seleksi tingkat Provinsi 2025 dari Bank Soal OSN SMA Jilid 1.',
    defaultDurationMinutes: 120,
    defaultKktp: 75,
  },
  {
    id: 'SEMIFINAL',
    label: 'Semifinal OSN',
    shortLabel: 'SEMIFINAL',
    volume: 'Jilid 1',
    pdfUrl: OSN_PDF_JILID_1,
    description: 'Paket tahap Semifinal OSN 2025 dari Bank Soal OSN SMA Jilid 1.',
    defaultDurationMinutes: 120,
    defaultKktp: 75,
  },
  {
    id: 'NASIONAL',
    label: 'OSN Tingkat Nasional (Final)',
    shortLabel: 'NASIONAL',
    volume: 'Jilid 2',
    pdfUrl: OSN_PDF_JILID_2,
    description: 'Paket Final / Tingkat Nasional OSN 2025 dari Bank Soal OSN SMA Jilid 2.',
    defaultDurationMinutes: 180,
    defaultKktp: 75,
  },
];

export function getOsnStageMeta(stage: string): OsnStageMeta {
  return OSN_STAGES.find((s) => s.id === stage) || OSN_STAGES[0];
}

export interface OsnBankPacket {
  id: string;
  branchName: string;
  stage: OsnStageId;
  volume: OsnVolume;
  title: string;
  academicYear: string;
  durationMinutes: number;
  kktp: number;
  instructions: string;
  status: OsnPacketStatus;
  showExplanationAfterSubmit: boolean;
  pdfUrl: string;
  pdfPage: number;
  sourceLabel: string;
  keyVerificationNote?: string;
  seedVersion?: string;
  publishedByName?: string;
  publishedByEmail?: string;
  publishedAt?: string;
  updatedAt?: string;
  questions: BankSoalQuestion[];
}

export interface OsnPublicPacket {
  id: string;
  branchName: string;
  stage: OsnStageId;
  volume: OsnVolume;
  title: string;
  academicYear: string;
  durationMinutes: number;
  kktp: number;
  instructions: string;
  status: OsnPacketStatus;
  showExplanationAfterSubmit: boolean;
  pdfUrl: string;
  pdfPage: number;
  sourceLabel: string;
  keyVerificationNote?: string;
  publishedByName: string;
  publishedAt: string;
  updatedAt?: string;
  questionCount: number;
  pgCount: number;
  uraianCount: number;
  questions: BankSoalStudentQuestion[];
}

export function buildOsnPacketIdForStage(branchName: string, stage: OsnStageId): string {
  const branchSlug = branchName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `osn-2025-${stage.toLowerCase()}-${branchSlug}`;
}
