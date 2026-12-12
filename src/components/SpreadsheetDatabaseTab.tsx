import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cloud,
  CloudOff,
  Code2,
  Copy,
  Database,
  Download,
  ExternalLink,
  Link2,
  RefreshCw,
  Table2,
  Unlink,
  UploadCloud,
  Wifi,
} from 'lucide-react';
import {
  AppsScriptConfig,
  AppsScriptPingResult,
  AppsScriptSyncSummary,
  CounselingReport,
} from '../types';
import {
  APPS_SCRIPT_CODE_GS,
  APPS_SCRIPT_CUSTOM_MENU_ITEMS,
  APPS_SCRIPT_SETUP_STEPS,
  APPS_SCRIPT_SHEET_SCHEMA,
  validateAppsScriptUrl,
} from '../utils/appsScriptConfig';

interface SpreadsheetDatabaseTabProps {
  config: AppsScriptConfig;
  reports: CounselingReport[];
  isBusy: boolean;
  lastPing: AppsScriptPingResult | null;
  lastSyncSummary: AppsScriptSyncSummary | null;
  errorMessage: string;
  statusMessage: string;
  onSaveAndConnect: (params: {
    webAppUrl: string;
    spreadsheetUrl: string;
    autoSync: boolean;
  }) => Promise<boolean>;
  onTestConnection: (urlOverride?: string) => Promise<boolean>;
  onPullFromSpreadsheet: () => Promise<boolean>;
  onPushAllToSpreadsheet: () => Promise<boolean>;
  onInitDatabaseTabs: () => Promise<boolean>;
  onToggleAutoSync: (nextAutoSync: boolean) => Promise<void>;
  onDisconnect: () => Promise<void>;
  onClearFeedback: () => void;
}

