import { jsPDF } from 'jspdf';
import { SCHOOL_IDENTITY } from './constants';
import { uploadBlobToUserDrive, type DriveUploadResult } from './googleDrive';

export type BallotPaperSize = 'auto' | 'a4-portrait' | 'a4-landscape' | 'f4-portrait';

export interface BallotCandidate {
  id: string;
  number: number;
  ketuaName: string;
  ketuaClass: string;
  wakilName: string;
  wakilClass: string;
  tagline: string;
  photoDataUrl: string;
}

export interface BallotConfig {
  yearLabel: string;
  title: string;
  schoolName: string;
  subtitle: string;
  paperSize: BallotPaperSize;
  instructionText: string;
  showSignatureStrip: boolean;
  showFoldLines: boolean;
  showCoblosCircle: boolean;
  candidates: BallotCandidate[];
}

export function createSampleCandidates(count = 3): BallotCandidate[] {
  const samples = [
    {
      ketuaName: 'Calon Ketua 01',
      ketuaClass: 'XI1',
      wakilName: 'Calon Wakil 01',
      wakilClass: 'X1',
      tagline: 'Disiplin, Kreatif, dan Berprestasi Bersama',
    },
    {
      ketuaName: 'Calon Ketua 02',
      ketuaClass: 'XI2',
      wakilName: 'Calon Wakil 02',
      wakilClass: 'X2',
      tagline: 'Kolaboratif, Religius, dan Peduli Lingkungan',
    },
    {
      ketuaName: 'Calon Ketua 03',
      ketuaClass: 'XI3',
      wakilName: 'Calon Wakil 03',
      wakilClass: 'X3',
      tagline: 'Inovatif, Inklusif, dan Berakhlak Mulia',
    },
    {
      ketuaName: 'Calon Ketua 04',
      ketuaClass: 'XI4',
      wakilName: 'Calon Wakil 04',
      wakilClass: 'X4',
      tagline: 'Aktif, Sportif, dan Maju Bersama',
    },
  ];
  return Array.from({ length: Math.max(1, count) }, (_, i) => {
    const s = samples[i];
    return {
      id: `paslon-${Date.now()}-${i + 1}`,
      number: i + 1,
      ketuaName: s ? s.ketuaName : `Calon Ketua 0${i + 1}`,
      ketuaClass: s ? s.ketuaClass : 'XI',
      wakilName: s ? s.wakilName : `Calon Wakil 0${i + 1}`,
      wakilClass: s ? s.wakilClass : 'X',
      tagline: s ? s.tagline : 'Semangat Berkarya untuk SMAN 2 Buay Bahuga',
      photoDataUrl: '',
    };
  });
}

export function resolveBallotPaper(
  paperSize: BallotPaperSize,
  candidateCount: number,
): { orientation: 'portrait' | 'landscape'; format: [number, number]; label: string; cols: number } {
  if (paperSize === 'a4-portrait') {
    return {
      orientation: 'portrait',
      format: [210, 297],
      label: 'A4 Potret (210 × 297 mm)',
      cols: candidateCount <= 2 ? candidateCount : candidateCount <= 4 ? 2 : 3,
    };
  }
  if (paperSize === 'a4-landscape') {
    return {
      orientation: 'landscape',
      format: [297, 210],
      label: 'A4 Lanskap (297 × 210 mm)',
      cols: candidateCount <= 4 ? Math.max(1, candidateCount) : 3,
    };
  }
  if (paperSize === 'f4-portrait') {
    return {
      orientation: 'portrait',
      format: [215, 330],
      label: 'F4 / Folio (215 × 330 mm)',
      cols: candidateCount <= 2 ? candidateCount : 2,
    };
  }
  // auto
  if (candidateCount <= 3) {
    return {
      orientation: 'landscape',
      format: [297, 210],
      label: `Otomatis — A4 Lanskap (${candidateCount} Paslon)`,
      cols: Math.max(1, candidateCount),
    };
  }
  if (candidateCount === 4) {
    return {
      orientation: 'landscape',
      format: [297, 210],
      label: 'Otomatis — A4 Lanskap (4 Paslon)',
      cols: 4,
    };
  }
  return {
    orientation: 'portrait',
    format: [215, 330],
    label: `Otomatis — F4 Potret (${candidateCount} Paslon)`,
    cols: 3,
  };
}

