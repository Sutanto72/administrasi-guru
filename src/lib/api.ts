// Token disimpan HANYA di memori JS/React (tidak di localStorage/sessionStorage)
let inMemoryAccessToken: string | null = null;

export function setAccessToken(token: string | null) {
  inMemoryAccessToken = token;
}

export function getAccessToken(): string | null {
  return inMemoryAccessToken;
}

export class ApiError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const method = String(options.method || 'GET').toUpperCase();
  const isIdempotentGet = method === 'GET';
  const isAiEndpoint =
    path.includes('/api/ai/') ||
    path.includes('/api/bahan-bacaan/generate') ||
    path.includes('/api/bank-soal/generate-from-book') ||
    path.includes('/api/bank-soal/extract') ||
    path.includes('/api/bahan-ajar/extract') ||
    path.includes('/api/tugas-kelompok/extract') ||
    path.includes('/api/osn/staff/generate-explanation');
  // AI: harus lebih besar dari AI_TOTAL_BUDGET_MS (110 detik) di server/gemini.ts
  const timeoutMs = isAiEndpoint ? 125000 : 25000;
  const maxAttempts = isIdempotentGet ? 2 : 1;

  let lastErr: unknown = null;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const controller = new AbortController();
    const timer = typeof window !== 'undefined' ? window.setTimeout(() => controller.abort(), timeoutMs) : null;

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...((options.headers as Record<string, string>) || {}),
      };

      if (inMemoryAccessToken) {
        headers.Authorization = `Bearer ${inMemoryAccessToken}`;
      }

      const response = await fetch(path, {
        ...options,
        headers,
        signal: options.signal || controller.signal,
      });

      if (
        isIdempotentGet &&
        attempt < maxAttempts - 1 &&
        (response.status === 429 || response.status === 502 || response.status === 503 || response.status === 504)
      ) {
        const jitterMs = 250 + Math.floor(Math.random() * 450);
        await new Promise((resolve) => setTimeout(resolve, jitterMs));
        continue;
      }

      let payload: Record<string, unknown> = {};
      try {
        payload = (await response.json()) as Record<string, unknown>;
      } catch {
        payload = {};
      }

      if (!response.ok) {
        throw new ApiError(
          response.status,
          String(payload.error || 'REQUEST_FAILED'),
          String(payload.message || `Permintaan gagal dengan kode HTTP ${response.status}.`)
        );
      }

      return payload as T;
    } catch (err) {
      lastErr = err;
      if (err instanceof ApiError) throw err;
      const isAbort = err instanceof DOMException && err.name === 'AbortError';
      if (isAbort) {
        throw new ApiError(
          408,
          'REQUEST_TIMEOUT',
          'Server membutuhkan waktu terlalu lama merespons (jaringan padat). Silakan coba beberapa saat lagi.'
        );
      }
      if (isIdempotentGet && attempt < maxAttempts - 1) {
        const jitterMs = 300 + Math.floor(Math.random() * 500);
        await new Promise((resolve) => setTimeout(resolve, jitterMs));
        continue;
      }
      throw err;
    } finally {
      if (timer !== null) window.clearTimeout(timer);
    }
  }

  throw lastErr instanceof Error ? lastErr : new Error('Gagal terhubung ke server.');
}
