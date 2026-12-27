import { useEffect, useRef, useState } from 'react';
import {
  Copy,
  Check,
  Download,
  Film,
  Loader2,
  Play,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Subtitles,
  Volume2,
  VolumeX,
  Edit3,
  Cloud,
  ExternalLink,
  Globe,
  Send,
} from 'lucide-react';
import { useDeviceStorage } from '../../contexts/DeviceStorageContext';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { apiFetch } from '../../lib/api';
import { CLASSROOM_NAMES, SCHOOL_IDENTITY } from '../../lib/constants';
import {
  enableAnyoneReadPermission,
  isDriveUnauthorizedError,
  uploadBlobToUserDrive,
} from '../../lib/googleDrive';
import {
  loadDraftVideoLessons,
  publishVideoLesson,
  saveDraftVideoLessons,
} from '../../lib/videoPembelajaranStore';
import type { VideoLesson, VideoScene } from '../../lib/videoPembelajaranTypes';
import { AiVideoPlatformsPanel } from './AiVideoPlatformsPanel';
import { GoogleDriveButton } from './GoogleDriveButton';
import { NoticeBanner } from './NoticeBanner';

export interface VideoScenePalette {
  bgStart: string;
  bgEnd: string;
  accent: string;
  text: string;
}

export interface VideoSceneSpec {
  sceneNumber: number;
  durationSec: number;
  badge: string;
  heading: string;
  caption: string;
  keyPoints: string[];
  narrationScript: string;
  palette: VideoScenePalette;
  visualStyle: 'rings' | 'waves' | 'grid' | 'particles' | 'rays' | 'horizon';
  cameraMotion: 'zoom-in' | 'pan-left' | 'pan-right' | 'float';
}

export interface VideoProjectSpec {
  title: string;
  subtitle: string;
  aspectRatio: '16:9' | '9:16';
  theme: 'edukasi' | 'sinematik' | 'promosi' | 'ceria';
  scenes: VideoSceneSpec[];
}

export interface AiVideoPublishConfig {
  enabled: boolean;
  subjectName: string;
  gradeLevel: 'X' | 'XI' | 'XII';
  semester: 'Ganjil' | 'Genap';
  chapter?: string;
  teacherName?: string;
  teacherEmail?: string;
  onPublished?: () => void;
}

interface AiVideoStudioProps {
  title: string;
  contextTitle?: string;
  defaultPrompt?: string;
  placeholder?: string;
  showSchoolLogoOption?: boolean;
  publishConfig?: AiVideoPublishConfig;
}

function easeOutCubic(x: number): number {
  const c = Math.max(0, Math.min(1, x));
  return 1 - Math.pow(1 - c, 3);
}

function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function formatSrtTime(seconds: number): string {
  const msTotal = Math.max(0, Math.round(seconds * 1000));
  const hh = String(Math.floor(msTotal / 3600000)).padStart(2, '0');
  const mm = String(Math.floor((msTotal % 3600000) / 60000)).padStart(2, '0');
  const ss = String(Math.floor((msTotal % 60000) / 1000)).padStart(2, '0');
  const ms = String(msTotal % 1000).padStart(3, '0');
  return `${hh}:${mm}:${ss},${ms}`;
}

function buildSrtContent(project: VideoProjectSpec): string {
  let cursor = 0;
  return project.scenes
    .map((scene, i) => {
      const start = cursor;
      const end = cursor + scene.durationSec;
      cursor = end;
      return `${i + 1}\n${formatSrtTime(start)} --> ${formatSrtTime(end)}\n${scene.caption || scene.heading}\n`;
    })
    .join('\n');
}

