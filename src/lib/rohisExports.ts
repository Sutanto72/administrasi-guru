import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  AlignmentType,
  Document,
  HeadingLevel,
  ImageRun,
  Packer,
  PageOrientation,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import { saveAs } from 'file-saver';
import { SCHOOL_IDENTITY } from './constants';
import { uploadBlobToUserDrive, type DriveUploadResult } from './googleDrive';
import { buildOfficialKopSuratWordTable, drawOfficialKopSuratPdf } from './kopSurat';
import { formatRohisReadingRange } from './rohisQuranData';
import { exportRowsToExcel } from './tableExports';

export interface RohisConfig {
  mainAdvisorName: string;
  mainAdvisorNip: string;
  mainAdvisorSignatureDataUrl?: string | null;
  updatedAt?: string;
}

export interface RohisAssignment {
  id: string;
  title: string;
  groupName: string;
  targetClass?: string;
  juz: number;
  surahNumber?: number | null;
  surahName?: string | null;
  ayatStart?: number | null;
  ayatEnd?: number | null;
  dueDate: string;
  reportToTeacherName: string;
  reportToTeacherNip?: string;
  notes: string;
  announcementId?: string | null;
  publishedByName: string;
  publishedAt: string;
}

export type RohisReportStatus = 'Menunggu Verifikasi' | 'Diterima' | 'Perlu Perbaikan';

export interface RohisReport {
  id: string;
  assignmentId?: string | null;
  groupName: string;
  className: string;
  studentId?: string | null;
  studentName: string;
  activityDate: string;
  juz: number;
  surahNumber: number;
  surahName: string;
  ayatStart: number;
  ayatEnd: number;
  reportToTeacherName: string;
  reportToTeacherNip?: string;
  mainAdvisorName: string;
  mainAdvisorNip?: string;
  notes: string;
  photoDataUrl?: string | null;
  studentSignatureDataUrl?: string | null;
  status: RohisReportStatus;
  reviewerNote?: string;
  reviewedByName?: string;
  reviewedAt?: string;
  submittedAt: string;
}

export interface RohisMentorSubmission {
  id: string;
  activityDate: string;
  mentorTeacherName: string;
  mentorTeacherNip: string;
  mentorSignatureDataUrl: string;
  notes: string;
  reportIds: string[];
  groupNames: string[];
  totalStudents: number;
  submittedByEmail?: string;
  submittedAt: string;
}

export interface QuranAyahItem {
  number: number;
  surahNumber: number;
  surahName: string;
  surahArabicName: string;
  numberInSurah: number;
  page: number;
  arab: string;
  translation: string;
}

const LOCAL_HISTORY_KEY = 'sman2bb_rohis_student_history_v1';

