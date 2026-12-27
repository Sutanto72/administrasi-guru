import { useMemo, useState } from 'react';
import { ExternalLink, Search, ShieldCheck, X } from 'lucide-react';

type RecruitmentCategory =
  | 'Semua'
  | 'ASN, TNI & Polri'
  | 'BUMN Umum'
  | 'Perkeretaapian'
  | 'Penerbangan & Bandara'
  | 'Perbankan'
  | 'Maritim & Pelaut';

interface RecruitmentLink {
  title: string;
  category: Exclude<RecruitmentCategory, 'Semua'>;
  url: string;
  description: string;
  keywords: string;
}

const RECRUITMENT_LINKS: RecruitmentLink[] = [
  // ASN, TNI & Polri (3)
  {
    title: 'SSCASN BKN (CPNS & PPPK)',
    category: 'ASN, TNI & Polri',
    url: 'https://sscasn.bkn.go.id/',
    description: 'Portal resmi pendaftaran seleksi CPNS dan PPPK nasional oleh Badan Kepegawaian Negara.',
    keywords: 'cpns pppk asn bkn pns pemerintahan',
  },
  {
    title: 'Rekrutmen TNI AD',
    category: 'ASN, TNI & Polri',
    url: 'https://ad.rekrutmen-tni.mil.id/',
    description: 'Portal resmi penerimaan prajurit TNI Angkatan Darat (Tamtama, Bintara, Taruna).',
    keywords: 'tni ad tentara militer tamtama bintara taruna akmil',
  },
  {
    title: 'Penerimaan Polri',
    category: 'ASN, TNI & Polri',
    url: 'https://penerimaan.polri.go.id/',
    description: 'Portal resmi seleksi penerimaan anggota Kepolisian Negara Republik Indonesia.',
    keywords: 'polri polisi akpol bintara tamtama sipss',
  },

  // BUMN Umum (2)
  {
    title: 'FHCI BUMN (Rekrutmen Bersama)',
    category: 'BUMN Umum',
    url: 'https://fhcibumn.com/',
    description: 'Portal Forum Human Capital Indonesia untuk informasi Rekrutmen Bersama BUMN.',
    keywords: 'bumn fhci rekrutmen bersama rbb',
  },
  {
    title: 'Kementerian BUMN — Karir BUMN',
    category: 'BUMN Umum',
    url: 'http://bumn.go.id/peluang/karir/karir-bumn',
    description: 'Informasi resmi peluang karier dan rekrutmen di lingkungan Kementerian BUMN.',
    keywords: 'kementerian bumn karir lowongan pemerintah',
  },

  // Perkeretaapian (2)
  {
    title: 'KAI Group — Info Rekrutmen Resmi',
    category: 'Perkeretaapian',
    url: 'https://www.kai.id/publikasi/artikel-berita/saatnya-bangun-karier-kai-group-buka-rekrutmen-untuk-talenta-indonesia',
    description: 'Artikel informasi resmi pembukaan rekrutmen talenta KAI Group.',
    keywords: 'kai kereta api indonesia group rekrutmen',
  },
  {
    title: 'Rekrutmen KAI Wisata',
    category: 'Perkeretaapian',
    url: 'https://recruitment.kaiwisata.id/',
    description: 'Portal pendaftaran rekrutmen resmi PT Kereta Api Pariwisata.',
    keywords: 'kai wisata kereta pariwisata recruitment',
  },

  // Penerbangan & Bandara (5)
  {
    title: 'InJourney Airports — Lowongan Kerja',
    category: 'Penerbangan & Bandara',
    url: 'https://injourneyairports.id/career/job-opportunities',
    description: 'Peluang karier resmi pengelola bandar udara InJourney Airports.',
    keywords: 'injourney airports bandara angkasapura angkasa pura penerbangan',
  },
  {
    title: 'IAS Support (Aviation Services)',
    category: 'Penerbangan & Bandara',
    url: 'https://career-iassupport.id/',
    description: 'Portal karier layanan pendukung penerbangan dan kebandarudaraan.',
    keywords: 'ias support aviation injourney bandara ground handling',
  },
  {
    title: 'Karir AirNav Indonesia',
    category: 'Penerbangan & Bandara',
    url: 'https://karir.airnavindonesia.co.id/',
    description: 'Portal rekrutmen resmi penyelenggara pelayanan navigasi penerbangan Indonesia.',
    keywords: 'airnav navigasi udara atc penerbangan',
  },
  {
    title: 'Career InJourney',
    category: 'Penerbangan & Bandara',
    url: 'https://career.injourney.id/',
    description: 'Portal karier resmi holding BUMN aviasi dan pariwisata Indonesia.',
    keywords: 'injourney aviasi pariwisata holding bumn',
  },
  {
    title: 'Career Garuda Indonesia (Registrasi)',
    category: 'Penerbangan & Bandara',
    url: 'https://career.garuda-indonesia.com/register',
    description: 'Halaman pendaftaran akun kandidat karier resmi Garuda Indonesia.',
    keywords: 'garuda indonesia maskapai pramugari pilot register',
  },

  // Perbankan (6)
  {
    title: 'Bank Indonesia — Karier',
    category: 'Perbankan',
    url: 'https://www.bi.go.id/id/karier',
    description: 'Portal resmi rekrutmen Bank Indonesia termasuk jalur PCPM dan profesional.',
    keywords: 'bank indonesia bi pcpm bank sentral',
  },
  {
    title: 'E-Recruitment BRI',
    category: 'Perbankan',
    url: 'https://e-recruitment.bri.co.id/',
    description: 'Portal rekrutmen resmi PT Bank Rakyat Indonesia (Persero) Tbk.',
    keywords: 'bri bank rakyat indonesia brilian bbop',
  },
  {
    title: 'Mandiri Career',
    category: 'Perbankan',
    url: 'https://www.bankmandiri.co.id/mandiri-career',
    description: 'Portal karier dan program ODP/rekrutmen resmi PT Bank Mandiri (Persero) Tbk.',
    keywords: 'mandiri bank mandiri odp career',
  },
  {
    title: 'BTN — Karir',
    category: 'Perbankan',
    url: 'https://www.btn.co.id/id/karir',
    description: 'Halaman informasi karier resmi PT Bank Tabungan Negara (Persero) Tbk.',
    keywords: 'btn bank tabungan negara karir odp',
  },
  {
    title: 'Portal Lamaran BTN (Oracle HCM)',
    category: 'Perbankan',
    url: 'https://bankbtn-hcis-iaadnf.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_5001/',
    description: 'Sistem pendaftaran dan lamaran daring resmi lowongan kerja Bank BTN.',
    keywords: 'btn oracle hcis lamaran daftar rekrutmen',
  },
  {
    title: 'Karir BCA',
    category: 'Perbankan',
    url: 'https://karir.bca.co.id/karir',
    description: 'Portal karier dan program beasiswa/rekrutmen resmi PT Bank Central Asia Tbk.',
    keywords: 'bca bank central asia swasta karir magang',
  },

  // Maritim & Pelaut (5)
  {
    title: 'PELNI Crewing — Karir',
    category: 'Maritim & Pelaut',
    url: 'https://pelnicrewing.com/karir',
    description: 'Portal karier dan pendaftaran awak kapal PT PELNI.',
    keywords: 'pelni crewing kapal pelaut maritim abk',
  },
  {
    title: 'Pelindo — Magentaku / Rekrutmen',
    category: 'Maritim & Pelaut',
    url: 'https://pelindo.magentaku.id/',
    description: 'Portal rekrutmen dan program magang ekosistem PT Pelabuhan Indonesia.',
    keywords: 'pelindo pelabuhan magentaku magang maritim',
  },
  {
    title: 'PT Pelindo Daya Sejahtera (PDS)',
    category: 'Maritim & Pelaut',
    url: 'https://ptpds.co.id/rekrutmen',
    description: 'Portal rekrutmen resmi PT Pelindo Daya Sejahtera.',
    keywords: 'pds pelindo daya sejahtera pelabuhan rekrutmen',
  },
  {
    title: 'PT Rukindo — Kru Kapal',
    category: 'Maritim & Pelaut',
    url: 'https://rukindo.co.id/kru-kapal/',
    description: 'Informasi dan pendaftaran kru kapal PT Pengerukan Indonesia (Rukindo).',
    keywords: 'rukindo kru kapal pelaut pengerukan maritim',
  },
  {
    title: 'Dokumen Pelaut Kemenhub',
    category: 'Maritim & Pelaut',
    url: 'https://dokumenpelaut.dephub.go.id/',
    description: 'Portal resmi layanan dokumen kepelautan Kementerian Perhubungan RI.',
    keywords: 'kemenhub dephub pelaut buku pelaut sertifikat dokumen',
  },
];

