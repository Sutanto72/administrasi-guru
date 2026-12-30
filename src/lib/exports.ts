import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Table } from 'docx';
import { saveAs } from 'file-saver';
import { formatIndonesianDateOnly, SCHOOL_IDENTITY } from './constants';
import { publishExportedDocument } from './exportShareBridge';
import { buildOfficialKopSuratWordTable, drawOfficialKopSuratPdf } from './kopSurat';

export interface ParsedStudentRow {
  full_name: string;
  nisn: string;
  class_name: string;
  nis?: string;
  gender?: string;
  birth_place?: string;
  birth_date?: string;
  address?: string;
  guardian_name?: string;
  guardian_phone?: string;
  isDuplicate?: boolean;
  error?: string;
}

export interface StudentTemplateSeedRow {
  full_name: string;
  nisn: string;
  class_name: string;
  gender?: string | null;
  birth_place?: string | null;
  birth_date?: string | null;
  address?: string | null;
  nis?: string | null;
  guardian_name?: string | null;
  guardian_phone?: string | null;
}

const MONTH_MAP_ID: Record<string, number> = {
  jan: 1, januari: 1, january: 1,
  feb: 2, februari: 2, february: 2,
  mar: 3, maret: 3, march: 3,
  apr: 4, april: 4,
  mei: 5, may: 5,
  jun: 6, juni: 6, june: 6,
  jul: 7, juli: 7, july: 7,
  agu: 8, agt: 8, agustus: 8, aug: 8, august: 8,
  sep: 9, sept: 9, september: 9,
  okt: 10, oktober: 10, oct: 10, october: 10,
  nov: 11, november: 11,
  des: 12, desember: 12, dec: 12, december: 12,
};

