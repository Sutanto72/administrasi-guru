import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Clock,
  Cog,
  Compass,
  Lightbulb,
  Megaphone,
  Package,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import kerajinanCover from '../../assets/images/pkwu_kerajinan_budaya_1798636732986.jpg';
import rekayasaCover from '../../assets/images/pkwu_rekayasa_logistik_1798636733295.jpg';
import budidayaCover from '../../assets/images/pkwu_budidaya_pangan_1798636734114.jpg';
import pengolahanCover from '../../assets/images/pkwu_pengolahan_nabati_1798636733945.jpg';
import kerajinanGenapCover from '../../assets/images/pkwu_genap_kerajinan_objek_1798637428279.jpg';
import rekayasaGenapCover from '../../assets/images/pkwu_genap_rekayasa_grafika_1798637428136.jpg';
import budidayaGenapCover from '../../assets/images/pkwu_genap_budidaya_hias_1798637427892.jpg';
import pengolahanGenapCover from '../../assets/images/pkwu_genap_pengolahan_hewani_1798637429198.jpg';
import kerajinanXiGanjilCover from '../../assets/images/pkwu_xi_ganjil_kerajinan_limbah_1798638086232.jpg';
import rekayasaXiGanjilCover from '../../assets/images/pkwu_xi_ganjil_rekayasa_teknik_1798638087722.jpg';
import budidayaXiGanjilCover from '../../assets/images/pkwu_xi_ganjil_budidaya_ikan_1798638088103.jpg';
import pengolahanXiGanjilCover from '../../assets/images/pkwu_xi_ganjil_pengolahan_daerah_1798638087779.jpg';
import kerajinanXiGenapCover from '../../assets/images/pkwu_xi_genap_kerajinan_ruang_1798638519433.jpg';
import rekayasaXiGenapCover from '../../assets/images/pkwu_xi_genap_rekayasa_energi_1798638521781.jpg';
import budidayaXiGenapCover from '../../assets/images/pkwu_xi_genap_budidaya_ikanhias_1798638522024.jpg';
import pengolahanXiGenapCover from '../../assets/images/pkwu_xi_genap_pengolahan_internasional_1798638521945.jpg';
import kerajinanXiiGanjilCover from '../../assets/images/pkwu_xii_ganjil_kerajinan_lokal_1798639012376.jpg';
import rekayasaXiiGanjilCover from '../../assets/images/pkwu_xii_ganjil_rekayasa_jasa_1798639013817.jpg';
import budidayaXiiGanjilCover from '../../assets/images/pkwu_xii_ganjil_budidaya_unggas_1798639014573.jpg';
import pengolahanXiiGanjilCover from '../../assets/images/pkwu_xii_ganjil_pengolahan_modifikasi_1798639013900.jpg';
import kerajinanXiiGenapCover from '../../assets/images/pkwu_xii_genap_kerajinan_kreatif_1798639341338.jpg';
import rekayasaXiiGenapCover from '../../assets/images/pkwu_xii_genap_rekayasa_terapan_1798639346853.jpg';
import budidayaXiiGenapCover from '../../assets/images/pkwu_xii_genap_budidaya_unggul_1798639343350.jpg';
import pengolahanXiiGenapCover from '../../assets/images/pkwu_xii_genap_pengolahan_fungsional_1798639343183.jpg';
import seniRupaXiiGanjilCover from '../../assets/images/seni_xii_ganjil_rupa_1798640038923.jpg';
import seniMusikXiiGanjilCover from '../../assets/images/seni_xii_ganjil_musik_1798640039969.jpg';
import seniTariXiiGanjilCover from '../../assets/images/seni_xii_ganjil_tari_1798640039414.jpg';
import seniTeaterXiiGanjilCover from '../../assets/images/seni_xii_ganjil_teater_1798640040623.jpg';
import seniRupaXiiGenapCover from '../../assets/images/seni_xii_genap_rupa_pameran_1798640378862.jpg';
import seniMusikXiiGenapCover from '../../assets/images/seni_xii_genap_musik_konser_1798640379938.jpg';
import seniTariXiiGenapCover from '../../assets/images/seni_xii_genap_tari_kritik_1798640380859.jpg';
import seniTeaterXiiGenapCover from '../../assets/images/seni_xii_genap_teater_pentas_1798640378711.jpg';
import ekonomiBab1Cover from '../../assets/images/ekonomi_x_ganjil_bab1_kelangkaan_1798641241076.jpg';
import ekonomiBab2Cover from '../../assets/images/ekonomi_x_ganjil_bab2_sistem_1798641244444.jpg';
import ekonomiBab3Cover from '../../assets/images/ekonomi_x_ganjil_bab3_pelaku_1798641244864.jpg';
import ekonomiBab4Cover from '../../assets/images/ekonomi_x_ganjil_bab4_pasar_1798641244941.jpg';
import ekonomiTema1Cover from '../../assets/images/ekonomi_x_genap_tema1_pembayaran_1798641761037.jpg';
import ekonomiTema2Cover from '../../assets/images/ekonomi_x_genap_tema2_otoritas_1798641763067.jpg';
import ekonomiTema3Cover from '../../assets/images/ekonomi_x_genap_tema3_lembaga_1798641762683.jpg';
import type {
  BahanAjarHppData,
  BahanAjarMarketingData,
  BahanAjarModule,
  BahanAjarPackagingLevels,
  BahanAjarProductionStep,
  BahanAjarSixMItem,
  BahanAjarSwotData,
  PkwuBookField,
  PkwuCoverKey,
} from '../../lib/bahanAjarTypes';

const COVER_MAP: Record<PkwuCoverKey, string> = {
  kerajinan: kerajinanCover,
  rekayasa: rekayasaCover,
  budidaya: budidayaCover,
  pengolahan: pengolahanCover,
  kerajinan_genap: kerajinanGenapCover,
  rekayasa_genap: rekayasaGenapCover,
  budidaya_genap: budidayaGenapCover,
  pengolahan_genap: pengolahanGenapCover,
  kerajinan_xi_ganjil: kerajinanXiGanjilCover,
  rekayasa_xi_ganjil: rekayasaXiGanjilCover,
  budidaya_xi_ganjil: budidayaXiGanjilCover,
  pengolahan_xi_ganjil: pengolahanXiGanjilCover,
  kerajinan_xi_genap: kerajinanXiGenapCover,
  rekayasa_xi_genap: rekayasaXiGenapCover,
  budidaya_xi_genap: budidayaXiGenapCover,
  pengolahan_xi_genap: pengolahanXiGenapCover,
  kerajinan_xii_ganjil: kerajinanXiiGanjilCover,
  rekayasa_xii_ganjil: rekayasaXiiGanjilCover,
  budidaya_xii_ganjil: budidayaXiiGanjilCover,
  pengolahan_xii_ganjil: pengolahanXiiGanjilCover,
  kerajinan_xii_genap: kerajinanXiiGenapCover,
  rekayasa_xii_genap: rekayasaXiiGenapCover,
  budidaya_xii_genap: budidayaXiiGenapCover,
  pengolahan_xii_genap: pengolahanXiiGenapCover,
  seni_rupa_xii_ganjil: seniRupaXiiGanjilCover,
  seni_musik_xii_ganjil: seniMusikXiiGanjilCover,
  seni_tari_xii_ganjil: seniTariXiiGanjilCover,
  seni_teater_xii_ganjil: seniTeaterXiiGanjilCover,
  seni_rupa_xii_genap: seniRupaXiiGenapCover,
  seni_musik_xii_genap: seniMusikXiiGenapCover,
  seni_tari_xii_genap: seniTariXiiGenapCover,
  seni_teater_xii_genap: seniTeaterXiiGenapCover,
  ekonomi_x_ganjil_bab1: ekonomiBab1Cover,
  ekonomi_x_ganjil_bab2: ekonomiBab2Cover,
  ekonomi_x_ganjil_bab3: ekonomiBab3Cover,
  ekonomi_x_ganjil_bab4: ekonomiBab4Cover,
  ekonomi_x_genap_tema1: ekonomiTema1Cover,
  ekonomi_x_genap_tema2: ekonomiTema2Cover,
  ekonomi_x_genap_tema3: ekonomiTema3Cover,
};