function pickRecorderMimeType(): { mimeType: string; ext: 'mp4' | 'webm' } {
  if (typeof MediaRecorder === 'undefined') {
    return { mimeType: '', ext: 'webm' };
  }
  const candidates: Array<{ mimeType: string; ext: 'mp4' | 'webm' }> = [
    { mimeType: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', ext: 'mp4' },
    { mimeType: 'video/mp4', ext: 'mp4' },
    { mimeType: 'video/webm;codecs=vp9,opus', ext: 'webm' },
    { mimeType: 'video/webm;codecs=vp8,opus', ext: 'webm' },
    { mimeType: 'video/webm', ext: 'webm' },
  ];
  for (const c of candidates) {
    if (MediaRecorder.isTypeSupported(c.mimeType)) {
      return c;
    }
  }
  return { mimeType: '', ext: 'webm' };
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const words = text.replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    const consumedWords = lines.join(' ').split(' ').filter(Boolean).length;
    const remaining = words.slice(consumedWords).join(' ');
    if (remaining && ctx.measureText(remaining).width > maxWidth) {
      let truncated = remaining;
      while (truncated.length > 3 && ctx.measureText(`${truncated}…`).width > maxWidth) {
        truncated = truncated.slice(0, -1);
      }
      lines.push(`${truncated}…`);
    } else if (remaining) {
      lines.push(remaining);
    }
  }
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawAnimatedBackground(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  scene: VideoSceneSpec,
  localProgress: number,
  globalTime: number
) {
  // Subtle camera motion transform
  ctx.save();
  if (scene.cameraMotion === 'zoom-in') {
    const s = 1 + localProgress * 0.06;
    ctx.translate(w / 2, h / 2);
    ctx.scale(s, s);
    ctx.translate(-w / 2, -h / 2);
  } else if (scene.cameraMotion === 'pan-right') {
    ctx.translate((localProgress - 0.5) * 32, 0);
  } else if (scene.cameraMotion === 'pan-left') {
    ctx.translate((0.5 - localProgress) * 32, 0);
  } else {
    ctx.translate(0, Math.sin(globalTime * 0.9) * 10);
  }

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, scene.palette.bgStart);
  grad.addColorStop(1, scene.palette.bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(-60, -60, w + 120, h + 120);

  // Soft ambient glow blob
  const glowX = w * (0.25 + 0.5 * (0.5 + 0.5 * Math.sin(globalTime * 0.45)));
  const glowY = h * (0.25 + 0.15 * Math.cos(globalTime * 0.35));
  const radial = ctx.createRadialGradient(glowX, glowY, 20, glowX, glowY, Math.max(w, h) * 0.65);
  radial.addColorStop(0, `${scene.palette.accent}33`);
  radial.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = radial;
  ctx.fillRect(-60, -60, w + 120, h + 120);

  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.fillStyle = 'rgba(255,255,255,0.06)';

  if (scene.visualStyle === 'rings') {
    const cx = w * 0.82;
    const cy = h * 0.34;
    for (let i = 0; i < 6; i++) {
      const r = 80 + i * 70 + Math.sin(globalTime * 1.1 + i) * 14;
      ctx.lineWidth = i % 2 === 0 ? 2 : 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (scene.visualStyle === 'waves') {
    for (let layer = 0; layer < 3; layer++) {
      ctx.beginPath();
      const baseY = h * (0.64 + layer * 0.085);
      ctx.moveTo(-60, h + 60);
      for (let x = -60; x <= w + 60; x += 28) {
        const y = baseY + Math.sin(x * 0.008 + globalTime * (0.9 + layer * 0.35) + layer * 1.8) * (24 + layer * 8);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w + 60, h + 60);
      ctx.closePath();
      ctx.fillStyle = layer === 0 ? 'rgba(255,255,255,0.06)' : layer === 1 ? 'rgba(255,255,255,0.045)' : 'rgba(255,255,255,0.03)';
      ctx.fill();
    }
  } else if (scene.visualStyle === 'grid') {
    const step = 64;
    const offset = (globalTime * 22) % step;
    ctx.lineWidth = 1;
    for (let x = -step + offset; x < w + step; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, -60);
      ctx.lineTo(x, h + 60);
      ctx.stroke();
    }
    for (let y = -step + offset; y < h + step; y += step) {
      ctx.beginPath();
      ctx.moveTo(-60, y);
      ctx.lineTo(w + 60, y);
      ctx.stroke();
    }
  } else if (scene.visualStyle === 'particles') {
    for (let i = 0; i < 26; i++) {
      const seed = (i + 1) * 97.31;
      const px = ((seed * 13.7) % w);
      const speed = 18 + (i % 5) * 11;
      const py = h - (((globalTime * speed + seed * 7) % (h + 120)) - 60);
      const r = 3 + (i % 4) * 3.5;
      ctx.fillStyle = i % 3 === 0 ? `${scene.palette.accent}44` : 'rgba(255,255,255,0.12)';
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (scene.visualStyle === 'rays') {
    ctx.save();
    ctx.translate(w * 0.5, h * 0.35);
    ctx.rotate(globalTime * 0.08);
    const count = 12;
    for (let i = 0; i < count; i++) {
      const a0 = (i / count) * Math.PI * 2;
      const a1 = a0 + 0.14;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, Math.max(w, h) * 1.1, a0, a1);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255,255,255,0.035)';
      ctx.fill();
    }
    ctx.restore();
  } else {
    // horizon arcs
    for (let i = 0; i < 4; i++) {
      const cy = h * (0.98 + i * 0.1) + Math.sin(globalTime * 0.6 + i) * 8;
      ctx.beginPath();
      ctx.arc(w * (0.25 + i * 0.2), cy, Math.max(w, h) * 0.42, Math.PI, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.055)' : `${scene.palette.accent}18`;
      ctx.fill();
    }
  }

  ctx.restore();
}

function drawSceneContent(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  project: VideoProjectSpec,
  sceneIndex: number,
  localTime: number,
  globalTime: number,
  totalDuration: number,
  logoImg: HTMLImageElement | null,
  includeBranding: boolean
) {
  const scene = project.scenes[sceneIndex];
  const isPortrait = h > w;
  const padX = isPortrait ? 52 : 76;
  const contentW = w - padX * 2;
  const localProgress = Math.min(1, localTime / Math.max(0.1, scene.durationSec));
  const enter = easeOutCubic(Math.min(1, localTime / 0.75));
  const isOpening = sceneIndex === 0;
  const isClosing = sceneIndex === project.scenes.length - 1;

  // 1. Animated background
  drawAnimatedBackground(ctx, w, h, scene, localProgress, globalTime);

  // Subtle dark vignette at bottom for caption legibility
  const botGrad = ctx.createLinearGradient(0, h * 0.62, 0, h);
  botGrad.addColorStop(0, 'rgba(2,6,23,0)');
  botGrad.addColorStop(1, 'rgba(2,6,23,0.62)');
  ctx.fillStyle = botGrad;
  ctx.fillRect(0, h * 0.62, w, h * 0.38);

  // 2. Top branding bar
  const topY = isPortrait ? 44 : 38;
  ctx.save();
  ctx.globalAlpha = 0.94;
  if (includeBranding) {
    if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
      drawRoundedRect(ctx, padX, topY, 44, 44, 10);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.drawImage(logoImg, padX + 4, topY + 4, 36, 36);
    }
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.font = '700 17px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    const brandX = logoImg && logoImg.complete && logoImg.naturalWidth > 0 ? padX + 58 : padX;
    ctx.fillText('SMAN 2 BUAY BAHUGA', brandX, topY + 14);
    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.font = '500 13px "DM Sans", system-ui, sans-serif';
    ctx.fillText(project.title.slice(0, isPortrait ? 32 : 58), brandX, topY + 34);
  } else {
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = '700 16px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(project.title.slice(0, isPortrait ? 30 : 54), padX, topY + 22);
  }

  // Top-right scene pill indicator
  const badgeText = `${scene.badge.toUpperCase()}  •  ${sceneIndex + 1}/${project.scenes.length}`;
  ctx.font = '700 13px "DM Sans", system-ui, sans-serif';
  const pillW = Math.min(280, ctx.measureText(badgeText).width + 32);
  drawRoundedRect(ctx, w - padX - pillW, topY + 6, pillW, 32, 16);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fill();
  ctx.strokeStyle = `${scene.palette.accent}AA`;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = scene.palette.accent;
  ctx.textAlign = 'center';
  ctx.fillText(badgeText, w - padX - pillW / 2, topY + 22);
  ctx.textAlign = 'left';
  ctx.restore();

  // 3. Main animated typography & visual cards
  ctx.save();
  ctx.globalAlpha = enter;
  ctx.translate(0, (1 - enter) * 28);

  if (isOpening) {
    // Opening title card
    const centerY = isPortrait ? h * 0.36 : h * 0.37;
    ctx.fillStyle = scene.palette.accent;
    drawRoundedRect(ctx, padX, centerY - 56, 86, 6, 3);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    const titleFont = isPortrait ? 52 : 60;
    ctx.font = `800 ${titleFont}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textBaseline = 'top';
    const titleLines = wrapLines(ctx, project.title, contentW, 3);
    let y = centerY - 34;
    for (const line of titleLines) {
      ctx.fillText(line, padX, y);
      y += titleFont * 1.15;
    }

    ctx.fillStyle = 'rgba(255,255,255,0.86)';
    const subFont = isPortrait ? 24 : 26;
    ctx.font = `500 ${subFont}px "DM Sans", system-ui, sans-serif`;
    const subLines = wrapLines(ctx, project.subtitle || scene.heading, contentW * 0.92, 3);
    y += 16;
    for (const line of subLines) {
      ctx.fillText(line, padX, y);
      y += subFont * 1.35;
    }
  } else {
    // Content / Closing scene
    const headY = isPortrait ? h * 0.19 : h * 0.2;
    ctx.fillStyle = scene.palette.accent;
    ctx.font = `700 ${isPortrait ? 18 : 16}px "DM Sans", system-ui, sans-serif`;
    ctx.textBaseline = 'top';
    ctx.fillText(isClosing ? 'KESIMPULAN & PENUTUP' : scene.badge.toUpperCase(), padX, headY);

    const hFont = isPortrait ? 42 : 44;
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 ${hFont}px "Plus Jakarta Sans", system-ui, sans-serif`;
    const headLines = wrapLines(ctx, scene.heading, contentW, 2);
    let y = headY + 30;
    for (const line of headLines) {
      ctx.fillText(line, padX, y);
      y += hFont * 1.16;
    }

    // Animated accent underline
    const barW = 110 * easeOutCubic(Math.min(1, localTime / 0.9));
    ctx.fillStyle = scene.palette.accent;
    drawRoundedRect(ctx, padX, y + 8, barW, 5, 3);
    ctx.fill();

    // Key points cards with stagger animation
    const points = scene.keyPoints.slice(0, 3);
    const cardsStartY = y + (isPortrait ? 52 : 44);
    const cardGap = isPortrait ? 22 : 18;
    const isGrid = !isPortrait && points.length >= 2;
    const cardW = isGrid ? (contentW - cardGap * (points.length - 1)) / points.length : contentW;
    const cardH = isPortrait ? 128 : 148;

    points.forEach((pt, idx) => {
      const delay = 0.25 + idx * 0.35;
      const pEnter = easeOutCubic((localTime - delay) / 0.6);
      if (pEnter <= 0.01) return;

      const cx = isGrid ? padX + idx * (cardW + cardGap) : padX;
      const cy = isGrid ? cardsStartY : cardsStartY + idx * (cardH + cardGap);

      ctx.save();
      ctx.globalAlpha = pEnter;
      ctx.translate(0, (1 - pEnter) * 24);
      drawRoundedRect(ctx, cx, cy, cardW, cardH, 16);
      ctx.fillStyle = 'rgba(255,255,255,0.11)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Number badge
      drawRoundedRect(ctx, cx + 22, cy + 20, 36, 36, 10);
      ctx.fillStyle = scene.palette.accent;
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 18px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(idx + 1), cx + 40, cy + 38);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';

      // Point text
      const pFont = isPortrait ? 24 : 21;
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `600 ${pFont}px "DM Sans", system-ui, sans-serif`;
      const tx = isGrid ? cx + 22 : cx + 76;
      const tw = isGrid ? cardW - 44 : cardW - 98;
      const ty = isGrid ? cy + 68 : cy + 24;
      const lines = wrapLines(ctx, pt, tw, isGrid ? 3 : 3);
      let ly = ty;
      for (const l of lines) {
        ctx.fillText(l, tx, ly);
        ly += pFont * 1.3;
      }
      ctx.restore();
    });
  }
  ctx.restore();

  // 4. Lower-third subtitle / caption bar
  const captionBoxH = isPortrait ? 132 : 96;
  const captionY = h - captionBoxH - (isPortrait ? 64 : 48);
  drawRoundedRect(ctx, padX, captionY, contentW, captionBoxH, 14);
  ctx.fillStyle = 'rgba(2,6,23,0.72)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Accent bar left of caption
  ctx.fillStyle = scene.palette.accent;
  drawRoundedRect(ctx, padX + 16, captionY + 20, 5, captionBoxH - 40, 3);
  ctx.fill();

  const capFont = isPortrait ? 23 : 22;
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `500 ${capFont}px "DM Sans", system-ui, sans-serif`;
  ctx.textBaseline = 'top';
  const capLines = wrapLines(ctx, scene.caption, contentW - 60, isPortrait ? 3 : 2);
  const blockH = capLines.length * (capFont * 1.32);
  let cy = captionY + (captionBoxH - blockH) / 2;
  for (const line of capLines) {
    ctx.fillText(line, padX + 36, cy);
    cy += capFont * 1.32;
  }

  // 5. Global timeline progress bar at very bottom
  const barY = h - 22;
  const overall = Math.min(1, globalTime / Math.max(0.1, totalDuration));
  drawRoundedRect(ctx, padX, barY, contentW - 108, 6, 3);
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fill();
  drawRoundedRect(ctx, padX, barY, Math.max(6, (contentW - 108) * overall), 6, 3);
  ctx.fillStyle = scene.palette.accent;
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${formatTime(globalTime)} / ${formatTime(totalDuration)}`, w - padX, barY + 3);
  ctx.textAlign = 'left';
}

function createAmbientAudioStream(durationSec: number): {
  stream: MediaStream;
  cleanup: () => void;
} | null {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    const ctx = new AudioCtx();
    const dest = ctx.createMediaStreamDestination();
    const master = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 650;

    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.09, ctx.currentTime + 1.2);
    master.gain.setValueAtTime(0.09, Math.max(ctx.currentTime + 1.5, ctx.currentTime + durationSec - 1.5));
    master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + durationSec + 0.1);

    filter.connect(master);
    master.connect(dest);

    // Gentle major educational chord pad progression (C - G - Am - F)
    const chords = [
      [261.63, 329.63, 392.0],
      [196.0, 246.94, 293.66],
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
    ];
    const oscs: OscillatorNode[] = [];
    const chordLen = 4.0;
    const totalChords = Math.ceil(durationSec / chordLen) + 1;

    for (let c = 0; c < totalChords; c++) {
      const start = ctx.currentTime + c * chordLen;
      const chord = chords[c % chords.length];
      chord.forEach((freq) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(0.28, start + 0.8);
        g.gain.setValueAtTime(0.24, start + chordLen - 0.8);
        g.gain.linearRampToValueAtTime(0.0001, start + chordLen + 0.15);
        osc.connect(g);
        g.connect(filter);
        osc.start(start);
        osc.stop(start + chordLen + 0.25);
        oscs.push(osc);
      });
    }

    return {
      stream: dest.stream,
      cleanup: () => {
        oscs.forEach((o) => {
          try {
            o.stop();
          } catch {
            // ignore already stopped
          }
        });
        void ctx.close().catch(() => {});
      },
    };
  } catch {
    return null;
  }
}

export function AiVideoStudio({
  title,
  contextTitle,
  defaultPrompt = '',
  placeholder = 'Contoh: Video pembelajaran hukum Newton untuk siswa SMA kelas X lengkap dengan contoh sehari-hari...',
  showSchoolLogoOption = true,
  publishConfig,
}: AiVideoStudioProps) {
  const [prompt, setPrompt] = useState(defaultPrompt);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [sceneCount, setSceneCount] = useState(4);
  const [durationPerScene, setDurationPerScene] = useState(5);
  const [theme, setTheme] = useState<'edukasi' | 'sinematik' | 'promosi' | 'ceria'>('edukasi');
  const [includeMusic, setIncludeMusic] = useState(true);
  const [includeBranding, setIncludeBranding] = useState(true);

  const [phase, setPhase] = useState<'idle' | 'planning' | 'rendering' | 'done'>('idle');
  const [progress, setProgress] = useState(0);
  const [currentSceneLabel, setCurrentSceneLabel] = useState('');
  const [error, setError] = useState('');
  const [project, setProject] = useState<VideoProjectSpec | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoExt, setVideoExt] = useState<'mp4' | 'webm'>('webm');
  const [videoSizeMb, setVideoSizeMb] = useState<string>('');
  const { isConnected: isDriveConnected, autoSaveEnabled: driveAutoSave, markUnauthorized } = useGoogleDrive();
  const { saveToDevice, folderName: deviceFolderName, mode: deviceMode } = useDeviceStorage();
  const [showEditor, setShowEditor] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);
  const [deviceNotice, setDeviceNotice] = useState('');
  const [driveStatus, setDriveStatus] = useState<'idle' | 'uploading' | 'saved' | 'error'>('idle');
  const [driveFileId, setDriveFileId] = useState<string | null>(null);
  const [driveLink, setDriveLink] = useState<string | null>(null);
  const [driveError, setDriveError] = useState('');
  const [publishTargetClass, setPublishTargetClass] = useState<string>('Semua Kelas');
  const [publishSemester, setPublishSemester] = useState<'Ganjil' | 'Genap'>(
    publishConfig?.semester || 'Ganjil',
  );
  const [attachDriveToPublish, setAttachDriveToPublish] = useState(true);
  const [autoPublishAfterRender, setAutoPublishAfterRender] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [publishedVideoId, setPublishedVideoId] = useState<string | null>(null);
  const [publishNotice, setPublishNotice] = useState<{
    variant: 'success' | 'info' | 'warning' | 'error';
    message: string;
  } | null>(null);
  const lastBlobRef = useRef<{ blob: Blob; ext: 'mp4' | 'webm'; spec: VideoProjectSpec } | null>(null);
  const autoPublishIdRef = useRef<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const abortRenderRef = useRef(false);
  const videoUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (publishConfig?.semester) {
      setPublishSemester(publishConfig.semester);
    }
  }, [publishConfig?.semester]);

  useEffect(() => {
    setPrompt(defaultPrompt);
  }, [defaultPrompt]);

  useEffect(() => {
    return () => {
      abortRenderRef.current = true;
      if (videoUrlRef.current) URL.revokeObjectURL(videoUrlRef.current);
    };
  }, []);

  async function loadLogoImage(): Promise<HTMLImageElement | null> {
    if (!includeBranding) return null;
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = SCHOOL_IDENTITY.schoolEmblemImg;
    });
  }

  async function renderProjectToVideo(spec: VideoProjectSpec) {
    const canvas = canvasRef.current;
    if (!canvas) {
      setError('Canvas video belum siap. Silakan coba ulangi.');
      setPhase('idle');
      return;
    }
    if (typeof MediaRecorder === 'undefined' || typeof canvas.captureStream !== 'function') {
      setError('Browser Anda belum mendukung perekaman video otomatis (MediaRecorder). Gunakan Chrome/Edge versi terbaru.');
      setPhase('idle');
      return;
    }

    abortRenderRef.current = false;
    setPhase('rendering');
    setProgress(0);
    setError('');

    // Clear previous video URL
    if (videoUrlRef.current) {
      URL.revokeObjectURL(videoUrlRef.current);
      videoUrlRef.current = null;
    }
    setVideoUrl(null);

    const w = spec.aspectRatio === '9:16' ? 720 : 1280;
    const h = spec.aspectRatio === '9:16' ? 1280 : 720;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setError('Gagal menginisialisasi konteks grafis Canvas.');
      setPhase('idle');
      return;
    }

    const totalDuration = spec.scenes.reduce((acc, s) => acc + s.durationSec, 0);
    const logoImg = await loadLogoImage();

    // Wait briefly for web fonts to settle for crisp typography
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    // Build combined video (+ optional gentle ambient audio) stream
    const canvasStream = canvas.captureStream(30);
    const audioBundle = includeMusic ? createAmbientAudioStream(totalDuration) : null;
    const tracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];
    if (audioBundle) {
      tracks.push(...audioBundle.stream.getAudioTracks());
    }
    const combinedStream = new MediaStream(tracks);

    const { mimeType, ext } = pickRecorderMimeType();
    const chunks: BlobPart[] = [];
    const recorder = mimeType
      ? new MediaRecorder(combinedStream, { mimeType, videoBitsPerSecond: 3_500_000 })
      : new MediaRecorder(combinedStream, { videoBitsPerSecond: 3_500_000 });

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    const donePromise = new Promise<Blob>((resolve, reject) => {
      recorder.onstop = () => {
        const blobType = mimeType ? mimeType.split(';')[0] : 'video/webm';
        resolve(new Blob(chunks, { type: blobType }));
      };
      recorder.onerror = () => reject(new Error('Terjadi kesalahan saat merekam video.'));
    });

    // Precompute scene start times
    const sceneStarts: number[] = [];
    let accTime = 0;
    for (const s of spec.scenes) {
      sceneStarts.push(accTime);
      accTime += s.durationSec;
    }

    // Draw initial frame before starting recorder so frame 0 is sharp
    drawSceneContent(ctx, w, h, spec, 0, 0, 0, totalDuration, logoImg, includeBranding);

    recorder.start(250);
    const startTs = performance.now();

    // Crossfade helper offscreen canvas
    const prevCanvas = document.createElement('canvas');
    prevCanvas.width = w;
    prevCanvas.height = h;
    const prevCtx = prevCanvas.getContext('2d');

    await new Promise<void>((resolve) => {
      function tick(now: number) {
        if (abortRenderRef.current) {
          resolve();
          return;
        }
        const elapsed = (now - startTs) / 1000;
        const clamped = Math.min(elapsed, totalDuration);

        // Locate active scene
        let idx = spec.scenes.length - 1;
        for (let i = 0; i < spec.scenes.length; i++) {
          if (clamped < sceneStarts[i] + spec.scenes[i].durationSec) {
            idx = i;
            break;
          }
        }
        const localTime = clamped - sceneStarts[idx];

        // Render crossfade during first 0.55s of scenes > 0
        if (idx > 0 && localTime < 0.55 && prevCtx) {
          const prevIdx = idx - 1;
          const prevLocal = spec.scenes[prevIdx].durationSec;
          drawSceneContent(prevCtx, w, h, spec, prevIdx, prevLocal, clamped, totalDuration, logoImg, includeBranding);
          drawSceneContent(ctx!, w, h, spec, idx, localTime, clamped, totalDuration, logoImg, includeBranding);
          const alpha = 1 - easeOutCubic(localTime / 0.55);
          ctx!.save();
          ctx!.globalAlpha = alpha;
          ctx!.drawImage(prevCanvas, 0, 0);
          ctx!.restore();
        } else {
          drawSceneContent(ctx!, w, h, spec, idx, localTime, clamped, totalDuration, logoImg, includeBranding);
        }

        const pct = Math.min(99, Math.round((clamped / Math.max(0.1, totalDuration)) * 100));
        setProgress(pct);
        setCurrentSceneLabel(`Adegan ${idx + 1}/${spec.scenes.length}: ${spec.scenes[idx].heading}`);

        if (elapsed >= totalDuration) {
          resolve();
          return;
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });

    if (abortRenderRef.current) {
      if (recorder.state !== 'inactive') recorder.stop();
      audioBundle?.cleanup();
      return;
    }

    if (recorder.state !== 'inactive') {
      recorder.stop();
    }

    try {
      const blob = await donePromise;
      audioBundle?.cleanup();
      const url = URL.createObjectURL(blob);
      videoUrlRef.current = url;
      setVideoUrl(url);
      setVideoExt(ext);
      setVideoSizeMb((blob.size / (1024 * 1024)).toFixed(2));
      setDeviceNotice('');
      setDriveStatus('idle');
      setDriveFileId(null);
      setDriveLink(null);
      setDriveError('');
      setPublishNotice(null);
      setPublishedVideoId(null);
      autoPublishIdRef.current = null;
      lastBlobRef.current = { blob, ext, spec };
      setProgress(100);
      setPhase('done');

      const srtText = buildSrtContent(spec);
      const shouldAutoPublish = Boolean(publishConfig?.enabled && autoPublishAfterRender);
      // Kebijakan: video tidak disimpan di memori internal aplikasi.
      // Simpan otomatis ke Google Drive pribadi jika terhubung.
      if (isDriveConnected && (driveAutoSave || (shouldAutoPublish && attachDriveToPublish))) {
        const uploaded = await uploadVideoToDrive(
          blob,
          ext,
          spec,
          srtText,
          shouldAutoPublish && attachDriveToPublish,
        );
        if (shouldAutoPublish) {
          await handlePublishToStudents(spec, uploaded?.id || null, uploaded?.webViewLink || null, true);
        }
      } else if (shouldAutoPublish) {
        await handlePublishToStudents(spec, null, null, true);
      }
    } catch (err) {
      audioBundle?.cleanup();
      setError(err instanceof Error ? err.message : 'Gagal menyelesaikan file video.');
      setPhase('idle');
    }
  }

  async function uploadVideoToDrive(
    blob: Blob,
    ext: 'mp4' | 'webm',
    spec: VideoProjectSpec,
    srtText: string,
    makeAnyoneReadable = false,
  ): Promise<{ id?: string; webViewLink?: string } | null> {
    setDriveStatus('uploading');
    setDriveError('');
    try {
      const safeName = spec.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/gi, '_')
        .replace(/^_|_$/g, '')
        .slice(0, 48) || 'video_ai_sman2';
      const stamp = new Date().toISOString().slice(0, 10);
      const uploaded = await uploadBlobToUserDrive({
        blob,
        fileName: `${safeName}_${stamp}.${ext}`,
        mimeType: blob.type || (ext === 'mp4' ? 'video/mp4' : 'video/webm'),
        category: 'video',
        description: `Video AI SMAN 2 Buay Bahuga — Prompt: ${prompt.trim().slice(0, 200)}`,
        makeAnyoneReadable,
      });
      if (srtText.trim()) {
        void uploadBlobToUserDrive({
          blob: new Blob([srtText], { type: 'text/plain;charset=utf-8' }),
          fileName: `${safeName}_${stamp}.srt`,
          mimeType: 'text/plain',
          category: 'video',
          description: `Subtitle untuk ${safeName}_${stamp}.${ext}`,
        }).catch(() => {});
      }
      setDriveFileId(uploaded.id || null);
      setDriveLink(uploaded.webViewLink || null);
      setDriveStatus('saved');
      return { id: uploaded.id, webViewLink: uploaded.webViewLink };
    } catch (err) {
      if (isDriveUnauthorizedError(err)) {
        markUnauthorized();
      }
      setDriveStatus('error');
      setDriveError(err instanceof Error ? err.message : 'Gagal menyimpan video ke Google Drive.');
      return null;
    }
  }

  function buildVideoLessonFromProject(
    spec: VideoProjectSpec,
    externalVideoUrl?: string,
    existingId?: string,
  ): VideoLesson | null {
    if (!publishConfig) return null;
    const totalSeconds = spec.scenes.reduce((acc, s) => acc + Math.max(3, s.durationSec || 5), 0);
    const durationMinutes = Math.max(1, Math.min(240, Math.ceil(totalSeconds / 60)));
    const safeSlug = spec.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 36) || 'video-ai';
    const id = existingId || `vid-ai-${Date.now()}-${safeSlug}`;

    const scenes: VideoScene[] = spec.scenes.slice(0, 15).map((s, idx) => {
      const cleanedPoints = (s.keyPoints || [])
        .map((p) => String(p || '').trim())
        .filter(Boolean)
        .slice(0, 10)
        .map((p) => p.slice(0, 390));
      const fallbackPoint = (s.caption || s.heading || `Poin penting adegan ${idx + 1}`).trim().slice(0, 390);
      return {
        heading: (s.heading || s.badge || `Adegan ${idx + 1}`).trim().slice(0, 235),
        keyPoints: cleanedPoints.length > 0 ? cleanedPoints : [fallbackPoint],
        narration: (s.narrationScript || s.caption || s.heading || fallbackPoint).trim().slice(0, 2400),
        durationSeconds: Math.max(5, Math.min(300, Math.round(s.durationSec || 5))),
      };
    });

    const uniqueObjectives = Array.from(
      new Set(scenes.map((s) => `Memahami: ${s.heading}`)),
    ).slice(0, 6);
    const uniqueTakeaways = Array.from(
      new Set(scenes.flatMap((s) => s.keyPoints)),
    ).slice(0, 6);

    const existingDrafts = loadDraftVideoLessons(publishConfig.subjectName);
    const existingMatch = existingId
      ? existingDrafts.find((v) => v.id === existingId)
      : undefined;
    const maxEp = existingDrafts.reduce((m, v) => Math.max(m, v.episodeNumber || 0), 0);
    const episodeNumber = Math.max(1, Math.min(200, existingMatch?.episodeNumber || maxEp + 1));

    const summaryBase =
      spec.subtitle?.trim() ||
      prompt.trim() ||
      `Video pembelajaran otomatis materi ${publishConfig.chapter || spec.title} mata pelajaran ${publishConfig.subjectName}.`;

    return {
      id,
      subjectName: publishConfig.subjectName,
      episodeNumber,
      title: spec.title.trim().slice(0, 235) || `Video AI ${publishConfig.subjectName}`,
      semester: publishSemester,
      fase: publishConfig.gradeLevel === 'X' ? 'Fase E' : 'Fase F',
      durationMinutes,
      summary: summaryBase.slice(0, 1400),
      learningObjectives:
        uniqueObjectives.length > 0
          ? uniqueObjectives
          : [`Memahami materi ${publishConfig.chapter || spec.title}`],
      scenes,
      keyTakeaways:
        uniqueTakeaways.length > 0 ? uniqueTakeaways : [spec.title.trim().slice(0, 390)],
      reflectionQuestion: `Apa poin terpenting yang kamu pahami dari video "${spec.title.trim().slice(0, 120)}"? Tuliskan satu contoh penerapannya dalam kehidupan sehari-hari.`,
      externalVideoUrl: externalVideoUrl || undefined,
      externalVideoTitle: externalVideoUrl ? `${spec.title.trim().slice(0, 180)} (Video AI)` : undefined,
      sourceLabel: externalVideoUrl
        ? 'Video Pembelajaran AI (Google Drive + Mode Slide)'
        : 'Video Pembelajaran AI (Olah Otomatis Aplikasi)',
      isAiGenerated: true,
    };
  }

  async function handlePublishToStudents(
    targetSpec?: VideoProjectSpec,
    overrideFileId?: string | null,
    overrideDriveLink?: string | null,
    skipReuploadIfMissing = false,
  ) {
    const activeSpec = targetSpec || project;
    if (!publishConfig?.enabled || !activeSpec) return;

    setPublishing(true);
    setPublishNotice(null);
    try {
      let resolvedFileId = overrideFileId !== undefined ? overrideFileId : driveFileId;
      let resolvedExternalUrl = overrideDriveLink !== undefined ? overrideDriveLink : driveLink;

      if (attachDriveToPublish && isDriveConnected) {
        if (resolvedFileId) {
          try {
            await enableAnyoneReadPermission(resolvedFileId);
          } catch {
            // tetap gunakan tautan Drive yang sudah ada
          }
          if (!resolvedExternalUrl) {
            resolvedExternalUrl = `https://drive.google.com/file/d/${resolvedFileId}/view`;
          }
        } else if (!skipReuploadIfMissing && lastBlobRef.current) {
          const last = lastBlobRef.current;
          const uploaded = await uploadVideoToDrive(
            last.blob,
            last.ext,
            activeSpec,
            buildSrtContent(activeSpec),
            true,
          );
          if (uploaded?.id) {
            resolvedFileId = uploaded.id;
            resolvedExternalUrl =
              uploaded.webViewLink || `https://drive.google.com/file/d/${uploaded.id}/view`;
          }
        }
      }

      if (resolvedFileId && !resolvedExternalUrl) {
        resolvedExternalUrl = `https://drive.google.com/file/d/${resolvedFileId}/view`;
      }

      const stableId = publishedVideoId || autoPublishIdRef.current || undefined;
      const lesson = buildVideoLessonFromProject(
        activeSpec,
        attachDriveToPublish && resolvedExternalUrl ? resolvedExternalUrl : undefined,
        stableId,
      );
      if (!lesson) return;

      const res = await publishVideoLesson({
        ...lesson,
        gradeLevel: publishTargetClass === 'Semua Kelas' ? 'Semua' : publishConfig.gradeLevel,
        targetClass: publishTargetClass,
        academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
        publishedByName: publishConfig.teacherName || 'Guru Mata Pelajaran',
        publishedByEmail: publishConfig.teacherEmail,
      });

      // Simpan juga ke daftar draft guru agar langsung terlihat di pustaka video guru
      const existingDrafts = loadDraftVideoLessons(publishConfig.subjectName);
      const nextDrafts = [
        lesson,
        ...existingDrafts.filter((item) => item.id !== lesson.id),
      ];
      saveDraftVideoLessons(publishConfig.subjectName, nextDrafts);

      autoPublishIdRef.current = lesson.id;
      setPublishedVideoId(lesson.id);
      publishConfig.onPublished?.();

      const modeNote =
        attachDriveToPublish && resolvedExternalUrl
          ? ' File video Google Drive (Publik Baca) dan Mode Slide Narasi siap diputar siswa.'
          : ' Siswa dapat langsung menonton lewat Mode Slide Narasi & suara otomatis Bahasa Indonesia.';

      setPublishNotice({
        variant: res.source === 'server' ? 'success' : 'info',
        message: `${res.message}${modeNote}`,
      });
    } catch (err) {
      setPublishNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal memublikasikan video AI ke Ruang Murid.',
      });
    } finally {
      setPublishing(false);
    }
  }

  async function handleGenerateVideo(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim()) {
      setError('Tuliskan topik atau prompt video terlebih dahulu.');
      return;
    }
    setError('');
    setPhase('planning');
    setProgress(0);
    setCurrentSceneLabel('Menyusun adegan & narasi bersama Gemini AI...');

    try {
      const res = await apiFetch<{ project: VideoProjectSpec }>('/api/ai/video-project', {
        method: 'POST',
        body: JSON.stringify({
          prompt: prompt.trim(),
          aspectRatio,
          sceneCount,
          durationPerScene,
          theme,
          contextTitle,
        }),
      });
      setProject(res.project);
      await renderProjectToVideo(res.project);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal membuat video otomatis.');
      setPhase('idle');
    }
  }

  async function handleDownloadVideo() {
    if (!project) return;
    const safeName = project.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '_')
      .replace(/^_|_$/g, '')
      .slice(0, 50);
    const fileName = `${safeName || 'video_ai_sman2'}.${videoExt}`;
    const last = lastBlobRef.current;
    if (last) {
      try {
        const res = await saveToDevice(last.blob, fileName, 'Video AI');
        setDeviceNotice(`Video disimpan ke ${res.locationLabel}.`);
        return;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Gagal menyimpan video ke penyimpanan perangkat.');
      }
    }
    if (!videoUrl) return;
    const a = document.createElement('a');
    a.href = videoUrl;
    a.download = fileName;
    a.click();
  }

  async function handleDownloadSrt() {
    if (!project) return;
    const blob = new Blob([buildSrtContent(project)], { type: 'text/plain;charset=utf-8' });
    try {
      const res = await saveToDevice(blob, 'subtitle_video_ai.srt', 'Video AI');
      setDeviceNotice(`Subtitle disimpan ke ${res.locationLabel}.`);
    } catch {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'subtitle_video_ai.srt';
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  async function handleCopyScript() {
    if (!project) return;
    const text = project.scenes
      .map((s) => `[${s.badge} - ${s.durationSec} detik]\n${s.heading}\n${s.narrationScript}`)
      .join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    } catch {
      // ignore clipboard refusal
    }
  }

  function updateSceneField(
    index: number,
    patch: Partial<Pick<VideoSceneSpec, 'heading' | 'caption' | 'durationSec'>>
  ) {
    setProject((prev) => {
      if (!prev) return prev;
      const nextScenes = prev.scenes.map((s, i) => (i === index ? { ...s, ...patch } : s));
      return { ...prev, scenes: nextScenes };
    });
  }

  const totalSec = project ? project.scenes.reduce((a, b) => a + b.durationSec, 0) : sceneCount * durationPerScene;
  const isBusy = phase === 'planning' || phase === 'rendering';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-navy-900">
            <Film className="h-5 w-5 text-gold-500" />
            <h3 className="text-lg font-bold">{title}</h3>
          </div>
          <p className="text-xs text-slate-600">
            Ketik prompt lalu sistem otomatis menyusun adegan dengan Gemini AI dan merendernya langsung menjadi <strong>file video asli yang bisa diputar &amp; diunduh</strong> (tanpa API key berbayar).
          </p>
        </div>
        <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 whitespace-nowrap">
          Output Video Otomatis ({aspectRatio}) · ~{totalSec} detik
        </span>
      </div>

      {/* Form Prompt & Konfigurasi */}
      <form onSubmit={handleGenerateVideo} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Prompt / Deskripsi Video
          </label>
          <textarea
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isBusy}
            placeholder={placeholder}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed focus:border-navy-900 focus:outline-none disabled:bg-slate-50"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Rasio Layar</label>
            <select
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value as '16:9' | '9:16')}
              disabled={isBusy}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium"
            >
              <option value="16:9">16:9 Landscape (YouTube)</option>
              <option value="9:16">9:16 Portrait (Shorts/Reels)</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Jumlah Adegan</label>
            <select
              value={sceneCount}
              onChange={(e) => setSceneCount(Number(e.target.value))}
              disabled={isBusy}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium"
            >
              {[3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} Adegan
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Durasi per Adegan</label>
            <select
              value={durationPerScene}
              onChange={(e) => setDurationPerScene(Number(e.target.value))}
              disabled={isBusy}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium"
            >
              {[4, 5, 6, 8, 10].map((sec) => (
                <option key={sec} value={sec}>
                  {sec} detik
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Tema Visual</label>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value as VideoProjectSpec['theme'])}
              disabled={isBusy}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium"
            >
              <option value="edukasi">Edukasi (Navy &amp; Emas)</option>
              <option value="sinematik">Sinematik (Gelap Elegan)</option>
              <option value="promosi">Promosi (Biru Cerah)</option>
              <option value="ceria">Ceria (Enerjik)</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700">
            <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={includeMusic}
                onChange={(e) => setIncludeMusic(e.target.checked)}
                disabled={isBusy}
                className="rounded border-slate-300"
              />
              {includeMusic ? <Volume2 className="h-3.5 w-3.5 text-emerald-700" /> : <VolumeX className="h-3.5 w-3.5 text-slate-400" />}
              <span>Musik Latar Lembut</span>
            </label>
            {showSchoolLogoOption && (
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeBranding}
                  onChange={(e) => setIncludeBranding(e.target.checked)}
                  disabled={isBusy}
                  className="rounded border-slate-300"
                />
                <span>Tampilkan Logo SMAN 2 Buay Bahuga</span>
              </label>
            )}
            {publishConfig?.enabled && (
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none font-semibold text-emerald-800">
                <input
                  type="checkbox"
                  checked={autoPublishAfterRender}
                  onChange={(e) => setAutoPublishAfterRender(e.target.checked)}
                  disabled={isBusy}
                  className="rounded border-emerald-400 text-emerald-700"
                />
                <Globe className="h-3.5 w-3.5 text-emerald-700" />
                <span>Otomatis publikasikan ke Ruang Murid setelah selesai</span>
              </label>
            )}
          </div>

          <button
            type="submit"
            disabled={isBusy}
            className="inline-flex items-center gap-2 rounded-md bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            {isBusy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{phase === 'planning' ? 'Menyusun Adegan...' : `Merender Video ${progress}%`}</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 text-gold-500" />
                <span>Buat Video Otomatis</span>
              </>
            )}
          </button>
        </div>
      </form>

      {error && <NoticeBanner variant="error" message={error} />}

      {/* Area Preview & Hasil Video */}
      <div className="space-y-3">
        {/* Progress bar saat merender */}
        {isBusy && (
          <div className="rounded-lg border border-sky-200 bg-sky-50 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-navy-900">
              <span>{currentSceneLabel || 'Memproses video...'}</span>
              <span className="font-mono">{progress}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-sky-200/70">
              <div
                className="h-full rounded-full bg-navy-900 transition-all duration-150"
                style={{ width: `${Math.max(4, progress)}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-600">
              Harap tetap berada di tab ini hingga proses render selesai ({totalSec} detik real-time).
            </p>
          </div>
        )}

        {/* Canvas live render — tampil saat rendering (tersembunyi rapi setelah video siap) */}
        <div
          className={`overflow-hidden rounded-lg border border-slate-300 bg-slate-950 ${
            phase === 'rendering' ? 'block' : 'hidden'
          } ${aspectRatio === '9:16' ? 'mx-auto max-w-[340px]' : 'w-full'}`}
        >
          <canvas
            ref={canvasRef}
            className="block h-auto w-full"
          />
        </div>

        {/* Pemutar Video Asli Hasil Generate */}
        {videoUrl && phase === 'done' && project && (
          <div className="space-y-4 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-emerald-900">
                <Play className="h-4 w-4" />
                <span>Video Siap Diputar &amp; Diunduh: {project.title}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {driveStatus === 'uploading' && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-800">
                    <Loader2 className="h-3 w-3 animate-spin shrink-0" />
                    <span>Menyimpan ke Google Drive...</span>
                  </span>
                )}
                {driveStatus === 'saved' && (
                  <a
                    href={driveLink || 'https://drive.google.com/drive/my-drive'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-50"
                  >
                    <Cloud className="h-3 w-3 shrink-0" />
                    <span>Tersimpan di Google Drive</span>
                    <ExternalLink className="h-2.5 w-2.5 shrink-0" />
                  </a>
                )}
                <span className="font-mono text-xs text-emerald-800">
                  {videoExt.toUpperCase()} · {project.aspectRatio} · {totalSec}s · {videoSizeMb} MB
                </span>
              </div>
            </div>
            {driveStatus === 'error' && driveError && (
              <NoticeBanner variant="warning" message={driveError} />
            )}
            {deviceNotice && (
              <NoticeBanner variant="success" message={deviceNotice} />
            )}

            <div className={`overflow-hidden rounded-lg border border-slate-300 bg-black ${project.aspectRatio === '9:16' ? 'mx-auto max-w-[340px]' : 'w-full'}`}>
              <video
                src={videoUrl}
                controls
                playsInline
                autoPlay
                className="block h-auto w-full"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void handleDownloadVideo()}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>
                  {deviceMode === 'folder' && deviceFolderName
                    ? `Simpan ke HP (${deviceFolderName})`
                    : `Simpan ke HP (.${videoExt})`}
                </span>
              </button>
              <button
                type="button"
                onClick={() => void handleDownloadSrt()}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
              >
                <Subtitles className="h-3.5 w-3.5" />
                <span>Unduh Subtitle (.srt)</span>
              </button>
              <button
                type="button"
                onClick={() => void handleCopyScript()}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
              >
                {copiedScript ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedScript ? 'Narasi Disalin' : 'Salin Narasi'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowEditor((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>{showEditor ? 'Tutup Editor Adegan' : 'Edit Adegan & Render Ulang'}</span>
              </button>
              <button
                type="button"
                onClick={() => void renderProjectToVideo(project)}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Render Ulang</span>
              </button>
              {isDriveConnected && driveStatus !== 'saved' && driveStatus !== 'uploading' && lastBlobRef.current && (
                <button
                  type="button"
                  onClick={() => {
                    const last = lastBlobRef.current;
                    if (last) void uploadVideoToDrive(last.blob, last.ext, last.spec, buildSrtContent(last.spec));
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-sky-300 bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-900 hover:bg-sky-100 cursor-pointer"
                >
                  <Cloud className="h-3.5 w-3.5" />
                  <span>Simpan ke Google Drive Saya</span>
                </button>
              )}
              {!isDriveConnected && (
                <GoogleDriveButton label="Hubungkan Google Drive" compact />
              )}
            </div>

            {publishConfig?.enabled && (
              <div className="space-y-3 rounded-lg border border-sky-200 bg-white p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-navy-900">
                    <Globe className="h-4 w-4 text-sky-700" />
                    <span>Publikasikan ke Ruang Murid ({publishConfig.subjectName})</span>
                  </div>
                  {publishedVideoId && (
                    <span className="rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                      Sudah Dipublikasikan
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-slate-600">Target Kelas</span>
                    <select
                      value={publishTargetClass}
                      onChange={(e) => setPublishTargetClass(e.target.value)}
                      className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    >
                      <option value="Semua Kelas">Semua Kelas</option>
                      {CLASSROOM_NAMES.map((cls) => (
                        <option key={cls} value={cls}>
                          Kelas {cls}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-slate-600">Semester</span>
                    <select
                      value={publishSemester}
                      onChange={(e) => setPublishSemester(e.target.value as 'Ganjil' | 'Genap')}
                      className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    >
                      <option value="Ganjil">Ganjil</option>
                      <option value="Genap">Genap</option>
                    </select>
                  </label>
                  <div className="flex items-end">
                    <button
                      type="button"
                      disabled={publishing || driveStatus === 'uploading'}
                      onClick={() => void handlePublishToStudents()}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-sky-700 px-4 py-2 text-xs font-bold text-white hover:bg-sky-800 disabled:opacity-60 cursor-pointer"
                    >
                      {publishing ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>Memublikasikan...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" />
                          <span>
                            {publishedVideoId
                              ? 'Perbarui di Ruang Murid'
                              : 'Publikasikan ke Ruang Murid'}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <label className="inline-flex items-start gap-2 text-[11px] text-slate-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={attachDriveToPublish}
                    onChange={(e) => setAttachDriveToPublish(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300"
                  />
                  <span>
                    Sertakan tautan file video Google Drive (izin Publik Baca) jika Google Drive terhubung agar siswa dapat langsung memutar file video asli.{' '}
                    {!isDriveConnected && (
                      <span className="text-slate-500">
                        Saat Drive belum terhubung, siswa tetap otomatis menerima Mode Slide Narasi interaktif beserta suara narasi Bahasa Indonesia.
                      </span>
                    )}
                  </span>
                </label>

                {publishNotice && (
                  <NoticeBanner variant={publishNotice.variant} message={publishNotice.message} />
                )}
              </div>
            )}
          </div>
        )}

        {/* Editor Adegan Ringkas */}
        {project && showEditor && !isBusy && (
          <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-navy-900">Edit Adegan ({project.scenes.length} Adegan)</h4>
              <button
                type="button"
                onClick={() => void renderProjectToVideo(project)}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Render Ulang Video</span>
              </button>
            </div>
            <div className="space-y-2.5">
              {project.scenes.map((scene, idx) => (
                <div key={scene.sceneNumber} className="rounded-md border border-slate-200 bg-white p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-navy-900">
                      Adegan {scene.sceneNumber} — {scene.badge}
                    </span>
                    <label className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                      <span>Durasi (detik):</span>
                      <input
                        type="number"
                        min={3}
                        max={12}
                        value={scene.durationSec}
                        onChange={(e) =>
                          updateSceneField(idx, {
                            durationSec: Math.max(3, Math.min(12, Number(e.target.value) || 5)),
                          })
                        }
                        className="w-16 rounded border border-slate-300 px-2 py-1 text-xs font-mono"
                      />
                    </label>
                  </div>
                  <input
                    value={scene.heading}
                    onChange={(e) => updateSceneField(idx, { heading: e.target.value })}
                    placeholder="Judul adegan"
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                  />
                  <textarea
                    rows={2}
                    value={scene.caption}
                    onChange={(e) => updateSceneField(idx, { caption: e.target.value })}
                    placeholder="Subtitle / teks layar"
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Pilihan platform pembuat video AI lainnya (terhubung dengan prompt di atas) */}
      <AiVideoPlatformsPanel
        prompt={prompt}
        aspectRatio={aspectRatio}
        theme={theme}
        totalSec={totalSec}
        contextTitle={contextTitle}
      />
    </div>
  );
}