function isValidYmd(y: number, m: number, d: number): boolean {
  if (y < 1900 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function normalizeImportBirthDate(raw: unknown): string {
  const s = String(raw ?? '').trim();
  if (!s) return '';

  // YYYY-MM-DD atau YYYY/MM/DD
  const ymd = s.match(/^(\d{4})[\/\-\.](\d{1,2})[\/\-\.](\d{1,2})$/);
  if (ymd) {
    const y = Number(ymd[1]);
    const m = Number(ymd[2]);
    const d = Number(ymd[3]);
    if (isValidYmd(y, m, d)) {
      return `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    }
    return '';
  }

  // DD/MM/YYYY atau DD-MM-YYYY atau M/D/YY dari Excel
  const dmy = s.match(/^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{2,4})$/);
  if (dmy) {
    const a = Number(dmy[1]);
    const b = Number(dmy[2]);
    let y = Number(dmy[3]);
    if (y < 100) y += y >= 50 ? 1900 : 2000;
    if (isValidYmd(y, b, a)) {
      return `${String(y).padStart(4, '0')}-${String(b).padStart(2, '0')}-${String(a).padStart(2, '0')}`;
    }
    if (isValidYmd(y, a, b)) {
      return `${String(y).padStart(4, '0')}-${String(a).padStart(2, '0')}-${String(b).padStart(2, '0')}`;
    }
    return '';
  }

  // DD NamaBulan YYYY (contoh: 4 September 2008 / 24 Jul 2009)
  const textDate = s.match(/^(\d{1,2})\s+([A-Za-z\.]+)\s+(\d{4})$/);
  if (textDate) {
    const d = Number(textDate[1]);
    const mKey = textDate[2].toLowerCase().replace(/\./g, '');
    const y = Number(textDate[3]);
    const m = MONTH_MAP_ID[mKey];
    if (m && isValidYmd(y, m, d)) {
      return `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    }
  }

  // Serial angka tanggal Excel
  if (/^\d{4,6}$/.test(s)) {
    const serial = Number(s);
    if (serial > 10000 && serial < 90000) {
      const utc = new Date(Math.round((serial - 25569) * 86400 * 1000));
      if (!Number.isNaN(utc.getTime())) {
        return utc.toISOString().slice(0, 10);
      }
    }
  }

  return '';
}

function normalizeImportGender(raw: unknown): string {
  const g = String(raw ?? '').trim().toUpperCase();
  if (!g) return '';
  if (g === 'L' || g.startsWith('LAKI') || g === 'PRIA' || g === 'M' || g === 'MALE') return 'L';
  if (g === 'P' || g.startsWith('PEREMPUAN') || g.startsWith('WANITA') || g === 'F' || g === 'FEMALE') return 'P';
  return '';
}

function splitCombinedTtl(combined: string): { place: string; date: string } {
  const cleaned = combined.trim();
  if (!cleaned) return { place: '', date: '' };
  const commaIdx = cleaned.indexOf(',');
  if (commaIdx > 0) {
    const place = cleaned.slice(0, commaIdx).trim();
    const datePart = cleaned.slice(commaIdx + 1).trim();
    return { place, date: normalizeImportBirthDate(datePart) || datePart };
  }
  const asDate = normalizeImportBirthDate(cleaned);
  if (asDate) return { place: '', date: asDate };
  return { place: cleaned, date: '' };
}

function formatTextColumnsInSheet(ws: XLSX.WorkSheet, colLetters: string[], rowCount: number) {
  for (let r = 2; r <= rowCount + 1; r++) {
    for (const col of colLetters) {
      const addr = `${col}${r}`;
      const cell = ws[addr];
      if (cell) {
        cell.t = 's';
        cell.z = '@';
      }
    }
  }
}

function appendStudentTemplateInstructions(wb: XLSX.WorkBook) {
  const notes = [
    { Kolom: 'Nama', Wajib: 'Wajib', Keterangan: 'Nama lengkap siswa sesuai ijazah/Dapodik.' },
    { Kolom: 'NISN', Wajib: 'Wajib', Keterangan: 'Tepat 10 digit angka (angka 0 di depan tetap aman karena berformat teks).' },
    { Kolom: 'Kelas', Wajib: 'Wajib', Keterangan: 'Contoh: X1, X2, XI1, XII10.' },
    { Kolom: 'JK', Wajib: 'Opsional', Keterangan: 'Isi L (Laki-laki) atau P (Perempuan). Jika dikosongkan saat update, data lama tetap aman.' },
    { Kolom: 'Tempat Lahir', Wajib: 'Opsional', Keterangan: 'Contoh: WAY KANAN atau GARUT. Digunakan otomatis di Kartu Pelajar & database.' },
    { Kolom: 'Tanggal Lahir', Wajib: 'Opsional', Keterangan: 'Format disarankan YYYY-MM-DD (contoh: 2008-09-04). Juga mendukung DD/MM/YYYY atau 4 September 2008.' },
    { Kolom: 'Alamat', Wajib: 'Opsional', Keterangan: 'Alamat lengkap siswa, contoh: Desa/Kel. Bumi Harjo, Kec. Buay Bahuga.' },
    { Kolom: 'NIS', Wajib: 'Opsional', Keterangan: 'Nomor Induk Siswa sekolah jika ada.' },
    { Kolom: 'Nama Wali', Wajib: 'Opsional', Keterangan: 'Nama orang tua/wali siswa.' },
    { Kolom: 'Kontak Wali', Wajib: 'Opsional', Keterangan: 'Nomor HP/WhatsApp orang tua/wali.' },
    { Kolom: 'Catatan Penting', Wajib: '-', Keterangan: 'Jika hanya memperbarui sebagian kelas atau melengkapi Tempat/Tgl Lahir & Alamat, jangan centang "hapus otomatis data siswa lama" saat mengimpor.' },
  ];
  const wsNotes = XLSX.utils.json_to_sheet(notes);
  wsNotes['!cols'] = [{ wch: 18 }, { wch: 10 }, { wch: 76 }];
  XLSX.utils.book_append_sheet(wb, wsNotes, 'Petunjuk Pengisian');
}

function buildStudentTemplateWorkbook(
  rows: Array<Record<string, string>>,
  sheetName: string,
): XLSX.WorkBook {
  const ws = XLSX.utils.json_to_sheet(rows, {
    header: [
      'Nama',
      'NISN',
      'Kelas',
      'JK',
      'Tempat Lahir',
      'Tanggal Lahir',
      'Alamat',
      'NIS',
      'Nama Wali',
      'Kontak Wali',
    ],
  });
  ws['!cols'] = [
    { wch: 34 }, // Nama
    { wch: 15 }, // NISN
    { wch: 10 }, // Kelas
    { wch: 6 },  // JK
    { wch: 18 }, // Tempat Lahir
    { wch: 16 }, // Tanggal Lahir
    { wch: 42 }, // Alamat
    { wch: 12 }, // NIS
    { wch: 24 }, // Nama Wali
    { wch: 16 }, // Kontak Wali
  ];
  // Paksa kolom NISN (B), Tanggal Lahir (F), NIS (H), Kontak Wali (J) berformat teks agar 0 depan & tanggal aman
  formatTextColumnsInSheet(ws, ['B', 'F', 'H', 'J'], rows.length);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName);
  appendStudentTemplateInstructions(wb);
  return wb;
}

export function downloadStudentTemplateExcel() {
  const templateRows = [
    {
      Nama: 'ANJELI KIRANA RAMADHANI',
      NISN: '0083354037',
      Kelas: 'XI1',
      JK: 'P',
      'Tempat Lahir': 'GARUT',
      'Tanggal Lahir': '2008-09-04',
      Alamat: 'Desa/Kel. Bumi Harjo, Kec. Buay Bahuga',
      NIS: '',
      'Nama Wali': '',
      'Kontak Wali': '',
    },
    {
      Nama: 'BUDI SANTOSO (Hapus 2 baris contoh ini)',
      NISN: '0091234567',
      Kelas: 'X1',
      JK: 'L',
      'Tempat Lahir': 'WAY KANAN',
      'Tanggal Lahir': '2009-05-12',
      Alamat: 'Kampung Suka Agung, Kec. Buay Bahuga',
      NIS: '',
      'Nama Wali': '',
      'Kontak Wali': '',
    },
  ];
  const wb = buildStudentTemplateWorkbook(templateRows, 'Template Siswa');
  XLSX.writeFile(wb, 'Template_Import_Siswa_Lengkap_SMAN2_Buay_Bahuga.xlsx');
}

export function downloadPrefilledStudentTemplateExcel(students: StudentTemplateSeedRow[]) {
  const rows = students.map((s) => ({
    Nama: s.full_name || '',
    NISN: s.nisn || '',
    Kelas: s.class_name || '',
    JK: s.gender === 'P' ? 'P' : s.gender === 'L' ? 'L' : '',
    'Tempat Lahir': s.birth_place || '',
    'Tanggal Lahir': s.birth_date ? String(s.birth_date).slice(0, 10) : '',
    Alamat: s.address || '',
    NIS: s.nis || '',
    'Nama Wali': s.guardian_name || '',
    'Kontak Wali': s.guardian_phone || '',
  }));
  const wb = buildStudentTemplateWorkbook(
    rows.length > 0
      ? rows
      : [
          {
            Nama: '',
            NISN: '',
            Kelas: '',
            JK: '',
            'Tempat Lahir': '',
            'Tanggal Lahir': '',
            Alamat: '',
            NIS: '',
            'Nama Wali': '',
            'Kontak Wali': '',
          },
        ],
    'Data Siswa Lengkap',
  );
  const stamp = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(wb, `Template_Lengkapi_Biodata_Siswa_SMAN2BB_${stamp}.xlsx`);
}

function pickExactOrPartial(
  row: Record<string, unknown>,
  exactKeys: string[],
  includeKeys: string[],
  excludeKeys: string[] = []
): string {
  const keys = Object.keys(row);
  for (const k of keys) {
    const nk = k.toLowerCase().trim();
    if (exactKeys.includes(nk)) {
      return String(row[k] ?? '').trim();
    }
  }
  for (const k of keys) {
    const nk = k.toLowerCase().trim();
    if (excludeKeys.some((ex) => nk.includes(ex))) continue;
    if (includeKeys.some((inc) => nk.includes(inc))) {
      return String(row[k] ?? '').trim();
    }
  }
  return '';
}

function normalizeStudentRawRows(rawRows: Array<Record<string, unknown>>): ParsedStudentRow[] {
  const seenNisn = new Set<string>();
  return rawRows
    .map((row) => {
      const full_name = pickExactOrPartial(
        row,
        ['nama lengkap', 'nama siswa', 'nama'],
        ['nama lengkap', 'nama siswa', 'nama'],
        ['orang tua', 'wali', 'ibu', 'ayah', 'sekolah', 'guru']
      );
      const nisnRaw = pickExactOrPartial(row, ['nisn'], ['nisn']);
      const nisn = nisnRaw.replace(/\D/g, '');
      const nis = pickExactOrPartial(row, ['nis', 'nipd', 'no induk'], ['nipd', 'no induk'], ['nisn']);
      const class_name = pickExactOrPartial(
        row,
        ['kelas', 'rombel', 'nama kelas'],
        ['kelas', 'rombel']
      )
        .toUpperCase()
        .replace(/\s+/g, '');

      const genderRaw = pickExactOrPartial(row, ['jk', 'l/p', 'jenis kelamin', 'gender'], ['jenis kelamin', 'gender']);
      const gender = normalizeImportGender(genderRaw);

      let birth_place = pickExactOrPartial(
        row,
        ['tempat lahir', 'tmp lahir', 'tpt lahir', 'birth_place', 'birth place'],
        ['tempat lahir', 'tmp lahir', 'tpt lahir'],
        ['tgl', 'tanggal']
      );
      const birthDateRaw = pickExactOrPartial(
        row,
        ['tanggal lahir', 'tgl lahir', 'tgl. lahir', 'birth_date', 'birth date', 'dob'],
        ['tanggal lahir', 'tgl lahir', 'tgl. lahir']
      );
      let birth_date = normalizeImportBirthDate(birthDateRaw);

      // Dukungan jika file memakai 1 kolom gabungan "Tempat, Tgl Lahir" / "TTL"
      if (!birth_place && !birthDateRaw) {
        const combinedTtl = pickExactOrPartial(
          row,
          ['ttl', 'tempat, tgl lahir', 'tempat, tgl. lahir', 'tempat tanggal lahir'],
          ['tempat, tgl', 'tempat tanggal']
        );
        if (combinedTtl) {
          const split = splitCombinedTtl(combinedTtl);
          birth_place = split.place;
          birth_date = normalizeImportBirthDate(split.date);
        }
      }

      const address = pickExactOrPartial(
        row,
        ['alamat', 'alamat lengkap', 'alamat siswa', 'address'],
        ['alamat'],
        ['sekolah', 'email']
      );
      const guardian_name = pickExactOrPartial(
        row,
        ['nama wali', 'wali', 'nama orang tua', 'orang tua', 'nama ortu', 'guardian_name'],
        ['nama wali', 'nama orang tua', 'nama ortu']
      );
      const guardian_phone = pickExactOrPartial(
        row,
        ['kontak wali', 'kontak', 'no hp wali', 'hp wali', 'no hp', 'telepon', 'whatsapp', 'guardian_phone'],
        ['kontak wali', 'hp wali', 'no hp', 'telepon']
      );

      let error: string | undefined;
      let isDuplicate = false;
      if (!full_name) error = 'Nama wajib diisi';
      else if (!/^\d{10}$/.test(nisn))
        error = `NISN harus 10 digit angka (terbaca ${nisn.length} digit)`;
      else if (!class_name) error = 'Kelas wajib diisi';
      else if (birthDateRaw && !birth_date)
        error = `Format tanggal lahir tidak dikenali ("${birthDateRaw}"). Gunakan YYYY-MM-DD atau DD/MM/YYYY`;
      else if (seenNisn.has(nisn)) isDuplicate = true;

      if (!error && nisn) seenNisn.add(nisn);

      return {
        full_name,
        nisn,
        class_name,
        nis: nis || undefined,
        gender: gender || undefined,
        birth_place: birth_place || undefined,
        birth_date: birth_date || undefined,
        address: address || undefined,
        guardian_name: guardian_name || undefined,
        guardian_phone: guardian_phone || undefined,
        isDuplicate,
        error,
      };
    })
    .filter((r) => r.full_name || r.nisn || r.class_name);
}

export async function parseExcelOrCsvFile(file: File): Promise<ParsedStudentRow[]> {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array', cellDates: false });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const json = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, {
    defval: '',
    raw: false,
  });
  return normalizeStudentRawRows(json);
}

