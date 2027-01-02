import { GoogleGenAI } from '@google/genai';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

export function isGeminiConfigured(): boolean {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  return Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY');
}

function isTransientOverloadError(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err || '')).toLowerCase();
  return (
    msg.includes('500') ||
    msg.includes('503') ||
    msg.includes('504') ||
    msg.includes('high demand') ||
    msg.includes('unavailable') ||
    msg.includes('overloaded') ||
    msg.includes('temporarily') ||
    msg.includes('deadline exceeded') ||
    msg.includes('timeout') ||
    msg.includes('timed out') ||
    msg.includes('econnreset') ||
    msg.includes('etimedout') ||
    msg.includes('fetch failed') ||
    msg.includes('network')
  );
}

function isQuotaExhaustedError(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err || '')).toLowerCase();
  return msg.includes('429') || msg.includes('resource_exhausted') || msg.includes('rate limit') || msg.includes('quota');
}

function isAuthOrKeyError(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err || '')).toLowerCase();
  return (
    msg.includes('api_key_invalid') ||
    msg.includes('permission_denied') ||
    msg.includes('403') ||
    msg.includes('invalid api key')
  );
}

function formatGeminiError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err || '');
  if (isAuthOrKeyError(err)) {
    return 'Kunci layanan AI (GEMINI_API_KEY) tidak valid atau belum memiliki akses. Periksa panel Settings > Secrets.';
  }
  if (isTransientOverloadError(err)) {
    return 'Server AI sedang sangat sibuk sementara. Kami sudah mencoba ulang otomatis, silakan tekan tombol lagi dalam beberapa detik.';
  }
  if (isQuotaExhaustedError(err)) {
    return 'Batas permintaan layanan AI sedang penuh sementara pada kedua model (gemini-helium dan gemini-3.5-flash-lite). Silakan tunggu sekitar 1 menit lalu coba kembali.';
  }
  return raw || 'Gagal menghubungi layanan AI.';
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error(`timeout: ${label} melewati batas ${Math.round(timeoutMs / 1000)} detik`));
    }, timeoutMs);
  });
  return Promise.race([promise, timeoutPromise]).finally(() => {
    if (timer) clearTimeout(timer);
  });
}

function parseJsonLenient<T>(raw: string, errorMessage: string): T {
  const trimmed = raw.trim();
  const candidates: string[] = [trimmed];

  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch?.[1]) {
    candidates.push(fenceMatch[1].trim());
  }

  const firstObj = trimmed.indexOf('{');
  const lastObj = trimmed.lastIndexOf('}');
  if (firstObj !== -1 && lastObj > firstObj) {
    candidates.push(trimmed.slice(firstObj, lastObj + 1));
  }

  const firstArr = trimmed.indexOf('[');
  const lastArr = trimmed.lastIndexOf(']');
  if (firstArr !== -1 && lastArr > firstArr) {
    candidates.push(trimmed.slice(firstArr, lastArr + 1));
  }

  for (const candidate of candidates) {
    try {
      return JSON.parse(candidate) as T;
    } catch {
      // lanjut ke kandidat pembersihan berikutnya
    }
  }
  throw new Error(errorMessage);
}

// Total waktu satu permintaan AI, termasuk coba ulang. Harus lebih kecil dari
// batas tunggu browser untuk endpoint AI (src/lib/api.ts).
const AI_TOTAL_BUDGET_MS = 110_000;
const AI_MIN_ATTEMPT_MS = 5_000;

async function runWithRetryAndFallback<T>(
  runner: (model: string, timeoutMs: number) => Promise<T>,
  options: { perCallTimeoutMs: number; deadline?: number; allowPrimaryRetry?: boolean }
): Promise<T> {
  const deadline = options.deadline ?? Date.now() + AI_TOTAL_BUDGET_MS;
  const attempts: Array<{ model: string; waitMs: number }> = options.allowPrimaryRetry === false
    ? [
        { model: 'gemini-helium', waitMs: 0 },
        { model: 'gemini-3.5-flash-lite', waitMs: 400 },
      ]
    : [
        { model: 'gemini-helium', waitMs: 0 },
        { model: 'gemini-helium', waitMs: 1200 },
        { model: 'gemini-3.5-flash-lite', waitMs: 600 },
      ];

  let lastErr: unknown;
  let skipPrimary = false;
  for (const step of attempts) {
    // Jika model utama kena batas kuota (429) atau kehabisan waktu, langsung pindah ke model cadangan
    if (skipPrimary && step.model === 'gemini-helium') continue;
    if (deadline - Date.now() - step.waitMs < AI_MIN_ATTEMPT_MS) break;
    if (step.waitMs > 0) await delay(step.waitMs);
    try {
      return await runner(step.model, Math.min(options.perCallTimeoutMs, deadline - Date.now()));
    } catch (err) {
      lastErr = err;
      if (isAuthOrKeyError(err)) {
        throw new Error(formatGeminiError(err));
      }
      if (isQuotaExhaustedError(err)) {
        if (step.model === 'gemini-helium') {
          skipPrimary = true;
          continue;
        }
        throw new Error(formatGeminiError(err));
      }
      if (!isTransientOverloadError(err)) {
        throw new Error(formatGeminiError(err));
      }
      if (err instanceof Error && err.message.startsWith('timeout:')) {
        skipPrimary = true;
      }
    }
  }
  throw new Error(formatGeminiError(lastErr));
}

