import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ExternalLink,
  Link2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Subtitles,
  Volume2,
  VolumeX,
  Presentation,
} from 'lucide-react';
import { detectMediaProvider, MEDIA_PROVIDER_LABELS } from '../../lib/mediaLinks';
import type { VideoLesson } from '../../lib/videoPembelajaranTypes';

interface VideoLessonPlayerProps {
  video: VideoLesson;
  onComplete?: () => void;
}

const SCENE_GRADIENTS = [
  'from-indigo-900 via-blue-900 to-slate-900',
  'from-teal-900 via-emerald-900 to-slate-900',
  'from-violet-900 via-purple-900 to-slate-900',
  'from-amber-900 via-orange-900 to-slate-900',
  'from-rose-900 via-pink-900 to-slate-900',
];

export function VideoLessonPlayer({ video, onComplete }: VideoLessonPlayerProps) {
  const detectedLink = useMemo(() => {
    if (!video.externalVideoUrl?.trim()) return null;
    return detectMediaProvider(video.externalVideoUrl);
  }, [video.externalVideoUrl]);

  const hasEmbeddableLink = Boolean(detectedLink?.safeUrl && detectedLink?.embedUrl);
  const [playerMode, setPlayerMode] = useState<'link' | 'slides'>(
    hasEmbeddableLink ? 'link' : 'slides',
  );
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [showSubtitle, setShowSubtitle] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [speed, setSpeed] = useState<1 | 1.25 | 1.5>(1);
  const completedRef = useRef(false);

  const scenes = video.scenes.length > 0 ? video.scenes : [];
  const activeScene = scenes[sceneIndex] || scenes[0];
  const sceneDurationMs = Math.max(8000, ((activeScene?.durationSeconds || 18) * 1000) / speed);

  // Reset saat berpindah video
  useEffect(() => {
    setPlayerMode(hasEmbeddableLink ? 'link' : 'slides');
    setSceneIndex(0);
    setIsPlaying(false);
    setElapsedMs(0);
    completedRef.current = false;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [video.id, hasEmbeddableLink]);

  // Narasi suara opsional (Web Speech API Bahasa Indonesia)
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (!isPlaying || !voiceEnabled || playerMode !== 'slides' || !activeScene) return;

    try {
      const utterance = new SpeechSynthesisUtterance(activeScene.narration);
      utterance.lang = 'id-ID';
      utterance.rate = speed;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Abaikan jika browser tidak mendukung sintesis suara
    }

    return () => {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    };
  }, [isPlaying, voiceEnabled, playerMode, sceneIndex, speed, activeScene]);

  // Timer progres adegan otomatis
  useEffect(() => {
    if (!isPlaying || playerMode !== 'slides' || scenes.length === 0) return;

    const tickMs = 150;
    const timer = window.setInterval(() => {
      setElapsedMs((prev) => {
        const next = prev + tickMs;
        if (next >= sceneDurationMs) {
          if (sceneIndex < scenes.length - 1) {
            setSceneIndex((idx) => idx + 1);
            return 0;
          }
          setIsPlaying(false);
          if (!completedRef.current) {
            completedRef.current = true;
            onComplete?.();
          }
          return sceneDurationMs;
        }
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, playerMode, sceneIndex, scenes.length, sceneDurationMs, onComplete]);

  function jumpToScene(index: number) {
    const safeIdx = Math.max(0, Math.min(scenes.length - 1, index));
    setSceneIndex(safeIdx);
    setElapsedMs(0);
  }

  function handleRestart() {
    setSceneIndex(0);
    setElapsedMs(0);
    completedRef.current = false;
    setIsPlaying(true);
  }

  const progressPercent = Math.min(100, Math.round((elapsedMs / sceneDurationMs) * 100));
  const gradient = SCENE_GRADIENTS[sceneIndex % SCENE_GRADIENTS.length];

  return (
    <div className="space-y-3">
      {/* Pemilih Mode jika Guru Menempel Link Video */}
      {detectedLink?.safeUrl && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {hasEmbeddableLink && (
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setPlayerMode('link');
                }}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-bold cursor-pointer ${
                  playerMode === 'link'
                    ? 'bg-sky-600 text-white'
                    : 'border border-sky-300 bg-white text-sky-800 hover:bg-sky-100'
                }`}
              >
                <Link2 className="h-3.5 w-3.5" />
                <span>Video Guru ({MEDIA_PROVIDER_LABELS[detectedLink.provider]})</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setPlayerMode('slides')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-bold cursor-pointer ${
                playerMode === 'slides'
                  ? 'bg-indigo-600 text-white'
                  : 'border border-indigo-300 bg-white text-indigo-800 hover:bg-indigo-100'
              }`}
            >
              <Presentation className="h-3.5 w-3.5" />
              <span>Mode Slide Narasi</span>
            </button>
          </div>
          <a
            href={detectedLink.safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-800 hover:underline"
          >
            <ExternalLink className="h-3 w-3" />
            <span>Buka Link Asli</span>
          </a>
        </div>
      )}

      {/* TAMPILAN 1: VIDEO LINK EKSTERNAL (YouTube / Google Drive / Vimeo / MP4) */}
      {playerMode === 'link' && detectedLink?.safeUrl && detectedLink.embedUrl ? (
        <div className="overflow-hidden rounded-xl border border-slate-300 bg-slate-950 shadow-sm">
          <div className="aspect-video w-full">
            {detectedLink.provider === 'direct-video' ? (
              <video
                src={detectedLink.safeUrl}
                controls
                onEnded={() => onComplete?.()}
                className="h-full w-full bg-black"
              >
                Browser Anda tidak mendukung pemutaran video langsung.
              </video>
            ) : (
              <iframe
                src={detectedLink.embedUrl}
                title={video.externalVideoTitle || video.title}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        </div>
      ) : (
        /* TAMPILAN 2: PEMUTAR VIDEO SLIDE NARASI INTERAKTIF BAWAAN */
        <div className="overflow-hidden rounded-xl border border-slate-300 bg-slate-950 text-white shadow-sm">
          {/* Layar Utama */}
          <div
            className={`relative flex min-h-[260px] flex-col justify-between bg-gradient-to-br p-5 sm:min-h-[300px] sm:p-7 ${gradient}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className="rounded bg-white/15 px-2.5 py-0.5 font-bold tracking-wide text-white">
                {video.subjectName} · Ep. {video.episodeNumber}
              </span>
              <span className="rounded bg-black/30 px-2.5 py-0.5 font-mono font-semibold text-white/90">
                Adegan {sceneIndex + 1} / {scenes.length}
              </span>
            </div>

            {activeScene && (
              <div className="my-4 space-y-3">
                <h5 className="text-lg font-extrabold leading-snug text-white sm:text-2xl">
                  {activeScene.heading}
                </h5>
                <ul className="space-y-2">
                  {activeScene.keyPoints.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 rounded-lg bg-white/10 px-3 py-2 text-xs text-white/95 backdrop-blur-sm sm:text-sm"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/25 text-[10px] font-bold">
                        {i + 1}
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Subtitle Narasi di Layar */}
            {showSubtitle && activeScene && (
              <div className="rounded-lg bg-black/55 px-3.5 py-2 text-xs leading-relaxed text-amber-50 sm:text-[13px]">
                {activeScene.narration}
              </div>
            )}
          </div>

          {/* Bilah Progres Adegan */}
          <div className="h-1.5 w-full bg-slate-800">
            <div
              className="h-full bg-emerald-400 transition-all duration-150"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Kontrol Pemutar */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 px-3 py-2.5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => jumpToScene(sceneIndex - 1)}
                disabled={sceneIndex === 0}
                className="rounded-md p-1.5 text-slate-200 hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                title="Adegan sebelumnya"
              >
                <SkipBack className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 cursor-pointer"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isPlaying ? 'Jeda' : 'Putar'}</span>
              </button>
              <button
                type="button"
                onClick={() => jumpToScene(sceneIndex + 1)}
                disabled={sceneIndex >= scenes.length - 1}
                className="rounded-md p-1.5 text-slate-200 hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                title="Adegan berikutnya"
              >
                <SkipForward className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="rounded-md p-1.5 text-slate-300 hover:bg-slate-800 cursor-pointer"
                title="Ulangi dari awal"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setSpeed((s) => (s === 1 ? 1.25 : s === 1.25 ? 1.5 : 1))
                }
                className="rounded-md border border-slate-700 bg-slate-800 px-2 py-1 font-mono text-[11px] font-bold text-slate-200 hover:bg-slate-700 cursor-pointer"
                title="Kecepatan putar"
              >
                {speed}x
              </button>
              <button
                type="button"
                onClick={() => setShowSubtitle((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                  showSubtitle
                    ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
                    : 'border-slate-700 bg-slate-800 text-slate-300'
                }`}
                title="Tampilkan/sembunyikan teks narasi"
              >
                <Subtitles className="h-3.5 w-3.5" />
                <span>Teks</span>
              </button>
              <button
                type="button"
                onClick={() => setVoiceEnabled((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                  voiceEnabled
                    ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                    : 'border-slate-700 bg-slate-800 text-slate-300'
                }`}
                title="Nyalakan/matikan suara narasi otomatis Bahasa Indonesia"
              >
                {voiceEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                <span>Suara</span>
              </button>
            </div>
          </div>

          {/* Navigasi Cepat Adegan */}
          <div className="flex flex-wrap gap-1.5 border-t border-slate-800 bg-slate-950 px-3 py-2">
            {scenes.map((sc, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => jumpToScene(idx)}
                className={`rounded px-2 py-1 text-[10px] font-semibold cursor-pointer transition-colors ${
                  idx === sceneIndex
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {idx + 1}. {sc.heading.replace(/^\d+\.\s*/, '').slice(0, 22)}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