export function getPkwuCoverSrc(
  coverKey?: PkwuCoverKey,
  coverImage?: string,
): string | undefined {
  if (coverKey && COVER_MAP[coverKey]) return COVER_MAP[coverKey];
  if (coverImage) return coverImage;
  return undefined;
}

interface FieldTheme {
  accentBg: string;
  accentText: string;
  softBg: string;
  softBorder: string;
  badgeClass: string;
  gradientFallback: string;
  hexPrimary: string;
  hexSecondary: string;
}

const FIELD_THEMES: Record<PkwuBookField, FieldTheme> = {
  Kerajinan: {
    accentBg: 'bg-amber-700',
    accentText: 'text-amber-900',
    softBg: 'bg-amber-50/70',
    softBorder: 'border-amber-200',
    badgeClass: 'bg-amber-600 text-white',
    gradientFallback: 'from-amber-700 via-orange-600 to-emerald-800',
    hexPrimary: '#B45309',
    hexSecondary: '#047857',
  },
  Rekayasa: {
    accentBg: 'bg-sky-700',
    accentText: 'text-sky-900',
    softBg: 'bg-sky-50/70',
    softBorder: 'border-sky-200',
    badgeClass: 'bg-sky-700 text-white',
    gradientFallback: 'from-slate-800 via-sky-700 to-amber-600',
    hexPrimary: '#0369A1',
    hexSecondary: '#D97706',
  },
  Budidaya: {
    accentBg: 'bg-emerald-700',
    accentText: 'text-emerald-900',
    softBg: 'bg-emerald-50/70',
    softBorder: 'border-emerald-200',
    badgeClass: 'bg-emerald-700 text-white',
    gradientFallback: 'from-emerald-800 via-green-600 to-amber-500',
    hexPrimary: '#047857',
    hexSecondary: '#D97706',
  },
  Pengolahan: {
    accentBg: 'bg-orange-700',
    accentText: 'text-orange-900',
    softBg: 'bg-orange-50/70',
    softBorder: 'border-orange-200',
    badgeClass: 'bg-orange-600 text-white',
    gradientFallback: 'from-orange-700 via-amber-600 to-emerald-700',
    hexPrimary: '#C2410C',
    hexSecondary: '#059669',
  },
  'Seni Rupa': {
    accentBg: 'bg-blue-700',
    accentText: 'text-blue-900',
    softBg: 'bg-blue-50/70',
    softBorder: 'border-blue-200',
    badgeClass: 'bg-blue-700 text-white',
    gradientFallback: 'from-blue-800 via-indigo-600 to-amber-600',
    hexPrimary: '#1D4ED8',
    hexSecondary: '#D97706',
  },
  'Seni Musik': {
    accentBg: 'bg-indigo-700',
    accentText: 'text-indigo-900',
    softBg: 'bg-indigo-50/70',
    softBorder: 'border-indigo-200',
    badgeClass: 'bg-indigo-700 text-white',
    gradientFallback: 'from-indigo-900 via-violet-700 to-amber-600',
    hexPrimary: '#4338CA',
    hexSecondary: '#D97706',
  },
  'Seni Tari': {
    accentBg: 'bg-rose-700',
    accentText: 'text-rose-900',
    softBg: 'bg-rose-50/70',
    softBorder: 'border-rose-200',
    badgeClass: 'bg-rose-700 text-white',
    gradientFallback: 'from-rose-800 via-amber-600 to-emerald-700',
    hexPrimary: '#BE123C',
    hexSecondary: '#047857',
  },
  'Seni Teater': {
    accentBg: 'bg-slate-800',
    accentText: 'text-slate-900',
    softBg: 'bg-slate-50/80',
    softBorder: 'border-slate-300',
    badgeClass: 'bg-slate-800 text-white',
    gradientFallback: 'from-slate-900 via-rose-800 to-amber-600',
    hexPrimary: '#1E293B',
    hexSecondary: '#B45309',
  },
  'Bab 1': {
    accentBg: 'bg-teal-700',
    accentText: 'text-teal-900',
    softBg: 'bg-teal-50/70',
    softBorder: 'border-teal-200',
    badgeClass: 'bg-teal-700 text-white',
    gradientFallback: 'from-teal-800 via-emerald-600 to-amber-500',
    hexPrimary: '#0F766E',
    hexSecondary: '#D97706',
  },
  'Bab 2': {
    accentBg: 'bg-emerald-700',
    accentText: 'text-emerald-900',
    softBg: 'bg-emerald-50/70',
    softBorder: 'border-emerald-200',
    badgeClass: 'bg-emerald-700 text-white',
    gradientFallback: 'from-emerald-800 via-sky-700 to-amber-600',
    hexPrimary: '#047857',
    hexSecondary: '#0369A1',
  },
  'Bab 3': {
    accentBg: 'bg-sky-700',
    accentText: 'text-sky-900',
    softBg: 'bg-sky-50/70',
    softBorder: 'border-sky-200',
    badgeClass: 'bg-sky-700 text-white',
    gradientFallback: 'from-sky-800 via-teal-600 to-amber-600',
    hexPrimary: '#0369A1',
    hexSecondary: '#B45309',
  },
  'Bab 4': {
    accentBg: 'bg-amber-700',
    accentText: 'text-amber-900',
    softBg: 'bg-amber-50/70',
    softBorder: 'border-amber-200',
    badgeClass: 'bg-amber-700 text-white',
    gradientFallback: 'from-amber-700 via-emerald-700 to-sky-700',
    hexPrimary: '#B45309',
    hexSecondary: '#047857',
  },
  'Tema 1': {
    accentBg: 'bg-teal-700',
    accentText: 'text-teal-900',
    softBg: 'bg-teal-50/70',
    softBorder: 'border-teal-200',
    badgeClass: 'bg-teal-700 text-white',
    gradientFallback: 'from-teal-800 via-emerald-600 to-amber-500',
    hexPrimary: '#0F766E',
    hexSecondary: '#D97706',
  },
  'Tema 2': {
    accentBg: 'bg-indigo-700',
    accentText: 'text-indigo-900',
    softBg: 'bg-indigo-50/70',
    softBorder: 'border-indigo-200',
    badgeClass: 'bg-indigo-700 text-white',
    gradientFallback: 'from-indigo-900 via-slate-800 to-emerald-700',
    hexPrimary: '#3730A3',
    hexSecondary: '#047857',
  },
  'Tema 3': {
    accentBg: 'bg-emerald-700',
    accentText: 'text-emerald-900',
    softBg: 'bg-emerald-50/70',
    softBorder: 'border-emerald-200',
    badgeClass: 'bg-emerald-700 text-white',
    gradientFallback: 'from-emerald-800 via-sky-700 to-amber-600',
    hexPrimary: '#047857',
    hexSecondary: '#0369A1',
  },
};

function formatRupiah(value: number): string {
  return `Rp${Math.round(value).toLocaleString('id-ID')}`;
}

