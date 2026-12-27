import { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, Search, Sparkles, Video } from 'lucide-react';

export type AiPlatformCategory =
  | 'semua'
  | 'video-sinematik'
  | 'kreatif-cepat'
  | 'editor-edukasi'
  | 'direktori-agen';

interface AiVideoPlatform {
  id: string;
  name: string;
  developer: string;
  url: string;
  category: Exclude<AiPlatformCategory, 'semua'>;
  categoryLabel: string;
  description: string;
  bestFor: string;
  accessNote: string;
}

const AI_VIDEO_PLATFORMS: AiVideoPlatform[] = [
  {
    id: 'google-flow',
    name: 'Google Flow',
    developer: 'Google Labs',
    url: 'https://flow.google',
    category: 'video-sinematik',
    categoryLabel: 'Video Sinematik',
    description:
      'Studio pembuatan video AI dari Google untuk merangkai adegan, alur cerita, dan klip sinematik langsung dari prompt teks atau gambar.',
    bestFor: 'Video pembelajaran naratif & klip profil sekolah',
    accessNote: 'Login akun Google',
  },
  {
    id: 'runway',
    name: 'Runway',
    developer: 'Runway ML',
    url: 'https://runwayml.com',
    category: 'video-sinematik',
    categoryLabel: 'Video Sinematik',
    description:
      'Platform generator dan editor video AI dengan kontrol kamera, teks-ke-video, serta gambar-ke-video berstandar produksi kreatif.',
    bestFor: 'Ilustrasi konsep IPA/IPS & b-roll sinematik',
    accessNote: 'Tersedia paket gratis terbatas',
  },
  {
    id: 'dreamina',
    name: 'Dreamina: AI Magic Maker',
    developer: 'CapCut / ByteDance',
    url: 'https://dreamina.capcut.com',
    category: 'kreatif-cepat',
    categoryLabel: 'Kreatif & Cepat',
    description:
      'Pembuat gambar dan video AI serba cepat untuk menghidupkan ilustrasi, poster pelajaran, dan animasi pendek.',
    bestFor: 'Animasi pendek & visual pembuka kelas',
    accessNote: 'Login CapCut / Google',
  },
  {
    id: 'vheer',
    name: 'Vheer AI',
    developer: 'Vheer',
    url: 'https://vheer.com',
    category: 'kreatif-cepat',
    categoryLabel: 'Kreatif & Cepat',
    description:
      'Alat bantu AI berbasis browser yang praktis untuk menghasilkan gambar, efek visual, dan klip video dari teks secara cepat.',
    bestFor: 'Visual cepat tanpa instal aplikasi',
    accessNote: 'Akses langsung di web',
  },
  {
    id: 'manus',
    name: 'Manus AI',
    developer: 'Manus',
    url: 'https://manus.im',
    category: 'direktori-agen',
    categoryLabel: 'Agen & Direktori AI',
    description:
      'Agen AI serbaguna untuk membantu riset topik, menyusun naskah panjang, storyboard, dan materi presentasi pendukung video.',
    bestFor: 'Riset materi & alur produksi multi-tahap',
    accessNote: 'Akun web Manus',
  },
  {
    id: 'taaft',
    name: "There's An AI For That",
    developer: 'TAAFT',
    url: 'https://theresanaiforthat.com',
    category: 'direktori-agen',
    categoryLabel: 'Agen & Direktori AI',
    description:
      'Direktori ribuan alat AI yang dikelompokkan berdasarkan kebutuhan: pembuatan video, sulih suara, subtitle, kuis, dan animasi.',
    bestFor: 'Mencari alat AI alternatif sesuai kebutuhan',
    accessNote: 'Gratis untuk jelajah',
  },
  {
    id: 'kling',
    name: 'Kling AI',
    developer: 'Kuaishou',
    url: 'https://klingai.com',
    category: 'video-sinematik',
    categoryLabel: 'Video Sinematik',
    description:
      'Generator teks-ke-video dan gambar-ke-video dengan gerakan halus serta kualitas visual realistis.',
    bestFor: 'Simulasi visual & animasi gerak alami',
    accessNote: 'Tersedia kuota harian',
  },
  {
    id: 'hailuo',
    name: 'Hailuo AI (MiniMax)',
    developer: 'MiniMax',
    url: 'https://hailuoai.video',
    category: 'kreatif-cepat',
    categoryLabel: 'Kreatif & Cepat',
    description:
      'Pembuat klip video AI cepat dengan gaya sinematik dan ekspresi visual yang dinamis dari deskripsi singkat.',
    bestFor: 'Klip Shorts / Reels edukasi',
    accessNote: 'Akun web Hailuo',
  },
  {
    id: 'pika',
    name: 'Pika',
    developer: 'Pika Art',
    url: 'https://pika.art',
    category: 'kreatif-cepat',
    categoryLabel: 'Kreatif & Cepat',
    description:
      'Studio video AI untuk animasi kreatif, modifikasi klip, dan efek transisi yang menarik perhatian siswa.',
    bestFor: 'Intro kelas & animasi kreatif',
    accessNote: 'Tersedia paket gratis terbatas',
  },
  {
    id: 'luma',
    name: 'Luma Dream Machine',
    developer: 'Luma Labs',
    url: 'https://lumalabs.ai/dream-machine',
    category: 'video-sinematik',
    categoryLabel: 'Video Sinematik',
    description:
      'Generator video AI dengan transisi kamera yang halus dan pengubahan gambar diam menjadi klip bergerak.',
    bestFor: 'Menghidupkan foto atau diagram pelajaran',
    accessNote: 'Akun web Luma',
  },
  {
    id: 'capcut',
    name: 'CapCut Web',
    developer: 'ByteDance',
    url: 'https://www.capcut.com',
    category: 'editor-edukasi',
    categoryLabel: 'Editor & Edukasi',
    description:
      'Editor video lengkap dengan subtitle otomatis bahasa Indonesia, template Reels/YouTube, dan penggabungan narasi.',
    bestFor: 'Merapikan video hasil AI + subtitle',
    accessNote: 'Gratis & Pro',
  },
  {
    id: 'canva',
    name: 'Canva Magic Studio',
    developer: 'Canva',
    url: 'https://www.canva.com',
    category: 'editor-edukasi',
    categoryLabel: 'Editor & Edukasi',
    description:
      'Ruang desain dan video presentasi ramah guru untuk menyusun slide bergerak, infografis, dan media ajar siap tayang.',
    bestFor: 'Video presentasi & materi ajar kelas',
    accessNote: 'Ramah akun belajar/guru',
  },
];