export function parsePastedExcelText(text: string): ParsedStudentRow[] {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) return [];
  const firstCols = lines[0].split('\t').map((c) => c.trim().toLowerCase());
  const hasHeader =
    firstCols.some((c) => c.includes('nama')) ||
    firstCols.some((c) => c.includes('nisn')) ||
    firstCols.some((c) => c.includes('kelas')) ||
    firstCols.some((c) => c.includes('alamat')) ||
    firstCols.some((c) => c.includes('lahir'));
  const dataLines = hasHeader ? lines.slice(1) : lines;

  // Header default jika tanpa judul kolom: Nama | NISN | Kelas | JK | Tempat Lahir | Tanggal Lahir | Alamat | NIS | Nama Wali | Kontak Wali
  const defaultHeaders = [
    'Nama',
    'NISN',
    'Kelas',
    'JK',
    'Tempat Lahir',
    'Tanggal Lahir',
    'Alamat',
    'NIS',
    'Nama Wali',
    'Kontak Wali',
  ];
  const headerNames = hasHeader ? lines[0].split('\t').map((c) => c.trim()) : defaultHeaders;

  const rawRows: Array<Record<string, unknown>> = [];
  for (const line of dataLines) {
    const cols = line.split('\t').map((c) => c.trim());
    const obj: Record<string, unknown> = {};
    headerNames.forEach((h, i) => {
      if (h) obj[h] = cols[i] ?? '';
    });
    rawRows.push(obj);
  }
  return normalizeStudentRawRows(rawRows);
}

