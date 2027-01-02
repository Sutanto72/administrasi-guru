import { type ReactNode, useMemo, useState } from 'react';
import {
  Copy,
  Download,
  FileText,
  Loader2,
  Send,
  Check,
  HardDrive,
  Cloud,
  ExternalLink,
  Link2,
  ShieldCheck,
} from 'lucide-react';
import { useDeviceStorage } from '../../contexts/DeviceStorageContext';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { apiFetch } from '../../lib/api';
import { exportDocumentToPdf, exportDocumentToWord } from '../../lib/exports';
import { isDriveUnauthorizedError, uploadBlobToUserDrive } from '../../lib/googleDrive';
import { NoticeBanner } from './NoticeBanner';

interface AiSourceLink {
  url: string;
  title?: string;
  verified?: boolean;
}

function sanitizeHttpUrl(rawUrl: string | undefined | null): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function stripTrailingPunctuation(raw: string): { url: string; trailing: string } {
  let url = raw;
  let trailing = '';
  while (url.length > 0 && /[.,;:!?)'"\]>*]/.test(url[url.length - 1])) {
    const last = url[url.length - 1];
    // Preserve balanced closing parenthesis inside URL (e.g. Wikipedia links)
    if (last === ')') {
      const opens = (url.match(/\(/g) || []).length;
      const closes = (url.match(/\)/g) || []).length;
      if (closes <= opens) break;
    }
    trailing = last + trailing;
    url = url.slice(0, -1);
  }
  return { url, trailing };
}

function formatLinkLabel(url: string, title?: string): string {
  if (title && title.trim() && !/^https?:\/\//i.test(title.trim())) {
    return title.trim();
  }
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./i, '');
    const path = parsed.pathname === '/' ? '' : parsed.pathname;
    const compact = `${host}${path}`;
    return compact.length > 56 ? `${compact.slice(0, 53)}...` : compact;
  } catch {
    return url;
  }
}

function isOfficialDomain(url: string): boolean {
  try {
    const host = new URL(url).hostname.toLowerCase();
    return (
      host.endsWith('.go.id') ||
      host.endsWith('.mil.id') ||
      host.endsWith('.ac.id') ||
      host.endsWith('.sch.id') ||
      host.endsWith('.edu') ||
      host === 'brightenenglish.com' ||
      host === 'www.brightenenglish.com' ||
      host === 'drive.google.com' ||
      host === 'www.youtube.com' ||
      host === 'youtube.com' ||
      host === 'youtu.be' ||
      host === 'fhcibumn.com' ||
      host === 'www.kai.id' ||
      host === 'recruitment.kaiwisata.id' ||
      host === 'injourneyairports.id' ||
      host === 'career-iassupport.id' ||
      host === 'karir.airnavindonesia.co.id' ||
      host === 'career.injourney.id' ||
      host === 'career.garuda-indonesia.com' ||
      host === 'e-recruitment.bri.co.id' ||
      host === 'www.bankmandiri.co.id' ||
      host === 'www.btn.co.id' ||
      host === 'karir.bca.co.id' ||
      host === 'bankbtn-hcis-iaadnf.fa.ocs.oraclecloud.com' ||
      host === 'pelnicrewing.com' ||
      host === 'pelindo.magentaku.id' ||
      host === 'ptpds.co.id' ||
      host === 'rukindo.co.id' ||
      host === 'portal.snpmb.id'
    );
  } catch {
    return false;
  }
}

function extractInlineLinks(text: string): AiSourceLink[] {
  const seen = new Set<string>();
  const links: AiSourceLink[] = [];

  const mdRegex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  let mdMatch: RegExpExecArray | null;
  while ((mdMatch = mdRegex.exec(text)) !== null) {
    const safeUrl = sanitizeHttpUrl(mdMatch[2]);
    if (safeUrl && !seen.has(safeUrl)) {
      seen.add(safeUrl);
      links.push({ url: safeUrl, title: mdMatch[1].trim() });
    }
  }

  const bareRegex = /https?:\/\/[^\s<>\]"']+/g;
  let bareMatch: RegExpExecArray | null;
  while ((bareMatch = bareRegex.exec(text)) !== null) {
    const { url } = stripTrailingPunctuation(bareMatch[0]);
    const safeUrl = sanitizeHttpUrl(url);
    if (safeUrl && !seen.has(safeUrl)) {
      seen.add(safeUrl);
      links.push({ url: safeUrl });
    }
  }

  return links;
}

