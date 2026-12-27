import { useMemo, useState } from 'react';
import { ExternalLink, Search, ShieldCheck, X } from 'lucide-react';

type JobCategory =
  | 'Semua'
  | 'Dalam Negeri'
  | 'Luar Negeri (Resmi PMI)'
  | 'Pelatihan & Sertifikasi'
  | 'Daerah (Way Kanan)';

interface JobPortalLink {
  title: string;
  category: Exclude<JobCategory, 'Semua'>;
  url: string;
  description: string;
  keywords: string;
  highlight?: boolean;
}

const JOB_PORTAL_LINKS: JobPortalLink[] = [
  // Dalam Negeri (5)
  {
    title: 'Karirhub Kemnaker (SIAPkerja)',
    category: 'Dalam Negeri',
    url: 'https://karirhub.kemnaker.go.id/',
    description: 'Portal resmi pencarian lowongan kerja dalam negeri dari Kementerian Ketenagakerjaan RI.',
    keywords: 'karirhub kemnaker loker lowongan dalam negeri siapkerja',
    highlight: true,
  },
  {
    title: 'Job Fair Kemnaker',
    category: 'Dalam Negeri',
    url: 'https://jobfair.kemnaker.go.id/',
    description: 'Portal pameran bursa kerja (job fair) resmi Kementerian Ketenagakerjaan RI secara daring maupun luring.',
    keywords: 'jobfair bursa kerja kemnaker pameran loker',
    highlight: true,
  },
  {
    title: 'Kementerian BUMN — Karir KBUMN',
    category: 'Dalam Negeri',
    url: 'http://bumn.go.id/peluang/karir/karir-kbumn',
    description: 'Informasi resmi peluang karier dan lowongan di lingkungan Kementerian BUMN & BUMN.',
    keywords: 'bumn kbumn kementerian bumn karir lowongan',
    highlight: true,
  },
  {
    title: 'ASN Karier BKN',
    category: 'Dalam Negeri',
    url: 'https://asnkarier.bkn.go.id/',
    description: 'Portal resmi informasi formasi, peta jabatan, dan karier Aparatur Sipil Negara (ASN) dari BKN.',
    keywords: 'asn karier bkn cpns pppk pns formasi',
    highlight: true,
  },
  {
    title: 'SIAPkerja Kemnaker (Ekosistem Utama)',
    category: 'Dalam Negeri',
    url: 'https://siapkerja.kemnaker.go.id',
    description: 'Layanan digital terpadu ketenagakerjaan Kemnaker untuk profil pencari kerja, magang, dan sertifikasi.',
    keywords: 'siapkerja kemnaker akun pencari kerja layanan',
  },

  // Luar Negeri (Resmi PMI) (5)
  {
    title: 'SISKOP2MI — Lowongan Kerja Luar Negeri',
    category: 'Luar Negeri (Resmi PMI)',
    url: 'https://siskop2mi.bp2mi.go.id/lowongan/list',
    description: 'Daftar resmi lowongan kerja luar negeri yang terverifikasi BP2MI / KP2MI (jalur aman & prosedural).',
    keywords: 'siskop2mi bp2mi kp2mi lowongan luar negeri pmi tki jepang korea jerman',
    highlight: true,
  },
  {
    title: 'SISKOP2MI — Portal Publik',
    category: 'Luar Negeri (Resmi PMI)',
    url: 'https://siskop2mi.bp2mi.go.id/publik',
    description: 'Layanan informasi publik dan pengecekan prosedur penempatan resmi Pekerja Migran Indonesia (PMI).',
    keywords: 'siskop2mi publik bp2mi cek prosedur pmi luar negeri',
    highlight: true,
  },
  {
    title: 'Website Utama BP2MI / KP2MI',
    category: 'Luar Negeri (Resmi PMI)',
    url: 'https://www.bp2mi.go.id',
    description: 'Situs resmi informasi program penempatan G to G (Jepang, Korea Selatan, Jerman) dan pelindungan PMI.',
    keywords: 'bp2mi kp2mi g to g jepang korea jerman migran resmi',
  },
  {
    title: 'Peduli WNI — Kemenlu RI',
    category: 'Luar Negeri (Resmi PMI)',
    url: 'https://peduliwni.kemlu.go.id',
    description: 'Portal resmi lapor diri WNI di luar negeri, layanan konsuler, dan bantuan pelindungan darurat Kemenlu.',
    keywords: 'peduli wni kemlu lapor diri perlindungan luar negeri kbri',
  },
  {
    title: 'Dokumen Pelaut Kemenhub',
    category: 'Luar Negeri (Resmi PMI)',
    url: 'https://dokumenpelaut.dephub.go.id/',
    description: 'Portal resmi pengurusan dan verifikasi dokumen kepelautan bagi calon pekerja maritim/kapal.',
    keywords: 'pelaut kapal pesiar buku pelaut kemenhub dephub maritim',
  },

  // Pelatihan & Sertifikasi (2)
  {
    title: 'Skillhub Kemnaker (Pelatihan Vokasi)',
    category: 'Pelatihan & Sertifikasi',
    url: 'https://skillhub.kemnaker.go.id',
    description: 'Portal pelatihan kerja vokasi dan sertifikasi kompetensi resmi dari Kementerian Ketenagakerjaan.',
    keywords: 'skillhub pelatihan kursus kerja sertifikasi vokasi blk kemnaker',
  },
  {
    title: 'Kartu Prakerja',
    category: 'Pelatihan & Sertifikasi',
    url: 'https://www.prakerja.go.id',
    description: 'Program resmi peningkatan kompetensi kerja dan kewirausahaan bagi angkatan kerja Indonesia.',
    keywords: 'prakerja kartu prakerja pelatihan kompetensi sertifikat',
  },

  // Daerah (Way Kanan) (1)
  {
    title: 'Disnakertrans Kab. Way Kanan',
    category: 'Daerah (Way Kanan)',
    url: 'https://disnaker.waykanankab.go.id',
    description: 'Layanan resmi ketenagakerjaan, Kartu Kuning (AK.1), dan informasi daerah Kabupaten Way Kanan, Lampung.',
    keywords: 'disnaker way kanan lampung kartu kuning ak1 daerah',
  },
];

