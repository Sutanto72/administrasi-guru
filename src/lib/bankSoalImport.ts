import * as XLSX from 'xlsx';
import type {
  BankSoalDifficulty,
  BankSoalOptionKey,
  BankSoalQuestion,
} from './bankSoalTypes';

const OPTION_KEYS: BankSoalOptionKey[] = ['A', 'B', 'C', 'D', 'E'];

export interface CompressedQuestionPhoto {
  id: string;
  name: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  dataBase64: string;
  previewUrl: string;
  sizeKb: number;
}

export async function compressQuestionImageFile(file: File): Promise<CompressedQuestionPhoto> {
  if (!file.type.startsWith('image/')) {
    throw new Error(`File "${file.name}" bukan gambar. Pilih foto berformat JPG, PNG, atau WebP.`);
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error(`Gagal membaca file "${file.name}".`));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error(`Gambar "${file.name}" tidak dapat dimuat.`));
    el.src = dataUrl;
  });

  const maxDim = 1600;
  let { width, height } = img;
  if (width > maxDim || height > maxDim) {
    if (width >= height) {
      height = Math.round((height * maxDim) / width);
      width = maxDim;
    } else {
      width = Math.round((width * maxDim) / height);
      height = maxDim;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, width);
  canvas.height = Math.max(1, height);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Perangkat tidak mendukung pemrosesan gambar di browser.');
  }
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  const outDataUrl = canvas.toDataURL('image/jpeg', 0.82);
  const base64 = outDataUrl.replace(/^data:image\/jpeg;base64,/, '');
  const sizeKb = Math.max(1, Math.round((base64.length * 3) / 4 / 1024));

  return {
    id: `photo-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    name: file.name,
    mimeType: 'image/jpeg',
    dataBase64: base64,
    previewUrl: outDataUrl,
    sizeKb,
  };
}

export function downloadBankSoalExcelTemplate(subjectName: string, presetLabel: string): void {
  const safeSubject = subjectName.replace(/[^a-zA-Z0-9]+/g, '_');
  const safePreset = presetLabel.replace(/[^a-zA-Z0-9]+/g, '_');

  const rows = [
    {
      Jenis: 'PG',
      Kesulitan: 'Sedang',
      Topik: 'Konsep Dasar',
      Pertanyaan: `Contoh soal Pilihan Ganda untuk ${subjectName}. Kosongkan kolom Kunci/Pembahasan jika ingin dibuatkan otomatis oleh aplikasi.`,
      'Opsi A': 'Pilihan jawaban A',
      'Opsi B': 'Pilihan jawaban B',
      'Opsi C': 'Pilihan jawaban C',
      'Opsi D': 'Pilihan jawaban D',
      'Opsi E': 'Pilihan jawaban E',
      Kunci: 'A',
      'Pembahasan / Jawaban Ideal': 'Contoh pembahasan singkat mengapa opsi A paling tepat.',
      'Rubrik (Uraian)': '',
    },
    {
      Jenis: 'Uraian',
      Kesulitan: 'Sulit',
      Topik: 'Analisis & Penerapan',
      Pertanyaan: `Contoh soal Uraian untuk ${subjectName}. Jelaskan langkah penyelesaian atau analisis Anda secara sistematis!`,
      'Opsi A': '',
      'Opsi B': '',
      'Opsi C': '',
      'Opsi D': '',
      'Opsi E': '',
      Kunci: '',
      'Pembahasan / Jawaban Ideal': '',
      'Rubrik (Uraian)': 'Ketepatan konsep (50%), langkah analisis (30%), kejelasan bahasa (20%).',
    },
  ];

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(rows);
  ws['!cols'] = [
    { wch: 10 },
    { wch: 12 },
    { wch: 22 },
    { wch: 48 },
    { wch: 24 },
    { wch: 24 },
    { wch: 24 },
    { wch: 24 },
    { wch: 24 },
    { wch: 10 },
    { wch: 42 },
    { wch: 36 },
  ];
  XLSX.utils.book_append_sheet(wb, ws, 'Template Soal');
  XLSX.writeFile(wb, `Template_Bank_Soal_${safeSubject}_${safePreset}.xlsx`);
}

function getField(row: Record<string, unknown>, candidates: string[]): string {
  const entries = Object.entries(row);
  for (const cand of candidates) {
    const found = entries.find(([k]) => k.trim().toLowerCase() === cand);
    if (found && found[1] !== undefined && found[1] !== null) {
      return String(found[1]).trim();
    }
  }
  for (const cand of candidates) {
    const found = entries.find(([k]) => k.trim().toLowerCase().includes(cand));
    if (found && found[1] !== undefined && found[1] !== null) {
      return String(found[1]).trim();
    }
  }
  return '';
}

export interface SpreadsheetParseResult {
  structuredQuestions: BankSoalQuestion[];
  missingKeyOrExplanationCount: number;
  rawTextForAi: string;
}

export async function parseSpreadsheetQuestions(
  file: File,
  subjectName: string,
  semester: 'Ganjil' | 'Genap',
): Promise<SpreadsheetParseResult> {
  const buffer = await file.arrayBuffer();
  const wb = XLSX.read(buffer, { type: 'array' });
  const firstSheetName = wb.SheetNames[0];
  if (!firstSheetName) {
    throw new Error('File Excel/CSV tidak memiliki lembar kerja (sheet).');
  }
  const sheet = wb.Sheets[firstSheetName];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: '' });

  if (rows.length === 0) {
    throw new Error('Isi tabel pada file Excel/CSV masih kosong.');
  }

  const stamp = Date.now();
  const structuredQuestions: BankSoalQuestion[] = [];
  let missingKeyOrExplanationCount = 0;

  rows.forEach((row, idx) => {
    const qText = getField(row, ['pertanyaan', 'soal', 'question', 'rumusan soal', 'butir soal']);
    if (qText.length < 4) return;

    const rawType = getField(row, ['jenis', 'tipe', 'type']).toLowerCase();
    const optA = getField(row, ['opsi a', 'pilihan a', 'jawaban a', 'a']);
    const optB = getField(row, ['opsi b', 'pilihan b', 'jawaban b', 'b']);
    const optC = getField(row, ['opsi c', 'pilihan c', 'jawaban c', 'c']);
    const optD = getField(row, ['opsi d', 'pilihan d', 'jawaban d', 'd']);
    const optE = getField(row, ['opsi e', 'pilihan e', 'jawaban e', 'e']);
    const isPg =
      rawType.includes('pg') ||
      rawType.includes('pilihan') ||
      rawType.includes('ganda') ||
      (!rawType.includes('uraian') && !rawType.includes('esai') && Boolean(optA && optB));

    const rawDiff = getField(row, ['kesulitan', 'tingkat', 'level', 'difficulty']).toLowerCase();
    const difficulty: BankSoalDifficulty = rawDiff.includes('sulit') || rawDiff.includes('hots')
      ? 'Sulit'
      : rawDiff.includes('mudah') || rawDiff.includes('lots')
        ? 'Mudah'
        : 'Sedang';

    const topic = getField(row, ['topik', 'materi', 'indikator', 'tp']) || 'Materi Esensial';
    const rawKey = getField(row, ['kunci', 'kunci jawaban', 'answer', 'correct']).toUpperCase().replace(/[^A-E]/g, '').slice(0, 1);
    const exp = getField(row, ['pembahasan / jawaban ideal', 'pembahasan', 'jawaban ideal', 'explanation', 'model']);
    const rubric = getField(row, ['rubrik (uraian)', 'rubrik', 'pedoman penskoran', 'rubric']);

    if (isPg) {
      const opts = [optA, optB, optC, optD, optE];
      const hasAllFive = opts.every((o) => o.trim().length > 0);
      const validKey = OPTION_KEYS.includes(rawKey as BankSoalOptionKey)
        ? (rawKey as BankSoalOptionKey)
        : undefined;
      if (!validKey || !exp || !hasAllFive) {
        missingKeyOrExplanationCount += 1;
      }
      structuredQuestions.push({
        id: `xls-${stamp}-${idx + 1}`,
        subjectName,
        type: 'PG',
        difficulty,
        topic,
        semesterTag: semester,
        questionText: qText,
        options: OPTION_KEYS.map((key, i) => ({
          key,
          text: opts[i] || '',
        })),
        correctAnswer: validKey || 'A',
        explanation: exp || undefined,
      });
    } else {
      if (!exp || !rubric) {
        missingKeyOrExplanationCount += 1;
      }
      structuredQuestions.push({
        id: `xls-${stamp}-${idx + 1}`,
        subjectName,
        type: 'Uraian',
        difficulty,
        topic,
        semesterTag: semester,
        questionText: qText,
        modelAnswer: exp || undefined,
        rubric: rubric || undefined,
      });
    }
  });

  // Bentuk teks mentah rapi agar bisa dikirim ke AI jika format kolom berbeda atau kunci kosong
  const rawTextForAi = rows
    .slice(0, 45)
    .map((row, i) => {
      const pairs = Object.entries(row)
        .filter(([, v]) => String(v ?? '').trim().length > 0)
        .map(([k, v]) => `${k}: ${String(v).trim()}`);
      return `Baris ${i + 1}: ${pairs.join(' | ')}`;
    })
    .join('\n')
    .slice(0, 32_000);

  return {
    structuredQuestions,
    missingKeyOrExplanationCount,
    rawTextForAi,
  };
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const res = String(reader.result || '');
      const idx = res.indexOf(',');
      resolve(idx >= 0 ? res.slice(idx + 1) : res);
    };
    reader.onerror = () => reject(new Error(`Gagal membaca file "${file.name}".`));
    reader.readAsDataURL(file);
  });
}
