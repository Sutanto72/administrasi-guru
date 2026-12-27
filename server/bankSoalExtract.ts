import dns from 'dns/promises';
import net from 'net';
import zlib from 'zlib';

export type ExtractOptionKey = 'A' | 'B' | 'C' | 'D' | 'E';
const OPTION_KEYS: ExtractOptionKey[] = ['A', 'B', 'C', 'D', 'E'];

export interface ExtractedRawQuestion {
  type?: string;
  difficulty?: string;
  topic?: string;
  tpCode?: string;
  questionText?: string;
  options?: Array<{ key?: string; text?: string }>;
  correctAnswer?: string;
  explanation?: string;
  modelAnswer?: string;
  rubric?: string;
}

export interface NormalizedExtractedQuestion {
  id: string;
  subjectName: string;
  type: 'PG' | 'Uraian';
  difficulty: 'Mudah' | 'Sedang' | 'Sulit';
  topic: string;
  tpCode?: string;
  semesterTag: 'Ganjil' | 'Genap' | 'Semua';
  questionText: string;
  options?: Array<{ key: ExtractOptionKey; text: string }>;
  correctAnswer?: ExtractOptionKey;
  explanation?: string;
  modelAnswer?: string;
  rubric?: string;
  isAiGenerated: true;
}

function isBlockedIpv4(ip: string): boolean {
  const parts = ip.split('.').map((p) => Number(p));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0) return true; // 0.0.0.0/8
  if (a === 10) return true; // 10.0.0.0/8 private
  if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT 100.64.0.0/10
  if (a === 127) return true; // loopback
  if (a === 169 && b === 254) return true; // link-local / cloud metadata
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12 private
  if (a === 192 && b === 0 && parts[2] === 0) return true; // IETF protocol assignments
  if (a === 192 && b === 168) return true; // 192.168.0.0/16 private
  if (a === 198 && (b === 18 || b === 19)) return true; // benchmarking
  if (a >= 224) return true; // multicast & reserved
  return false;
}

export function isBlockedIpAddress(rawIp: string): boolean {
  const ip = rawIp.trim().toLowerCase();
  const family = net.isIP(ip);
  if (family === 4) return isBlockedIpv4(ip);
  if (family === 6) {
    if (ip === '::' || ip === '::1') return true;
    if (ip.startsWith('::ffff:')) {
      const mapped = ip.slice(7);
      if (net.isIP(mapped) === 4) return isBlockedIpv4(mapped);
      const hexParts = mapped.split(':');
      if (hexParts.length === 2) {
        const hi = parseInt(hexParts[0], 16);
        const lo = parseInt(hexParts[1], 16);
        if (Number.isFinite(hi) && Number.isFinite(lo)) {
          const ipv4 = `${(hi >> 8) & 0xff}.${hi & 0xff}.${(lo >> 8) & 0xff}.${lo & 0xff}`;
          return isBlockedIpv4(ipv4);
        }
      }
      return true;
    }
    if (ip.startsWith('fc') || ip.startsWith('fd')) return true; // ULA fc00::/7
    if (ip.startsWith('fe8') || ip.startsWith('fe9') || ip.startsWith('fea') || ip.startsWith('feb')) {
      return true; // link-local fe80::/10
    }
    if (ip.startsWith('ff')) return true; // multicast
    return false;
  }
  return true;
}