export function exportDataToExcel(filename: string, sheetName: string, rows: Array<Record<string, unknown>>) {
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName.slice(0, 31));
  XLSX.writeFile(wb, filename.endsWith('.xlsx') ? filename : `${filename}.xlsx`);
}

export interface DocumentExportMeta {
  place?: string;
  dateText?: string;
  teacherName?: string;
  teacherNip?: string;
  principalName?: string;
  principalNip?: string;
  isAiAssisted?: boolean;
}

export function exportDocumentToPdf(
  title: string,
  subtitle: string,
  contentText: string,
  meta: DocumentExportMeta = {}
) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Kop Surat Resmi SMAN 2 Buay Bahuga
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 10 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(title, pageWidth / 2, afterKopY + 4, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(subtitle, pageWidth / 2, afterKopY + 10, { align: 'center' });

  let y = afterKopY + 18;
  if (meta.isAiAssisted) {
    doc.setFontSize(8.5);
    doc.setTextColor(120, 80, 0);
    doc.text('Catatan: Dibuat dengan bantuan AI, memerlukan verifikasi guru/pejabat berwenang.', 15, y);
    doc.setTextColor(0, 0, 0);
    y += 7;
  }

  doc.setFontSize(10);
  const lines = doc.splitTextToSize(contentText, pageWidth - 30);
  for (const line of lines) {
    if (y > 265) {
      doc.addPage();
      y = 20;
    }
    doc.text(line, 15, y);
    y += 5.2;
  }

  // Blok tanda tangan
  if (y > 225) {
    doc.addPage();
    y = 25;
  } else {
    y += 12;
  }
  const place = meta.place || 'Buay Bahuga';
  const dateText = meta.dateText || formatIndonesianDateOnly();
  doc.text(`${place}, ${dateText}`, pageWidth - 78, y);
  y += 6;
  doc.text('Mengetahui,', 22, y);
  doc.text('Guru Mata Pelajaran / Penyusun,', pageWidth - 78, y);
  y += 5;
  doc.text('Kepala Sekolah', 22, y);
  y += 20;
  doc.setFont('helvetica', 'bold');
  doc.text(meta.principalName || '____________________________', 22, y);
  doc.text(meta.teacherName || '____________________________', pageWidth - 78, y);
  doc.setFont('helvetica', 'normal');
  y += 5;
  doc.text(`NIP. ${meta.principalNip || '____________________'}`, 22, y);
  doc.text(`NIP. ${meta.teacherNip || '____________________'}`, pageWidth - 78, y);

  const safeName = title.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 48);
  const fileName = `${safeName}_sman2_buay_bahuga.pdf`;
  const pdfBlob = doc.output('blob');
  const handled = publishExportedDocument({
    title,
    subtitle,
    fileName,
    mimeType: 'application/pdf',
    blob: pdfBlob,
  });
  if (!handled) {
    doc.save(fileName);
  }
}