export function SpreadsheetDatabaseTab({
  config,
  reports,
  isBusy,
  lastPing,
  lastSyncSummary,
  errorMessage,
  statusMessage,
  onSaveAndConnect,
  onTestConnection,
  onPullFromSpreadsheet,
  onPushAllToSpreadsheet,
  onInitDatabaseTabs,
  onToggleAutoSync,
  onDisconnect,
  onClearFeedback,
}: SpreadsheetDatabaseTabProps) {
  const [webAppUrlInput, setWebAppUrlInput] = useState(config.webAppUrl || '');
  const [spreadsheetUrlInput, setSpreadsheetUrlInput] = useState(config.spreadsheetUrl || '');
  const [autoSyncChoice, setAutoSyncChoice] = useState(config.autoSync);
  const [localError, setLocalError] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [codeExpanded, setCodeExpanded] = useState(false);
  const [confirmDisconnect, setConfirmDisconnect] = useState(false);

  useEffect(() => {
    setWebAppUrlInput(config.webAppUrl || '');
    setSpreadsheetUrlInput(config.spreadsheetUrl || '');
    setAutoSyncChoice(config.autoSync);
  }, [config.webAppUrl, config.spreadsheetUrl, config.autoSync]);

  const totalMessages = useMemo(
    () => reports.reduce((acc, r) => acc + r.messages.length, 0),
    [reports]
  );

  const urlPreviewCheck = useMemo(() => {
    if (!webAppUrlInput.trim()) return null;
    return validateAppsScriptUrl(webAppUrlInput);
  }, [webAppUrlInput]);

  const isConnected = Boolean(config.webAppUrl);
  const codeLineCount = useMemo(() => APPS_SCRIPT_CODE_GS.split('\n').length, []);

  async function handleSubmitConfig(e: FormEvent) {
    e.preventDefault();
    setLocalError('');
    onClearFeedback();

    const check = validateAppsScriptUrl(webAppUrlInput);
    if (!check.ok) {
      setLocalError((check as { ok: false; error: string }).error);
      return;
    }

    const trimmedSheet = spreadsheetUrlInput.trim();
    if (trimmedSheet && !/^https:\/\/docs\.google\.com\/spreadsheets\//i.test(trimmedSheet)) {
      setLocalError(
        'Link Google Spreadsheet opsional harus berawalan https://docs.google.com/spreadsheets/.'
      );
      return;
    }

    await onSaveAndConnect({
      webAppUrl: check.normalizedUrl,
      spreadsheetUrl: trimmedSheet,
      autoSync: autoSyncChoice,
    });
  }

  async function handleCopyCode() {
    try {
      await navigator.clipboard.writeText(APPS_SCRIPT_CODE_GS);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2600);
    } catch {
      // Fallback textarea selection if clipboard permission is blocked
      const ta = document.createElement('textarea');
      ta.value = APPS_SCRIPT_CODE_GS;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2600);
    }
  }

  function handleDownloadGsFile() {
    const blob = new Blob([APPS_SCRIPT_CODE_GS], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Code.gs';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  const displayedError = localError || errorMessage;

  return (
    <div className="space-y-6">
      {/* 1. Connection Status & Live API Actions */}
      <div className="bg-white/95 border border-emerald-900/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
              <Database className="w-5 h-5 text-emerald-800" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-emerald-950">
                Database Online Google Spreadsheet (Apps Script API)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
                Seluruh data Curhat Aman, transkrip percakapan, pengaturan TPPK, dan daftar admin
                disimpan secara online ke Google Spreadsheet menggunakan{' '}
                <code className="font-mono text-emerald-900 font-semibold">fetch()</code> ke URL
                Google Apps Script Web App — metode{' '}
                <code className="font-mono text-emerald-900 font-semibold">GET</code> untuk membaca
                data dan{' '}
                <code className="font-mono text-emerald-900 font-semibold">
                  POST (Content-Type: text/plain)
                </code>{' '}
                agar bebas CORS tanpa penyimpanan <code className="font-mono">localStorage</code>.
              </p>
            </div>
          </div>

          <div className="text-xs font-semibold text-slate-600 shrink-0 flex items-center gap-2">
            {isConnected ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-800">
                <Cloud className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>Mode Online Google Sheet Aktif</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-amber-800">
                <CloudOff className="w-4 h-4 text-amber-700" aria-hidden="true" />
                <span>Belum Terhubung ke Apps Script</span>
              </span>
            )}
          </div>
        </div>

        {/* Active Connection Details Banner */}
        {isConnected ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-950">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {config.spreadsheetTitle ||
                      lastPing?.spreadsheetName ||
                      'Database Online Google Spreadsheet Terhubung'}
                  </span>
                </div>
                <p className="text-xs font-mono text-slate-700 break-all">
                  Endpoint: {config.webAppUrl}
                </p>
                <p className="text-[11px] text-slate-600 tabular-nums">
                  Auto-Sync: <strong>{config.autoSync ? 'Aktif' : 'Dijeda'}</strong> · Sinkronisasi
                  terakhir:{' '}
                  {config.lastSyncAt
                    ? new Date(config.lastSyncAt).toLocaleString('id-ID')
                    : 'Belum disinkronkan'}
                  {lastSyncSummary
                    ? ` · ${lastSyncSummary.syncedReportsCount} laporan & ${lastSyncSummary.syncedMessagesCount} pesan`
                    : ` · ${reports.length} laporan & ${totalMessages} pesan aktif`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {(config.spreadsheetUrl || lastPing?.spreadsheetUrl) && (
                  <a
                    href={config.spreadsheetUrl || lastPing?.spreadsheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-emerald-200 hover:bg-emerald-50 text-xs font-semibold text-emerald-900 whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Buka Spreadsheet</span>
                  </a>
                )}

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => void onTestConnection()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-50 text-xs font-semibold text-slate-800 whitespace-nowrap cursor-pointer"
                >
                  <Wifi className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Uji Koneksi (GET)</span>
                </button>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => void onPullFromSpreadsheet()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-emerald-300 hover:bg-emerald-50 disabled:opacity-50 text-xs font-semibold text-emerald-950 whitespace-nowrap cursor-pointer"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${isBusy ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Muat Data (GET)</span>
                </button>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => void onPushAllToSpreadsheet()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
                >
                  <UploadCloud className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isBusy ? 'Menyinkronkan...' : 'Kirim Semua Data (POST)'}</span>
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-emerald-200/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => void onInitDatabaseTabs()}
                  className="px-3 py-1.5 rounded-lg bg-white border border-emerald-200 hover:bg-emerald-50 text-xs font-semibold text-emerald-900 whitespace-nowrap cursor-pointer disabled:opacity-50"
                >
                  Inisialisasi 6 Tab &amp; Menu Otomatis (POST)
                </button>
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => void onToggleAutoSync(!config.autoSync)}
                  className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 whitespace-nowrap cursor-pointer"
                >
                  {config.autoSync ? 'Jeda Auto-Sync Online' : 'Aktifkan Auto-Sync Online'}
                </button>
              </div>

              {!confirmDisconnect ? (
                <button
                  type="button"
                  onClick={() => setConfirmDisconnect(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-rose-200 hover:bg-rose-50 text-xs font-semibold text-rose-800 whitespace-nowrap cursor-pointer"
                >
                  <Unlink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Putuskan Koneksi</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-rose-900">Putuskan URL Web App?</span>
                  <button
                    type="button"
                    onClick={() => setConfirmDisconnect(false)}
                    className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-slate-700 font-semibold cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={async () => {
                      await onDisconnect();
                      setConfirmDisconnect(false);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-rose-700 hover:bg-rose-800 text-white font-semibold cursor-pointer"
                  >
                    Ya, Putuskan
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs sm:text-sm text-amber-950 leading-relaxed">
            <strong>Belum ada URL Google Apps Script Web App yang terhubung.</strong> Ikuti 7
            langkah panduan di bawah untuk memasang kode <code className="font-mono">Code.gs</code>{' '}
            agar seluruh menu aplikasi (termasuk login admin 2 arah di tab{' '}
            <code className="font-mono">Daftar_Admin</code>) masuk ke Google Spreadsheet Anda, lalu
            tempelkan URL Web App (<code className="font-mono">/exec</code>) di formulir berikut.
          </div>
        )}

        {displayedError && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-900 flex items-start gap-2"
          >
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-700" aria-hidden="true" />
            <span>{displayedError}</span>
          </div>
        )}

        {statusMessage && (
          <div
            role="status"
            className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-900 flex items-start gap-2"
          >
            <CheckCircle2
              className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700"
              aria-hidden="true"
            />
            <span>{statusMessage}</span>
          </div>
        )}
      </div>

      {/* 2. Configuration Form for Google Apps Script Web App URL */}
      <form
        onSubmit={handleSubmitConfig}
        className="bg-white/95 border border-emerald-900/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5"
      >
        <div className="flex items-center gap-2.5">
          <Link2 className="w-5 h-5 text-emerald-700" aria-hidden="true" />
          <div>
            <h4 className="text-base sm:text-lg font-bold text-emerald-950">
              Konfigurasi URL Google Apps Script Web App
            </h4>
            <p className="text-xs text-slate-600 mt-0.5">
              URL disimpan di server sekolah agar seluruh siswa, orang tua, dan Tim TPPK otomatis
              terhubung ke Google Spreadsheet online yang sama dari perangkat mana pun.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7">
            <label
              htmlFor="apps-script-webapp-url"
              className="block text-xs font-semibold text-slate-800 mb-1.5"
            >
              URL Google Apps Script Web App (Wajib berakhiran /exec)
            </label>
            <input
              id="apps-script-webapp-url"
              type="url"
              value={webAppUrlInput}
              onChange={(e) => {
                setWebAppUrlInput(e.target.value);
                if (localError) setLocalError('');
              }}
              placeholder="https://script.google.com/macros/s/AKfycb.../exec"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
            />
            {urlPreviewCheck && !urlPreviewCheck.ok && (
              <p className="text-[11px] text-rose-700 mt-1.5 font-medium">
                {(urlPreviewCheck as { ok: false; error: string }).error}
              </p>
            )}
            {urlPreviewCheck && urlPreviewCheck.ok && (
              <p className="text-[11px] text-emerald-800 mt-1.5 font-medium">
                Format URL Web App valid dan siap diuji dengan metode GET &amp; POST (text/plain).
              </p>
            )}
          </div>

          <div className="lg:col-span-5">
            <label
              htmlFor="apps-script-spreadsheet-url"
              className="block text-xs font-semibold text-slate-800 mb-1.5"
            >
              Link Google Spreadsheet (Opsional — untuk tombol pintasan)
            </label>
            <input
              id="apps-script-spreadsheet-url"
              type="url"
              value={spreadsheetUrlInput}
              onChange={(e) => setSpreadsheetUrlInput(e.target.value)}
              placeholder="https://docs.google.com/spreadsheets/d/.../edit"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
          <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={autoSyncChoice}
              onChange={(e) => setAutoSyncChoice(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
            />
            <span>
              Simpan otomatis setiap sesi Curhat Aman baru, balasan DIPSI, perubahan status TPPK,
              dan pengaturan ke Google Spreadsheet via{' '}
              <code className="font-mono font-semibold text-slate-900">POST text/plain</code>.
            </span>
          </label>

          <button
            type="submit"
            disabled={isBusy}
            className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isBusy ? 'Menghubungkan & Menguji...' : 'Uji & Simpan Koneksi Online'}
          </button>
        </div>
      </form>

      {/* 3. Step-by-Step Guide: Langkah-Langkah Membuat Database Google Apps Script */}
      <div className="bg-white/95 border border-emerald-900/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex items-start gap-3">
          <BookOpen className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h4 className="text-base sm:text-lg font-bold text-emerald-950">
              Langkah-Langkah Membuat Database Berbasis Google Apps Script
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Panduan praktis bagi Admin / Tim TPPK {`SDN Kotalama 3`} untuk mengaktifkan database
              Google Spreadsheet gratis dan online 24 jam.
            </p>
          </div>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {APPS_SCRIPT_SETUP_STEPS.map((step) => (
            <li
              key={step.stepNumber}
              className="p-5 rounded-2xl border border-slate-200 bg-slate-50/75 space-y-2.5"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono tabular-nums text-sm font-bold text-emerald-800 shrink-0">
                  0{step.stepNumber}.
                </span>
                <h5 className="text-sm font-bold text-emerald-950 leading-snug">{step.title}</h5>
              </div>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">{step.summary}</p>
              <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600 leading-relaxed">
                {step.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 leading-relaxed space-y-1.5">
          <p>
            <strong>Agar Semua Menu Langsung Muncul di Google Spreadsheet:</strong> Setelah menempel
            kode <code className="font-mono font-semibold">Code.gs</code> dan menyimpannya (Ctrl+S),
            pilih fungsi <code className="font-mono font-semibold">setupDatabaseFromMenu</code> di
            bilah atas editor Apps Script lalu klik <strong>Jalankan (Run)</strong> dan setujui izin
            akses. Muat ulang Google Spreadsheet (F5) — bilah menu{' '}
            <strong>DIPSI Tamantri</strong> dan seluruh 6 tab langsung tersedia.
          </p>
          <p>
            <strong>Sinkronisasi Login Admin 2 Arah &amp; CORS:</strong> Aplikasi memakai{' '}
            <code className="font-mono font-semibold">GET ?action=getAll</code> untuk membaca data
            (tanpa membocorkan password) dan{' '}
            <code className="font-mono font-semibold">
              POST (Content-Type: text/plain;charset=utf-8)
            </code>{' '}
            untuk menyimpan data maupun memverifikasi login admin (<code className="font-mono">verifyAdminLogin</code>)
            bebas CORS. Password yang diketik di kolom <code className="font-mono">Password_Login</code>{' '}
            otomatis diamankan (SHA-256) saat diverifikasi atau lewat menu{' '}
            <strong>Admin — Amankan (Hash) Password di Sheet</strong>.
          </p>
        </div>
      </div>

      {/* 4. Ready-to-Copy Code.gs Section */}
      <div className="bg-white/95 border border-emerald-900/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Code2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="text-base sm:text-lg font-bold text-emerald-950">
                Kode Google Apps Script (<span className="font-mono">Code.gs</span>)
              </h4>
              <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                {codeLineCount} baris · Mendukung <code className="font-mono">onOpen()</code>,{' '}
                <code className="font-mono">doGet()</code>, <code className="font-mono">doPost()</code>,{' '}
                <code className="font-mono">verifyAdminLogin</code> 2 arah, &amp; pembuatan 6 tab otomatis.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void handleCopyCode()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              {copiedCode ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Kode Berhasil Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Salin Kode (.gs)</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadGsFile}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
              <span>Unduh Code.gs</span>
            </button>

            <button
              type="button"
              onClick={() => setCodeExpanded((prev) => !prev)}
              aria-expanded={codeExpanded}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              {codeExpanded ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ringkas Kode</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Lihat Semua Kode</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 text-slate-100">
          <div className="px-4 py-2.5 border-b border-slate-800 bg-slate-900 flex items-center justify-between text-xs text-slate-300">
            <span className="font-mono font-semibold">Code.gs</span>
            <span className="text-[11px] text-slate-400">
              Google Apps Script · doGet (GET) &amp; doPost (POST text/plain)
            </span>
          </div>
          <pre
            className={`p-4 overflow-x-auto text-xs font-mono leading-relaxed text-emerald-100 ${
              codeExpanded ? 'max-h-[720px]' : 'max-h-72'
            } overflow-y-auto`}
          >
            <code>{APPS_SCRIPT_CODE_GS}</code>
          </pre>
        </div>
      </div>

      {/* 5. Custom Google Spreadsheet Menu & 6-Tab Database Alignment */}
      <div className="bg-white/95 border border-emerald-900/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-start gap-2.5">
          <Table2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h4 className="text-base font-bold text-emerald-950">
              Menu Kustom Google Spreadsheet &amp; Pemetaan 6 Tab Aplikasi
            </h4>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
              Saat <code className="font-mono">Code.gs</code> dipasang dan{' '}
              <code className="font-mono">setupDatabaseFromMenu</code> dijalankan, Google
              Spreadsheet otomatis menampilkan bilah menu{' '}
              <strong className="text-emerald-900">DIPSI Tamantri</strong> yang mencakup seluruh
              menu aplikasi beserta kolom login admin 2 arah (<code className="font-mono">Password_Login</code>{' '}
              &amp; <code className="font-mono">Status_Akses</code>).
            </p>
          </div>
        </div>

        {/* Custom Toolbar Menu inside Google Sheets */}
        <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h5 className="text-xs sm:text-sm font-bold text-emerald-950">
              Bilah Menu Otomatis di Google Spreadsheet: <span className="font-mono">DIPSI Tamantri</span>
            </h5>
            <span className="text-[11px] text-slate-600">
              Dibuat otomatis oleh <code className="font-mono">onOpen()</code>
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {APPS_SCRIPT_CUSTOM_MENU_ITEMS.map((item) => (
              <div
                key={item.label}
                className="p-3 rounded-xl bg-white border border-emerald-900/10 space-y-1"
              >
                <p className="text-xs font-bold text-emerald-950">{item.label}</p>
                <p className="text-[11px] text-slate-600">
                  Tab: <span className="font-mono text-emerald-800">{item.targetSheet}</span>
                </p>
                <p className="text-[11px] text-slate-500">Menu App: {item.appMatch}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5 Tabs Schema Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {APPS_SCRIPT_SHEET_SCHEMA.map((tbl) => (
            <div
              key={tbl.name}
              className="p-4 rounded-2xl border border-slate-200 bg-slate-50/75 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h5 className="text-sm font-bold font-mono text-emerald-950">{tbl.name}</h5>
                <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                  {tbl.columns.length} kolom
                </span>
              </div>
              <p className="text-[11px] font-semibold text-emerald-800">
                Menu Aplikasi: {tbl.appMenu}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">{tbl.desc}</p>
              <p className="text-[11px] font-mono text-slate-500 leading-relaxed">
                {tbl.columns.join(' · ')}
              </p>
            </div>
          ))}
        </div>

        {/* Vercel Deployment Env Note */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
          <strong className="text-slate-900">Catatan Deploy Vercel (*.vercel.app):</strong> Agar
          chat AI Curhat Aman dan database Spreadsheet berjalan penuh di Vercel, pastikan variabel{' '}
          <code className="font-mono font-semibold text-emerald-900">GEMINI_API_KEY</code> dan{' '}
          <code className="font-mono font-semibold text-emerald-900">APPS_SCRIPT_WEB_APP_URL</code>{' '}
          sudah diisi pada menu <em>Project Settings → Environment Variables</em> di dasbor Vercel.
        </div>
      </div>
    </div>
  );
}