async function assertSafeExternalUrl(rawUrl: string): Promise<URL> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error('Format link soal tidak valid. Pastikan diawali https:// atau http://');
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('Hanya link web http:// atau https:// yang diizinkan.');
  }
  if (parsed.username || parsed.password) {
    throw new Error('Link tidak boleh mengandung kredensial pengguna.');
  }

  const host = parsed.hostname.toLowerCase();
  if (!host || host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal')) {
    throw new Error('Alamat link lokal atau internal tidak dapat diakses.');
  }

  const literalFamily = net.isIP(host);
  if (literalFamily !== 0) {
    if (isBlockedIpAddress(host)) {
      throw new Error('Alamat IP privat atau lokal tidak diizinkan.');
    }
    return parsed;
  }

  let records: Array<{ address: string }>;
  try {
    records = await dns.lookup(host, { all: true, verbatim: false });
  } catch {
    throw new Error('Domain link soal tidak ditemukan. Periksa kembali alamat tautannya.');
  }

  if (!records || records.length === 0) {
    throw new Error('Alamat server link soal tidak dapat diresolusi.');
  }
  for (const rec of records) {
    if (isBlockedIpAddress(rec.address)) {
      throw new Error('Link mengarah ke jaringan privat/lokal dan diblokir demi keamanan.');
    }
  }
  return parsed;
}

export function normalizeExternalQuestionUrl(rawUrl: string): { fetchUrl: string; sourceHint: string } {
  const trimmed = rawUrl.trim();
  const docsMatch = trimmed.match(/docs\.google\.com\/document\/d\/([a-zA-Z0-9_-]+)/);
  if (docsMatch?.[1]) {
    return {
      fetchUrl: `https://docs.google.com/document/d/${docsMatch[1]}/export?format=txt`,
      sourceHint: 'Google Docs (ekspor teks)',
    };
  }
  const sheetMatch = trimmed.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
  if (sheetMatch?.[1]) {
    return {
      fetchUrl: `https://docs.google.com/spreadsheets/d/${sheetMatch[1]}/export?format=csv`,
      sourceHint: 'Google Sheets (ekspor CSV)',
    };
  }
  const driveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveMatch?.[1]) {
    return {
      fetchUrl: `https://drive.google.com/uc?export=download&id=${driveMatch[1]}`,
      sourceHint: 'Google Drive (file publik)',
    };
  }
  if (trimmed.includes('docs.google.com/forms/')) {
    return {
      fetchUrl: trimmed,
      sourceHint: 'Google Forms',
    };
  }
  return {
    fetchUrl: trimmed,
    sourceHint: 'Halaman Web Publik',
  };
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/&#(\d+);/g, (_m, code) => {
      const n = Number(code);
      return Number.isFinite(n) && n >= 32 && n <= 1114111 ? String.fromCodePoint(n) : ' ';
    });
}

function htmlToReadableText(html: string): string {
  const withoutNoise = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|tr|h[1-6]|section|article|blockquote|td|th)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ');
  return decodeHtmlEntities(withoutNoise)
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function readResponseTextWithLimit(response: globalThis.Response, maxBytes: number): Promise<string> {
  if (!response.body) {
    const raw = await response.text();
    return raw.slice(0, maxBytes);
  }
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      const remaining = maxBytes - total;
      if (remaining <= 0) {
        await reader.cancel().catch(() => undefined);
        break;
      }
      chunks.push(value.byteLength > remaining ? value.slice(0, remaining) : value);
      total += Math.min(value.byteLength, remaining);
    }
  }
  return Buffer.concat(chunks.map((c) => Buffer.from(c))).toString('utf8');
}