export async function exportDocumentToWord(
  title: string,
  subtitle: string,
  contentText: string,
  meta: DocumentExportMeta = {}
) {
  const place = meta.place || 'Buay Bahuga';
  const dateText = meta.dateText || formatIndonesianDateOnly();
  const paragraphs: Array<Paragraph | Table> = [
    buildOfficialKopSuratWordTable(),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.CENTER,
      spacing: { before: 240, after: 40 },
      children: [new TextRun({ text: title, bold: true })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 240 },
      children: [new TextRun({ text: subtitle, italics: true, size: 20 })],
    }),
  ];

  if (meta.isAiAssisted) {
    paragraphs.push(
      new Paragraph({
        spacing: { after: 200 },
        children: [
          new TextRun({
            text: 'Catatan: Dibuat dengan bantuan AI, memerlukan verifikasi guru/pejabat berwenang.',
            italics: true,
            size: 18,
            color: '8A5A00',
          }),
        ],
      })
    );
  }

  contentText.split(/\r?\n/).forEach((line) => {
    paragraphs.push(
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun({ text: line, size: 22 })],
      })
    );
  });

  paragraphs.push(
    new Paragraph({
      spacing: { before: 400 },
      children: [new TextRun({ text: `${place}, ${dateText}`, size: 22 })],
    }),
    new Paragraph({
      spacing: { after: 500 },
      children: [
        new TextRun({
          text: 'Mengetahui, Kepala Sekolah                                     Penyusun / Guru Mata Pelajaran',
          size: 22,
        }),
      ],
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: `${meta.principalName || '_______________________'} (NIP. ${meta.principalNip || '_____________'})          ${meta.teacherName || '_______________________'} (NIP. ${meta.teacherNip || '_____________'})`,
          bold: true,
          size: 20,
        }),
      ],
    })
  );

  const doc = new Document({
    sections: [{ properties: {}, children: paragraphs }],
  });
  const blob = await Packer.toBlob(doc);
  const safeName = title.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 48);
  const fileName = `${safeName}_sman2_buay_bahuga.docx`;
  const handled = publishExportedDocument({
    title,
    subtitle,
    fileName,
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    blob,
  });
  if (!handled) {
    saveAs(blob, fileName);
  }
}