const CATEGORIES: JobCategory[] = [
  'Semua',
  'Dalam Negeri',
  'Luar Negeri (Resmi PMI)',
  'Pelatihan & Sertifikasi',
  'Daerah (Way Kanan)',
];

function getDomainLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./i, '');
  } catch {
    return url;
  }
}

export function KetenagakerjaanDirectoryPanel() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<JobCategory>('Semua');

  const counts = useMemo(() => {
    const map: Record<string, number> = { Semua: JOB_PORTAL_LINKS.length };
    for (const item of JOB_PORTAL_LINKS) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, []);

  const filteredLinks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOB_PORTAL_LINKS.filter((item) => {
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
            Direktori Resmi Lowongan Kerja Dalam Negeri &amp; Luar Negeri
          </h3>
          <p className="mt-0.5 text-xs text-slate-600">
            Akses langsung portal resmi Kemnaker, BKN, BUMN, BP2MI/KP2MI, Kemlu, Pelatihan Kerja, dan Disnakertrans Way Kanan.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari: Karirhub, BP2MI, Luar Negeri, Way Kanan..."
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

      {/* Daftar Kartu Portal */}
      {filteredLinks.length === 0 ? (
        <div className="rounded-md border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-slate-600">
          Tidak ditemukan portal yang cocok dengan kata kunci &ldquo;{query}&rdquo;. Coba kata kunci lain atau pilih kategori <strong>Semua</strong>.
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
        Gunakan selalu jalur resmi pemerintah (Kemnaker, BKN, BP2MI/KP2MI, Kemlu, dan Disnaker) saat melamar kerja dalam maupun luar negeri. Hindari calo atau permintaan biaya tidak resmi.
      </p>
    </section>
  );
}