export async function fetchSafeQuestionUrlText(rawUrl: string): Promise<{
  text: string;
  finalUrl: string;
  sourceHint: string;
}> {
  const { fetchUrl, sourceHint } = normalizeExternalQuestionUrl(rawUrl);
  let currentUrl = await assertSafeExternalUrl(fetchUrl);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12_000);

  try {
    let response: globalThis.Response | null = null;
    for (let hop = 0; hop <= 4; hop++) {
      response = await fetch(currentUrl.toString(), {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'User-Agent': 'SMAN2BB-BankSoal-Importer/1.0',
          Accept: 'text/plain, text/html, text/csv, application/xhtml+xml, application/json;q=0.9, */*;q=0.2',
        },
      });

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get('location');
        if (!location) {
          throw new Error('Link melakukan pengalihan halaman yang tidak lengkap.');
        }
        const resolved = new URL(location, currentUrl).toString();
        currentUrl = await assertSafeExternalUrl(resolved);
        continue;
      }
      break;
    }

    if (!response) {
      throw new Error('Tidak dapat terhubung ke alamat link soal.');
    }

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        throw new Error(
          'Link bersifat privat atau memerlukan izin masuk. Ubah akses link menjadi "Siapa saja yang memiliki link" (publik), atau salin teks/unggah foto soalnya.',
        );
      }
      throw new Error(`Link soal tidak dapat dibaca (status HTTP ${response.status}).`);
    }

    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    if (
      contentType.includes('application/pdf') ||
      contentType.includes('image/') ||
      contentType.includes('application/octet-stream') ||
      contentType.includes('video/') ||
      contentType.includes('audio/')
    ) {
      throw new Error(
        'Link mengarah ke file PDF/gambar/biner. Untuk foto/halaman PDF, silakan tangkap layar atau unggah lewat tab Foto Soal, atau salin teksnya ke tab Impor File / Teks.',
      );
    }

    const rawBody = await readResponseTextWithLimit(response, 1_500_000);
    const isHtml = contentType.includes('text/html') || contentType.includes('xhtml') || /^\s*<!doctype\s+html/i.test(rawBody);
    const readable = isHtml ? htmlToReadableText(rawBody) : rawBody.trim();

    if (
      (currentUrl.hostname.includes('accounts.google.com') || /sign in to continue to google|masuk - akun google/i.test(readable)) &&
      readable.length < 3000
    ) {
      throw new Error(
        'Link Google ini masih memerlukan login. Atur berbagi menjadi "Siapa saja yang memiliki link", lalu coba lagi.',
      );
    }

    if (readable.length < 25) {
      throw new Error(
        'Isi teks pada link terlalu pendek atau dimuat secara dinamis (JavaScript). Silakan salin teks soal ke tab Impor File / Teks atau unggah fotonya.',
      );
    }

    return {
      text: readable.slice(0, 35_000),
      finalUrl: currentUrl.toString(),
      sourceHint,
    };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error('Waktu tunggu pengambilan link habis (12 detik). Pastikan link dapat diakses publik.');
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Ekstraksi teks aman dari file .docx (arsip ZIP berisi word/document.xml)
 * tanpa dependensi tambahan, dengan batas ukuran dekompresi untuk keamanan.
 */