export function loadLocalRohisHistory(): RohisReport[] {
  try {
    const raw = localStorage.getItem(LOCAL_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RohisReport[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalRohisHistoryItem(item: RohisReport): void {
  try {
    const prev = loadLocalRohisHistory().filter((r) => r.id !== item.id);
    const trimmed = [item, ...prev].slice(0, 30).map((r, idx) => (idx < 8 ? r : { ...r, photoDataUrl: null }));
    localStorage.setItem(LOCAL_HISTORY_KEY, JSON.stringify(trimmed));
  } catch {
    // abaikan jika kuota penyimpanan browser penuh
  }
}

export function formatIndonesianDateLabel(dateIso: string): string {
  if (!dateIso || dateIso === 'semua') return 'Semua Tanggal';
  const parsed = new Date(`${dateIso.slice(0, 10)}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateIso;
  return parsed.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function safeImageFormat(dataUrl: string): 'JPEG' | 'PNG' | 'WEBP' {
  if (dataUrl.startsWith('data:image/png')) return 'PNG';
  if (dataUrl.startsWith('data:image/webp')) return 'WEBP';
  return 'JPEG';
}

function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function docImageType(dataUrl: string): 'png' | 'jpg' {
  return dataUrl.startsWith('data:image/png') ? 'png' : 'jpg';
}

function appendPhotoAppendix(doc: jsPDF, reports: RohisReport[], dateIso: string) {
  const photoReports = reports.filter((r) => Boolean(r.photoDataUrl));
  if (photoReports.length === 0) return;

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const isLandscape = pageW > pageH;

  doc.addPage('a4', isLandscape ? 'landscape' : 'portrait');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(11, 31, 58);
  doc.text('LAMPIRAN DOKUMENTASI FOTO BUKTI KEGIATAN TADARUS ROHIS', pageW / 2, 15, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`${formatIndonesianDateLabel(dateIso)} · ${photoReports.length} Foto Bukti`, pageW / 2, 20, { align: 'center' });

  const cols = isLandscape ? 3 : 2;
  const gapX = 8;
  const gapY = 8;
  const marginX = 14;
  const cardW = (pageW - marginX * 2 - gapX * (cols - 1)) / cols;
  const cardH = isLandscape ? 70 : 66;
  let curY = 26;

  photoReports.forEach((r, idx) => {
    const col = idx % cols;
    if (idx > 0 && col === 0) {
      curY += cardH + gapY;
      if (curY + cardH > pageH - 12) {
        doc.addPage('a4', isLandscape ? 'landscape' : 'portrait');
        curY = 16;
      }
    }
    const x = marginX + col * (cardW + gapX);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.25);
    doc.rect(x, curY, cardW, cardH);

    try {
      if (r.photoDataUrl) {
        doc.addImage(r.photoDataUrl, safeImageFormat(r.photoDataUrl), x + 2, curY + 2, cardW - 4, cardH - 18);
      }
    } catch {
      doc.setFontSize(7);
      doc.text('(Foto tidak dapat dirender)', x + cardW / 2, curY + (cardH - 16) / 2, { align: 'center' });
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(15, 23, 42);
    doc.text(`${r.groupName} — ${r.studentName} (${r.className})`, x + 2.5, curY + cardH - 10.5, { maxWidth: cardW - 5 });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(71, 85, 105);
    doc.text(`${formatRohisReadingRange(r)} · Pendamping: ${r.reportToTeacherName}`, x + 2.5, curY + cardH - 5, {
      maxWidth: cardW - 5,
    });
  });
}

/**
 * Laporan Kegiatan Tadarus Rohis (1 Berkas Tabel Lengkap — Kertas A4 Landscape)
 * Digunakan oleh Ruang Guru Pendamping maupun Rekap Pembina Utama Rohis.
 */
export function buildRohisDailyRecapPdfBlob(
  reports: RohisReport[],
  config: RohisConfig,
  dateIso: string,
  filterLabel?: string,
  options?: {
    mentorSubmissions?: RohisMentorSubmission[];
    singleMentorName?: string;
    singleMentorNip?: string;
    singleMentorSignatureDataUrl?: string | null;
    mainAdvisorSignatureDataUrl?: string | null;
    titleOverride?: string;
  },
): Blob {
  // Ukuran kertas A4 Landscape agar tabel sistematis + kolom tanda tangan lega & rapi
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 14, topY: 6, compact: true });
  const pageW = doc.internal.pageSize.getWidth(); // 297 mm
  const pageH = doc.internal.pageSize.getHeight(); // 210 mm

  const mentorMap = new Map<string, RohisMentorSubmission>();
  for (const sub of options?.mentorSubmissions || []) {
    mentorMap.set(sub.mentorTeacherName, sub);
  }
  if (options?.singleMentorName && options?.singleMentorSignatureDataUrl) {
    mentorMap.set(options.singleMentorName, {
      id: 'preview',
      activityDate: dateIso,
      mentorTeacherName: options.singleMentorName,
      mentorTeacherNip: options.singleMentorNip || '',
      mentorSignatureDataUrl: options.singleMentorSignatureDataUrl,
      notes: '',
      reportIds: reports.map((r) => r.id),
      groupNames: Array.from(new Set(reports.map((r) => r.groupName))),
      totalStudents: reports.length,
      submittedAt: new Date().toISOString(),
    });
  }

  // Urutkan sistematis: Guru Pendamping -> Kelompok -> Kelas -> Nama Siswa
  const sortedReports = [...reports].sort((a, b) => {
    const tCmp = a.reportToTeacherName.localeCompare(b.reportToTeacherName, 'id');
    if (tCmp !== 0) return tCmp;
    const gCmp = a.groupName.localeCompare(b.groupName, 'id', { numeric: true });
    if (gCmp !== 0) return gCmp;
    const cCmp = a.className.localeCompare(b.className, 'id', { numeric: true });
    if (cCmp !== 0) return cCmp;
    return a.studentName.localeCompare(b.studentName, 'id');
  });

  const uniqueGroups = new Set(sortedReports.map((r) => r.groupName)).size;
  const uniqueMentors = new Set(sortedReports.map((r) => r.reportToTeacherName)).size;
  const advisorName = config.mainAdvisorName && config.mainAdvisorName !== 'Belum dipilih'
    ? config.mainAdvisorName
    : 'Belum Ditetapkan';
  const advisorNip = config.mainAdvisorNip || '-';
  const mainSig = options?.mainAdvisorSignatureDataUrl ?? config.mainAdvisorSignatureDataUrl ?? null;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(11, 31, 58);
  doc.text(
    options?.titleOverride || "LAPORAN KEGIATAN TADARUS AL-QUR'AN EKSTRAKURIKULER ROHIS",
    pageW / 2,
    afterKopY + 4,
    { align: 'center' },
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  doc.text(
    `Hari / Tanggal: ${formatIndonesianDateLabel(dateIso)}${filterLabel ? `  ·  ${filterLabel}` : ''}  ·  Kertas A4`,
    pageW / 2,
    afterKopY + 9,
    { align: 'center' },
  );
  doc.text(
    `Pembina Utama Rohis: ${advisorName} (NIP. ${advisorNip})  ·  ${uniqueMentors} Guru Pendamping  ·  ${uniqueGroups} Kelompok  ·  ${sortedReports.length} Siswa`,
    pageW / 2,
    afterKopY + 13.5,
    { align: 'center' },
  );

  const tableBody = sortedReports.map((r, idx) => [
    idx + 1,
    r.activityDate,
    r.groupName,
    r.studentName,
    r.className,
    formatRohisReadingRange(r),
    r.reportToTeacherName,
    r.status,
    '', // Slot TTD Siswa via didDrawCell
    '', // Slot TTD Guru Pendamping via didDrawCell
  ]);

  autoTable(doc, {
    startY: afterKopY + 17,
    head: [['No', 'Tanggal', 'Kelompok', 'Nama Siswa', 'Kelas', "Bacaan Al-Qur'an", 'Guru Pendamping', 'Status', 'TTD Siswa', 'TTD Pendamping']],
    body: tableBody.length > 0
      ? tableBody
      : [['-', '-', '-', 'Belum ada laporan kegiatan pada tanggal ini', '-', '-', '-', '-', '-', '-']],
    styles: {
      fontSize: 7.2,
      cellPadding: 1.8,
      minCellHeight: 11,
      overflow: 'linebreak',
      valign: 'middle',
      lineColor: [203, 213, 225],
      lineWidth: 0.2,
    },
    headStyles: { fillColor: [11, 31, 58], textColor: 255, fontStyle: 'bold', halign: 'center' },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      0: { cellWidth: 8, halign: 'center' },
      1: { cellWidth: 19, halign: 'center' },
      2: { cellWidth: 24 },
      3: { cellWidth: 36 },
      4: { cellWidth: 13, halign: 'center' },
      5: { cellWidth: 45 },
      6: { cellWidth: 38 },
      7: { cellWidth: 24, halign: 'center' },
      8: { cellWidth: 31, halign: 'center' },
      9: { cellWidth: 31, halign: 'center' },
    },
    margin: { left: 14, right: 14 },
    didDrawCell(data) {
      if (data.section !== 'body') return;
      const row = sortedReports[data.row.index];
      if (!row) return;
      let sigDataUrl: string | null | undefined = null;
      if (data.column.index === 8) {
        sigDataUrl = row.studentSignatureDataUrl;
      } else if (data.column.index === 9) {
        sigDataUrl = mentorMap.get(row.reportToTeacherName)?.mentorSignatureDataUrl;
      }
      if (sigDataUrl) {
        try {
          const padX = 2.5;
          const padY = 1;
          const maxW = data.cell.width - padX * 2;
          const maxH = data.cell.height - padY * 2;
          doc.addImage(
            sigDataUrl,
            safeImageFormat(sigDataUrl),
            data.cell.x + padX,
            data.cell.y + padY,
            maxW,
            maxH,
          );
        } catch {
          // abaikan bila gambar korup
        }
      }
    },
  });

  let y = ((doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || afterKopY + 35) + 8;

  // Blok pengesahan: Kiri = Ringkasan Guru Pendamping (TTD), Kanan = Pembina Utama Rohis (TTD)
  const blockH = 42;
  if (y + blockH > pageH - 10) {
    doc.addPage('a4', 'landscape');
    y = 18;
  }

  const submittedList = Array.from(mentorMap.values());
  const dateLabel = `Buay Bahuga, ${new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })}`;

  if (options?.singleMentorName) {
    // Versi laporan dari 1 Guru Pendamping
    const leftX = 22;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text('Guru Pendamping Rohis,', leftX, y + 6);
    if (options.singleMentorSignatureDataUrl) {
      try {
        doc.addImage(
          options.singleMentorSignatureDataUrl,
          safeImageFormat(options.singleMentorSignatureDataUrl),
          leftX,
          y + 8,
          42,
          17,
        );
      } catch {
        // skip
      }
    }
    doc.setFont('helvetica', 'bold');
    doc.text(options.singleMentorName, leftX, y + 29);
    doc.setFont('helvetica', 'normal');
    doc.text(`NIP. ${options.singleMentorNip || '-'}`, leftX, y + 33.5);
  } else if (submittedList.length > 0) {
    // Versi Rekap Pembina Utama: tampilkan tanda tangan Guru Pendamping (maks 3 per baris rapi)
    const maxInline = 3;
    const inlineMentors = submittedList.slice(0, maxInline);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(11, 31, 58);
    doc.text(`Tanda Tangan Guru Pendamping (${submittedList.length} Pengirim):`, 14, y + 2);
    inlineMentors.forEach((m, idx) => {
      const mx = 14 + idx * 62;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(15, 23, 42);
      doc.text(`${idx + 1}. Guru Pendamping`, mx, y + 6.5);
      try {
        doc.addImage(
          m.mentorSignatureDataUrl,
          safeImageFormat(m.mentorSignatureDataUrl),
          mx,
          y + 8,
          38,
          15,
        );
      } catch {
        // skip
      }
      doc.setFont('helvetica', 'bold');
      doc.text(m.mentorTeacherName, mx, y + 27, { maxWidth: 58 });
      doc.setFont('helvetica', 'normal');
      doc.text(`NIP. ${m.mentorTeacherNip || '-'}`, mx, y + 32, { maxWidth: 58 });
    });
    if (submittedList.length > maxInline) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(7);
      doc.setTextColor(71, 85, 105);
      doc.text(
        `(+${submittedList.length - maxInline} Guru Pendamping lainnya tertampil pada kolom TTD Pendamping di tabel)`,
        14,
        y + 37,
      );
    }
  }

  // Blok kanan: Pembina Utama Rohis
  const sigX = pageW - 86;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text(dateLabel, sigX, y + 1);
  doc.text('Mengetahui,', sigX, y + 5.5);
  doc.text('Pembina Utama Rohis,', sigX, y + 10);
  if (mainSig) {
    try {
      doc.addImage(mainSig, safeImageFormat(mainSig), sigX, y + 11.5, 42, 16);
    } catch {
      // skip
    }
  }
  doc.setFont('helvetica', 'bold');
  doc.text(advisorName, sigX, y + 30.5);
  doc.setFont('helvetica', 'normal');
  doc.text(`NIP. ${advisorNip}`, sigX, y + 35);

  appendPhotoAppendix(doc, sortedReports, dateIso);
  return doc.output('blob');
}

export async function exportRohisDailyRecapWord(
  reports: RohisReport[],
  config: RohisConfig,
  dateIso: string,
  filterLabel?: string,
  options?: {
    mentorSubmissions?: RohisMentorSubmission[];
    mainAdvisorSignatureDataUrl?: string | null;
    titleOverride?: string;
  },
) {
  const uniqueGroups = new Set(reports.map((r) => r.groupName)).size;
  const uniqueMentors = new Set(reports.map((r) => r.reportToTeacherName)).size;
  const advisorName = config.mainAdvisorName && config.mainAdvisorName !== 'Belum dipilih'
    ? config.mainAdvisorName
    : 'Belum Ditetapkan';
  const advisorNip = config.mainAdvisorNip || '-';
  const mainSig = options?.mainAdvisorSignatureDataUrl ?? config.mainAdvisorSignatureDataUrl ?? null;

  const mentorMap = new Map<string, RohisMentorSubmission>();
  for (const sub of options?.mentorSubmissions || []) {
    mentorMap.set(sub.mentorTeacherName, sub);
  }

  const headerCells = ['No', 'Tanggal', 'Kelompok', 'Nama Siswa', 'Kelas', "Bacaan Al-Qur'an", 'Guru Pendamping', 'Status', 'TTD Siswa', 'TTD Pendamping'].map(
    (label) =>
      new TableCell({
        shading: { fill: '0B1F3A' },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: label, bold: true, color: 'FFFFFF', size: 15 })],
          }),
        ],
      }),
  );

  const dataRows = reports.map((r, idx) => {
    const sub = mentorMap.get(r.reportToTeacherName);
    const makeSigCell = (dataUrl?: string | null) =>
      dataUrl
        ? [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new ImageRun({
                  data: dataUrlToUint8Array(dataUrl),
                  transformation: { width: 58, height: 22 },
                  type: docImageType(dataUrl),
                }),
              ],
            }),
          ]
        : [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: '-', size: 15 })] })];

    return new TableRow({
      children: [
        ...[
          String(idx + 1),
          r.activityDate,
          r.groupName,
          r.studentName,
          r.className,
          formatRohisReadingRange(r),
          r.reportToTeacherName,
          r.status,
        ].map(
          (val) =>
            new TableCell({
              children: [new Paragraph({ children: [new TextRun({ text: val, size: 15 })] })],
            }),
        ),
        new TableCell({ children: makeSigCell(r.studentSignatureDataUrl) }),
        new TableCell({ children: makeSigCell(sub?.mentorSignatureDataUrl) }),
      ],
    });
  });

  const advisorSigParagraphs: Paragraph[] = [
    new Paragraph({
      spacing: { before: 240 },
      alignment: AlignmentType.RIGHT,
      children: [
        new TextRun({
          text: `Buay Bahuga, ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`,
          size: 17,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ text: 'Mengetahui, Pembina Utama Rohis,', size: 17 })],
    }),
  ];

  if (mainSig) {
    advisorSigParagraphs.push(
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        children: [
          new ImageRun({
            data: dataUrlToUint8Array(mainSig),
            transformation: { width: 120, height: 48 },
            type: docImageType(mainSig),
          }),
        ],
      }),
    );
  }

  advisorSigParagraphs.push(
    new Paragraph({
      spacing: { before: mainSig ? 80 : 480 },
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ text: advisorName, bold: true, underline: {}, size: 18 })],
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ text: `NIP. ${advisorNip}`, size: 16 })],
    }),
  );

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: {
              width: 11906, // A4 (210mm) in twips
              height: 16838, // A4 (297mm) in twips
              orientation: PageOrientation.LANDSCAPE,
            },
            margin: { top: 560, right: 680, bottom: 560, left: 680 },
          },
        },
        children: [
          buildOfficialKopSuratWordTable(),
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            alignment: AlignmentType.CENTER,
            spacing: { before: 180, after: 60 },
            children: [
              new TextRun({
                text: options?.titleOverride || "LAPORAN KEGIATAN TADARUS AL-QUR'AN EKSTRAKURIKULER ROHIS",
                bold: true,
                size: 23,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
            children: [
              new TextRun({
                text: `${formatIndonesianDateLabel(dateIso)}${filterLabel ? ` · ${filterLabel}` : ''} · ${uniqueMentors} Guru Pendamping · ${uniqueGroups} Kelompok · ${reports.length} Siswa · A4`,
                size: 17,
              }),
            ],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [new TableRow({ children: headerCells }), ...dataRows],
          }),
          ...advisorSigParagraphs,
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const slug = dateIso === 'semua' ? 'semua_tanggal' : dateIso;
  saveAs(blob, `Laporan_Kegiatan_Rohis_A4_SMAN2BB_${slug}.docx`);
}

export function exportRohisDailyRecapExcel(
  reports: RohisReport[],
  dateIso: string,
  mentorSubmissions?: RohisMentorSubmission[],
) {
  const signedSet = new Set((mentorSubmissions || []).map((m) => `${m.activityDate}::${m.mentorTeacherName}`));
  const rows = reports.map((r, idx) => ({
    No: idx + 1,
    Tanggal: r.activityDate,
    Kelompok: r.groupName,
    'Nama Siswa': r.studentName,
    Kelas: r.className,
    Juz: r.juz,
    Surat: r.surahName,
    'Ayat Mulai': r.ayatStart,
    'Ayat Selesai': r.ayatEnd,
    'Guru Pendamping': r.reportToTeacherName,
    'TTD Siswa': r.studentSignatureDataUrl ? 'Sudah Ditandatangani' : 'Belum',
    'TTD Guru Pendamping': signedSet.has(`${r.activityDate}::${r.reportToTeacherName}`) ? 'Sudah Ditandatangani & Dikirim' : 'Belum Dikirim',
    'Pembina Utama Rohis': r.mainAdvisorName,
    'Ada Foto Bukti': r.photoDataUrl ? 'Ya' : 'Tidak',
    Status: r.status,
    Catatan: r.notes || '',
  }));
  const slug = dateIso === 'semua' ? 'semua_tanggal' : dateIso;
  exportRowsToExcel(`Laporan_Kegiatan_Rohis_SMAN2BB_${slug}.xlsx`, 'Laporan Rohis A4', rows);
}

export async function saveRohisRecapPdfToDrive(
  blob: Blob,
  dateIso: string,
  totalReports: number,
  label = 'Rekap Utama',
): Promise<DriveUploadResult> {
  const slug = dateIso === 'semua' ? 'semua_tanggal' : dateIso;
  return uploadBlobToUserDrive({
    blob,
    fileName: `Laporan_Kegiatan_Rohis_A4_SMAN2BB_${slug}.pdf`,
    mimeType: 'application/pdf',
    category: 'dokumen',
    description: `${label} Tadarus Al-Qur'an Rohis ${SCHOOL_IDENTITY.schoolName} (${formatIndonesianDateLabel(dateIso)} · ${totalReports} laporan · Kertas A4)`,
  });
}