export async function resizeImageFileToDataUrl(file: File, maxDim = 520): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result || ''));
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.onerror = () => reject(new Error('Gagal membaca file foto pasangan calon.'));
      img.src = String(reader.result || '');
    };
    reader.onerror = () => reject(new Error('Gagal memuat file gambar dari perangkat.'));
    reader.readAsDataURL(file);
  });
}

async function loadImageDataUrl(url: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function escapeHtml(raw: string): string {
  return String(raw || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function buildBallotPdfBlob(config: BallotConfig): Promise<Blob> {
  const paper = resolveBallotPaper(config.paperSize, config.candidates.length);
  const [w, h] = paper.format;
  const doc = new jsPDF({
    orientation: paper.orientation,
    unit: 'mm',
    format: paper.orientation === 'landscape' ? [Math.min(w, h), Math.max(w, h)] : [Math.min(w, h), Math.max(w, h)],
  });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 9;

  // Double border resmi (Navy & Gold)
  doc.setDrawColor(11, 37, 69);
  doc.setLineWidth(1.2);
  doc.rect(margin, margin, pageW - margin * 2, pageH - margin * 2);
  doc.setDrawColor(212, 160, 23);
  doc.setLineWidth(0.5);
  doc.rect(margin + 2, margin + 2, pageW - (margin + 2) * 2, pageH - (margin + 2) * 2);

  // Header band
  const headerH = 27;
  doc.setFillColor(11, 37, 69);
  doc.rect(margin + 2.5, margin + 2.5, pageW - (margin + 2.5) * 2, headerH, 'F');

  // Logo sekolah
  const logoData = await loadImageDataUrl(SCHOOL_IDENTITY.schoolEmblemImg);
  if (logoData) {
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(margin + 6, margin + 5.5, 21, 21, 2, 2, 'F');
    doc.addImage(logoData, 'PNG', margin + 7, margin + 6.5, 19, 19);
  }

  // Title text
  doc.setTextColor(212, 160, 23);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('PEMILIHAN UMUM PENGURUS OSIS (KPPO)', pageW / 2 + 5, margin + 9.5, { align: 'center' });

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16.5);
  doc.text(config.title.toUpperCase(), pageW / 2 + 5, margin + 17, { align: 'center' });

  doc.setFontSize(12);
  doc.setTextColor(254, 243, 199);
  doc.text(`${config.schoolName.toUpperCase()} — TAHUN ${config.yearLabel}`, pageW / 2 + 5, margin + 24, {
    align: 'center',
  });

  // Instruction strip
  const instY = margin + 2.5 + headerH + 3.5;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.3);
  doc.roundedRect(margin + 5, instY, pageW - (margin + 5) * 2, 8.5, 1.2, 1.2, 'FD');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.text(config.instructionText, pageW / 2, instY + 5.5, { align: 'center' });

  // Candidate grid
  const cols = paper.cols;
  const rows = Math.ceil(config.candidates.length / cols);
  const gridTop = instY + 12;
  const footerReserve = config.showSignatureStrip ? 22 : 11;
  const gridBottom = pageH - margin - 4 - footerReserve;
  const availW = pageW - (margin + 6) * 2;
  const availH = Math.max(40, gridBottom - gridTop);
  const gap = 4.5;
  const cardW = (availW - gap * (cols - 1)) / cols;
  const cardH = (availH - gap * (rows - 1)) / rows;

  config.candidates.forEach((cand, idx) => {
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    const x = margin + 6 + c * (cardW + gap);
    const y = gridTop + r * (cardH + gap);

    // Card outline
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(11, 37, 69);
    doc.setLineWidth(0.6);
    doc.roundedRect(x, y, cardW, cardH, 2, 2, 'FD');

    // Candidate number bar
    const numBarH = Math.min(13, cardH * 0.16);
    doc.setFillColor(11, 37, 69);
    doc.rect(x, y, cardW, numBarH, 'F');
    doc.setFillColor(212, 160, 23);
    doc.rect(x, y + numBarH - 1.2, cardW, 1.2, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(Math.min(14, Math.max(10, numBarH * 1.05)));
    const numStr = String(cand.number).padStart(2, '0');
    doc.text(numStr, x + cardW / 2, y + numBarH * 0.68, { align: 'center' });

    // Photo frame
    const photoPadX = 4;
    const photoTop = y + numBarH + 3.5;
    const textReserve = Math.min(34, cardH * 0.36);
    const photoH = Math.max(20, cardH - numBarH - 7 - textReserve);
    const photoW = Math.min(cardW - photoPadX * 2, photoH * 1.15);
    const photoX = x + (cardW - photoW) / 2;

    doc.setFillColor(241, 245, 249);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.35);
    doc.roundedRect(photoX, photoTop, photoW, photoH, 1.5, 1.5, 'FD');

    if (cand.photoDataUrl) {
      try {
        const format = cand.photoDataUrl.startsWith('data:image/png') ? 'PNG' : 'JPEG';
        doc.addImage(cand.photoDataUrl, format, photoX + 0.6, photoTop + 0.6, photoW - 1.2, photoH - 1.2);
      } catch {
        // fallback label
        doc.setTextColor(100, 116, 139);
        doc.setFontSize(7.5);
        doc.text('FOTO PASLON', x + cardW / 2, photoTop + photoH / 2, { align: 'center' });
      }
    } else {
      doc.setTextColor(100, 116, 139);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.text('TEMPEL FOTO', x + cardW / 2, photoTop + photoH / 2 - 2, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.text('KETUA & WAKIL', x + cardW / 2, photoTop + photoH / 2 + 2.5, { align: 'center' });
    }

    // Coblos target
    if (config.showCoblosCircle) {
      const rCirc = 4.2;
      const cx = x + cardW - rCirc - 2.5;
      const cy = photoTop + rCirc + 1.5;
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(185, 28, 28);
      doc.setLineWidth(0.5);
      doc.circle(cx, cy, rCirc, 'FD');
      doc.setTextColor(185, 28, 28);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(4.4);
      doc.text('COBLOS', cx, cy + 1.2, { align: 'center' });
    }

    // Names & tagline
    let ty = photoTop + photoH + 5;
    doc.setTextColor(11, 37, 69);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(Math.min(9.2, Math.max(7, cardW * 0.11)));
    const ketuaLine = `${cand.ketuaName}${cand.ketuaClass ? ` (${cand.ketuaClass})` : ''}`;
    doc.text(doc.splitTextToSize(ketuaLine, cardW - 6)[0] || ketuaLine, x + cardW / 2, ty, { align: 'center' });
    ty += 4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.2);
    doc.setTextColor(100, 116, 139);
    doc.text('Calon Ketua', x + cardW / 2, ty, { align: 'center' });
    ty += 4.5;

    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(Math.min(8.8, Math.max(6.8, cardW * 0.105)));
    const wakilLine = `${cand.wakilName}${cand.wakilClass ? ` (${cand.wakilClass})` : ''}`;
    doc.text(doc.splitTextToSize(wakilLine, cardW - 6)[0] || wakilLine, x + cardW / 2, ty, { align: 'center' });
    ty += 3.8;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.2);
    doc.setTextColor(100, 116, 139);
    doc.text('Calon Wakil Ketua', x + cardW / 2, ty, { align: 'center' });

    if (cand.tagline.trim() && ty + 4.5 < y + cardH - 1.5) {
      ty += 4.5;
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(6);
      doc.setTextColor(71, 85, 105);
      const quoteLines = doc.splitTextToSize(`"${cand.tagline.trim()}"`, cardW - 7).slice(0, 2);
      doc.text(quoteLines, x + cardW / 2, ty, { align: 'center' });
    }
  });

  // Fold lines (dashed guide for Lipat 2 / Lipat 3)
  if (config.showFoldLines) {
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.35);
    doc.setLineDashPattern([2.5, 2.5], 0);
    doc.line(pageW / 2, margin + 2.5, pageW / 2, pageH - margin - 2.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.5);
    doc.setTextColor(100, 116, 139);
    doc.text('GARIS LIPAT TENGAH', pageW / 2, margin + 1.4, { align: 'center' });
    doc.setLineDashPattern([], 0);
  }

  // Optional Signature Strip (Paraf Ketua KPPO / Panitia)
  if (config.showSignatureStrip) {
    const sigY = pageH - margin - 18.5;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.3);
    doc.roundedRect(margin + 5, sigY, pageW - (margin + 5) * 2, 13, 1, 1);

    doc.setTextColor(71, 85, 105);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.text('TPS / Ruang: ................', margin + 9, sigY + 5);
    doc.text('Paraf Ketua KPPO:', pageW / 2 - 10, sigY + 5, { align: 'center' });
    doc.text('Stempel Panitia', pageW - margin - 26, sigY + 5, { align: 'center' });
    doc.text('__________________________', pageW / 2 - 10, sigY + 10.5, { align: 'center' });
    doc.text('__________________________', pageW - margin - 26, sigY + 10.5, { align: 'center' });
  }

  // Footnote
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6);
  doc.text(
    `Dokumen Resmi Pemilihan OSIS ${config.schoolName} — ${config.subtitle || SCHOOL_IDENTITY.location}`,
    pageW / 2,
    pageH - margin - 1.8,
    { align: 'center' },
  );

  // Page 2: Panduan Cara Melipat Surat Suara (Referensi Pembina)
  doc.addPage([210, 297], 'portrait');
  doc.setDrawColor(11, 37, 69);
  doc.setLineWidth(0.8);
  doc.rect(12, 12, 186, 273);

  doc.setFillColor(11, 37, 69);
  doc.rect(14, 14, 182, 20, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('PANDUAN CARA MELIPAT SURAT SUARA OSIS', 105, 23, { align: 'center' });
  doc.setFontSize(9);
  doc.setTextColor(254, 243, 199);
  doc.text(`${config.schoolName} · Referensi Pembina & Panitia (KPPO)`, 105, 29, { align: 'center' });

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(10);
  const guideLines = [
    'METODE A: LIPAT 3 (AKORDEON / Z-FOLD — DISARANKAN UNTUK KERAHASIAAN)',
    '1. Pastikan bagian wajah (nomor urut & foto pasangan calon) menghadap ke atas saat awal.',
    '2. Lipat 1/3 bagian kiri ke arah dalam menutupi kolom tengah (sisi bercetak berada di dalam).',
    '3. Lipat 1/3 bagian kanan ke arah dalam menutupi lipatan pertama hingga berbentuk persegi panjang ramping.',
    '4. Hasilnya: foto & nomor urut tersembunyi rapat di dalam, sementara bagian belakang siap diparaf/distempel panitia.',
    '',
    'METODE B: LIPAT 2 (LIPAT TENGAH — CEPAT & MUDAH DIHITUNG)',
    '1. Lipat kertas tepat mengikuti GARIS LIPAT TENGAH sehingga wajah pasangan calon berada di sisi dalam.',
    '2. Jika kertas agak tipis, lakukan lipatan kedua secara horizontal agar pilihan tidak menerawang.',
    '3. Panitia membubuhkan paraf & stempel di bagian luar lipatan sebelum diserahkan kepada siswa.',
    '',
    'TIPS KEAMANAN & KERAPIAN CETAK',
    '- Gunakan kertas HVS minimal 80 gsm (atau 100 gsm) agar tinta coblos/spidol tidak tembus.',
    '- Pastikan panitia menyiapkan cadangan ±5% dari jumlah DPT untuk mengganti surat suara rusak.',
    '- Berikan bimbingan singkat cara membuka & melipat kembali kepada siswa sebelum masuk bilik suara.',
    '- Saat penghitungan, buka lipatan menghadap saksi dan Pembina OSIS agar semua pihak dapat melihat dengan jelas.',
  ];
  let gy = 48;
  guideLines.forEach((line) => {
    if (!line) {
      gy += 4;
      return;
    }
    const isHeading = line.startsWith('METODE') || line.startsWith('TIPS');
    doc.setFont('helvetica', isHeading ? 'bold' : 'normal');
    doc.setFontSize(isHeading ? 10.5 : 9.5);
    doc.setTextColor(isHeading ? 11 : 30, isHeading ? 37 : 41, isHeading ? 69 : 59);
    const wrapped = doc.splitTextToSize(line, 168);
    doc.text(wrapped, 21, gy);
    gy += wrapped.length * 5.8 + 1.5;
  });

  // Simple visual schematic diagram on Page 2
  const dx = 24;
  const dy = Math.max(gy + 10, 175);
  doc.setDrawColor(11, 37, 69);
  doc.setFillColor(248, 250, 252);
  doc.rect(dx, dy, 45, 28, 'FD');
  doc.setLineDashPattern([1.5, 1.5], 0);
  doc.line(dx + 15, dy, dx + 15, dy + 28);
  doc.line(dx + 30, dy, dx + 30, dy + 28);
  doc.setLineDashPattern([], 0);
  doc.setFontSize(7);
  doc.text('1. Kertas Terbuka', dx + 22.5, dy + 33, { align: 'center' });

  doc.text('-->', dx + 52, dy + 15);
  doc.rect(dx + 60, dy, 30, 28, 'FD');
  doc.setLineDashPattern([1.5, 1.5], 0);
  doc.line(dx + 75, dy, dx + 75, dy + 28);
  doc.setLineDashPattern([], 0);
  doc.text('2. Lipat Kiri ke Dalam', dx + 75, dy + 33, { align: 'center' });

  doc.text('-->', dx + 98, dy + 15);
  doc.setFillColor(254, 243, 199);
  doc.rect(dx + 108, dy, 18, 28, 'FD');
  doc.setTextColor(11, 37, 69);
  doc.text('3. Lipat Kanan', dx + 117, dy + 33, { align: 'center' });
  doc.text('Paraf Panitia', dx + 117, dy + 15, { align: 'center' });

  return doc.output('blob');
}

