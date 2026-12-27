import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Database,
  ExternalLink,
  FolderOpen,
  Link2,
  Loader2,
  Lock,
  Play,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { useAppSession } from '../../contexts/AppSessionContext';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { isDriveUnauthorizedError, listUserDriveFiles, type DriveFileItem } from '../../lib/googleDrive';
import {
  canUserDeleteMediaLink,
  canUserWriteMediaLinks,
  createCloudMediaLink,
  deleteCloudMediaLink,
  deleteLocalOnlyMediaLink,
  detectMediaProvider,
  fetchCloudMediaLinks,
  listLocalOnlyMediaLinks,
  MEDIA_PROVIDER_LABELS,
  MEDIA_SECTION_LABELS,
  subscribeMediaLinks,
  type MediaLinkSection,
  type SavedMediaLink,
} from '../../lib/mediaLinks';
import { NoticeBanner } from './NoticeBanner';

interface MediaLinkEmbedSectionProps {
  section: MediaLinkSection;
  sectionsToDisplay?: MediaLinkSection[];
  title: string;
  description?: string;
  subject?: string;
  grade?: string;
  addedBy?: string;
  readOnly?: boolean;
  defaultExpandedForm?: boolean;
}

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function MediaLinkEmbedSection({
  section,
  sectionsToDisplay,
  title,
  description = 'Link video YouTube, Google Drive, Vimeo, MP4, atau materi yang ditambahkan guru otomatis tersimpan di Supabase dan muncul di perangkat semua murid.',
  subject,
  grade,
  readOnly = false,
  defaultExpandedForm = false,
}: MediaLinkEmbedSectionProps) {
  const { user, dbConnected, openLogin, openSetup } = useAppSession();
  const { isConnected: isDriveConnected, markUnauthorized } = useGoogleDrive();

  const canWrite = !readOnly && canUserWriteMediaLinks(user);
  const [items, setItems] = useState<SavedMediaLink[]>([]);
  const [loading, setLoading] = useState(false);
  const [migrationRequired, setMigrationRequired] = useState(false);
  const [loadNotice, setLoadNotice] = useState('');

  const [showForm, setShowForm] = useState(defaultExpandedForm && canWrite);
  const [urlInput, setUrlInput] = useState('');
  const [titleInput, setTitleInput] = useState('');
  const [subjectInput, setSubjectInput] = useState(subject || '');
  const [notesInput, setNotesInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [filterBySubject, setFilterBySubject] = useState(Boolean(subject));
  const [activeEmbedId, setActiveEmbedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Picker from personal Google Drive
  const [showDrivePicker, setShowDrivePicker] = useState(false);
  const [driveFiles, setDriveFiles] = useState<DriveFileItem[]>([]);
  const [loadingDriveFiles, setLoadingDriveFiles] = useState(false);

  const sectionList = useMemo(
    () => sectionsToDisplay ?? [section],
    [sectionsToDisplay, section],
  );
  const sectionsKey = sectionList.join(',');

  useEffect(() => {
    setSubjectInput(subject || '');
  }, [subject]);

  useEffect(() => {
    if (defaultExpandedForm && canWrite) {
      setShowForm(true);
    }
  }, [defaultExpandedForm, canWrite]);

  const reload = useCallback(async () => {
    setLoading(true);
    setLoadNotice('');
    setMigrationRequired(false);

    const activeSubject = filterBySubject && subject ? subject : undefined;
    const cloud = await fetchCloudMediaLinks({
      sections: sectionList,
      subject: activeSubject,
    });

    if (cloud.migrationRequired) {
      setMigrationRequired(true);
      setLoadNotice(
        cloud.errorMessage ||
          'Tabel media_links belum tersedia di Supabase. Jalankan Migrasi 004 (004_media_links.sql) di menu Database.',
      );
    } else if (cloud.errorMessage && dbConnected) {
      setLoadNotice(cloud.errorMessage);
    }

    // Include any older device-local links neatly tagged as "Lokal" so nothing previously pasted disappears
    const localItems = listLocalOnlyMediaLinks().filter((item) => {
      if (!sectionList.includes(item.section)) return false;
      if (activeSubject && item.subject && item.subject !== activeSubject) return false;
      return true;
    });

    setItems([...cloud.items, ...localItems]);
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionsKey, subject, filterBySubject, dbConnected]);

  useEffect(() => {
    void reload();
    return subscribeMediaLinks(() => {
      void reload();
    });
  }, [reload]);

  const previewDetected = useMemo(() => {
    if (!urlInput.trim()) return null;
    return detectMediaProvider(urlInput);
  }, [urlInput]);

  async function handleSaveLink(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!user) {
      setError('Silakan masuk dengan akun guru mata pelajaran terlebih dahulu untuk menambahkan link.');
      return;
    }
    if (!canWrite) {
      setError('Hanya guru mata pelajaran dan petugas sekolah berwenang yang dapat menambahkan link materi.');
      return;
    }

    setSubmitting(true);
    try {
      const { item, message } = await createCloudMediaLink({
        section,
        subject: subjectInput.trim() || subject || undefined,
        grade,
        title: titleInput,
        notes: notesInput,
        url: urlInput,
      });
      setUrlInput('');
      setTitleInput('');
      setNotesInput('');
      setSuccess(message);
      if (item.embedUrl) {
        setActiveEmbedId(item.id);
      }
      setShowForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan link ke database sekolah.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteItem(item: SavedMediaLink) {
    setError('');
    setSuccess('');
    if (item.source === 'local') {
      deleteLocalOnlyMediaLink(item.id);
      setConfirmDeleteId(null);
      if (activeEmbedId === item.id) setActiveEmbedId(null);
      setSuccess(`Link lokal "${item.title}" dihapus dari perangkat ini.`);
      return;
    }
    setDeletingId(item.id);
    try {
      const msg = await deleteCloudMediaLink(item.id);
      setConfirmDeleteId(null);
      if (activeEmbedId === item.id) setActiveEmbedId(null);
      setSuccess(msg);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghapus link dari database sekolah.');
    } finally {
      setDeletingId(null);
    }
  }

  async function handleOpenDrivePicker() {
    setShowDrivePicker(true);
    setLoadingDriveFiles(true);
    setError('');
    try {
      const files = await listUserDriveFiles();
      setDriveFiles(files);
    } catch (err) {
      if (isDriveUnauthorizedError(err)) {
        markUnauthorized();
      }
      setError(err instanceof Error ? err.message : 'Gagal membaca file Google Drive.');
      setShowDrivePicker(false);
    } finally {
      setLoadingDriveFiles(false);
    }
  }

  function handleSelectDriveFile(file: DriveFileItem) {
    const link = file.webViewLink || `https://drive.google.com/file/d/${file.id}/view`;
    setUrlInput(link);
    if (!titleInput.trim()) {
      setTitleInput(file.name.replace(/\.[^.]+$/, ''));
    }
    setShowDrivePicker(false);
    setShowForm(true);
  }

  async function handleCopy(item: SavedMediaLink) {
    try {
      await navigator.clipboard.writeText(item.url);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 1800);
    } catch {
      setError('Tidak dapat menyalin link ke papan klip.');
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-2 text-navy-900">
            <Link2 className="h-4 w-4 text-gold-500 shrink-0" />
            <h4 className="text-sm font-bold">{title}</h4>
          </div>
          <p className="text-xs text-slate-600">{description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {subject && (
            <button
              type="button"
              onClick={() => setFilterBySubject((v) => !v)}
              className={`rounded-md border px-2.5 py-1.5 text-[11px] font-medium cursor-pointer whitespace-nowrap ${
                filterBySubject
                  ? 'border-navy-900 bg-slate-100 text-navy-900'
                  : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {filterBySubject ? `Filter: ${subject}` : 'Tampilkan Semua Mapel'}
            </button>
          )}
          <button
            type="button"
            onClick={() => void reload()}
            disabled={loading}
            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            title="Muat ulang daftar link dari Supabase"
          >
            <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
            <span>Segarkan</span>
          </button>
          {canWrite && (
            <button
              type="button"
              onClick={() => {
                setShowForm((v) => !v);
                setError('');
                setSuccess('');
              }}
              className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer whitespace-nowrap"
            >
              {showForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              <span>{showForm ? 'Tutup Form' : 'Tambah Link Video / Materi'}</span>
            </button>
          )}
          {!readOnly && !user && (
            <button
              type="button"
              onClick={openLogin}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Masuk Guru untuk Tambah</span>
            </button>
          )}
        </div>
      </div>

      {/* Info migrasi 004 bila belum dijalankan di Supabase */}
      {migrationRequired && (
        <NoticeBanner
          variant="warning"
          title="Perlu Menjalankan Migrasi SQL 004"
          message={loadNotice}
          action={
            <button
              type="button"
              onClick={openSetup}
              className="inline-flex items-center gap-1 rounded-md border border-amber-400 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-50 cursor-pointer whitespace-nowrap"
            >
              <Database className="h-3.5 w-3.5" />
              <span>Buka Migrasi SQL</span>
            </button>
          }
        />
      )}

      {!migrationRequired && loadNotice && <NoticeBanner variant="warning" message={loadNotice} />}
      {error && <NoticeBanner variant="error" message={error} />}
      {success && <NoticeBanner variant="success" message={success} />}

      {/* Form Tambah Link (khusus Guru / Staf berwenang) */}
      {canWrite && showForm && (
        <form onSubmit={handleSaveLink} className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-semibold text-slate-700">
                  Alamat Link (URL Video / Google Drive / Materi)
                </label>
                {isDriveConnected && (
                  <button
                    type="button"
                    onClick={() => void handleOpenDrivePicker()}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 hover:underline cursor-pointer"
                  >
                    <FolderOpen className="h-3.5 w-3.5" />
                    <span>Pilih dari Google Drive Saya</span>
                  </button>
                )}
              </div>
              <input
                type="text"
                required
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="Contoh: https://youtu.be/... atau https://drive.google.com/file/d/.../view"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
              />
              {previewDetected && (
                <p className="mt-1 text-[11px] text-slate-600">
                  {previewDetected.safeUrl ? (
                    <>
                      Terdeteksi sebagai:{' '}
                      <strong className="text-emerald-700">
                        {MEDIA_PROVIDER_LABELS[previewDetected.provider]}
                      </strong>
                      {previewDetected.embedUrl
                        ? ' — dapat langsung diputar di dalam aplikasi.'
                        : ' — akan tampil sebagai tautan siap buka.'}
                    </>
                  ) : (
                    <span className="text-red-600">
                      Format URL belum valid. Pastikan link dimulai dengan https:// atau http://.
                    </span>
                  )}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Judul Video / Materi
              </label>
              <input
                type="text"
                required
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                placeholder="Contoh: Pembahasan Hukum Newton Kelas X"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Mata Pelajaran (Opsional)
              </label>
              <input
                type="text"
                value={subjectInput}
                onChange={(e) => setSubjectInput(e.target.value)}
                placeholder="Contoh: Fisika / Matematika"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Catatan Singkat untuk Murid (Opsional)
              </label>
              <input
                type="text"
                value={notesInput}
                onChange={(e) => setNotesInput(e.target.value)}
                placeholder="Contoh: Tonton menit 02:00 – 08:30 sebelum diskusi kelompok"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span className="text-[11px] text-slate-500">
              Disimpan atas nama <strong>{user?.fullName}</strong> di database sekolah — langsung muncul di perangkat murid.
            </span>
            <button
              type="submit"
              disabled={submitting || migrationRequired || !dbConnected}
              className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
            >
              {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
              <span>{submitting ? 'Menyimpan...' : 'Simpan & Publikasikan ke Murid'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Modal Pilih dari Google Drive */}
      {showDrivePicker && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowDrivePicker(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h4 className="text-sm font-bold text-navy-900">Pilih File dari Google Drive Saya</h4>
              <button
                type="button"
                onClick={() => setShowDrivePicker(false)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {loadingDriveFiles ? (
              <p className="py-6 text-center text-xs text-slate-500">Memuat file Google Drive Anda...</p>
            ) : driveFiles.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                Belum ada file yang dibuat aplikasi di Google Drive Anda.
              </p>
            ) : (
              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {driveFiles.map((file) => (
                  <button
                    key={file.id}
                    type="button"
                    onClick={() => handleSelectDriveFile(file)}
                    className="flex w-full items-center justify-between gap-3 px-2 py-2.5 text-left text-xs hover:bg-slate-50 cursor-pointer"
                  >
                    <span className="truncate font-medium text-navy-900">{file.name}</span>
                    <span className="shrink-0 text-[11px] font-semibold text-sky-700">Pilih</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Daftar Link Terpasang */}
      {loading && items.length === 0 ? (
        <div className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-6 text-xs text-slate-500">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Memuat link video &amp; materi dari Supabase...</span>
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/70 px-4 py-6 text-center text-xs text-slate-500">
          {canWrite
            ? 'Belum ada link video atau materi di bagian ini. Klik "Tambah Link Video / Materi" untuk menyimpan ke database sekolah agar langsung terlihat oleh murid.'
            : 'Belum ada tautan video atau materi yang dipublikasikan guru untuk bagian ini.'}
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {items.map((item) => {
            const isPlaying = activeEmbedId === item.id;
            const isConfirming = confirmDeleteId === item.id;
            const canDelete = canUserDeleteMediaLink(user, item);
            const isDeleting = deletingId === item.id;
            return (
              <div
                key={`${item.source || 'supabase'}_${item.id}`}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 space-y-0.5">
                      <h5 className="text-sm font-bold text-navy-900">{item.title}</h5>
                      <p className="text-[11px] text-slate-500">
                        <span className="font-semibold text-sky-800">
                          {MEDIA_PROVIDER_LABELS[item.provider]}
                        </span>
                        {item.subject ? ` · ${item.subject}` : ''}
                        {item.grade ? ` (${item.grade})` : ''}
                        {` · ${formatShortDate(item.createdAt)}`}
                      </p>
                      {item.addedBy && (
                        <p className="text-[11px] text-slate-500">
                          Oleh: <span className="font-medium text-slate-700">{item.addedBy}</span>
                          {item.source === 'local' ? ' (hanya di perangkat ini)' : ''}
                        </p>
                      )}
                    </div>
                    <span className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-medium text-slate-600 whitespace-nowrap">
                      {item.source === 'local' ? 'Lokal HP' : MEDIA_SECTION_LABELS[item.section]}
                    </span>
                  </div>

                  {item.notes && <p className="text-xs text-slate-600">{item.notes}</p>}

                  {isPlaying && item.embedUrl && (
                    <div className="overflow-hidden rounded-lg border border-slate-300 bg-black">
                      {item.provider === 'direct-video' ? (
                        <video
                          src={item.embedUrl}
                          controls
                          playsInline
                          className="block aspect-video w-full"
                        />
                      ) : (
                        <iframe
                          src={item.embedUrl}
                          title={item.title}
                          className="block aspect-video w-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
                        />
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {item.embedUrl && (
                      <button
                        type="button"
                        onClick={() => setActiveEmbedId(isPlaying ? null : item.id)}
                        className="inline-flex items-center gap-1 rounded-md bg-navy-900 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-navy-800 cursor-pointer"
                      >
                        <Play className="h-3 w-3" />
                        <span>{isPlaying ? 'Tutup Video' : 'Putar di Aplikasi'}</span>
                      </button>
                    )}
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-medium text-navy-900 hover:bg-slate-100"
                    >
                      <ExternalLink className="h-3 w-3" />
                      <span>Buka Link</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => void handleCopy(item)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <Check className="h-3 w-3 text-emerald-600" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      <span>{copiedId === item.id ? 'Disalin' : 'Salin'}</span>
                    </button>
                  </div>

                  {canDelete &&
                    (isConfirming ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => void handleDeleteItem(item)}
                          className="inline-flex items-center gap-1 rounded bg-red-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-red-700 disabled:opacity-60 cursor-pointer"
                        >
                          {isDeleting && <Loader2 className="h-3 w-3 animate-spin" />}
                          <span>Ya, Hapus</span>
                        </button>
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2 py-1.5 text-[11px] font-medium text-red-700 hover:bg-red-100 cursor-pointer"
                        aria-label={`Hapus link ${item.title}`}
                        title="Hapus link (khusus guru pembuat / admin)"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Hapus</span>
                      </button>
                    ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
