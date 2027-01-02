import { OSN_BRANCHES } from './constants';
import type { BankSoalQuestion } from './bankSoalTypes';
import { OSN_2025_DATA_A } from './osn2025DataA';
import { OSN_2025_DATA_B } from './osn2025DataB';
import { OSN_2025_DATA_C } from './osn2025DataC';
import {
  OSN_PDF_JILID_1,
  OSN_PDF_JILID_2,
  OSN_SEED_VERSION,
  OSN_STAGES,
  buildOsnPacketIdForStage,
  getOsnStageMeta,
  type OsnBankPacket,
  type OsnPacketStatus,
  type OsnPublicPacket,
  type OsnStageId,
  type OsnStageMeta,
  type OsnVolume,
} from './osn2025Types';

export {
  OSN_PDF_JILID_1,
  OSN_PDF_JILID_2,
  OSN_SEED_VERSION,
  OSN_STAGES,
  buildOsnPacketIdForStage,
  getOsnStageMeta,
  type OsnBankPacket,
  type OsnPacketStatus,
  type OsnPublicPacket,
  type OsnStageId,
  type OsnStageMeta,
  type OsnVolume,
};

export interface OsnBranchMeta {
  branch: string;
  shortLabel: string;
  description: string;
  defaultDurationMinutes: number;
  defaultKktp: number;
}

export const OSN_BRANCH_META: OsnBranchMeta[] = [
  {
    branch: 'Matematika',
    shortLabel: 'Matematika',
    description: 'Aljabar, Teori Bilangan, Kombinatorika, dan Geometri Olimpiade.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Fisika',
    shortLabel: 'Fisika',
    description: 'Mekanika, Termodinamika, Listrik-Magnet, Gelombang, dan Optik.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Kimia',
    shortLabel: 'Kimia',
    description: 'Stoikiometri, Termokimia, Kesetimbangan, Elektrokimia, dan Organik.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Biologi',
    shortLabel: 'Biologi',
    description: 'Biologi Sel, Genetika, Fisiologi, Ekologi, dan Evolusi.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Informatika/Komputer',
    shortLabel: 'Informatika',
    description: 'Logika Matematika, Algoritma, Struktur Data, dan Pemrograman Kompetitif.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Astronomi',
    shortLabel: 'Astronomi',
    description: 'Mekanika Benda Langit, Astrofisika, Bola Langit, dan Kosmologi.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Ekonomi',
    shortLabel: 'Ekonomi',
    description: 'Mikroekonomi, Makroekonomi, Kebijakan Moneter, dan Akuntansi Dasar.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Kebumian',
    shortLabel: 'Kebumian',
    description: 'Geologi, Meteorologi, Oseanografi, dan Astronomi Dasar.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Geografi',
    shortLabel: 'Geografi',
    description: 'Kartografi, Klimatologi, Geomorfologi, Kependudukan, dan Kewilayahan.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
];

export function getOsnBranchMeta(branch: string): OsnBranchMeta {
  return (
    OSN_BRANCH_META.find((m) => m.branch === branch) || {
      branch,
      shortLabel: branch,
      description: `Paket pembinaan dan seleksi Olimpiade Sains Nasional cabang ${branch}.`,
      defaultDurationMinutes: 90,
      defaultKktp: 75,
    }
  );
}

function cloneQuestion(q: BankSoalQuestion): BankSoalQuestion {
  return {
    ...q,
    options: q.options ? q.options.map((o) => ({ ...o })) : undefined,
  };
}

function clonePacket(pkt: OsnBankPacket): OsnBankPacket {
  return {
    ...pkt,
    questions: pkt.questions.map(cloneQuestion),
  };
}

const ALL_OSN_2025_PACKETS: OsnBankPacket[] = [
  ...OSN_2025_DATA_A,
  ...OSN_2025_DATA_B,
  ...OSN_2025_DATA_C,
];

export function buildDefaultOsn2025Packets(): OsnBankPacket[] {
  return ALL_OSN_2025_PACKETS.map(clonePacket);
}

export function buildDefaultOsnQuestions(
  branchName: string,
  stage: OsnStageId = 'OSNK',
): BankSoalQuestion[] {
  const exact = ALL_OSN_2025_PACKETS.find(
    (p) => p.branchName === branchName && p.stage === stage,
  );
  if (exact && exact.questions.length > 0) {
    return exact.questions.map(cloneQuestion);
  }
  const fallbackBranch = ALL_OSN_2025_PACKETS.find((p) => p.branchName === branchName);
  if (fallbackBranch && fallbackBranch.questions.length > 0) {
    return fallbackBranch.questions.map(cloneQuestion);
  }
  return [];
}

export function getOsnSummaryStats() {
  const branchCount = OSN_BRANCHES.length;
  const stageCount = OSN_STAGES.length;
  const packetCount = ALL_OSN_2025_PACKETS.length;
  let totalQuestions = 0;
  let totalPg = 0;
  let totalUraian = 0;
  for (const pkt of ALL_OSN_2025_PACKETS) {
    totalQuestions += pkt.questions.length;
    totalPg += pkt.questions.filter((q) => q.type === 'PG').length;
    totalUraian += pkt.questions.filter((q) => q.type === 'Uraian').length;
  }
  return { branchCount, stageCount, packetCount, totalQuestions, totalPg, totalUraian };
}
