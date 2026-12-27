/**
 * Daftar resmi Nama Guru/Pegawai dan NIP SMAN 2 Buay Bahuga
 * Sumber: file Nama_guru_dan_NIP_28ba9b50.pdf (44 entri resmi).
 * Digunakan sebagai pasangan tunggal (Nama + NIP tidak terpisah) saat
 * aktivasi akun, login, Ruang Pengawas, Kartu Ujian, dan Pembagian Tugas.
 */
export interface OfficialGuruEntry {
  no: number;
  name: string;
  nip: string;
}

export const OFFICIAL_GURU_NIP_LIST: OfficialGuruEntry[] = [
  { no: 1, name: 'ABU YASID M.Pd.I', nip: '19760907 200902 1 004' },
  { no: 2, name: 'AGUS MARYANA S.Pd.', nip: '19870813 202421 1 008' },
  { no: 3, name: 'ANDIKASARI S.Pd', nip: '19950422 202521 2 026' },
  { no: 4, name: 'ANGGUN RIJIANI S.Pd.', nip: '19911207 202421 2 013' },
  { no: 5, name: 'ANI SRIWATI S.E', nip: '19791117 201407 2 003' },
  { no: 6, name: 'ANITA WINATA S.Pd', nip: '19920518 202521 2 027' },
  { no: 7, name: 'APRIYANI S.Si., M.M.Pd', nip: '19720405 200501 2 005' },
  { no: 8, name: 'ARI PRAMONO S.Pd.I', nip: '19871130 202421 1 007' },
  { no: 9, name: 'DEDE SUNANDAR S.Pd.', nip: '19890625 202421 1 008' },
  { no: 10, name: 'DEDI SUTANTO S.E.', nip: '19821227 202421 1 008' },
  { no: 11, name: 'DESTRIA ANDIKA PUTRA, S.Pd.', nip: '19851228 202421 1 004' },
  { no: 12, name: 'DEWI WARLITA S.Kom', nip: '19850413 202421 2 011' },
  { no: 13, name: 'DEWI YULI NOVITASARI S.Pd.', nip: '19931118 202421 2 024' },
  { no: 14, name: 'DUWI RATNA IMA S.Pd', nip: '19951114 202521 2 021' },
  { no: 15, name: 'EKO FRANDOKO S.Pd', nip: '19820804 200801 1 009' },
  { no: 16, name: 'ELLY YUDAWATI S.Pd', nip: '19830628 201101 2 003' },
  { no: 17, name: 'EVA DWI KURNIAWATI S.Pd', nip: '19880727 201101 2 005' },
  { no: 18, name: 'FERRY ANTON S.T.', nip: '19741025 200902 1 001' },
  { no: 19, name: 'HARRY AGUS IRAWAN, S.I.Pust', nip: '19980814 202521 1 005' },
  { no: 20, name: 'IGNASIUS BUDI SANTOSO S.Pd.', nip: '19820915 201001 1 016' },
  { no: 21, name: 'INTAN PERTIWI S.Pd', nip: '19881231 201101 2 010' },
  { no: 22, name: 'INTAN PRIMASARI S.Pd', nip: '19880823 201101 2 007' },
  { no: 23, name: 'Lestari S.Pd.', nip: '19850312 202421 2 016' },
  { no: 24, name: 'MAMAD FADHOLI S.Pd.I', nip: '19800713 200902 1 006' },
  { no: 25, name: 'MARSONO S.Pd', nip: '19690923 200012 1 001' },
  { no: 26, name: 'MOHAMAD WAHID', nip: '19751228 202521 1 011' },
  { no: 27, name: 'MUDRIK KOMARIYAH S.Pd', nip: '19850220 200902 2 003' },
  { no: 28, name: 'MUFIDAH S.Pd', nip: '19850124 200904 2 001' },
  { no: 29, name: 'M. ZAMROJI S.Pd.', nip: '19861016 202421 1 009' },
  { no: 30, name: 'NURAINI S.Sos', nip: '19850619 200902 2 006' },
  { no: 31, name: 'OFAN NURIYAN S.Pd.', nip: '19930811 202421 1 008' },
  { no: 32, name: 'PONIRIN S.Pd', nip: '19810620 200902 1 002' },
  { no: 33, name: 'RINA SEPTIANI S.Pd', nip: '19990913 202521 2 004' },
  { no: 34, name: 'RUSMA NIRMALA S.E', nip: '19691208 202521 2 005' },
  { no: 35, name: 'SITI MASRUROH S.Pd', nip: '19841223 200904 2 002' },
  { no: 36, name: 'SRI UTAMI S.Pd', nip: '19691208 200701 2 012' },
  { no: 37, name: 'SRI WAHYUNI S.Pd.', nip: '19890807 202421 2 021' },
  { no: 38, name: 'SUPARTI S.Pd.M.M', nip: '19760703 200604 2 015' },
  { no: 39, name: 'TRIANA SAFRIANI S.Pd', nip: '19830911 200902 2 004' },
  { no: 40, name: 'TUMIJO S.Pd', nip: '19840810 200902 1 003' },
  { no: 41, name: 'WIDA AWANDA S.Pd.Si.', nip: '19900502 202421 1 015' },
  { no: 42, name: 'YAHYA S.Pd.I', nip: '19810510 201001 1 019' },
  { no: 43, name: 'YUNITA AFRIANI S.Pd', nip: '19870411 201001 2 011' },
  { no: 44, name: 'YUNITA DESTARI S.Pd.', nip: '19900607 202221 2 005' },
];