function renderBoldSegments(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*\n]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={`${keyPrefix}-t-${idx}`}>{part}</span>;
  });
}

function renderRichAiText(content: string): ReactNode {
  const tokenRegex = /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s<>\]"']+)/g;
  const lines = content.split('\n');

  return lines.map((line, lineIdx) => {
    const nodes: ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    tokenRegex.lastIndex = 0;

    while ((match = tokenRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        nodes.push(
          ...renderBoldSegments(line.slice(lastIndex, match.index), `l${lineIdx}-pre-${match.index}`)
        );
      }

      const token = match[0];
      const mdParsed = /^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/.exec(token);

      if (mdParsed) {
        const label = mdParsed[1].trim();
        const safeUrl = sanitizeHttpUrl(mdParsed[2]);
        if (safeUrl) {
          nodes.push(
            <a
              key={`l${lineIdx}-md-${match.index}`}
              href={safeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-sky-700 underline decoration-sky-400/80 underline-offset-2 hover:text-sky-900 break-all"
            >
              <span>{label}</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          );
        } else {
          nodes.push(<span key={`l${lineIdx}-txt-${match.index}`}>{token}</span>);
        }
      } else {
        const { url, trailing } = stripTrailingPunctuation(token);
        const safeUrl = sanitizeHttpUrl(url);
        if (safeUrl) {
          nodes.push(
            <a
              key={`l${lineIdx}-url-${match.index}`}
              href={safeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-sky-700 underline decoration-sky-400/80 underline-offset-2 hover:text-sky-900 break-all"
            >
              <span>{url}</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          );
          if (trailing) {
            nodes.push(<span key={`l${lineIdx}-tr-${match.index}`}>{trailing}</span>);
          }
        } else {
          nodes.push(<span key={`l${lineIdx}-raw-${match.index}`}>{token}</span>);
        }
      }

      lastIndex = match.index + token.length;
    }

    if (lastIndex < line.length) {
      nodes.push(...renderBoldSegments(line.slice(lastIndex), `l${lineIdx}-end-${lastIndex}`));
    }

    return (
      <span key={`line-${lineIdx}`}>
        {nodes}
        {lineIdx < lines.length - 1 ? '\n' : null}
      </span>
    );
  });
}

export type AiTaskType =
  | 'perangkat_ajar'
  | 'bank_soal'
  | 'pembinaan_siswa'
  | 'dokumen_waka'
  | 'video_storyboard'
  | 'banner_osis'
  | 'wirausaha'
  | 'penulisan_riset'
  | 'ruang_gtk'
  | 'tutor_umum';

interface AiAssistantBoxProps {
  taskType: AiTaskType;
  title: string;
  placeholder?: string;
  defaultPrompt?: string;
  context?: Record<string, string>;
  onResult?: (content: string) => void;
  exportTitle?: string;
  exportSubtitle?: string;
  authorName?: string;
  authorNip?: string;
}

export function AiAssistantBox({
  taskType,
  title,
  placeholder = 'Tuliskan kebutuhan atau instruksi Anda di sini...',
  defaultPrompt = '',
  context,
  onResult,
  exportTitle,
  exportSubtitle,
  authorName,
  authorNip,
}: AiAssistantBoxProps) {
  const [prompt, setPrompt] = useState(defaultPrompt);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [sources, setSources] = useState<AiSourceLink[]>([]);
  const {
    isConnected: isDriveConnected,
    autoSaveEnabled: driveAutoSave,
    connect: connectDrive,
    markUnauthorized,
  } = useGoogleDrive();
  const { isReady: isDeviceReady, saveToDevice } = useDeviceStorage();
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [deviceSavedLabel, setDeviceSavedLabel] = useState<string | null>(null);
  const [driveStatus, setDriveStatus] = useState<'idle' | 'uploading' | 'saved' | 'error'>('idle');
  const [driveLink, setDriveLink] = useState<string | null>(null);
  const [driveError, setDriveError] = useState('');

  async function uploadDraftToDrive(content: string, promptText: string) {
    if (!isDriveConnected) {
      const ok = await connectDrive();
      if (!ok) return;
    }
    setDriveStatus('uploading');
    setDriveError('');
    try {
      const slug = (exportTitle || title)
        .toLowerCase()
        .replace(/[^a-z0-9]+/gi, '_')
        .replace(/^_|_$/g, '')
        .slice(0, 48) || 'draf_ai_sman2';
      const stamp = new Date().toISOString().slice(0, 10);
      const bodyText = `${exportTitle || title}\n${exportSubtitle ? `${exportSubtitle}\n` : ''}Prompt: ${promptText}\n\n${content}`;
      const uploaded = await uploadBlobToUserDrive({
        blob: new Blob([bodyText], { type: 'text/plain;charset=utf-8' }),
        fileName: `${slug}_${stamp}.txt`,
        mimeType: 'text/plain',
        category: 'draft',
        description: `Draf AI SMAN 2 Buay Bahuga (${taskType})`,
      });
      setDriveLink(uploaded.webViewLink || null);
      setDriveStatus('saved');
    } catch (err) {
      if (isDriveUnauthorizedError(err)) {
        markUnauthorized();
      }
      setDriveStatus('error');
      setDriveError(err instanceof Error ? err.message : 'Gagal menyimpan draf ke Google Drive.');
    }
  }

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    setError('');
    setSources([]);
    setDeviceSavedLabel(null);
    setDriveStatus('idle');
    setDriveLink(null);
    setDriveError('');
    try {
      const trimmedPrompt = prompt.trim();
      const res = await apiFetch<{
        content: string;
        notice: string;
        sources?: Array<{ url: string; title?: string }>;
        grounded?: boolean;
      }>('/api/ai/generate', {
        method: 'POST',
        body: JSON.stringify({ taskType, prompt: trimmedPrompt, context }),
      });
      setResult(res.content);
      const verifiedSources: AiSourceLink[] = [];
      if (Array.isArray(res.sources)) {
        for (const s of res.sources) {
          const safe = sanitizeHttpUrl(s?.url);
          if (safe) {
            verifiedSources.push({ url: safe, title: s?.title, verified: true });
          }
        }
      }
      setSources(verifiedSources);
      onResult?.(res.content);

      // Kebijakan: draf tidak disimpan di memori internal aplikasi.
      // Simpan otomatis ke Google Drive pribadi jika terhubung.
      if (isDriveConnected && driveAutoSave) {
        void uploadDraftToDrive(res.content, trimmedPrompt);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghubungi Asisten AI.');
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError('Tidak dapat menyalin teks ke papan klip.');
    }
  }

  const allLinks = useMemo(() => {
    const seen = new Set<string>();
    const merged: AiSourceLink[] = [];
    const hideDriveFolder = (url: string) =>
      taskType === 'perangkat_ajar' && /drive\.google\.com\/drive\/folders\//i.test(url);

    for (const s of sources) {
      const safe = sanitizeHttpUrl(s.url);
      if (safe && !seen.has(safe) && !hideDriveFolder(safe)) {
        seen.add(safe);
        merged.push({ url: safe, title: s.title, verified: true });
      }
    }

    if (result) {
      for (const inline of extractInlineLinks(result)) {
        if (!seen.has(inline.url) && !hideDriveFolder(inline.url)) {
          seen.add(inline.url);
          merged.push({
            url: inline.url,
            title: inline.title,
            verified: isOfficialDomain(inline.url),
          });
        }
      }
    }

    return merged;
  }, [sources, result, taskType]);

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="mb-3 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <h4 className="text-base font-semibold text-navy-900">{title}</h4>
          <p className="text-xs text-slate-500">
            Didukung layanan AI server-side · Wajib diverifikasi guru atau pejabat berwenang
          </p>
        </div>
      </div>

      <form onSubmit={handleGenerate} className="space-y-3">
        <textarea
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
        />
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="submit"
            disabled={loading || !prompt.trim()}
            className="inline-flex items-center gap-2 rounded-md bg-navy-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-800 disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            <span>{loading ? 'Menyusun...' : 'Buat dengan AI'}</span>
          </button>
          {result && (
            <>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Disalin' : 'Salin Hasil'}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  exportDocumentToPdf(
                    exportTitle || title,
                    exportSubtitle || 'SMAN 2 Buay Bahuga · Dibuat dengan bantuan AI',
                    result,
                    { isAiAssisted: true, teacherName: authorName, teacherNip: authorNip }
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Unduh PDF</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  void exportDocumentToWord(
                    exportTitle || title,
                    exportSubtitle || 'SMAN 2 Buay Bahuga · Dibuat dengan bantuan AI',
                    result,
                    { isAiAssisted: true, teacherName: authorName, teacherNip: authorNip }
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Unduh Word</span>
              </button>
            </>
          )}
        </div>
      </form>

      {error && (
        <div className="mt-3">
          <NoticeBanner variant="error" message={error} />
        </div>
      )}

      {result && (
        <div className="mt-4 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            {deviceSavedLabel && (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800">
                <HardDrive className="h-3.5 w-3.5 shrink-0" />
                <span>Tersimpan di perangkat: {deviceSavedLabel}</span>
              </span>
            )}
            {isDeviceReady && !deviceSavedLabel && (
              <button
                type="button"
                onClick={async () => {
                  const slug = (exportTitle || title)
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/gi, '_')
                    .replace(/^_|_$/g, '')
                    .slice(0, 48) || 'draf_ai_sman2';
                  const stamp = new Date().toISOString().slice(0, 10);
                  const bodyText = `${exportTitle || title}\n${exportSubtitle ? `${exportSubtitle}\n` : ''}Prompt: ${prompt.trim()}\n\n${result}`;
                  const res = await saveToDevice(
                    new Blob([bodyText], { type: 'text/plain;charset=utf-8' }),
                    `${slug}_${stamp}.txt`,
                    'Draf AI',
                  );
                  setDeviceSavedLabel(res.locationLabel);
                }}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
              >
                <HardDrive className="h-3 w-3 shrink-0" />
                <span>Simpan ke Penyimpanan HP</span>
              </button>
            )}
            {driveStatus === 'uploading' && (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-800">
                <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
                <span>Menyimpan ke Google Drive...</span>
              </span>
            )}
            {driveStatus === 'saved' && (
              <a
                href={driveLink || 'https://drive.google.com/drive/my-drive'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-white px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
              >
                <Cloud className="h-3.5 w-3.5 shrink-0" />
                <span>Tersimpan di Google Drive</span>
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
            )}
            {driveStatus !== 'saved' && driveStatus !== 'uploading' && (
              <button
                type="button"
                onClick={() => void uploadDraftToDrive(result, prompt.trim())}
                className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-900 hover:bg-sky-100 cursor-pointer"
              >
                <Cloud className="h-3 w-3 shrink-0" />
                <span>Simpan ke Google Drive Saya</span>
              </button>
            )}
          </div>
          {driveStatus === 'error' && driveError && (
            <NoticeBanner variant="warning" message={driveError} />
          )}
          <NoticeBanner
            variant="warning"
            message="Dibuat dengan bantuan AI, memerlukan verifikasi pengguna yang berwenang sebelum disahkan atau dibagikan."
          />
          {allLinks.length > 0 && (
            <div className="rounded-md border border-sky-200 bg-sky-50/70 p-3 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-navy-900">
                <Link2 className="h-3.5 w-3.5 text-sky-700 shrink-0" />
                <span>Tautan Resmi &amp; Sumber Siap Dibuka ({allLinks.length})</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {allLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={link.url}
                    className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-sky-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:border-navy-900 hover:bg-navy-50"
                  >
                    {link.verified && (
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    )}
                    <span className="truncate max-w-[260px]">
                      {formatLinkLabel(link.url, link.title)}
                    </span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-sky-700" />
                  </a>
                ))}
              </div>
            </div>
          )}
          <div className="max-h-96 overflow-y-auto rounded-md border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed whitespace-pre-wrap text-slate-800">
            {renderRichAiText(result)}
          </div>
        </div>
      )}
    </div>
  );
}
