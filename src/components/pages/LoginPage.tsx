import { useState } from 'react';
import { Copy, Check, Loader2, LogIn, UserPlus, Shield } from 'lucide-react';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { apiFetch, setAccessToken } from '../../lib/api';
import { CLASSROOM_NAMES, SUBJECT_NAMES, TEACHER_ROLE_OPTIONS } from '../../lib/constants';
import { MENU_THEMES } from '../../lib/menuColors';
import {
  formatGuruNipOption,
  OFFICIAL_GURU_NIP_LIST,
  resolveGuruNipPair,
  savePreferredLoginGuru,
} from '../../lib/guruNipDirectory';
import type { AuthUser, SystemStatus } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface LoginPageProps {
  systemStatus: SystemStatus | null;
  onLoginSuccess: (user: AuthUser) => void;
  onOpenSetup: () => void;
}

type RoleTab = 'tu' | 'guru' | 'murid';

export function LoginPage({ systemStatus, onLoginSuccess, onOpenSetup }: LoginPageProps) {
  const { isConnected: isDriveConnected, connect: connectDrive } = useGoogleDrive();
  const [roleTab, setRoleTab] = useState<RoleTab>('guru');
  const [mode, setMode] = useState<'login' | 'activate'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Shared login
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedSubject, setSelectedSubject] = useState(SUBJECT_NAMES[0]);

  // Staff activation & paired Nama+NIP selection
  const [guruInputMode, setGuruInputMode] = useState<'auto' | 'manual'>('auto');
  const [selectedOfficialNo, setSelectedOfficialNo] = useState<string>('');
  const [fullName, setFullName] = useState('');
  const [nip, setNip] = useState('');
  const [activationCode, setActivationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedRoles, setSelectedRoles] = useState<string[]>(['guru_mapel']);

  function handleSelectOfficialGuru(noStr: string) {
    setSelectedOfficialNo(noStr);
    if (!noStr) {
      setFullName('');
      setNip('');
      savePreferredLoginGuru(null);
      return;
    }
    const found = OFFICIAL_GURU_NIP_LIST.find((g) => String(g.no) === noStr);
    if (found) {
      setFullName(found.name);
      setNip(found.nip);
      savePreferredLoginGuru(found);
    }
  }

  // Student lookup & activation
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('X1');
  const [studentNisn, setStudentNisn] = useState('');
  const [foundStudent, setFoundStudent] = useState<{ studentId: string; fullName: string; className: string; accountActivated: boolean } | null>(null);
  const [copiedPwd, setCopiedPwd] = useState(false);

  const isSupabaseReady = systemStatus?.supabase.status === 'Terhubung';

  function toggleRole(roleId: string) {
    setSelectedRoles((prev) =>
      prev.includes(roleId) ? prev.filter((r) => r !== roleId) : [...prev, roleId]
    );
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await apiFetch<{ accessToken: string; user: AuthUser }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim(), password }),
      });
      setAccessToken(res.accessToken);
      const paired = resolveGuruNipPair(
        fullName.trim() || res.user.fullName,
        nip.trim() || res.user.nip,
      );
      const enrichedUser: AuthUser = {
        ...res.user,
        fullName:
          selectedOfficialNo && paired.official ? paired.official.name : res.user.fullName,
        nip:
          res.user.roles.some((r) => r !== 'murid') && paired.nip && paired.nip !== '-'
            ? paired.nip
            : res.user.nip,
      };
      if (paired.official) {
        savePreferredLoginGuru(paired.official);
      }
      if (!isDriveConnected) {
        void connectDrive({ silent: true });
      }
      onLoginSuccess(enrichedUser);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal masuk.');
    } finally {
      setLoading(false);
    }
  }

  async function handleActivateStaff(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await apiFetch<{ message: string }>('/api/auth/activate-staff', {
        method: 'POST',
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          activationCode,
          newPassword,
          confirmPassword,
          category: roleTab === 'tu' ? 'tata_usaha' : 'guru',
          nip: nip.trim() || undefined,
          roles: roleTab === 'guru' ? selectedRoles : ['tata_usaha'],
        }),
      });
      setSuccess(res.message);
      setMode('login');
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Aktivasi akun gagal.');
    } finally {
      setLoading(false);
    }
  }

  async function handleLookupStudent(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setFoundStudent(null);
    try {
      const res = await apiFetch<{
        found: boolean;
        studentId: string;
        fullName: string;
        className: string;
        accountActivated: boolean;
      }>('/api/auth/lookup-student', {
        method: 'POST',
        body: JSON.stringify({
          fullName: studentName.trim(),
          className: studentClass,
          nisn: studentNisn.trim(),
        }),
      });
      setFoundStudent(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Data siswa tidak ditemukan.');
    } finally {
      setLoading(false);
    }
  }

  async function handleActivateStudent(e: React.FormEvent) {
    e.preventDefault();
    if (!foundStudent) return;
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await apiFetch<{ message: string }>('/api/auth/activate-student', {
        method: 'POST',
        body: JSON.stringify({
          studentId: foundStudent.studentId,
          nisn: studentNisn.trim(),
          email: email.trim(),
          newPassword,
          confirmPassword,
        }),
      });
      setSuccess(res.message);
      setMode('login');
      setFoundStudent(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Aktivasi akun murid gagal.');
    } finally {
      setLoading(false);
    }
  }

  async function handleCopyNewPassword() {
    if (!newPassword) return;
    await navigator.clipboard.writeText(newPassword);
    setCopiedPwd(true);
    setTimeout(() => setCopiedPwd(false), 1800);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-bold text-navy-900">Masuk & Aktivasi Akun Sekolah</h2>
        <p className="mt-1 text-sm text-slate-600">
          Setiap pengguna menggunakan akun unik Supabase Auth. Kata sandi awal hanya berfungsi sebagai kode aktivasi sementara.
        </p>
      </div>

      {!isSupabaseReady && (
        <NoticeBanner
          variant="warning"
          title={`Status Supabase: ${systemStatus?.supabase.status || 'Belum dikonfigurasi'}`}
          message="Autentikasi nyata membutuhkan koneksi Supabase aktif. Anda tetap dapat mengakses Ruang Seputar Informasi publik atau menyelesaikan konfigurasi terlebih dahulu."
          action={
            <button
              type="button"
              onClick={onOpenSetup}
              className="rounded-md border border-amber-400 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-50 cursor-pointer whitespace-nowrap"
            >
              Atur Supabase
            </button>
          }
        />
      )}

      {/* Pilihan Jenis Pengguna */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'tu' as const, label: 'Tata Usaha', theme: MENU_THEMES.blue },
          { id: 'guru' as const, label: 'Guru & Pejabat', theme: MENU_THEMES.emerald },
          { id: 'murid' as const, label: 'Murid', theme: MENU_THEMES.violet },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setRoleTab(tab.id);
              setError('');
              setSuccess('');
            }}
            className={`flex-1 rounded-lg border px-4 py-2 text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              roleTab === tab.id ? tab.theme.active : tab.theme.inactive
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="mb-5 flex items-center gap-2 border-b border-slate-100 pb-3">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              mode === 'login' ? 'bg-navy-900 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <LogIn className="h-3.5 w-3.5" />
            <span>Masuk Akun Aktif</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('activate');
              setError('');
            }}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              mode === 'activate' ? 'bg-navy-900 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>Aktivasi Akun Baru</span>
          </button>
        </div>

        {error && (
          <div className="mb-4">
            <NoticeBanner variant="error" message={error} />
          </div>
        )}
        {success && (
          <div className="mb-4">
            <NoticeBanner variant="success" message={success} />
          </div>
        )}

        {mode === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            {(roleTab === 'guru' || roleTab === 'tu') && (
              <div className="space-y-2.5 rounded-md border border-slate-200 bg-slate-50 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-semibold text-navy-900">
                    Identitas Nama &amp; NIP (Terpasang Otomatis di Ruang Pengawas)
                  </label>
                  <div className="inline-flex rounded border border-slate-300 bg-white p-0.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setGuruInputMode('auto')}
                      className={`rounded px-2 py-0.5 font-semibold cursor-pointer ${
                        guruInputMode === 'auto' ? 'bg-navy-900 text-white' : 'text-slate-600'
                      }`}
                    >
                      Pilih Otomatis
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGuruInputMode('manual');
                        setSelectedOfficialNo('');
                      }}
                      className={`rounded px-2 py-0.5 font-semibold cursor-pointer ${
                        guruInputMode === 'manual' ? 'bg-navy-900 text-white' : 'text-slate-600'
                      }`}
                    >
                      Ketik Manual
                    </button>
                  </div>
                </div>
                {guruInputMode === 'auto' ? (
                  <>
                    <select
                      value={selectedOfficialNo}
                      onChange={(e) => handleSelectOfficialGuru(e.target.value)}
                      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
                    >
                      <option value="">-- Pilih Nama Guru &amp; NIP (atau otomatis dari akun) --</option>
                      {OFFICIAL_GURU_NIP_LIST.map((g) => (
                        <option key={g.no} value={String(g.no)}>
                          {formatGuruNipOption(g)}
                        </option>
                      ))}
                    </select>
                    {selectedOfficialNo && (
                      <p className="text-[11px] font-medium text-emerald-700">
                        Terkunci: <strong>{fullName}</strong> · NIP. <strong className="font-mono">{nip}</strong>
                      </p>
                    )}
                  </>
                ) : (
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nama Lengkap (manual)"
                      className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                    <input
                      type="text"
                      value={nip}
                      onChange={(e) => setNip(e.target.value)}
                      placeholder="NIP (isi - jika belum ada)"
                      className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs"
                    />
                  </div>
                )}
              </div>
            )}
            {roleTab === 'guru' && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Mata Pelajaran Utama (Konteks Ruang)</label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                >
                  {SUBJECT_NAMES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Email Akun Terdaftar</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@sekolah.sch.id"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Kata Sandi Pribadi</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi pribadi Anda"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !isSupabaseReady}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Masuk ke Sistem</span>
            </button>
          </form>
        ) : roleTab === 'murid' ? (
          <div className="space-y-4">
            {!foundStudent ? (
              <form onSubmit={handleLookupStudent} className="space-y-4">
                <p className="text-xs text-slate-600">
                  Verifikasi identitas Anda berdasarkan data resmi yang telah diimpor Tata Usaha. NISN tidak digunakan sebagai kata sandi permanen.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Lengkap Siswa</label>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Kelas</label>
                    <select
                      value={studentClass}
                      onChange={(e) => setStudentClass(e.target.value)}
                      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      {CLASSROOM_NAMES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">NISN (10 Digit Verifikasi)</label>
                  <input
                    type="text"
                    required
                    value={studentNisn}
                    onChange={(e) => setStudentNisn(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="Masukkan 10 digit NISN"
                    className="w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading || !isSupabaseReady}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
                >
                  {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>Cari & Verifikasi Data Siswa</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleActivateStudent} className="space-y-4">
                <NoticeBanner
                  variant={foundStudent.accountActivated ? 'warning' : 'success'}
                  title={`Identitas ditemukan: ${foundStudent.fullName} (${foundStudent.className})`}
                  message={
                    foundStudent.accountActivated
                      ? 'Akun ini sudah aktif. Silakan kembali ke tab Masuk Akun Aktif.'
                      : 'Buat email dan kata sandi pribadi baru Anda (minimal 8 karakter, bukan NISN).'
                  }
                />
                {!foundStudent.accountActivated && (
                  <>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">Email Aktif Siswa</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <div className="mb-1 flex items-center justify-between">
                        <label className="text-xs font-semibold text-slate-700">Buat Kata Sandi Baru</label>
                        <button
                          type="button"
                          onClick={handleCopyNewPassword}
                          disabled={!newPassword}
                          className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:underline disabled:opacity-40 cursor-pointer"
                        >
                          {copiedPwd ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                          <span>{copiedPwd ? 'Kata Sandi Disalin' : 'Salin Kata Sandi'}</span>
                        </button>
                      </div>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">Tulis Ulang Kata Sandi</label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 cursor-pointer"
                    >
                      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                      <span>Aktifkan Akun Murid</span>
                    </button>
                  </>
                )}
              </form>
            )}
          </div>
        ) : (
          <form onSubmit={handleActivateStaff} className="space-y-4">
            <div className="space-y-3 rounded-md border border-slate-200 bg-slate-50 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-semibold text-navy-900">
                  Nama Lengkap &amp; NIP (Satu Paket Agar Tidak Keliru)
                </label>
                <div className="inline-flex rounded border border-slate-300 bg-white p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setGuruInputMode('auto')}
                    className={`rounded px-2 py-0.5 font-semibold cursor-pointer ${
                      guruInputMode === 'auto' ? 'bg-navy-900 text-white' : 'text-slate-600'
                    }`}
                  >
                    Pilih Daftar Resmi
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setGuruInputMode('manual');
                      setSelectedOfficialNo('');
                    }}
                    className={`rounded px-2 py-0.5 font-semibold cursor-pointer ${
                      guruInputMode === 'manual' ? 'bg-navy-900 text-white' : 'text-slate-600'
                    }`}
                  >
                    Ketik Manual
                  </button>
                </div>
              </div>

              {guruInputMode === 'auto' ? (
                <div className="space-y-2">
                  <select
                    required
                    value={selectedOfficialNo}
                    onChange={(e) => handleSelectOfficialGuru(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                  >
                    <option value="">-- Pilih Nama Guru &amp; NIP Resmi --</option>
                    {OFFICIAL_GURU_NIP_LIST.map((g) => (
                      <option key={g.no} value={String(g.no)}>
                        {formatGuruNipOption(g)}
                      </option>
                    ))}
                  </select>
                  {selectedOfficialNo && (
                    <div className="grid gap-2 sm:grid-cols-2">
                      <input
                        type="text"
                        readOnly
                        value={fullName}
                        className="w-full rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-navy-900"
                      />
                      <input
                        type="text"
                        readOnly
                        value={`NIP. ${nip}`}
                        className="w-full rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-800"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Lengkap</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">NIP (isi - jika belum ada)</label>
                    <input
                      type="text"
                      value={nip}
                      onChange={(e) => setNip(e.target.value)}
                      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm"
                    />
                  </div>
                </div>
              )}
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Email Resmi Pengguna</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Kode Aktivasi Sementara ({roleTab === 'tu' ? 'TU_INITIAL_PASSWORD' : 'TEACHER_INITIAL_PASSWORD'})
              </label>
              <input
                type="password"
                required
                value={activationCode}
                onChange={(e) => setActivationCode(e.target.value)}
                placeholder="Diperoleh dari administrator sekolah"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            {roleTab === 'guru' && (
              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-700">Pilih Peran Sesuai Penugasan (Multi-Peran)</label>
                <div className="grid gap-2 sm:grid-cols-2">
                  {TEACHER_ROLE_OPTIONS.map((r) => (
                    <label
                      key={r.id}
                      className="flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-xs hover:bg-slate-50"
                    >
                      <input
                        type="checkbox"
                        checked={selectedRoles.includes(r.id)}
                        onChange={() => toggleRole(r.id)}
                        className="accent-navy-900"
                      />
                      <span>{r.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Kata Sandi Pribadi Baru</label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Tulis Ulang Kata Sandi</label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading || !isSupabaseReady}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Aktifkan Akun Unik Saya</span>
            </button>
          </form>
        )}

        <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <Shield className="h-3.5 w-3.5 shrink-0" />
          <span>Kata sandi tidak pernah disimpan dalam teks biasa dan sesi disimpan secara aman di memori.</span>
        </div>
      </div>
    </div>
  );
}
