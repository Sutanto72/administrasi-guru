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
    msg.includes('503') ||
    msg.includes('high demand') ||
    msg.includes('unavailable') ||
    msg.includes('overloaded') ||
    msg.includes('temporarily') ||
    msg.includes('deadline exceeded')
  );
}

function isQuotaExhaustedError(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err || '')).toLowerCase();
  return msg.includes('429') || msg.includes('resource_exhausted') || msg.includes('rate limit') || msg.includes('quota');
}

function formatGeminiError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err || '');
  if (isTransientOverloadError(err)) {
    return 'Server AI sedang sangat sibuk sementara (503). Kami sudah mencoba ulang otomatis, silakan tekan tombol lagi dalam beberapa detik.';
  }
  if (isQuotaExhaustedError(err)) {
    return 'Batas permintaan gratis layanan AI sedang penuh sementara pada kedua model gratis (gemini-helium dan gemini-3.5-flash-lite). Silakan tunggu sekitar 1 menit lalu coba kembali.';
  }
  return raw || 'Gagal menghubungi layanan AI.';
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runWithRetryAndFallback<T>(
  runner: (model: string) => Promise<T>
): Promise<T> {
  const attempts: Array<{ model: string; waitMs: number }> = [
    { model: 'gemini-helium', waitMs: 0 },
    { model: 'gemini-helium', waitMs: 1200 },
    { model: 'gemini-3.5-flash-lite', waitMs: 600 },
  ];

  let lastErr: unknown;
  let primaryQuotaHit = false;
  for (const step of attempts) {
    // Jika model utama terkena batas kuota (429), langsung pindah ke model gratis cadangan
    if (primaryQuotaHit && step.model === 'gemini-helium') continue;
    if (step.waitMs > 0) await delay(step.waitMs);
    try {
      return await runner(step.model);
    } catch (err) {
      lastErr = err;
      if (isQuotaExhaustedError(err)) {
        if (step.model === 'gemini-helium') {
          primaryQuotaHit = true;
          continue;
        }
        throw new Error(formatGeminiError(err));
      }
      if (!isTransientOverloadError(err)) {
        throw new Error(formatGeminiError(err));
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

function isToolUnsupportedError(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err || '')).toLowerCase();
  return (
    msg.includes('google_search') ||
    msg.includes('tool') && (msg.includes('not supported') || msg.includes('invalid') || msg.includes('unknown'))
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

  const callModel = async (model: string, withSearch: boolean) => {
    const interaction = await ai.interactions.create({
      model,
      input: options.prompt,
      system_instruction: baseSystem,
      generation_config: options.thinkingLevel ? { thinking_level: options.thinkingLevel } : undefined,
      ...(withSearch ? { tools: [{ type: 'google_search' as const }] } : {}),
      store: false,
    });

    const out = interaction.output_text?.trim();
    if (!out) {
      throw new Error('Layanan AI tidak mengembalikan teks. Silakan coba ulangi permintaan Anda.');
    }
    const sources = withSearch ? extractCitationSources(interaction) : [];
    return { text: out, sources, grounded: withSearch && sources.length > 0 };
  };

  try {
    return await runWithRetryAndFallback((model) =>
      callModel(model, Boolean(options.enableSearchGrounding))
    );
  } catch (err) {
    if (options.enableSearchGrounding && isToolUnsupportedError(err)) {
      return runWithRetryAndFallback((model) => callModel(model, false));
    }
    throw err;
  }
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

  const raw = await runWithRetryAndFallback(async (model) => {
    const interaction = await ai.interactions.create({
      model,
      input: options.prompt,
      system_instruction:
        options.systemInstruction ||
        'Anda adalah sutradara media pembelajaran digital SMAN 2 BUAY BAHUGA. Kembalikan JSON valid sesuai skema dalam Bahasa Indonesia baku dan edukatif.',
      generation_config: options.thinkingLevel ? { thinking_level: options.thinkingLevel } : undefined,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: options.schema,
      },
      store: false,
    });

    const out = interaction.output_text?.trim();
    if (!out) {
      throw new Error('Layanan AI tidak mengembalikan struktur video. Silakan coba ulangi.');
    }
    return out;
  });

  try {
    return JSON.parse(raw) as T;
  } catch {
    throw new Error('Hasil struktur adegan dari AI tidak valid. Silakan coba ulangi prompt Anda.');
  }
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

  const raw = await runWithRetryAndFallback(async (model) => {
    const interaction = await ai.interactions.create({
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
    });

    const out = interaction.output_text?.trim();
    if (!out) {
      throw new Error('Layanan AI tidak berhasil membaca teks dari foto. Pastikan foto cukup terang dan fokus.');
    }
    return out;
  });

  try {
    return JSON.parse(raw) as T;
  } catch {
    throw new Error('Hasil pembacaan foto notulen tidak valid. Silakan coba ulangi dengan foto yang lebih jelas.');
  }
}