const CATEGORIES: RecruitmentCategory[] = [
  'Semua',
  'ASN, TNI & Polri',
  'BUMN Umum',
  'Perkeretaapian',
  'Penerbangan & Bandara',
  'Perbankan',
  'Maritim & Pelaut',
];

function getDomainLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./i, '');
  } catch {
    return url;
  }
}

export function RekrutmenDirectoryPanel() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<RecruitmentCategory>('Semua');

  const counts = useMemo(() => {
    const map: Record<string, number> = { Semua: RECRUITMENT_LINKS.length };
    for (const item of RECRUITMENT_LINKS) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, []);

  const filteredLinks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RECRUITMENT_LINKS.filter((item) => {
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
            Direktori Tautan Resmi CPNS, TNI/Polri, BUMN, Perbankan &amp; Maritim
          </h3>
          <p className="mt-0.5 text-xs text-slate-600">
            Gunakan pencarian atau kategori untuk membuka portal rekrutmen resmi langsung di tab baru.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari: CPNS, Polri, KAI, BRI, Pelaut..."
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
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 transition-colors hover:border-navy-900/30 hover:bg-white"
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
                className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-md border border-navy-900/20 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
              >
                <span>Buka Portal Resmi</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          ))}
        </div>
      )}

      <p className="text-[11px] text-slate-500">
        Selalu verifikasi jadwal pembukaan, syarat pendaftaran, dan pengumuman kelulusan langsung pada portal resmi masing-masing instansi. Waspadai penipuan yang mengatasnamakan panitia seleksi.
      </p>
    </section>
  );
}
