import { useMemo, useState } from 'react';
import { ExternalLink, Search, ShieldCheck, X } from 'lucide-react';

type StudyCategory =
  | 'Semua'
  | 'Portal Nasional'
  | 'Sekolah Kedinasan'
  | 'Kesehatan & Energi'
  | 'PTN Lampung & Sumatera'
  | 'PTN Nasional';

interface StudyLink {
  title: string;
  category: Exclude<StudyCategory, 'Semua'>;
  url: string;
  description: string;
  keywords: string;
  highlight?: boolean;
}

const STUDY_LINKS: StudyLink[] = [
  // Portal Nasional (3)
  {
    title: 'SSCASN BKN (Seleksi Nasional)',
    category: 'Portal Nasional',
    url: 'https://sscasn.bkn.go.id/',
    description: 'Portal resmi pendaftaran terpusat seleksi nasional Badan Kepegawaian Negara.',
    keywords: 'sscasn bkn nasional kedinasan cpns daftar',
    highlight: true,
  },
  {
    title: 'DIKDIN BKN (Sekolah Kedinasan)',
    category: 'Portal Nasional',
    url: 'https://dikdin.bkn.go.id',
    description: 'Portal utama pembuatan akun dan pendaftaran Sekolah Kedinasan seluruh kementerian/lembaga.',
    keywords: 'dikdin sekolah kedinasan bkn daftar stan ipdn stis',
  },
  {
    title: 'Portal SNPMB (SNBP & SNBT PTN)',
    category: 'Portal Nasional',
    url: 'https://portal.snpmb.id/',
    description: 'Portal resmi pendaftaran Seleksi Nasional Penerimaan Mahasiswa Baru (SNBP & SNBT) PTN.',
    keywords: 'snpmb snbp snbt utbk ptn daftar nasional',
    highlight: true,
  },

  // Sekolah Kedinasan (7)
  {
    title: 'SPMB PKN STAN (Kemenkeu)',
    category: 'Sekolah Kedinasan',
    url: 'https://spmb.pknstan.ac.id',
    description: 'Portal resmi seleksi Politeknik Keuangan Negara STAN (Kementerian Keuangan).',
    keywords: 'pkn stan kemenkeu keuangan akuntansi pajak bea cukai',
  },
  {
    title: 'IPDN (Kemendagri)',
    category: 'Sekolah Kedinasan',
    url: 'https://ipdn.ac.id',
    description: 'Situs resmi Institut Pemerintahan Dalam Negeri (Kementerian Dalam Negeri).',
    keywords: 'ipdn kemendagri pemerintahan praja',
  },
  {
    title: 'SPMB Polstat STIS (BPS)',
    category: 'Sekolah Kedinasan',
    url: 'https://spmb.stis.ac.id',
    description: 'Portal resmi penerimaan Politeknik Statistika STIS (Badan Pusat Statistik).',
    keywords: 'stis bps statistika komputasi data',
  },
  {
    title: 'PTB STMKG (BMKG)',
    category: 'Sekolah Kedinasan',
    url: 'https://ptb.stmkg.ac.id',
    description: 'Portal penerimaan taruna baru Sekolah Tinggi Meteorologi Klimatologi dan Geofisika.',
    keywords: 'stmkg bmkg cuaca meteorologi geofisika klimatologi',
  },
  {
    title: 'SIPENCATAR Kemenhub',
    category: 'Sekolah Kedinasan',
    url: 'https://sipencatar.kemenhub.go.id',
    description: 'Seleksi penerimaan calon taruna sekolah kedinasan Kementerian Perhubungan (STTD, PIP, Poltekbang, dll.).',
    keywords: 'sipencatar kemenhub perhubungan sttd pip poltekbang poltekpel transportasi',
  },
  {
    title: 'Poltek SSN (BSSN)',
    category: 'Sekolah Kedinasan',
    url: 'https://pendaftaran.poltekssn.ac.id',
    description: 'Portal pendaftaran Politeknik Siber dan Sandi Negara (BSSN).',
    keywords: 'pssn poltek ssn bssn siber sandi keamanan informasi',
  },
  {
    title: 'Sekdin Kemenkum (POLTEKPIN / Poltekip / Poltekim)',
    category: 'Sekolah Kedinasan',
    url: 'https://sekdin.kemenkum.go.id',
    description: 'Portal resmi seleksi sekolah kedinasan Kementerian Hukum (imigrasi & pemasyarakatan).',
    keywords: 'poltekip poltekim poltekpin kemenkum kemenkumham imigrasi pemasyarakatan',
  },

  // Kesehatan & Energi (3)
  {
    title: 'STIKes Pertamedika',
    category: 'Kesehatan & Energi',
    url: 'https://stikes-pertamedika.ac.id/',
    description: 'Situs resmi Sekolah Tinggi Ilmu Kesehatan Pertamina Bina Medika (Keperawatan, Profesi Ners, dll.).',
    keywords: 'stikes pertamedika kesehatan keperawatan ners pertamina medis',
    highlight: true,
  },
  {
    title: 'Poltekkes Kemenkes Tanjungkarang',
    category: 'Kesehatan & Energi',
    url: 'https://www.poltekkes-tjk.ac.id',
    description: 'Politeknik Kesehatan Kemenkes RI di Lampung (keperawatan, kebidanan, gizi, farmasi, analis).',
    keywords: 'poltekkes tanjungkarang lampung kemenkes kesehatan bidan perawat farmasi gizi',
  },
  {
    title: 'PMB Universitas Pertamina',
    category: 'Kesehatan & Energi',
    url: 'https://pmb.universitaspertamina.ac.id',
    description: 'Portal penerimaan mahasiswa baru Universitas Pertamina (energi, teknik, sains, bisnis).',
    keywords: 'universitas pertamina uper energi teknik beasiswa bumn',
  },

  // PTN Lampung & Sumatera (6)
  {
    title: 'UNILA — Universitas Lampung (Admisi)',
    category: 'PTN Lampung & Sumatera',
    url: 'https://admisi.unila.ac.id',
    description: 'Portal resmi penerimaan mahasiswa baru Universitas Lampung (Bandar Lampung).',
    keywords: 'unila universitas lampung simanila ptn bandar lampung',
  },
  {
    title: 'ITERA — Institut Teknologi Sumatera (PMB)',
    category: 'PTN Lampung & Sumatera',
    url: 'https://pmb.itera.ac.id',
    description: 'Portal PMB Institut Teknologi Sumatera (Lampung Selatan) bidang sains & teknik.',
    keywords: 'itera lampung teknik sains ptn sumatera',
  },
  {
    title: 'POLINELA — Politeknik Negeri Lampung (PMB)',
    category: 'PTN Lampung & Sumatera',
    url: 'https://pmb.polinela.ac.id',
    description: 'Portal PMB Politeknik Negeri Lampung (vokasi pertanian, teknologi, bisnis).',
    keywords: 'polinela lampung politeknik vokasi d3 d4 pertanian',
  },
  {
    title: 'UNSRI — Universitas Sriwijaya (PMB)',
    category: 'PTN Lampung & Sumatera',
    url: 'https://pmb.unsri.ac.id',
    description: 'Portal penerimaan mahasiswa baru Universitas Sriwijaya (Sumatera Selatan).',
    keywords: 'unsri sriwijaya palembang sumsel ptn sumatera',
  },
  {
    title: 'UNAND — Universitas Andalas (PMB)',
    category: 'PTN Lampung & Sumatera',
    url: 'https://pmb.unand.ac.id',
    description: 'Portal penerimaan mahasiswa baru Universitas Andalas (Padang, Sumatera Barat).',
    keywords: 'unand andalas padang sumbar ptn sumatera',
  },
  {
    title: 'USU — Universitas Sumatera Utara',
    category: 'PTN Lampung & Sumatera',
    url: 'https://www.usu.ac.id',
    description: 'Portal resmi Universitas Sumatera Utara (Medan) untuk informasi penerimaan terpadu.',
    keywords: 'usu medan sumut ptn sumatera',
  },

  // PTN Nasional (13)
  {
    title: 'UI — Universitas Indonesia',
    category: 'PTN Nasional',
    url: 'https://penerimaan.ui.ac.id',
    description: 'Portal penerimaan mahasiswa baru UI (SNBP, SNBT, SIMAK UI, dan jalur prestasi).',
    keywords: 'ui universitas indonesia simak depok jakarta ptn',
  },
  {
    title: 'ITB — Institut Teknologi Bandung',
    category: 'PTN Nasional',
    url: 'https://admission.itb.ac.id',
    description: 'Portal resmi admisi ITB untuk program sarjana, jalur nasional, dan seleksi mandiri.',
    keywords: 'itb bandung teknik sains seni ptn',
  },
  {
    title: 'UGM — Universitas Gadjah Mada',
    category: 'PTN Nasional',
    url: 'https://admissions.ugm.ac.id',
    description: 'Portal admisi resmi UGM Yogyakarta (SNBP, SNBT, dan UM UGM).',
    keywords: 'ugm gadjah mada jogja yogyakarta um ptn',
  },
  {
    title: 'IPB University',
    category: 'PTN Nasional',
    url: 'https://admisi.ipb.ac.id',
    description: 'Portal penerimaan mahasiswa baru IPB University (Bogor).',
    keywords: 'ipb bogor pertanian pangan bisnis ptn',
  },
  {
    title: 'ITS — Institut Teknologi Sepuluh Nopember',
    category: 'PTN Nasional',
    url: 'https://www.its.ac.id/admission',
    description: 'Portal admisi resmi ITS Surabaya bidang teknologi, teknik, dan desain.',
    keywords: 'its surabaya teknik teknologi ptn',
  },
  {
    title: 'UNAIR — Universitas Airlangga',
    category: 'PTN Nasional',
    url: 'https://ppmb.unair.ac.id',
    description: 'Portal Pusat Penerimaan Mahasiswa Baru Universitas Airlangga (Surabaya).',
    keywords: 'unair airlangga surabaya kedokteran hukum ptn',
  },
  {
    title: 'UNDIP — Universitas Diponegoro',
    category: 'PTN Nasional',
    url: 'https://pmb.undip.ac.id',
    description: 'Portal resmi penerimaan mahasiswa baru Universitas Diponegoro (Semarang).',
    keywords: 'undip diponegoro semarang jateng ptn',
  },
  {
    title: 'UNPAD — Universitas Padjadjaran',
    category: 'PTN Nasional',
    url: 'https://smup.unpad.ac.id',
    description: 'Informasi Seleksi Masuk Universitas Padjadjaran (SMUP) Bandung/Jatinangor.',
    keywords: 'unpad padjadjaran smup bandung jatinangor ptn',
  },
  {
    title: 'UB — Universitas Brawijaya',
    category: 'PTN Nasional',
    url: 'https://selma.ub.ac.id',
    description: 'Portal Seleksi Masuk (SELMA) resmi Universitas Brawijaya (Malang).',
    keywords: 'ub brawijaya malang selma jatim ptn',
  },
  {
    title: 'UNY — Universitas Negeri Yogyakarta',
    category: 'PTN Nasional',
    url: 'https://pmb.uny.ac.id',
    description: 'Portal penerimaan mahasiswa baru Universitas Negeri Yogyakarta.',
    keywords: 'uny yogyakarta jogja pendidikan guru ptn',
  },
  {
    title: 'UPI — Universitas Pendidikan Indonesia',
    category: 'PTN Nasional',
    url: 'https://pmb.upi.edu',
    description: 'Portal penerimaan mahasiswa baru Universitas Pendidikan Indonesia (Bandung).',
    keywords: 'upi bandung pendidikan guru ptn',
  },
  {
    title: 'UNNES — Universitas Negeri Semarang',
    category: 'PTN Nasional',
    url: 'https://unnes.ac.id/admission',
    description: 'Portal admisi resmi Universitas Negeri Semarang.',
    keywords: 'unnes semarang pendidikan jateng ptn',
  },
  {
    title: 'UNHAS — Universitas Hasanuddin',
    category: 'PTN Nasional',
    url: 'https://regpmb.unhas.ac.id',
    description: 'Portal registrasi dan PMB resmi Universitas Hasanuddin (Makassar).',
    keywords: 'unhas hasanuddin makassar sulawesi ptn',
  },
];