export function PkwuCoverImage({
  coverKey,
  coverImage,
  field,
  alt,
  className = 'h-full w-full object-cover',
}: {
  coverKey?: PkwuCoverKey;
  coverImage?: string;
  field?: PkwuBookField;
  alt: string;
  className?: string;
}) {
  const [errored, setErrored] = useState(false);
  const src = getPkwuCoverSrc(coverKey, coverImage);
  const theme = FIELD_THEMES[field || 'Kerajinan'];

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (!src || errored) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${theme.gradientFallback} p-4 text-center text-white`}
      >
        <BookOpen className="h-8 w-8 opacity-90" />
        <span className="mt-2 text-xs font-bold uppercase tracking-wider opacity-95">
          {field || 'Prakarya'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}

function WirausahaVisual({
  highlights,
  theme,
}: {
  highlights?: string[];
  theme: FieldTheme;
}) {
  const pillars = [
    { label: 'Percaya Diri', angle: -90 },
    { label: 'Fokus Hasil', angle: -18 },
    { label: 'Berani Risiko', angle: 54 },
    { label: 'Kepemimpinan', angle: 126 },
    { label: 'Kreatif & Inovatif', angle: 198 },
  ];

  return (
    <div className={`rounded-xl border ${theme.softBorder} ${theme.softBg} p-4`}>
      <div className="mb-3 flex items-center gap-2">
        <Compass className={`h-4 w-4 ${theme.accentText}`} />
        <p className={`text-xs font-bold uppercase tracking-wide ${theme.accentText}`}>
          Kompas 5 Karakter Wirausahawan Muda
        </p>
      </div>
      <div className="grid items-center gap-4 md:grid-cols-12">
        <div className="flex justify-center md:col-span-5">
          <svg
            viewBox="0 0 260 220"
            className="h-44 w-full max-w-[260px]"
            role="img"
            aria-label="Diagram 5 karakteristik wirausahawan"
          >
            <circle cx="130" cy="110" r="82" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="130" cy="110" r="40" fill={theme.hexPrimary} opacity="0.12" />
            <circle cx="130" cy="110" r="30" fill={theme.hexPrimary} />
            <text x="130" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
              JIWA
            </text>
            <text x="130" y="120" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="600">
              WIRAUSAHA
            </text>
            {pillars.map((p, idx) => {
              const rad = (p.angle * Math.PI) / 180;
              const x = 130 + Math.cos(rad) * 82;
              const y = 110 + Math.sin(rad) * 82;
              const lx = 130 + Math.cos(rad) * 102;
              const ly = 110 + Math.sin(rad) * 102;
              return (
                <g key={p.label}>
                  <line x1="130" y1="110" x2={x} y2={y} stroke={theme.hexSecondary} strokeWidth="1.5" opacity="0.55" />
                  <circle cx={x} cy={y} r="12" fill={idx % 2 === 0 ? theme.hexPrimary : theme.hexSecondary} />
                  <text x={x} y={y + 3.5} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                    {idx + 1}
                  </text>
                  <text
                    x={lx}
                    y={ly + (p.angle === -90 ? -4 : 4)}
                    textAnchor={Math.cos(rad) > 0.25 ? 'start' : Math.cos(rad) < -0.25 ? 'end' : 'middle'}
                    fill="#1E293B"
                    fontSize="8.5"
                    fontWeight="700"
                  >
                    {p.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="space-y-2 md:col-span-7">
          {(highlights && highlights.length > 0
            ? highlights
            : pillars.map((p) => p.label)
          ).map((item, idx) => (
            <div
              key={item}
              className="flex items-start gap-2.5 rounded-lg border border-white/80 bg-white px-3 py-2 shadow-xs"
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-bold text-white ${
                  idx % 2 === 0 ? theme.accentBg : 'bg-slate-700'
                }`}
              >
                {idx + 1}
              </span>
              <span className="text-xs font-medium text-slate-800">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SixMVisual({
  sixMData,
  theme,
}: {
  sixMData?: BahanAjarSixMItem[];
  theme: FieldTheme;
}) {
  if (!sixMData || sixMData.length === 0) return null;
  const accents = [
    'bg-sky-600',
    'bg-emerald-600',
    'bg-amber-600',
    'bg-slate-700',
    'bg-indigo-600',
    'bg-rose-600',
  ];

  return (
    <div className={`rounded-xl border ${theme.softBorder} bg-white p-4 space-y-3`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Cog className={`h-4 w-4 ${theme.accentText}`} />
          <p className={`text-xs font-bold uppercase tracking-wide ${theme.accentText}`}>
            Peta Analisis Sumber Daya 6M
          </p>
        </div>
        <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
          Fondasi Perencanaan Usaha
        </span>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {sixMData.map((item, idx) => (
          <div
            key={item.key}
            className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-1.5"
          >
            <div className="flex items-center gap-2">
              <span
                className={`rounded px-2 py-0.5 text-[10px] font-bold text-white ${accents[idx % accents.length]}`}
              >
                {item.key}
              </span>
              <span className="text-xs font-bold text-slate-900">{item.label}</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-700">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductionK3Visual({
  steps,
  theme,
}: {
  steps?: BahanAjarProductionStep[];
  theme: FieldTheme;
}) {
  if (!steps || steps.length === 0) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-700" />
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-900">
            Alur Tahapan Produksi &amp; Panduan K3
          </p>
        </div>
        <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 border border-emerald-200">
          Utamakan Keselamatan Kerja
        </span>
      </div>

      <div className="space-y-2.5">
        {steps.map((s, idx) => (
          <div
            key={s.step}
            className="grid gap-2 rounded-lg border border-slate-200 bg-slate-50/50 p-3 sm:grid-cols-12 sm:items-start"
          >
            <div className="flex items-start gap-2.5 sm:col-span-7">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${theme.accentBg}`}
              >
                {s.step}
              </span>
              <div>
                <p className="text-xs font-bold text-slate-900">
                  {s.title}
                  {idx < steps.length - 1 && (
                    <span className="ml-1.5 text-[10px] font-normal text-slate-400">→</span>
                  )}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-700">{s.detail}</p>
              </div>
            </div>
            <div className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-2 sm:col-span-5">
              <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-amber-900">
                <ShieldCheck className="h-3 w-3" />
                <span>Catatan K3</span>
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-amber-950">{s.k3Note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PackagingLevelsVisual({
  packagingLevels,
  theme,
}: {
  packagingLevels?: BahanAjarPackagingLevels;
  theme: FieldTheme;
}) {
  if (!packagingLevels) return null;

  const tiers = [
    {
      level: 'Lapis 1',
      name: 'Kemasan Primer',
      desc: packagingLevels.primer,
      badge: 'bg-teal-700 text-white',
      box: 'border-teal-200 bg-teal-50/50',
    },
    {
      level: 'Lapis 2',
      name: 'Kemasan Sekunder',
      desc: packagingLevels.sekunder,
      badge: 'bg-sky-700 text-white',
      box: 'border-sky-200 bg-sky-50/50',
    },
    {
      level: 'Lapis 3',
      name: 'Kemasan Tersier',
      desc: packagingLevels.tersier,
      badge: 'bg-slate-800 text-white',
      box: 'border-slate-200 bg-slate-50/70',
    },
  ];

  return (
    <div className={`rounded-xl border ${theme.softBorder} bg-white p-4 space-y-3`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Package className={`h-4 w-4 ${theme.accentText}`} />
          <p className={`text-xs font-bold uppercase tracking-wide ${theme.accentText}`}>
            Sistem Pengemasan 3 Lapis &amp; Label Identitas
          </p>
        </div>
        <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
          Standar Siap Distribusi
        </span>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-3">
        {tiers.map((tier) => (
          <div key={tier.name} className={`rounded-lg border p-3 space-y-1.5 ${tier.box}`}>
            <div className="flex items-center gap-1.5">
              <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${tier.badge}`}>
                {tier.level}
              </span>
              <span className="text-xs font-bold text-slate-900">{tier.name}</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-700">{tier.desc}</p>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-950">
        <span className="font-bold text-amber-900">Isi Wajib Label Identitas: </span>
        {packagingLevels.labelInfo}
      </div>
    </div>
  );
}

function CircularFlowVisual() {
  const actors = [
    {
      code: 'RTK',
      title: 'Rumah Tangga Konsumen',
      role: 'Pemilik faktor produksi (tanah, kerja, modal, keahlian) & pembeli barang/jasa.',
      flow: 'Menerima sewa, upah, bunga, laba → belanja kebutuhan.',
      card: 'border-teal-200 bg-teal-50/70',
      badge: 'bg-teal-700 text-white',
    },
    {
      code: 'RTP',
      title: 'Rumah Tangga Produsen',
      role: 'Mengolah faktor produksi menjadi barang & jasa siap pakai.',
      flow: 'Membayar balas jasa ke RTK → menerima pendapatan penjualan.',
      card: 'border-amber-200 bg-amber-50/70',
      badge: 'bg-amber-700 text-white',
    },
    {
      code: 'RTN',
      title: 'Pemerintah (Negara)',
      role: 'Regulator, penyedia fasilitas publik, serta pelaku melalui BUMN.',
      flow: 'Memungut pajak RTK/RTP → menyalurkan subsidi & infrastruktur.',
      card: 'border-sky-200 bg-sky-50/70',
      badge: 'bg-sky-700 text-white',
    },
    {
      code: 'MLN',
      title: 'Masyarakat Luar Negeri',
      role: 'Mitra perdagangan internasional & arus investasi lintas negara.',
      flow: 'Ekspor (menghasilkan devisa) ↔ Impor (pemenuh kebutuhan).',
      card: 'border-indigo-200 bg-indigo-50/70',
      badge: 'bg-indigo-700 text-white',
    },
  ];

  return (
    <div className="rounded-xl border border-sky-200 bg-white p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wide text-sky-900">
          Diagram Interaksi 4 Pelaku Ekonomi (Circular Flow)
        </p>
        <span className="rounded border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-sky-800">
          Perekonomian Terbuka 4 Sektor
        </span>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {actors.map((a) => (
          <div key={a.code} className={`rounded-lg border p-3 space-y-1.5 ${a.card}`}>
            <div className="flex items-center gap-2">
              <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${a.badge}`}>{a.code}</span>
              <span className="text-xs font-bold text-slate-900">{a.title}</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-800">{a.role}</p>
            <p className="text-[11px] font-semibold text-slate-600">↻ {a.flow}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function EquilibriumInteractiveVisual() {
  const [price, setPrice] = useState(20);
  const qd = 100 - 2 * price;
  const qs = 20 + 2 * price;
  const diff = qs - qd;

  // Map Q (0..100) to x (40..280) and P (0..45) to y (180..20)
  const xScale = (q: number) => 40 + (q / 100) * 240;
  const yScale = (p: number) => 180 - (p / 45) * 160;

  const statusLabel =
    diff === 0
      ? 'Keseimbangan Pasar (Equilibrium)'
      : diff > 0
        ? `Surplus / Kelebihan Penawaran (+${diff} unit)`
        : `Shortage / Kekurangan Barang (${Math.abs(diff)} unit)`;
  const statusTone =
    diff === 0
      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
      : diff > 0
        ? 'border-amber-300 bg-amber-50 text-amber-900'
        : 'border-rose-300 bg-rose-50 text-rose-900';

  return (
    <div className="rounded-xl border border-amber-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-amber-900">
            Simulasi Interaktif Kurva Permintaan, Penawaran &amp; Equilibrium
          </p>
          <p className="text-[11px] text-slate-600">
            Fungsi contoh: <span className="font-mono font-semibold">Qd = 100 − 2P</span> ·{' '}
            <span className="font-mono font-semibold">Qs = 20 + 2P</span> (P dalam ribu rupiah)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPrice(20)}
          className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          Ke Titik Ekuilibrium (Rp20.000)
        </button>
      </div>

      <div className="grid items-center gap-4 md:grid-cols-12">
        <div className="md:col-span-6 flex justify-center">
          <svg
            viewBox="0 0 310 210"
            className="h-52 w-full max-w-[310px] rounded-lg border border-slate-200 bg-slate-50/70"
            role="img"
            aria-label="Kurva permintaan, penawaran, dan titik keseimbangan pasar"
          >
            {/* Grid */}
            {[10, 20, 30, 40].map((pTick) => (
              <line key={pTick} x1="40" y1={yScale(pTick)} x2="280" y2={yScale(pTick)} stroke="#E2E8F0" strokeDasharray="3 3" />
            ))}
            {/* Axes */}
            <line x1="40" y1="180" x2="288" y2="180" stroke="#334155" strokeWidth="1.5" />
            <line x1="40" y1="180" x2="40" y2="16" stroke="#334155" strokeWidth="1.5" />
            <text x="16" y="14" fontSize="9" fill="#334155" fontWeight="700">P (rb)</text>
            <text x="275" y="196" fontSize="9" fill="#334155" fontWeight="700">Q</text>

            {/* Demand line: P=40 -> Q=20; P=5 -> Q=90 */}
            <line
              x1={xScale(20)}
              y1={yScale(40)}
              x2={xScale(90)}
              y2={yScale(5)}
              stroke="#DC2626"
              strokeWidth="2.5"
            />
            <text x={xScale(90) + 2} y={yScale(5) + 2} fontSize="10" fill="#B91C1C" fontWeight="700">D</text>

            {/* Supply line: P=5 -> Q=30; P=40 -> Q=100 */}
            <line
              x1={xScale(30)}
              y1={yScale(5)}
              x2={xScale(100)}
              y2={yScale(40)}
              stroke="#047857"
              strokeWidth="2.5"
            />
            <text x={xScale(100) - 8} y={yScale(40) - 5} fontSize="10" fill="#047857" fontWeight="700">S</text>

            {/* Equilibrium point (P=20, Q=60) */}
            <circle cx={xScale(60)} cy={yScale(20)} r="4" fill="#0F172A" />
            <text x={xScale(60) + 6} y={yScale(20) + 3} fontSize="8.5" fill="#0F172A" fontWeight="700">
              E(60, 20)
            </text>

            {/* Current Price horizontal line */}
            <line
              x1="40"
              y1={yScale(price)}
              x2="280"
              y2={yScale(price)}
              stroke="#D97706"
              strokeWidth="1.5"
              strokeDasharray="5 3"
            />
            <circle cx={xScale(qd)} cy={yScale(price)} r="4.5" fill="#DC2626" />
            <circle cx={xScale(qs)} cy={yScale(price)} r="4.5" fill="#047857" />
            <text x="10" y={yScale(price) + 3} fontSize="8.5" fill="#B45309" fontWeight="700">
              {price}rb
            </text>
          </svg>
        </div>

        <div className="space-y-3 md:col-span-6">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center justify-between text-xs">
              <label className="font-semibold text-slate-700">Geser Harga Pasar (P)</label>
              <span className="font-mono font-extrabold text-amber-800 tabular-nums">
                Rp{(price * 1000).toLocaleString('id-ID')}
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={40}
              step={5}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="mt-2 w-full accent-amber-600 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-2.5">
              <p className="text-[10px] font-semibold uppercase text-rose-700">Diminta (Qd)</p>
              <p className="mt-0.5 font-mono text-base font-extrabold text-rose-900 tabular-nums">{qd} unit</p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-2.5">
              <p className="text-[10px] font-semibold uppercase text-emerald-700">Ditawarkan (Qs)</p>
              <p className="mt-0.5 font-mono text-base font-extrabold text-emerald-900 tabular-nums">{qs} unit</p>
            </div>
          </div>

          <div className={`rounded-lg border px-3 py-2 text-xs font-bold ${statusTone}`}>
            Status: {statusLabel}
          </div>
        </div>
      </div>
    </div>
  );
}

function PaymentFlowInteractiveVisual() {
  const methods = [
    {
      id: 'kartal',
      label: 'Uang Kartal (Tunai)',
      group: 'Tunai',
      speed: 'Instan di tempat',
      example: 'Beli sarapan atau jajan kecil di kantin sekolah',
      detail: 'Uang kertas dan uang logam resmi yang diedarkan Bank Indonesia. Mudah dipakai tanpa internet atau listrik, tetapi berisiko tercecer dalam jumlah besar.',
      biRole: 'BI mencetak, mengedarkan, dan menjaga keaslian fisik rupiah.',
    },
    {
      id: 'kertas',
      label: 'Cek & Bilyet Giro',
      group: 'Nontunai Berbasis Kertas',
      speed: 'Proses kliring bank',
      example: 'Pembayaran proyek atau kontrak perusahaan',
      detail: 'Surat perintah tertulis dari nasabah kepada bank untuk membayar atau memindahbukukan dana dari rekening giro.',
      biRole: 'BI mengatur aturan kliring nasional dan keamanan instrumen kertas.',
    },
    {
      id: 'kartu',
      label: 'Kartu Debit & Kredit',
      group: 'APMK (Berbasis Kartu)',
      speed: 'Detik (mesin EDC / online)',
      example: 'Belanja buku pelajaran atau kebutuhan bulanan keluarga',
      detail: 'Kartu debit langsung memotong saldo tabungan sendiri; kartu kredit memberi fasilitas talangan yang wajib dilunasi sesuai jatuh tempo.',
      biRole: 'BI menetapkan standar keamanan chip, PIN, dan perlindungan nasabah.',
    },
    {
      id: 'emoney',
      label: 'e-Money & e-Wallet',
      group: 'Uang Elektronik',
      speed: 'Detik (tap / aplikasi)',
      example: 'Bayar gerbang tol, parkir, atau pesan makan daring',
      detail: 'e-Money menyimpan nilai uang di chip kartu tanpa wajib koneksi internet saat tap; e-wallet menyimpan saldo secara digital di server aplikasi ponsel.',
      biRole: 'BI membatasi saldo maksimal dan mengawasi izin penerbit uang elektronik.',
    },
    {
      id: 'qris',
      label: 'QRIS Nasional',
      group: 'Inovasi Digital',
      speed: 'Real-time (detik)',
      example: 'Scan satu kode QR di kedai kopi & UMKM lokal',
      detail: 'Menyatukan beragam aplikasi bank dan dompet digital dalam satu kode QR sehingga pedagang cukup memasang satu stiker QR saja.',
      biRole: 'BI menetapkan standar nasional QRIS agar aman, lintas aplikasi, dan inklusif.',
    },
    {
      id: 'bifast',
      label: 'BI-FAST',
      group: 'Inovasi Digital',
      speed: 'Waktu nyata 24/7',
      example: 'Transfer kulakan bahan baku UMKM ke pemasok luar kota',
      detail: 'Infrastruktur transfer antarbank waktu nyata sepanjang hari dengan biaya lebih terjangkau, sangat membantu efisiensi arus kas masyarakat dan UMKM.',
      biRole: 'BI mengoperasikan langsung jaringan BI-FAST sebagai fasilitator utama.',
    },
  ] as const;

  const [selectedId, setSelectedId] = useState<(typeof methods)[number]['id']>('qris');
  const active = methods.find((m) => m.id === selectedId) || methods[0];

  return (
    <div className="rounded-xl border border-teal-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-teal-900">
            Eksplorasi Interaktif Alat Pembayaran &amp; Peran Bank Indonesia
          </p>
          <p className="text-[11px] text-slate-600">
            Pilih jenis alat pembayaran di bawah untuk membandingkan kecepatan, contoh penggunaan, dan peran pengawasan BI.
          </p>
        </div>
        <span className="text-[11px] font-medium text-teal-800">
          Aman · Efisien · Lancar · Andal
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilihan alat pembayaran">
        {methods.map((m) => {
          const isActive = m.id === selectedId;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedId(m.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'border-teal-700 bg-teal-700 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {m.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4 md:grid-cols-12">
        <div className="space-y-2 md:col-span-7">
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600">
            <span className="font-semibold text-teal-800">{active.group}</span>
            <span aria-hidden="true">·</span>
            <span>Kecepatan: <strong className="text-slate-900">{active.speed}</strong></span>
          </div>
          <h5 className="text-sm font-extrabold text-slate-900">{active.label}</h5>
          <p className="text-xs leading-relaxed text-slate-700">{active.detail}</p>
        </div>
        <div className="space-y-2 border-t border-slate-200 pt-3 md:col-span-5 md:border-l md:border-t-0 md:pl-4 md:pt-0">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Cocok Untuk</p>
            <p className="mt-0.5 text-xs font-medium text-slate-900">{active.example}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide text-teal-800">Peran Bank Indonesia</p>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-700">{active.biRole}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FinancialPillarsInteractiveVisual() {
  const pillars = [
    {
      code: 'BI',
      name: 'Bank Indonesia (Bank Sentral)',
      focus: 'Kestabilan nilai rupiah, sistem pembayaran, dan stabilitas makroprudensial.',
      card: 'border-teal-200 bg-teal-50/60',
      text: 'text-teal-900',
    },
    {
      code: 'OJK',
      name: 'Otoritas Jasa Keuangan',
      focus: 'Pengaturan, pengawasan, dan perlindungan konsumen perbankan, pasar modal, serta IKNB.',
      card: 'border-indigo-200 bg-indigo-50/60',
      text: 'text-indigo-900',
    },
    {
      code: 'LPS',
      name: 'Lembaga Penjamin Simpanan',
      focus: 'Menjamin simpanan nasabah di bank (syarat 3T) dan menjaga stabilitas sistem perbankan.',
      card: 'border-amber-200 bg-amber-50/60',
      text: 'text-amber-900',
    },
  ];

  const cases = [
    {
      id: 'investasi',
      scenario: 'Beredar aplikasi investasi daring yang menjanjikan untung pasti 50% setiap minggu.',
      answer: 'OJK' as const,
      explanation: 'Pengawasan sektor keuangan dan perlindungan konsumen dari investasi atau pinjaman ilegal adalah mandat utama OJK.',
    },
    {
      id: 'banktutup',
      scenario: 'Sebuah bank lokal dicabut izin usahanya sehingga nasabah khawatir uang tabungannya hilang.',
      answer: 'LPS' as const,
      explanation: 'LPS bertugas menjamin dan memproses pembayaran klaim simpanan nasabah yang memenuhi ketentuan 3T.',
    },
    {
      id: 'inflasi',
      scenario: 'Harga barang kebutuhan naik tinggi sehingga nilai tukar rupiah dan aturan QRIS perlu disesuaikan.',
      answer: 'BI' as const,
      explanation: 'Bank Indonesia memiliki tujuan tunggal memelihara kestabilan nilai rupiah serta mengatur sistem pembayaran nasional.',
    },
  ];

  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [guess, setGuess] = useState<'BI' | 'OJK' | 'LPS' | null>(null);
  const currentCase = cases[activeCaseIdx];
  const isCorrect = guess === currentCase.answer;

  return (
    <div className="rounded-xl border border-indigo-200 bg-white p-4 space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-indigo-900">
          3 Pilar Otoritas Sektor Keuangan &amp; Uji Kasus Cepat
        </p>
        <p className="text-[11px] text-slate-600">
          Pelajari mandat tiap lembaga, lalu tebak siapa yang bertugas menangani setiap situasi nyata di bawah.
        </p>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {pillars.map((p) => (
          <div key={p.code} className={`rounded-lg border p-3 space-y-1 ${p.card}`}>
            <p className={`text-xs font-extrabold ${p.text}`}>{p.code} · {p.name}</p>
            <p className="text-xs leading-relaxed text-slate-700">{p.focus}</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-700">
            Uji Pemahaman · Kasus {activeCaseIdx + 1} dari {cases.length}
          </p>
          <div className="flex items-center gap-1.5">
            {cases.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setActiveCaseIdx(idx);
                  setGuess(null);
                }}
                className={`rounded border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                  idx === activeCaseIdx
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                Kasus {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs font-semibold leading-relaxed text-slate-900">
          &ldquo;{currentCase.scenario}&rdquo;
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {(['BI', 'OJK', 'LPS'] as const).map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setGuess(opt)}
              className={`rounded-lg border px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                guess === opt
                  ? opt === currentCase.answer
                    ? 'border-emerald-700 bg-emerald-700 text-white'
                    : 'border-rose-700 bg-rose-700 text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
              }`}
            >
              Tugas {opt}
            </button>
          ))}
        </div>

        {guess && (
          <div
            className={`rounded-lg border px-3 py-2 text-xs ${
              isCorrect
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            <strong className="font-bold">
              {isCorrect ? `Tepat! Ini tugas ${currentCase.answer}. ` : `Kurang tepat — jawaban yang benar adalah ${currentCase.answer}. `}
            </strong>
            {currentCase.explanation}
          </div>
        )}
      </div>
    </div>
  );
}

function FinancialEcosystemInteractiveVisual() {
  const [tab, setTab] = useState<'bank' | 'iknb' | 'pasar_modal'>('bank');

  const content = {
    bank: {
      heading: 'Perbankan (Menghimpun & Menyalurkan Dana)',
      note: 'Diawasi oleh OJK (kesehatan bank) dan BI (sistem pembayaran), simpanan dijamin LPS sesuai ketentuan.',
      items: [
        {
          title: 'Bank Sentral (BI)',
          desc: 'Menjaga kestabilan nilai rupiah, kebijakan moneter, serta kelancaran sistem pembayaran.',
        },
        {
          title: 'Bank Umum (Konvensional & Syariah)',
          desc: 'Menyediakan tabungan, kredit, giro, QRIS, dan BI-FAST dengan sistem bunga atau bagi hasil.',
        },
        {
          title: 'Bank Perekonomian Rakyat (BPR)',
          desc: 'Fokus melayani tabungan dan pembiayaan bagi UMKM serta masyarakat di daerah sekitar.',
        },
      ],
    },
    iknb: {
      heading: 'Industri Keuangan Nonbank (IKNB)',
      note: 'Melengkapi layanan bank melalui pengelolaan risiko, jaminan hari tua, dan pembiayaan khusus.',
      items: [
        {
          title: 'Asuransi & Dana Pensiun',
          desc: 'Asuransi melindungi risiko tak terduga melalui premi; dana pensiun menyiapkan penghasilan masa tua.',
        },
        {
          title: 'Lembaga Pembiayaan (Leasing)',
          desc: 'Memfasilitasi pembelian kendaraan atau peralatan usaha secara bertahap/angsuran.',
        },
        {
          title: 'Pegadaian',
          desc: 'Menyalurkan pinjaman cepat berbasis agunan barang (misal emas) secara aman di bawah pengawasan OJK.',
        },
      ],
    },
    pasar_modal: {
      heading: 'Pasar Modal (Pendanaan & Investasi Jangka Panjang)',
      note: 'Mempertemukan emiten (pencari dana usaha) dengan investor (pemilik modal) secara transparan.',
      items: [
        {
          title: 'Saham',
          desc: 'Bukti kepemilikan modal atas perusahaan; imbal hasil berupa dividen dan kenaikan harga saham.',
        },
        {
          title: 'Obligasi',
          desc: 'Surat utang jangka menengah–panjang dari pemerintah atau perusahaan dengan kupon bunga rutin.',
        },
        {
          title: 'Reksa Dana',
          desc: 'Wadah investasi kolektif yang dikelola manajer investasi profesional sehingga ramah bagi pemula.',
        },
      ],
    },
  } as const;

  const active = content[tab];

  return (
    <div className="rounded-xl border border-emerald-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-900">
            Peta Ekosistem Intermediasi Jasa Keuangan Indonesia
          </p>
          <p className="text-[11px] text-slate-600">
            Pihak Surplus (Penabung/Investor) → Lembaga Jasa Keuangan → Pihak Defisit (UMKM/Usaha Produktif)
          </p>
        </div>
        <span className="text-[11px] font-medium text-emerald-800">
          Terhubung QRIS &amp; BI-FAST
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Kategori lembaga jasa keuangan">
        {(
          [
            ['bank', 'Perbankan (Bank)'],
            ['iknb', 'IKNB (Nonbank)'],
            ['pasar_modal', 'Pasar Modal'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === key
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50/60 p-4">
        <div>
          <h5 className="text-sm font-extrabold text-slate-900">{active.heading}</h5>
          <p className="mt-0.5 text-xs text-slate-600">{active.note}</p>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {active.items.map((item) => (
            <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-3 space-y-1">
              <p className="text-xs font-bold text-slate-900">{item.title}</p>
              <p className="text-xs leading-relaxed text-slate-700">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HppInteractiveVisual({
  hppData,
  theme,
}: {
  hppData?: BahanAjarHppData;
  theme: FieldTheme;
}) {
  const [batchSize, setBatchSize] = useState(hppData?.batchSize || 20);
  const [marginPerUnit, setMarginPerUnit] = useState(hppData?.marginPerUnit || 5000);

  useEffect(() => {
    if (hppData) {
      setBatchSize(hppData.batchSize);
      setMarginPerUnit(hppData.marginPerUnit);
    }
  }, [hppData]);

  const calc = useMemo(() => {
    if (!hppData) return null;
    const totalVar = batchSize * hppData.variableCostPerUnit;
    const totalCost = hppData.fixedCost + totalVar;
    const hppPerUnit = totalCost / Math.max(1, batchSize);
    const sellingPrice = hppPerUnit + marginPerUnit;
    const revenue = sellingPrice * batchSize;
    const profit = revenue - totalCost;
    const contributionMargin = Math.max(1, sellingPrice - hppData.variableCostPerUnit);
    const bepUnits = Math.ceil(hppData.fixedCost / contributionMargin);
    const bepRupiah = bepUnits * sellingPrice;
    const fixedPct = totalCost > 0 ? Math.round((hppData.fixedCost / totalCost) * 100) : 0;
    return {
      totalVar,
      totalCost,
      hppPerUnit,
      sellingPrice,
      revenue,
      profit,
      bepUnits,
      bepRupiah,
      contributionMargin,
      fixedPct,
    };
  }, [hppData, batchSize, marginPerUnit]);

  if (!hppData || !calc) return null;

  return (
    <div className={`rounded-xl border ${theme.softBorder} bg-white p-4 space-y-4`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Calculator className={`h-4 w-4 ${theme.accentText}`} />
          <p className={`text-xs font-bold uppercase tracking-wide ${theme.accentText}`}>
            Simulasi Interaktif HPP, Harga Jual &amp; Proyeksi Laba
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setBatchSize(hppData.batchSize);
            setMarginPerUnit(hppData.marginPerUnit);
          }}
          className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          Reset ke Contoh Buku
        </button>
      </div>

      {/* Interactive sliders */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <label className="font-semibold text-slate-700">Jumlah Produksi</label>
            <span className="font-mono font-bold text-slate-900 tabular-nums">
              {batchSize} {hppData.unitLabel}
            </span>
          </div>
          <input
            type="range"
            min={Math.max(5, Math.floor(hppData.batchSize * 0.4))}
            max={Math.ceil(hppData.batchSize * 2.5)}
            step={1}
            value={batchSize}
            onChange={(e) => setBatchSize(Number(e.target.value))}
            className="mt-2 w-full accent-emerald-700 cursor-pointer"
          />
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <label className="font-semibold text-slate-700">Target Laba / Unit</label>
            <span className="font-mono font-bold text-emerald-700 tabular-nums">
              {formatRupiah(marginPerUnit)}
            </span>
          </div>
          <input
            type="range"
            min={1000}
            max={Math.max(15000, hppData.marginPerUnit * 3)}
            step={500}
            value={marginPerUnit}
            onChange={(e) => setMarginPerUnit(Number(e.target.value))}
            className="mt-2 w-full accent-emerald-700 cursor-pointer"
          />
        </div>
      </div>

      {/* KPI results */}
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
          <p className="text-[10px] font-semibold uppercase text-slate-500">HPP / Unit</p>
          <p className="mt-0.5 font-mono text-sm font-extrabold text-slate-900 tabular-nums">
            {formatRupiah(calc.hppPerUnit)}
          </p>
        </div>
        <div className="rounded-lg border border-sky-200 bg-sky-50 p-2.5">
          <p className="text-[10px] font-semibold uppercase text-sky-700">Harga Jual</p>
          <p className="mt-0.5 font-mono text-sm font-extrabold text-sky-900 tabular-nums">
            {formatRupiah(calc.sellingPrice)}
          </p>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-2.5">
          <p className="text-[10px] font-semibold uppercase text-amber-700">BEP (Titik Impas)</p>
          <p className="mt-0.5 font-mono text-sm font-extrabold text-amber-900 tabular-nums">
            {calc.bepUnits} unit
          </p>
          <p className="text-[9.5px] font-medium text-amber-800 tabular-nums">
            ≈ {formatRupiah(calc.bepRupiah)}
          </p>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2.5">
          <p className="text-[10px] font-semibold uppercase text-emerald-700">Proyeksi Laba</p>
          <p className="mt-0.5 font-mono text-sm font-extrabold text-emerald-900 tabular-nums">
            {formatRupiah(calc.profit)}
          </p>
        </div>
      </div>

      {/* Exact BEP Formula Callout */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-700">
        <span className="font-bold text-slate-900">Rumus BEP Unit: </span>
        <span className="font-mono">
          Biaya Tetap ÷ (Harga Jual − Biaya Variabel/unit)
        </span>{' '}
        ={' '}
        <span className="font-mono font-semibold text-amber-900">
          {formatRupiah(hppData.fixedCost)} ÷ {formatRupiah(calc.contributionMargin)} = {calc.bepUnits} unit
        </span>
      </div>

      {/* Visual Cost Proportion Bar */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap justify-between gap-2 text-[11px] font-medium text-slate-600">
          <span>
            Biaya Tetap: <strong className="text-slate-900">{formatRupiah(hppData.fixedCost)}</strong> ({calc.fixedPct}%)
          </span>
          <span>
            Biaya Variabel: <strong className="text-slate-900">{formatRupiah(calc.totalVar)}</strong> ({100 - calc.fixedPct}%)
          </span>
          <span>
            Total Modal: <strong className="text-slate-900">{formatRupiah(calc.totalCost)}</strong>
          </span>
        </div>
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full transition-all duration-200"
            style={{ width: `${calc.fixedPct}%`, backgroundColor: theme.hexPrimary }}
          />
          <div
            className="h-full transition-all duration-200"
            style={{ width: `${100 - calc.fixedPct}%`, backgroundColor: theme.hexSecondary }}
          />
        </div>
      </div>

      {/* Cost breakdown table for baseline example */}
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
            <tr>
              <th className="px-3 py-2">Rincian Biaya Contoh Buku ({hppData.batchSize} {hppData.unitLabel})</th>
              <th className="px-3 py-2">Jenis</th>
              <th className="px-3 py-2 text-right">Nominal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {hppData.breakdown.map((row, idx) => (
              <tr key={idx}>
                <td className="px-3 py-1.5 text-slate-800">{row.item}</td>
                <td className="px-3 py-1.5">
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                      row.category === 'Tetap'
                        ? 'bg-slate-100 text-slate-700'
                        : 'bg-emerald-50 text-emerald-800'
                    }`}
                  >
                    {row.category}
                  </span>
                </td>
                <td className="px-3 py-1.5 text-right font-mono font-semibold text-slate-900 tabular-nums">
                  {formatRupiah(row.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MarketingEvalVisual({
  marketingData,
  theme,
}: {
  marketingData?: BahanAjarMarketingData;
  theme: FieldTheme;
}) {
  if (!marketingData) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-4">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Megaphone className={`h-4 w-4 ${theme.accentText}`} />
          <p className={`text-xs font-bold uppercase tracking-wide ${theme.accentText}`}>
            Saluran Pemasaran Langsung (Direct Selling)
          </p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {marketingData.channels.map((ch, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 text-xs text-slate-800"
            >
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span>{ch}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-emerald-700" />
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-900">
            Matriks Evaluasi Hasil Usaha (3 Aspek)
          </p>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {marketingData.evaluation.map((ev) => (
            <div
              key={ev.aspect}
              className="rounded-lg border border-slate-200 bg-white p-3 space-y-1"
            >
              <span
                className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold text-white ${
                  ev.aspect === 'Pasar'
                    ? 'bg-sky-700'
                    : ev.aspect === 'Teknis'
                      ? 'bg-amber-600'
                      : 'bg-emerald-700'
                }`}
              >
                Aspek {ev.aspect}
              </span>
              <p className="text-xs font-bold text-slate-900">{ev.indicator}</p>
              <p className="text-[11px] leading-relaxed text-slate-600">{ev.target}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SwotMatrixVisual({ swotData }: { swotData?: BahanAjarSwotData }) {
  if (!swotData) return null;
  const quadrants: Array<{
    code: string;
    label: string;
    items: string[];
    boxClass: string;
    badgeClass: string;
  }> = [
    {
      code: 'S',
      label: 'Strength (Kekuatan)',
      items: swotData.strength,
      boxClass: 'border-emerald-200 bg-emerald-50/60',
      badgeClass: 'bg-emerald-700 text-white',
    },
    {
      code: 'W',
      label: 'Weakness (Kelemahan)',
      items: swotData.weakness,
      boxClass: 'border-amber-200 bg-amber-50/60',
      badgeClass: 'bg-amber-600 text-white',
    },
    {
      code: 'O',
      label: 'Opportunity (Peluang)',
      items: swotData.opportunity,
      boxClass: 'border-sky-200 bg-sky-50/60',
      badgeClass: 'bg-sky-700 text-white',
    },
    {
      code: 'T',
      label: 'Threat (Ancaman)',
      items: swotData.threat,
      boxClass: 'border-rose-200 bg-rose-50/60',
      badgeClass: 'bg-rose-600 text-white',
    },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-800">
        Matriks Analisis SWOT Usaha
      </p>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {quadrants.map((q) => (
          <div key={q.code} className={`rounded-lg border p-3 space-y-1.5 ${q.boxClass}`}>
            <div className="flex items-center gap-2">
              <span className={`flex h-5 w-5 items-center justify-center rounded text-[11px] font-extrabold ${q.badgeClass}`}>
                {q.code}
              </span>
              <span className="text-xs font-bold text-slate-900">{q.label}</span>
            </div>
            <ul className="list-disc space-y-0.5 pl-4 text-[11.5px] leading-relaxed text-slate-800">
              {q.items.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportChecklistVisual({
  checklist,
  theme,
}: {
  checklist?: string[];
  theme: FieldTheme;
}) {
  if (!checklist || checklist.length === 0) return null;
  return (
    <div className={`rounded-xl border ${theme.softBorder} ${theme.softBg} p-4 space-y-2.5`}>
      <div className="flex items-center gap-2">
        <ClipboardList className={`h-4 w-4 ${theme.accentText}`} />
        <p className={`text-xs font-bold uppercase tracking-wide ${theme.accentText}`}>
          Panduan Struktur Laporan Kegiatan Usaha
        </p>
      </div>
      <div className="space-y-1.5">
        {checklist.map((item, idx) => (
          <div
            key={idx}
            className="flex items-start gap-2 rounded-lg border border-white bg-white px-3 py-2 text-xs text-slate-800"
          >
            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-bold text-white ${theme.accentBg}`}>
              {idx + 1}
            </span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface PkwuBookReaderViewProps {
  module: BahanAjarModule;
  hideFooterReflection?: boolean;
}

export function PkwuBookReaderView({
  module,
  hideFooterReflection = false,
}: PkwuBookReaderViewProps) {
  const field = module.bookField || 'Kerajinan';
  const isArtBook = module.subjectName === 'Seni Budaya';
  const isEconBook = module.subjectName === 'Ekonomi';
  const theme = FIELD_THEMES[field];
  const [activeChapterIdx, setActiveChapterIdx] = useState<number | 'all'>('all');

  useEffect(() => {
    setActiveChapterIdx('all');
  }, [module.id]);

  const visibleSections =
    activeChapterIdx === 'all'
      ? module.sections.map((sec, idx) => ({ sec, idx }))
      : [{ sec: module.sections[activeChapterIdx], idx: activeChapterIdx }].filter((x) => Boolean(x.sec));

  return (
    <div className="space-y-5">
      {/* Sampul Buku Bergambar Editorial */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid md:grid-cols-12">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 md:col-span-5 md:aspect-auto md:min-h-[260px]">
            <PkwuCoverImage
              coverKey={module.coverKey}
              coverImage={module.coverImage}
              field={module.bookField}
              alt={`Ilustrasi buku bacaan ${isArtBook ? 'Seni Budaya' : isEconBook ? 'Ekonomi' : 'Prakarya'} ${field}: ${module.title}`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-7">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`rounded px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${theme.badgeClass}`}>
                  {isArtBook || isEconBook ? field : `Bidang ${field}`}
                </span>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                  Kelas {module.bookGrade || 'X'} · {module.fase} · Semester {module.semester}
                </span>
                <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                  <Clock className="h-3 w-3" />
                  <span>±{module.estimatedMinutes} menit baca</span>
                </span>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  {module.bookTheme || module.chapterLabel}
                </p>
                <h3 className="mt-1 text-lg font-extrabold leading-snug text-slate-900 sm:text-xl">
                  {module.title}
                </h3>
              </div>

              <p className="text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                {module.bookSubtitle || module.summary}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 text-[11px] font-medium text-slate-600">
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-1 text-emerald-800 border border-emerald-200">
                <Sparkles className="h-3 w-3" />
                <span>
                  {isArtBook
                    ? 'Buku Bacaan Bergambar + Analisis Estetika'
                    : isEconBook
                      ? 'Buku Bacaan Bergambar + Konsep & Diagram Interaktif'
                      : 'Buku Bacaan Bergambar + Simulasi HPP'}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-50 px-2.5 py-1 text-slate-700 border border-slate-200">
                <Award className="h-3 w-3" />
                <span>
                  {isArtBook
                    ? `${module.sections.length} Bab Apresiasi & Kreasi`
                    : isEconBook
                      ? `${module.sections.length} Sub-Bab Inti Ekonomi`
                      : '5 Bab Inti Kewirausahaan'}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Pengantar & Tujuan Pembelajaran */}
      <div className="grid gap-3 md:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 md:col-span-5">
          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-700">
            Pengantar Buku
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
            {module.summary}
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 md:col-span-7">
          <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-900">
            Tujuan Pembelajaran
          </p>
          <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-emerald-950">
            {module.learningObjectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Navigasi Bab */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setActiveChapterIdx('all')}
          className={`rounded-lg border px-3 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
            activeChapterIdx === 'all'
              ? `${theme.accentBg} border-transparent text-white`
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          Semua Bab ({module.sections.length})
        </button>
        {module.sections.map((sec, idx) => {
          const shortTitle = sec.heading.replace(/^\d+\.\s*/, '').split('&')[0].trim();
          const isSelected = activeChapterIdx === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveChapterIdx(idx)}
              className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? `${theme.accentBg} border-transparent text-white`
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {idx + 1}. {shortTitle.length > 22 ? `${shortTitle.slice(0, 22)}…` : shortTitle}
            </button>
          );
        })}
      </div>

      {/* Isi Bab Bergambar + Infografis */}
      <div className="space-y-6">
        {visibleSections.map(({ sec, idx }) => (
          <section
            key={idx}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold text-white ${theme.accentBg}`}>
                  {idx + 1}
                </span>
                <h4 className="text-sm font-extrabold text-slate-900 sm:text-base">
                  {sec.heading.replace(/^\d+\.\s*/, '')}
                </h4>
              </div>
              <p className="max-w-[75ch] text-xs leading-relaxed text-slate-700 whitespace-pre-line sm:text-[13.5px]">
                {sec.body}
              </p>
            </div>

            {sec.visualKey === 'wirausaha' && (
              <div className="space-y-4">
                <WirausahaVisual highlights={sec.highlights} theme={theme} />
                <SwotMatrixVisual swotData={module.swotData} />
              </div>
            )}
            {sec.visualKey === '6m' && (
              <SixMVisual sixMData={module.sixMData} theme={theme} />
            )}
            {sec.visualKey === 'produksi_k3' && (
              <div className="space-y-4">
                <ProductionK3Visual steps={module.productionSteps} theme={theme} />
                <PackagingLevelsVisual packagingLevels={module.packagingLevels} theme={theme} />
              </div>
            )}
            {sec.visualKey === 'hpp' && (
              <HppInteractiveVisual hppData={module.hppData} theme={theme} />
            )}
            {sec.visualKey === 'pemasaran' && (
              <div className="space-y-4">
                <MarketingEvalVisual marketingData={module.marketingData} theme={theme} />
                <ReportChecklistVisual checklist={module.reportChecklist} theme={theme} />
              </div>
            )}

            {!sec.visualKey && sec.highlights && sec.highlights.length > 0 && (
              <div className={`grid gap-2 sm:grid-cols-2 ${sec.highlights.length >= 3 ? 'lg:grid-cols-3' : ''}`}>
                {sec.highlights.map((pt, hIdx) => (
                  <div
                    key={hIdx}
                    className={`flex items-start gap-2 rounded-lg border ${theme.softBorder} ${theme.softBg} px-3 py-2 text-xs font-medium text-slate-800`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-bold text-white ${theme.accentBg}`}
                    >
                      {hIdx + 1}
                    </span>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            )}

            {sec.imageCaption && (
              <p className="text-[11px] italic text-slate-500">
                Gambar {idx + 1}: {sec.imageCaption}
              </p>
            )}
          </section>
        ))}
      </div>

      {/* Diagram Interaktif Ekonomi (Circular Flow, Kurva Ekuilibrium, Pembayaran & Sektor Keuangan) */}
      {module.econDiagram === 'circular_flow' && <CircularFlowVisual />}
      {module.econDiagram === 'equilibrium' && <EquilibriumInteractiveVisual />}
      {module.econDiagram === 'payment_flow' && <PaymentFlowInteractiveVisual />}
      {module.econDiagram === 'financial_pillars' && <FinancialPillarsInteractiveVisual />}
      {module.econDiagram === 'financial_ecosystem' && <FinancialEcosystemInteractiveVisual />}

      {/* Ringkasan Tahapan & Analisis Estetika (Buku Seni Budaya & Ekonomi) */}
      {module.artCards && module.artCards.length > 0 && (
        <div className={`rounded-xl border ${theme.softBorder} bg-white p-4 space-y-3`}>
          <p className={`text-[11px] font-bold uppercase tracking-wide ${theme.accentText}`}>
            {isEconBook
              ? 'Ringkasan Konsep Kunci Bab Ini'
              : 'Peta Konsep Inti & Pendekatan Analisis Karya'}
          </p>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {module.artCards.map((card, cIdx) => (
              <div
                key={cIdx}
                className={`rounded-lg border ${theme.softBorder} ${theme.softBg} p-3 space-y-1.5`}
              >
                <span className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold text-white ${theme.accentBg}`}>
                  {card.badge}
                </span>
                <p className="text-xs font-bold text-slate-900">{card.title}</p>
                <p className="text-xs leading-relaxed text-slate-700">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Glosarium & Konsep Kunci */}
      {module.keyConcepts.length > 0 && (
        <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-4 space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wide text-sky-900">
            Kamus Mini &amp; Konsep Kunci
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {module.keyConcepts.map((kc, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-sky-200/80 bg-white px-3 py-2 text-xs"
              >
                <p className="font-bold text-sky-900">{kc.term}</p>
                <p className="mt-0.5 leading-relaxed text-slate-700">{kc.definition}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Studi Kasus Nyata */}
      {module.workedExample && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 space-y-1.5">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-amber-900">
            <Lightbulb className="h-3.5 w-3.5" />
            <span>
              {isArtBook
                ? 'Contoh Apresiasi & Analisis Karya Nyata'
                : isEconBook
                  ? 'Contoh Kasus & Latihan Perhitungan Ekonomi'
                  : 'Contoh Studi Kasus Perhitungan Nyata'}
            </span>
          </p>
          <p className="text-xs leading-relaxed text-amber-950 whitespace-pre-line sm:text-[13px]">
            {module.workedExample}
          </p>
        </div>
      )}

      {/* Refleksi & Tugas Mandiri (untuk tampilan pratinjau Guru; di Ruang Murid ada form pengumpulan sendiri) */}
      {!hideFooterReflection && (
        <div className="rounded-xl border border-violet-200 bg-violet-50/60 p-4 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-violet-900">
            Refleksi Pemahaman &amp; Tugas Praktik Siswa
          </p>
          <ol className="list-decimal space-y-1 pl-5 text-xs leading-relaxed text-violet-950">
            {module.reflectionQuestions.map((q, idx) => (
              <li key={idx}>{q}</li>
            ))}
          </ol>
          <div className="mt-2 rounded-lg border border-violet-200 bg-white p-3 text-xs leading-relaxed text-violet-950">
            <span className="font-bold text-violet-900">Tugas Mandiri: </span>
            {module.practiceTask}
          </div>
        </div>
      )}
    </div>
  );
}