export function buildBallotStandaloneHtml(config: BallotConfig): string {
  const paper = resolveBallotPaper(config.paperSize, config.candidates.length);
  const pageSizeCss =
    paper.orientation === 'landscape' ? 'A4 landscape' : config.paperSize === 'f4-portrait' ? '215mm 330mm' : 'A4 portrait';
  const cols = paper.cols;
  const logoSrc = `${window.location.origin}${SCHOOL_IDENTITY.schoolEmblemImg}`;

  const cardsHtml = config.candidates
    .map(
      (c) => `
      <div class="card">
        <div class="num-bar">${String(c.number).padStart(2, '0')}</div>
        <div class="photo-wrap">
          ${
            c.photoDataUrl
              ? `<img src="${c.photoDataUrl}" alt="Foto Paslon ${c.number}" />`
              : `<div class="photo-placeholder">TEMPEL FOTO<br/>KETUA &amp; WAKIL</div>`
          }
          ${config.showCoblosCircle ? `<div class="coblos">COBLOS</div>` : ''}
        </div>
        <div class="info">
          <div class="name">${escapeHtml(c.ketuaName)}${c.ketuaClass ? ` (${escapeHtml(c.ketuaClass)})` : ''}</div>
          <div class="role">Calon Ketua</div>
          <div class="name">${escapeHtml(c.wakilName)}${c.wakilClass ? ` (${escapeHtml(c.wakilClass)})` : ''}</div>
          <div class="role">Calon Wakil Ketua</div>
          ${c.tagline ? `<div class="tagline">"${escapeHtml(c.tagline)}"</div>` : ''}
        </div>
      </div>`,
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(config.title)} — ${escapeHtml(config.schoolName)} ${escapeHtml(config.yearLabel)}</title>
<style>
  @page { size: ${pageSizeCss}; margin: 8mm; }
  * { box-sizing: border-box; font-family: "Segoe UI", Arial, sans-serif; }
  body { margin: 0; padding: 12px; background: #f1f5f9; color: #0f172a; }
  .sheet { background: #fff; border: 4px solid #0b2545; padding: 4px; max-width: ${paper.orientation === 'landscape' ? '1060px' : '790px'}; margin: 0 auto 18px; }
  .inner { border: 2px solid #d4a017; padding: 12px; position: relative; }
  ${config.showFoldLines ? `.inner::before { content: ""; position: absolute; top: 0; bottom: 0; left: 50%; border-left: 1.5px dashed #94a3b8; pointer-events: none; }` : ''}
  .header { display: flex; align-items: center; gap: 14px; background: #0b2545; color: #fff; padding: 12px 16px; border-radius: 4px; }
  .logo { width: 64px; height: 64px; background: #fff; border-radius: 8px; padding: 4px; object-fit: contain; }
  .header-text { flex: 1; text-align: center; }
  .header-text .kicker { font-size: 11px; color: #d4a017; font-weight: 700; letter-spacing: 0.08em; }
  .header-text h1 { margin: 2px 0; font-size: 22px; letter-spacing: 0.02em; }
  .header-text .sub { font-size: 14px; color: #fef3c7; font-weight: 700; }
  .instruction { margin: 10px 0; padding: 7px 12px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 4px; text-align: center; font-size: 11px; font-weight: 700; }
  .grid { display: grid; grid-template-columns: repeat(${cols}, 1fr); gap: 12px; }
  .card { border: 2px solid #0b2545; border-radius: 8px; overflow: hidden; background: #fff; display: flex; flex-direction: column; }
  .num-bar { background: #0b2545; color: #fff; border-bottom: 3px solid #d4a017; text-align: center; font-size: 20px; font-weight: 800; padding: 4px 0; }
  .photo-wrap { position: relative; margin: 10px 10px 6px; aspect-ratio: 4 / 3; border: 1px solid #cbd5e1; background: #f1f5f9; border-radius: 6px; overflow: hidden; display: flex; align-items: center; justify-content: center; }
  .photo-wrap img { width: 100%; height: 100%; object-fit: cover; }
  .photo-placeholder { font-size: 11px; color: #64748b; text-align: center; font-weight: 700; }
  .coblos { position: absolute; top: 6px; right: 6px; width: 42px; height: 42px; border: 2px solid #b91c1c; background: rgba(255,255,255,0.92); color: #b91c1c; border-radius: 999px; font-size: 8px; font-weight: 800; display: flex; align-items: center; justify-content: center; }
  .info { padding: 4px 8px 10px; text-align: center; }
  .name { font-size: 12px; font-weight: 700; color: #0b2545; margin-top: 4px; }
  .role { font-size: 9px; color: #64748b; }
  .tagline { font-size: 9.5px; color: #475569; font-style: italic; margin-top: 6px; }
  .sig { margin-top: 12px; border: 1px solid #cbd5e1; border-radius: 4px; padding: 8px 14px; display: flex; justify-content: space-between; font-size: 10px; color: #475569; }
  .fold-guide { page-break-before: always; background: #fff; border: 2px solid #0b2545; padding: 18px; max-width: 790px; margin: 0 auto; font-size: 12px; line-height: 1.6; }
  .fold-guide h2 { color: #0b2545; margin-top: 0; }
  @media print { body { background: #fff; padding: 0; } .sheet, .fold-guide { margin: 0 auto; } }
</style>
</head>
<body>
  <div class="sheet">
    <div class="inner">
      <div class="header">
        <img class="logo" src="${logoSrc}" alt="Logo SMAN 2 Buay Bahuga" />
        <div class="header-text">
          <div class="kicker">PEMILIHAN UMUM PENGURUS OSIS (KPPO)</div>
          <h1>${escapeHtml(config.title.toUpperCase())}</h1>
          <div class="sub">${escapeHtml(config.schoolName.toUpperCase())} — TAHUN ${escapeHtml(config.yearLabel)}</div>
        </div>
      </div>
      <div class="instruction">${escapeHtml(config.instructionText)}</div>
      <div class="grid">${cardsHtml}</div>
      ${
        config.showSignatureStrip
          ? `<div class="sig"><span>TPS / Ruang: ................</span><span>Paraf Ketua KPPO: ___________________</span><span>Stempel Panitia: ___________________</span></div>`
          : ''
      }
    </div>
  </div>
  <div class="fold-guide">
    <h2>Panduan Cara Melipat Surat Suara (${escapeHtml(config.schoolName)})</h2>
    <p><strong>1. Lipat 3 / Akordeon (Standar Rahasia):</strong> Posisikan nomor urut &amp; foto menghadap ke atas. Lipat 1/3 bagian kiri ke dalam menutupi bagian tengah, lalu lipat 1/3 bagian kanan ke dalam menutupi lipatan pertama. Bagian luar yang polos siap diparaf/distempel panitia.</p>
    <p><strong>2. Lipat 2 (Cepat):</strong> Lipat kertas tepat pada garis lipat tengah dengan foto berada di sisi dalam agar pilihan tidak terlihat orang lain.</p>
    <p><strong>Tips Cetak:</strong> Gunakan kertas HVS minimal 80 gsm agar tinta coblos tidak menembus, dan siapkan cadangan ±5% surat suara untuk mengganti yang rusak.</p>
  </div>
</body>
</html>`;
}

export async function saveBallotPdfToDrive(blob: Blob, yearLabel: string): Promise<DriveUploadResult> {
  const safeYear = yearLabel.replace(/[^a-z0-9]+/gi, '_');
  const stamp = new Date().toISOString().slice(0, 10);
  return uploadBlobToUserDrive({
    blob,
    fileName: `surat_suara_osis_${safeYear}_${stamp}.pdf`,
    mimeType: 'application/pdf',
    category: 'dokumen',
    description: `Surat Suara Pemilihan OSIS ${SCHOOL_IDENTITY.schoolName} Tahun ${yearLabel}`,
  });
}