const CATEGORY_TABS: Array<{ id: AiPlatformCategory; label: string }> = [
  { id: 'semua', label: 'Semua (12)' },
  { id: 'video-sinematik', label: 'Video Sinematik' },
  { id: 'kreatif-cepat', label: 'Kreatif & Cepat' },
  { id: 'editor-edukasi', label: 'Editor & Edukasi' },
  { id: 'direktori-agen', label: 'Agen & Direktori' },
];

interface AiVideoPlatformsPanelProps {
  prompt: string;
  aspectRatio: '16:9' | '9:16';
  theme: 'edukasi' | 'sinematik' | 'promosi' | 'ceria';
  totalSec: number;
  contextTitle?: string;
}

const THEME_LABEL_MAP: Record<AiVideoPlatformsPanelProps['theme'], string> = {
  edukasi: 'edukasi formal dan jernih',
  sinematik: 'sinematik gelap elegan',
  promosi: 'promosi cerah modern',
  ceria: 'ceria dan enerjik untuk siswa SMA',
};

export function AiVideoPlatformsPanel({
  prompt,
  aspectRatio,
  theme,
  totalSec,
  contextTitle,
}: AiVideoPlatformsPanelProps) {
  const [selectedCategory, setSelectedCategory] = useState<AiPlatformCategory>('semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedMaster, setCopiedMaster] = useState(false);

  const formattedPrompt = useMemo(() => {
    const cleanPrompt =
      prompt.trim() ||
      (contextTitle
        ? `Video pembelajaran tentang ${contextTitle} untuk siswa SMAN 2 Buay Bahuga`
        : 'Video pembelajaran SMA yang jelas, menarik, dan mudah dipahami siswa');
    const orientation =
      aspectRatio === '9:16' ? 'portrait vertikal 9:16 (Shorts/Reels)' : 'landscape 16:9 (YouTube/kelas)';
    return `${cleanPrompt}\n\nSpesifikasi video: rasio ${orientation}, durasi sekitar ${totalSec} detik, gaya visual ${THEME_LABEL_MAP[theme]}, narasi bahasa Indonesia yang mudah dipahami siswa SMA, tanpa teks buram.`;
  }, [prompt, aspectRatio, theme, totalSec, contextTitle]);

  const filteredPlatforms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return AI_VIDEO_PLATFORMS.filter((item) => {
      if (selectedCategory !== 'semua' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.developer.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.bestFor.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  async function copyPromptToClipboard(text: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      try {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(area);
        return ok;
      } catch {
        return false;
      }
    }
  }

  async function handleCopyMasterPrompt() {
    const ok = await copyPromptToClipboard(formattedPrompt);
    if (ok) {
      setCopiedMaster(true);
      window.setTimeout(() => setCopiedMaster(false), 2200);
    }
  }

  async function handleCopyForPlatform(platformId: string) {
    const ok = await copyPromptToClipboard(formattedPrompt);
    if (ok) {
      setCopiedId(platformId);
      window.setTimeout(() => {
        setCopiedId((current) => (current === platformId ? null : current));
      }, 2200);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-navy-900">
            <Video className="h-4 w-4 text-gold-500" />
            <h4 className="text-sm font-bold">Pilihan Platform Pembuat Video AI Lainnya</h4>
          </div>
          <p className="text-xs text-slate-600 max-w-2xl">
            Ingin hasil visual sinematik atau cadangan saat server sibuk? Salin prompt dari kotak di atas, lalu buka platform AI favorit Anda. Setelah selesai, unggah ke YouTube/Google Drive dan tempel tautannya di bagian link materi agar muncul di perangkat murid.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void handleCopyMasterPrompt()}
          className="inline-flex items-center gap-1.5 rounded-md border border-navy-900/20 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
        >
          {copiedMaster ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-700" />
              <span className="text-emerald-800">Prompt Siap Ditempel</span>
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5 text-gold-500" />
              <span>Salin Prompt Video</span>
            </>
          )}
        </button>
      </div>

      {/* Filter kategori & pencarian */}
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_TABS.map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-navy-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-56">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari platform (mis. Runway)..."
            className="w-full rounded-md border border-slate-300 bg-white py-1.5 pl-8 pr-2.5 text-xs focus:border-navy-900 focus:outline-none"
          />
        </div>
      </div>

      {/* Kartu pilihan platform */}
      {filteredPlatforms.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-6 text-center text-xs text-slate-500">
          Tidak ada platform yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPlatforms.map((platform) => {
            const isCopied = copiedId === platform.id;
            return (
              <div
                key={platform.id}
                className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-3.5 transition-colors hover:border-navy-900/30"
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h5 className="text-sm font-bold text-navy-900 leading-snug">
                        {platform.name}
                      </h5>
                      <p className="text-[11px] text-slate-500">
                        {platform.developer} · {platform.accessNote}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {platform.description}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    <span className="font-semibold text-slate-700">Cocok untuk:</span>{' '}
                    {platform.bestFor}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-2.5">
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => void handleCopyForPlatform(platform.id)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 whitespace-nowrap"
                  >
                    <span>Buka Platform</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopyForPlatform(platform.id)}
                    title="Salin prompt untuk platform ini"
                    className="inline-flex items-center justify-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        <span className="text-emerald-800">Disalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Prompt</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="text-[11px] text-slate-500">
        Catatan: Setiap platform pihak ketiga menggunakan akun masing-masing pengguna (gratis/berlangganan sesuai kebijakan penyedia). Klik <strong>Buka Platform</strong> akan otomatis menyalin prompt di atas agar langsung bisa ditempel.
      </p>
    </div>
  );
}