export function extractDocxTextFromBase64(dataBase64: string): string {
  const clean = dataBase64.replace(/^data:[^;]+;base64,/, '').trim();
  const buf = Buffer.from(clean, 'base64');
  if (buf.length < 30 || buf.length > 4_500_000) {
    throw new Error('Ukuran file .docx tidak valid atau melebihi batas 4 MB.');
  }

  let offset = 0;
  let documentXml: string | null = null;
  const maxEntries = 200;

  for (let i = 0; i < maxEntries && offset + 30 <= buf.length; i++) {
    const sig = buf.readUInt32LE(offset);
    if (sig !== 0x04034b50) break; // local file header

    const compression = buf.readUInt16LE(offset + 8);
    const compressedSize = buf.readUInt32LE(offset + 18);
    const uncompressedSize = buf.readUInt32LE(offset + 22);
    const nameLen = buf.readUInt16LE(offset + 26);
    const extraLen = buf.readUInt16LE(offset + 28);
    const nameStart = offset + 30;
    const dataStart = nameStart + nameLen + extraLen;

    if (dataStart > buf.length) break;
    const fileName = buf.subarray(nameStart, nameStart + nameLen).toString('utf8');

    // Abaikan data descriptor streaming yang panjangnya 0 pada header lokal
    if (compressedSize === 0 && (buf.readUInt16LE(offset + 6) & 0x0008) !== 0) {
      break;
    }

    const dataEnd = dataStart + compressedSize;
    if (dataEnd > buf.length) break;

    if (fileName === 'word/document.xml') {
      if (uncompressedSize > 2_500_000) {
        throw new Error('Isi dokumen Word terlalu besar untuk diproses sekaligus.');
      }
      const rawEntry = buf.subarray(dataStart, dataEnd);
      if (compression === 0) {
        documentXml = rawEntry.toString('utf8');
      } else if (compression === 8) {
        const inflated = zlib.inflateRawSync(rawEntry, { maxOutputLength: 2_500_000 });
        documentXml = inflated.toString('utf8');
      } else {
        throw new Error('Metode kompresi file .docx tidak didukung.');
      }
      break;
    }

    offset = dataEnd;
  }

  // Cadangan pencarian lewat Central Directory jika local header menggunakan data descriptor
  if (!documentXml) {
    let eocdOffset = -1;
    const minOffset = Math.max(0, buf.length - 65_557);
    for (let pos = buf.length - 22; pos >= minOffset; pos--) {
      if (buf.readUInt32LE(pos) === 0x06054b50) {
        eocdOffset = pos;
        break;
      }
    }
    if (eocdOffset >= 0) {
      const cdEntries = buf.readUInt16LE(eocdOffset + 10);
      let cdOffset = buf.readUInt32LE(eocdOffset + 16);
      for (let i = 0; i < cdEntries && cdOffset + 46 <= buf.length; i++) {
        if (buf.readUInt32LE(cdOffset) !== 0x02014b50) break;
        const compression = buf.readUInt16LE(cdOffset + 10);
        const compressedSize = buf.readUInt32LE(cdOffset + 20);
        const uncompressedSize = buf.readUInt32LE(cdOffset + 24);
        const nameLen = buf.readUInt16LE(cdOffset + 28);
        const extraLen = buf.readUInt16LE(cdOffset + 30);
        const commentLen = buf.readUInt16LE(cdOffset + 32);
        const localHeaderOffset = buf.readUInt32LE(cdOffset + 42);
        const fileName = buf.subarray(cdOffset + 46, cdOffset + 46 + nameLen).toString('utf8');
        if (fileName === 'word/document.xml') {
          if (uncompressedSize > 2_500_000) {
            throw new Error('Isi dokumen Word terlalu besar untuk diproses sekaligus.');
          }
          if (localHeaderOffset + 30 <= buf.length && buf.readUInt32LE(localHeaderOffset) === 0x04034b50) {
            const lhNameLen = buf.readUInt16LE(localHeaderOffset + 26);
            const lhExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
            const entryStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
            const entryEnd = entryStart + compressedSize;
            if (entryEnd <= buf.length) {
              const rawEntry = buf.subarray(entryStart, entryEnd);
              if (compression === 0) {
                documentXml = rawEntry.toString('utf8');
              } else if (compression === 8) {
                documentXml = zlib.inflateRawSync(rawEntry, { maxOutputLength: 2_500_000 }).toString('utf8');
              }
            }
          }
          break;
        }
        cdOffset += 46 + nameLen + extraLen + commentLen;
      }
    }
  }

  if (!documentXml) {
    throw new Error('File tidak berisi struktur dokumen Word (.docx) yang valid. Gunakan file .docx standar atau salin teksnya.');
  }

  const text = decodeHtmlEntities(
    documentXml
      .replace(/<w:tab\s*\/>/g, '\t')
      .replace(/<w:br\s*[^>]*\/>/g, '\n')
      .replace(/<\/w:p>/g, '\n')
      .replace(/<\/w:tr>/g, '\n')
      .replace(/<\/w:tc>/g, ' | ')
      .replace(/<[^>]+>/g, ''),
  )
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (text.length < 15) {
    throw new Error('Dokumen Word tampak kosong atau hanya berisi gambar. Bila soal berupa gambar di Word, unggah tangkapan layarnya lewat tab Foto Soal.');
  }

  return text.slice(0, 35_000);
}