const SELECTED_LOGIN_GURU_KEY = 'sman2bb_selected_login_guru_v1';

/**
 * Normalisasi nama guru agar variasi spasi, tanda koma/titik, maupun variasi ejaan
 * seperti "Fery" vs "Ferry", "Andika Sari" vs "ANDIKASARI", "Destria Andika P" vs
 * "DESTRIA ANDIKA PUTRA" tetap cocok dengan akurat.
 */
function stripAcademicTitles(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/,/g, ' ')
    .replace(/\b(s\s*\.?\s*pd\s*\.?\s*si|s\s*\.?\s*pd\s*\.?\s*i|s\s*\.?\s*pd|s\s*\.?\s*e|s\s*\.?\s*t|s\s*\.?\s*sos|s\s*\.?\s*si|s\s*\.?\s*kom|s\s*\.?\s*i\s*\.?\s*pust|m\s*\.?\s*pd\s*\.?\s*i|m\s*\.?\s*m\s*\.?\s*pd|m\s*\.?\s*pd|m\s*\.?\s*m|putra)\b\.?/gi, ' ')
    .replace(/\b(p)\b/g, ' ')
    .replace(/[^a-z0-9]/g, '')
    .replace(/fery/g, 'ferry');
}

export function normalizeNipDigits(nip?: string | null): string {
  return String(nip || '').replace(/\D/g, '');
}

export function findOfficialGuruByNip(nip?: string | null): OfficialGuruEntry | undefined {
  const target = normalizeNipDigits(nip);
  if (target.length < 8) return undefined;
  return OFFICIAL_GURU_NIP_LIST.find((g) => normalizeNipDigits(g.nip) === target);
}

export function findOfficialGuruByName(name?: string | null): OfficialGuruEntry | undefined {
  const raw = String(name || '').trim();
  if (!raw || raw.length < 3) return undefined;
  const target = stripAcademicTitles(raw);
  if (!target) return undefined;

  const exact = OFFICIAL_GURU_NIP_LIST.find((g) => stripAcademicTitles(g.name) === target);
  if (exact) return exact;

  // Match prefix/full core (avoid confusing "Nuraini" with "Nuraini Purwanti")
  if (raw.toLowerCase().includes('purwanti')) return undefined;
  if (raw.toLowerCase().includes('indri yulianti')) return undefined;

  return OFFICIAL_GURU_NIP_LIST.find((g) => {
    const core = stripAcademicTitles(g.name);
    return core.length >= 6 && target.length >= 6 && core === target;
  });
}

export function resolveGuruNipPair(
  name?: string | null,
  fallbackNip?: string | null,
): { name: string; nip: string; official?: OfficialGuruEntry } {
  const byNip = findOfficialGuruByNip(fallbackNip);
  const byName = findOfficialGuruByName(name);
  const match = byName || byNip;
  if (match) {
    return {
      name: (name || '').trim() || match.name,
      nip: match.nip,
      official: match,
    };
  }
  return {
    name: (name || '').trim(),
    nip: (fallbackNip || '').trim() || '-',
  };
}

export function formatGuruNipOption(g: OfficialGuruEntry): string {
  return `${g.name} — NIP. ${g.nip}`;
}

export function savePreferredLoginGuru(entry: OfficialGuruEntry | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!entry) {
      window.localStorage.removeItem(SELECTED_LOGIN_GURU_KEY);
    } else {
      window.localStorage.setItem(SELECTED_LOGIN_GURU_KEY, JSON.stringify(entry));
    }
  } catch {
    // ignore storage quota errors
  }
}

export function loadPreferredLoginGuru(): OfficialGuruEntry | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SELECTED_LOGIN_GURU_KEY);
    return raw ? (JSON.parse(raw) as OfficialGuruEntry) : null;
  } catch {
    return null;
  }
}