export function exportParentSummonsPdf(summons: {
  letterNumber?: string | null;
  parentName: string;
  studentName: string;
  className: string;
  reason: string;
  meetingDate?: string | null;
  meetingTime?: string | null;
  meetingPlace?: string | null;
  signatoryName?: string | null;
  signatoryNip?: string | null;
}) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Kop Surat Resmi SMAN 2 Buay Bahuga
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 18, topY: 10 });

  doc.setFontSize(10.5);
  doc.text(`Nomor   : ${summons.letterNumber || '[NOMOR SURAT RESMI]'}`, 20, afterKopY + 5);
  doc.text('Perihal : Panggilan Orang Tua / Wali Murid', 20, afterKopY + 11);
  doc.text(`Buay Bahuga, ${formatIndonesianDateOnly()}`, pageWidth - 70, afterKopY + 5);

  doc.text('Kepada Yth.', 20, afterKopY + 24);
  doc.setFont('helvetica', 'bold');
  doc.text(`Bapak/Ibu Orang Tua/Wali dari ${summons.studentName}`, 20, afterKopY + 30);
  doc.setFont('helvetica', 'normal');
  doc.text(`(${summons.parentName}) — di Tempat`, 20, afterKopY + 36);

  const body = `Dengan hormat,\n\nSehubungan dengan catatan kehadiran dan pembinaan peserta didik di SMAN 2 Buay Bahuga, kami mengundang Bapak/Ibu untuk hadir pada pertemuan koordinasi terkait:`;
  doc.text(doc.splitTextToSize(body, pageWidth - 40), 20, afterKopY + 48);

  autoTable(doc, {
    startY: afterKopY + 70,
    margin: { left: 20, right: 20 },
    theme: 'grid',
    head: [['Keterangan', 'Rincian']],
    body: [
      ['Nama Siswa', summons.studentName],
      ['Kelas', summons.className],
      ['Alasan Pemanggilan', summons.reason],
      ['Hari / Tanggal', summons.meetingDate || '[Diisi Petugas]'],
      ['Waktu', summons.meetingTime || '[Diisi Petugas]'],
      ['Tempat', summons.meetingPlace || 'Ruang BK / Wali Kelas SMAN 2 Buay Bahuga'],
    ],
    headStyles: { fillColor: [11, 37, 69] },
  });

  const finalY = (doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 180;
  doc.text(
    doc.splitTextToSize(
      'Mengingat pentingnya hal tersebut demi kebaikan dan perkembangan belajar siswa, kami sangat mengharapkan kehadiran Bapak/Ibu tepat pada waktunya.',
      pageWidth - 40
    ),
    20,
    finalY + 12
  );

  doc.text('Hormat kami,', pageWidth - 75, finalY + 32);
  doc.text('Pejabat Penandatangan,', pageWidth - 75, finalY + 38);
  doc.setFont('helvetica', 'bold');
  doc.text(summons.signatoryName || '___________________________', pageWidth - 75, finalY + 60);
  doc.setFont('helvetica', 'normal');
  doc.text(`NIP. ${summons.signatoryNip || '____________________'}`, pageWidth - 75, finalY + 66);

  const fileName = `Surat_Panggilan_${summons.studentName.replace(/[^a-zA-Z0-9]+/g, '_')}.pdf`;
  const handled = publishExportedDocument({
    title: `Surat Panggilan Orang Tua — ${summons.studentName}`,
    subtitle: `Kelas ${summons.className}`,
    fileName,
    mimeType: 'application/pdf',
    blob: doc.output('blob'),
    summaryText: summons.reason,
  });
  if (!handled) {
    doc.save(fileName);
  }
}