export function normalizeExtractedQuestions(
  rawItems: ExtractedRawQuestion[],
  fallbackSubject: string,
  fallbackSemester: 'Ganjil' | 'Genap',
): NormalizedExtractedQuestion[] {
  const stamp = Date.now();
  const results: NormalizedExtractedQuestion[] = [];

  rawItems.forEach((item, idx) => {
    const qText = String(item.questionText || '').trim();
    if (qText.length < 5) return;

    const rawType = String(item.type || '').trim().toLowerCase();
    const isPg =
      rawType === 'pg' ||
      rawType.includes('pilihan') ||
      rawType.includes('ganda') ||
      (Array.isArray(item.options) && item.options.length >= 4 && !rawType.includes('uraian') && !rawType.includes('esai'));

    const rawDiff = String(item.difficulty || '').trim().toLowerCase();
    const difficulty: 'Mudah' | 'Sedang' | 'Sulit' =
      rawDiff.includes('sulit') || rawDiff.includes('hots')
        ? 'Sulit'
        : rawDiff.includes('mudah') || rawDiff.includes('lots')
          ? 'Mudah'
          : 'Sedang';

    const topic = String(item.topic || 'Materi Esensial').trim().slice(0, 140) || 'Materi Esensial';
    const tpCode = typeof item.tpCode === 'string' && item.tpCode.trim() ? item.tpCode.trim().slice(0, 32) : undefined;

    if (isPg) {
      const incoming = Array.isArray(item.options) ? item.options : [];
      const optMap = new Map<ExtractOptionKey, string>();
      incoming.forEach((opt, optIdx) => {
        const keyCandidate = String(opt?.key || OPTION_KEYS[optIdx] || '')
          .trim()
          .toUpperCase()
          .slice(0, 1) as ExtractOptionKey;
        const text = String(opt?.text || '').trim();
        if (OPTION_KEYS.includes(keyCandidate) && text) {
          optMap.set(keyCandidate, text.slice(0, 580));
        }
      });

      const options: Array<{ key: ExtractOptionKey; text: string }> = OPTION_KEYS.map((key) => ({
        key,
        text: optMap.get(key) || `Pilihan alternatif ${key} (mohon periksa guru)`,
      }));

      const rawKey = String(item.correctAnswer || 'A')
        .trim()
        .toUpperCase()
        .replace(/[^A-E]/g, '')
        .slice(0, 1) as ExtractOptionKey;
      const correctAnswer: ExtractOptionKey = OPTION_KEYS.includes(rawKey) ? rawKey : 'A';
      const explanation =
        String(item.explanation || '').trim().slice(0, 1400) ||
        `Jawaban yang tepat adalah opsi ${correctAnswer} sesuai konsep utama pada topik ${topic}.`;

      results.push({
        id: `imp-${stamp}-${idx + 1}`,
        subjectName: fallbackSubject,
        type: 'PG',
        difficulty,
        topic,
        tpCode,
        semesterTag: fallbackSemester,
        questionText: qText.slice(0, 2400),
        options,
        correctAnswer,
        explanation,
        isAiGenerated: true,
      });
    } else {
      const modelAnswer =
        String(item.modelAnswer || item.explanation || '').trim().slice(0, 1800) ||
        'Uraikan jawaban secara sistematis berdasarkan konsep utama yang dipelajari.';
      const rubric =
        String(item.rubric || '').trim().slice(0, 1400) ||
        'Ketepatan konsep (50%), kelengkapan argumentasi/langkah penyelesaian (30%), keruntutan bahasa (20%).';

      results.push({
        id: `imp-${stamp}-${idx + 1}`,
        subjectName: fallbackSubject,
        type: 'Uraian',
        difficulty,
        topic,
        tpCode,
        semesterTag: fallbackSemester,
        questionText: qText.slice(0, 2400),
        modelAnswer,
        rubric,
        isAiGenerated: true,
      });
    }
  });

  return results;
}