const CATEGORIES: StudyCategory[] = [
  'Semua',
  'Portal Nasional',
  'Sekolah Kedinasan',
  'Kesehatan & Energi',
  'PTN Lampung & Sumatera',
  'PTN Nasional',
];

function getDomainLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./i, '');
  } catch {
    return url;
  }
}

export function KedinasanPtnDirectoryPanel() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<StudyCategory>('Semua');

  const counts = useMemo(() => {
    const map: Record<string, number> = { Semua: STUDY_LINKS.length };
    for (const item of STUDY_LINKS) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, []);

  const filteredLinks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STUDY_LINKS.filter((item) => {
      if (category !== 'Semua' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.url.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-base font-bold text-navy-900">
            Direktori Resmi Sekolah Kedinasan, Kesehatan &amp; PTN Indonesia
          </h3>
          <p className="mt-0.5 text-xs text-slate-600">
            Termasuk SSCASN, DIKDIN, SNPMB, STIKes Pertamedika, PTN Lampung (UNILA, ITERA, POLINELA), dan PTN unggulan nasional.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari: SNPMB, STAN, STIKes, UNILA, UGM..."
            className="w-full rounded-md border border-slate-300 bg-white py-1.5 pl-8 pr-8 text-xs text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Kategori */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {cat} ({counts[cat] || 0})
            </button>
          );
        })}
      </div>

      {/* Grid Kartu Kampus & Portal */}
      {filteredLinks.length === 0 ? (
        <div className="rounded-md border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-slate-600">
          Tidak ditemukan kampus atau portal yang cocok dengan kata kunci &ldquo;{query}&rdquo;. Coba kata kunci lain atau pilih kategori <strong>Semua</strong>.
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {filteredLinks.map((item) => (
            <div
              key={item.url}
              className={`flex flex-col justify-between rounded-lg border p-3.5 transition-colors ${
                item.highlight
                  ? 'border-navy-900/35 bg-navy-50/40 ring-1 ring-navy-900/10'
                  : 'border-slate-200 bg-slate-50/50 hover:border-navy-900/30 hover:bg-white'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-navy-900">
                    {item.category}
                  </span>
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                </div>
                <h4 className="text-sm font-bold text-navy-900 leading-snug">{item.title}</h4>
                <p className="text-xs leading-relaxed text-slate-600">{item.description}</p>
                <p className="truncate font-mono text-[10px] text-slate-500" title={item.url}>
                  {getDomainLabel(item.url)}
                </p>
              </div>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-3 inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  item.highlight
                    ? 'bg-navy-900 text-white hover:bg-navy-800'
                    : 'border border-navy-900/20 bg-white text-navy-900 hover:bg-navy-900 hover:text-white'
                }`}
              >
                <span>Buka Portal Resmi</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          ))}
        </div>
      )}

      <p className="text-[11px] text-slate-500">
        Jadwal SNBP, SNBT, seleksi mandiri PTN, dan pendaftaran sekolah kedinasan dapat berubah setiap tahun ajaran. Selalu cek pengumuman terbaru langsung melalui portal resmi masing-masing.
      </p>
    </section>
  );
}