export function exportLeavePermissionPdf(permit: {
  studentName: string;
  nisn?: string | null;
  className: string;
  purpose: string;
  destination: string;
  leaveDate: string;
  leaveTime: string;
  returnTime?: string | null;
  dutyTeacherName: string;
  notes?: string | null;
}) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Kop Surat Resmi SMAN 2 Buay Bahuga
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 18, topY: 10 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('SURAT IZIN PULANG / MENINGGALKAN SEKOLAH', pageWidth / 2, afterKopY + 5, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Tahun Ajaran ${SCHOOL_IDENTITY.defaultAcademicYear}`, pageWidth / 2, afterKopY + 11, { align: 'center' });

  doc.text(
    doc.splitTextToSize(
      'Yang bertanda tangan di bawah ini, Guru Piket SMAN 2 Buay Bahuga memberikan izin kepada peserta didik berikut untuk meninggalkan lingkungan sekolah:',
      pageWidth - 40,
    ),
    20,
    afterKopY + 21,
  );

  autoTable(doc, {
    startY: afterKopY + 34,
    margin: { left: 20, right: 20 },
    theme: 'grid',
    head: [['Data / Keterangan', 'Rincian']],
    body: [
      ['Nama Siswa', permit.studentName],
      ['NISN', permit.nisn || '-'],
      ['Kelas', permit.className],
      ['Hari / Tanggal', permit.leaveDate],
      ['Jam Keluar (Otomatis)', `${permit.leaveTime} WIB`],
      ['Estimasi Jam Kembali', permit.returnTime ? `${permit.returnTime} WIB` : 'Tidak kembali (pulang)'],
      ['Keperluan', permit.purpose],
      ['Tujuan', permit.destination],
      ['Guru Piket Pemberi Izin', permit.dutyTeacherName],
      ['Catatan Tambahan', permit.notes || '-'],
    ],
    headStyles: { fillColor: [11, 31, 58] },
    columnStyles: { 0: { cellWidth: 62, fontStyle: 'bold' } },
  });

  const finalY = (doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 165;
  doc.setFontSize(9.5);
  doc.text(
    doc.splitTextToSize(
      'Demikian surat izin ini dibuat sebagai bukti fisik resmi yang wajib ditunjukkan kepada petugas keamanan/gerbang sekolah dan diserahkan kembali bila siswa kembali ke sekolah.',
      pageWidth - 40,
    ),
    20,
    finalY + 10,
  );

  const sigY = finalY + 26;
  doc.setFontSize(9.5);
  doc.text(`Buay Bahuga, ${permit.leaveDate}`, pageWidth - 78, sigY);
  doc.text('Siswa yang Bersangkutan,', 22, sigY + 8);
  doc.text('Satpam / Pos Gerbang,', pageWidth / 2 - 18, sigY + 8);
  doc.text('Guru Piket Pemberi Izin,', pageWidth - 78, sigY + 8);

  doc.setFont('helvetica', 'bold');
  doc.text(permit.studentName, 22, sigY + 30);
  doc.text('__________________', pageWidth / 2 - 18, sigY + 30);
  doc.text(permit.dutyTeacherName, pageWidth - 78, sigY + 30);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(`Kelas ${permit.className}`, 22, sigY + 35);
  doc.text(`Jam keluar: ${permit.leaveTime} WIB`, pageWidth / 2 - 18, sigY + 35);
  doc.text('Guru Piket SMAN 2 Buay Bahuga', pageWidth - 78, sigY + 35);

  const safeName = permit.studentName.replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 40);
  const fileName = `Surat_Izin_Pulang_${safeName}_${permit.leaveDate}.pdf`;
  const handled = publishExportedDocument({
    title: `Surat Izin Pulang — ${permit.studentName}`,
    subtitle: `Kelas ${permit.className} · ${permit.leaveDate}`,
    fileName,
    mimeType: 'application/pdf',
    blob: doc.output('blob'),
    summaryText: `Keperluan: ${permit.purpose} (${permit.destination})`,
  });
  if (!handled) {
    doc.save(fileName);
  }
}

export function exportAgreementOrMinutesPdf(docData: {
  docTitle: string;
  studentName: string;
  nisn?: string | null;
  className: string;
  dateText: string;
  bodyText: string;
  dutyTeacherName: string;
  isAiAssisted?: boolean;
}) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Kop Surat Resmi SMAN 2 Buay Bahuga
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 18, topY: 10 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(docData.docTitle.toUpperCase(), pageWidth / 2, afterKopY + 5, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(
    `Siswa: ${docData.studentName} · Kelas ${docData.className} · NISN: ${docData.nisn || '-'}`,
    pageWidth / 2,
    afterKopY + 11,
    { align: 'center' },
  );

  let y = afterKopY + 19;
  if (docData.isAiAssisted) {
    doc.setFontSize(8.5);
    doc.setTextColor(120, 80, 0);
    doc.text('Catatan: Draf disusun dengan bantuan AI, telah diperiksa oleh Guru Piket/Pejabat berwenang.', 18, y);
    doc.setTextColor(0, 0, 0);
    y += 7;
  }

  doc.setFontSize(10);
  const lines = doc.splitTextToSize(docData.bodyText, pageWidth - 36);
  for (const line of lines) {
    if (y > 240) {
      doc.addPage();
      y = 20;
    }
    doc.text(line, 18, y);
    y += 5.2;
  }

  if (y > 210) {
    doc.addPage();
    y = 24;
  } else {
    y += 12;
  }

  doc.setFontSize(9.5);
  doc.text(`Buay Bahuga, ${docData.dateText}`, pageWidth - 78, y);
  y += 8;
  doc.text('Orang Tua / Wali Murid,', 22, y);
  doc.text('Siswa yang Bersangkutan,', pageWidth / 2 - 18, y);
  doc.text('Guru Piket / Pembina,', pageWidth - 78, y);
  y += 22;
  doc.setFont('helvetica', 'bold');
  doc.text('____________________', 22, y);
  doc.text(docData.studentName, pageWidth / 2 - 18, y);
  doc.text(docData.dutyTeacherName, pageWidth - 78, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('Nama Jelas & Tanda Tangan', 22, y + 5);
  doc.text(`Kelas ${docData.className}`, pageWidth / 2 - 18, y + 5);
  doc.text('SMAN 2 Buay Bahuga', pageWidth - 78, y + 5);

  const safeName = docData.studentName.replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 40);
  const fileName = `${docData.docTitle.replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 28)}_${safeName}.pdf`;
  const handled = publishExportedDocument({
    title: `${docData.docTitle} — ${docData.studentName}`,
    subtitle: `Kelas ${docData.className} · ${docData.dateText}`,
    fileName,
    mimeType: 'application/pdf',
    blob: doc.output('blob'),
  });
  if (!handled) {
    doc.save(fileName);
  }
}