export interface AiSourceLink {
  url: string;
  title?: string;
}

export function sanitizeSafeHttpUrl(rawUrl: string | undefined | null): string | null {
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

function extractCitationSources(interaction: unknown): AiSourceLink[] {
  const seen = new Set<string>();
  const sources: AiSourceLink[] = [];
  const steps = (interaction as { steps?: Array<Record<string, unknown>> })?.steps;
  if (!Array.isArray(steps)) return sources;

  for (const step of steps) {
    if (step?.type !== 'model_output') continue;
    const content = step.content;
    if (!Array.isArray(content)) continue;
    for (const block of content) {
      if ((block as { type?: string })?.type !== 'text') continue;
      const annotations = (block as { annotations?: Array<Record<string, unknown>> }).annotations;
      if (!Array.isArray(annotations)) continue;
      for (const ann of annotations) {
        if (ann?.type !== 'url_citation') continue;
        const safeUrl = sanitizeSafeHttpUrl(typeof ann.url === 'string' ? ann.url : null);
        if (!safeUrl || seen.has(safeUrl)) continue;
        seen.add(safeUrl);
        const title = typeof ann.title === 'string' && ann.title.trim() ? ann.title.trim() : undefined;
        sources.push({ url: safeUrl, title });
      }
    }
  }
  return sources;
}

function shouldFallbackWithoutSearch(err: unknown): boolean {
  if (isAuthOrKeyError(err)) return false;
  const msg = (err instanceof Error ? err.message : String(err || '')).toLowerCase();
  return (
    isQuotaExhaustedError(err) ||
    isTransientOverloadError(err) ||
    msg.includes('google_search') ||
    (msg.includes('tool') && (msg.includes('not supported') || msg.includes('invalid') || msg.includes('unknown')))
  );
}

export async function generateWithGeminiGrounded(options: {
  prompt: string;
  systemInstruction?: string;
  thinkingLevel?: 'minimal' | 'low' | 'medium' | 'high';
  enableSearchGrounding?: boolean;
}): Promise<{ text: string; sources: AiSourceLink[]; grounded: boolean }> {
  const ai = getGeminiClient();
  if (!ai) {
    throw new Error('Layanan AI (GEMINI_API_KEY) belum dikonfigurasi pada server.');
  }

  const baseSystem =
    options.systemInstruction ||
    'Anda adalah ASISTEN AI SMAN 2 BUAY BAHUGA, Kecamatan Buay Bahuga, Kabupaten Way Kanan, Provinsi Lampung. Gunakan Bahasa Indonesia baku, edukatif, praktis, dan sopan. Jangan mengarang nomor surat resmi, regulasi fiktif, kutipan CP kementerian yang belum diverifikasi, referensi fiktif, atau diagnosis psikologis. Selalu beri penanda bahwa konten dibuat dengan bantuan AI dan memerlukan verifikasi guru/pejabat berwenang.';

  const deadline = Date.now() + AI_TOTAL_BUDGET_MS;
  const callModel = async (model: string, withSearch: boolean, timeoutMs: number) => {
    const interaction = await withTimeout(
      ai.interactions.create({
        model,
        input: options.prompt,
        system_instruction: baseSystem,
        generation_config: options.thinkingLevel ? { thinking_level: options.thinkingLevel } : undefined,
        ...(withSearch ? { tools: [{ type: 'google_search' as const }] } : {}),
        store: false,
      }),
      timeoutMs,
      withSearch ? 'pencarian AI' : 'layanan AI'
    );

    const out = interaction.output_text?.trim();
    if (!out) {
      throw new Error('Layanan AI tidak mengembalikan teks. Silakan coba ulangi permintaan Anda.');
    }
    const sources = withSearch ? extractCitationSources(interaction) : [];
    return { text: out, sources, grounded: withSearch && sources.length > 0 };
  };

  if (options.enableSearchGrounding) {
    try {
      // Coba 1x cepat dengan Google Search grounding; jika kuota/lambat/tidak didukung,
      // segera lanjut tanpa search menggunakan tautan resmi terkurasi sekolah.
      return await callModel('gemini-helium', true, 12_000);
    } catch (err) {
      if (isAuthOrKeyError(err)) {
        throw new Error(formatGeminiError(err));
      }
      if (shouldFallbackWithoutSearch(err)) {
        return runWithRetryAndFallback((model, timeoutMs) => callModel(model, false, timeoutMs), {
          perCallTimeoutMs: 45_000,
          deadline,
        });
      }
      throw new Error(formatGeminiError(err));
    }
  }

  return runWithRetryAndFallback((model, timeoutMs) => callModel(model, false, timeoutMs), {
    perCallTimeoutMs: 45_000,
    deadline,
  });
}

export async function generateWithGemini(options: {
  prompt: string;
  systemInstruction?: string;
  thinkingLevel?: 'minimal' | 'low' | 'medium' | 'high';
}): Promise<string> {
  const result = await generateWithGeminiGrounded(options);
  return result.text;
}

export async function generateJsonWithGemini<T>(options: {
  prompt: string;
  systemInstruction?: string;
  schema: Record<string, unknown>;
  thinkingLevel?: 'minimal' | 'low' | 'medium' | 'high';
}): Promise<T> {
  const ai = getGeminiClient();
  if (!ai) {
    throw new Error('Layanan AI (GEMINI_API_KEY) belum dikonfigurasi pada server.');
  }

  const raw = await runWithRetryAndFallback(async (model, timeoutMs) => {
    const interaction = await withTimeout(
      ai.interactions.create({
        model,
        input: options.prompt,
        system_instruction:
          options.systemInstruction ||
          'Anda adalah asisten edukasi digital SMAN 2 BUAY BAHUGA. Kembalikan JSON valid sesuai skema dalam Bahasa Indonesia baku dan edukatif.',
        generation_config: options.thinkingLevel ? { thinking_level: options.thinkingLevel } : undefined,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: options.schema,
        },
        store: false,
      }),
      timeoutMs,
      'pembuatan JSON AI'
    );

    const out = interaction.output_text?.trim();
    if (!out) {
      throw new Error('Layanan AI tidak mengembalikan data terstruktur. Silakan coba ulangi.');
    }
    return out;
  }, { perCallTimeoutMs: 70_000 });

  return parseJsonLenient<T>(
    raw,
    'Hasil data terstruktur dari AI tidak valid. Silakan coba ulangi permintaan Anda.'
  );
}

export async function generateMultimodalJsonWithGemini<T>(options: {
  images: Array<{ mimeType: string; dataBase64: string }>;
  prompt: string;
  systemInstruction: string;
  schema: Record<string, unknown>;
  thinkingLevel?: 'minimal' | 'low' | 'medium' | 'high';
}): Promise<T> {
  const ai = getGeminiClient();
  if (!ai) {
    throw new Error('Layanan AI (GEMINI_API_KEY) belum dikonfigurasi pada server.');
  }

  const inputBlocks: Array<
    | { type: 'image'; mime_type: string; data: string }
    | { type: 'text'; text: string }
  > = [
    ...options.images.map((img) => ({
      type: 'image' as const,
      mime_type: img.mimeType,
      data: img.dataBase64,
    })),
    { type: 'text' as const, text: options.prompt },
  ];

  const raw = await runWithRetryAndFallback(async (model, timeoutMs) => {
    const interaction = await withTimeout(
      ai.interactions.create({
        model,
        input: inputBlocks,
        system_instruction: options.systemInstruction,
        generation_config: options.thinkingLevel ? { thinking_level: options.thinkingLevel } : undefined,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: options.schema,
        },
        store: false,
      }),
      timeoutMs,
      'pembacaan foto AI'
    );

    const out = interaction.output_text?.trim();
    if (!out) {
      throw new Error('Layanan AI tidak berhasil membaca teks dari foto. Pastikan foto cukup terang dan fokus.');
    }
    return out;
  }, { perCallTimeoutMs: 70_000 });

  return parseJsonLenient<T>(
    raw,
    'Hasil pembacaan foto tidak valid. Silakan coba ulangi dengan foto yang lebih jelas.'
  );
}

