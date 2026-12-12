import {
  LAPORAN_HEADERS,
  PENGATURAN_HEADERS,
  STATISTIK_HEADERS,
  TRANSKRIP_HEADERS,
} from './sheetsParser';

export const ADMIN_SHEET_HEADERS = [
  'ID',
  'Username',
  'Nama_Lengkap',
  'Peran',
  'Dibuat_Pada',
];

export const APPS_SCRIPT_SHEET_SCHEMA = [
  {
    name: 'Laporan_Curhat',
    appMenu: 'Curhat Aman · Statistik & Rekap',
    desc: 'Database utama seluruh sesi Curhat Aman, hasil deteksi AI, urgensi TPPK, dan status tindak lanjut (dilengkapi dropdown validasi).',
    columns: LAPORAN_HEADERS,
  },
  {
    name: 'Transkrip_Pesan',
    appMenu: 'Curhat Aman · Detail Transkrip',
    desc: 'Riwayat lengkap setiap percakapan siswa/orang tua dengan DIPSI untuk bahan pendampingan Guru BK dan cetak laporan.',
    columns: TRANSKRIP_HEADERS,
  },
  {
    name: 'Statistik_Ringkas',
    appMenu: 'Admin · Statistik & Rekap',
    desc: 'Ringkasan KPI, distribusi 6 kategori deteksi AI, 5 suasana hati awal pelapor, dan progres tindak lanjut TPPK secara otomatis.',
    columns: STATISTIK_HEADERS,
  },
  {
    name: 'Pengaturan_TPPK',
    appMenu: 'Admin · Pengaturan Tampilan',
    desc: 'Pengaturan online sekolah, kontak Ketua Tim TPPK, serta tautan gambar tokoh DIPSI dan latar belakang padang rumput.',
    columns: PENGATURAN_HEADERS,
  },
  {
    name: 'Daftar_Admin',
    appMenu: 'Admin · Manajemen Admin',
    desc: 'Daftar akun pengelola TPPK termasuk akun utama tamantri (tanpa menyimpan kata sandi mentah demi keamanan).',
    columns: ADMIN_SHEET_HEADERS,
  },
];

export const APPS_SCRIPT_CUSTOM_MENU_ITEMS = [
  {
    label: 'Statistik & Rekap Curhat',
    targetSheet: 'Laporan_Curhat',
    appMatch: 'Admin → Statistik & Rekap',
  },
  {
    label: 'Transkrip Percakapan DIPSI',
    targetSheet: 'Transkrip_Pesan',
    appMatch: 'Curhat Aman → Riwayat Percakapan',
  },
  {
    label: 'Perbarui Ringkasan Statistik & Mood',
    targetSheet: 'Statistik_Ringkas',
    appMatch: 'Admin → Grafik Kategori & Suasana Hati',
  },
  {
    label: 'Manajemen Admin TPPK',
    targetSheet: 'Daftar_Admin',
    appMatch: 'Admin → Manajemen Admin',
  },
  {
    label: 'Pengaturan Tampilan & TPPK',
    targetSheet: 'Pengaturan_TPPK',
    appMatch: 'Admin → Pengaturan Tampilan',
  },
  {
    label: 'Inisialisasi / Perbaiki 5 Tab Database',
    targetSheet: 'Semua 5 Tab + Dropdown Validasi',
    appMatch: 'Admin → Database Spreadsheet',
  },
];

export interface AppsScriptStep {
  stepNumber: number;
  title: string;
  summary: string;
  details: string[];
}

export const APPS_SCRIPT_SETUP_STEPS: AppsScriptStep[] = [
  {
    stepNumber: 1,
    title: 'Buat Google Spreadsheet Baru',
    summary: 'Siapkan file Google Spreadsheet kosong di akun Google sekolah atau Ketua Tim TPPK.',
    details: [
      'Buka Google Drive (drive.google.com) lalu klik Baru (+ New) → Google Spreadsheet (Google Sheets).',
      'Beri nama file, misalnya: Database DIPSI Tamantri - SDN Kotalama 3.',
      'Tidak perlu membuat tab atau judul kolom secara manual — skrip Code.gs akan membuatnya otomatis beserta menu kustom DIPSI Tamantri.',
    ],
  },
  {
    stepNumber: 2,
    title: 'Buka Editor Google Apps Script',
    summary: 'Masuk ke editor skrip yang terhubung langsung dengan file Spreadsheet tersebut.',
    details: [
      'Pada bilah menu atas Google Spreadsheet, klik Ekstensi (Extensions) → Apps Script.',
      'Tab browser baru akan terbuka menampilkan berkas bawaan bernama Code.gs.',
    ],
  },
  {
    stepNumber: 3,
    title: 'Salin & Tempel Kode Code.gs',
    summary: 'Ganti seluruh isi editor dengan kode API database online & menu kustom DIPSI Tamantri.',
    details: [
      'Klik tombol "Salin Kode (.gs)" pada panel Kode Google Apps Script di bawah halaman ini.',
      'Hapus seluruh kode bawaan (function myFunction() {}) di editor Apps Script, lalu tempel (Ctrl+V / Cmd+V).',
      'Beri judul proyek (misal: API Database DIPSI Tamantri) lalu klik ikon Simpan (Ctrl+S), kemudian muat ulang Google Spreadsheet agar menu "DIPSI Tamantri" muncul di bilah atas.',
    ],
  },
  {
    stepNumber: 4,
    title: 'Deploy sebagai Aplikasi Web (Web App)',
    summary: 'Publikasikan skrip menjadi endpoint API online yang mendukung metode GET dan POST bebas CORS.',
    details: [
      'Klik tombol biru Terapkan (Deploy) di pojok kanan atas → pilih Deployment baru (New deployment).',
      'Klik ikon roda gigi di samping "Pilih jenis" (Select type) → pilih Aplikasi web (Web app).',
      'Isi deskripsi: Database Online DIPSI Tamantri v2.',
      'Atur "Jalankan sebagai" (Execute as): Saya (Me).',
      'Atur "Yang memiliki akses" (Who has access): Siapa saja (Anyone) agar siswa, orang tua, dan admin bisa terhubung online tanpa popup login Google.',
    ],
  },
  {
    stepNumber: 5,
    title: 'Berikan Izin Akses (Authorize Access)',
    summary: 'Setujui izin agar skrip dapat membaca dan menulis data ke Spreadsheet milik Anda.',
    details: [
      'Klik tombol Terapkan (Deploy) → klik Izinkan akses (Authorize access) → pilih akun Google Anda.',
      'Jika muncul layar "Google hasn\'t verified this app", klik Lanjutan (Advanced) → klik Buka API Database DIPSI Tamantri (tidak aman / unsafe) → klik Izinkan (Allow).',
    ],
  },
  {
    stepNumber: 6,
    title: 'Salin URL Web App & Hubungkan ke Aplikasi',
    summary: 'Tempelkan URL hasil deploy ke formulir konfigurasi di atas (dan ke Vercel Environment Variables jika deploy di Vercel).',
    details: [
      'Salin URL Aplikasi Web (Web app URL) yang berawalan https://script.google.com/macros/s/... dan berakhiran /exec.',
      'Tempelkan URL tersebut ke kolom "URL Google Apps Script Web App" di atas, lalu klik "Uji & Simpan Koneksi Online".',
      'Jika aplikasi di-deploy di Vercel, tambahkan GEMINI_API_KEY dan APPS_SCRIPT_WEB_APP_URL di Project Settings → Environment Variables agar sesi AI dan database Spreadsheet selalu aktif.',
    ],
  },
];

export type AppsScriptUrlValidation =
  | { ok: true; normalizedUrl: string }
  | { ok: false; error: string };

export function validateAppsScriptUrl(rawInput: string): AppsScriptUrlValidation {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      ok: false,
      error: 'Masukkan URL Google Apps Script Web App terlebih dahulu.',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      ok: false,
      error:
        'Format URL tidak valid. Contoh: https://script.google.com/macros/s/AKfycb.../exec',
    };
  }

  if (parsed.protocol !== 'https:') {
    return {
      ok: false,
      error: 'URL Google Apps Script Web App wajib menggunakan protokol HTTPS.',
    };
  }

  if (parsed.hostname === 'docs.google.com' && parsed.pathname.includes('/spreadsheets/')) {
    return {
      ok: false,
      error:
        'Ini adalah link Google Spreadsheet, bukan URL Web App. Deploy kode Code.gs terlebih dahulu lalu salin URL https://script.google.com/macros/s/.../exec.',
    };
  }

  if (parsed.hostname !== 'script.google.com') {
    return {
      ok: false,
      error:
        'Host URL harus berasal dari script.google.com (contoh: https://script.google.com/macros/s/.../exec).',
    };
  }

  if (/\/dev\/?$/i.test(parsed.pathname)) {
    return {
      ok: false,
      error:
        'URL berakhiran /dev hanya untuk uji internal editor. Gunakan URL Deployment resmi yang berakhiran /exec.',
    };
  }

  const validExecPath =
    /^\/macros\/s\/[a-zA-Z0-9_-]{10,}\/exec$/i.test(parsed.pathname) ||
    /^\/a\/macros\/[^/]+\/s\/[a-zA-Z0-9_-]{10,}\/exec$/i.test(parsed.pathname);

  if (!validExecPath) {
    return {
      ok: false,
      error:
        'Format path Web App belum tepat. Pastikan URL berpola https://script.google.com/macros/s/<ID>/exec.',
    };
  }

  return {
    ok: true,
    normalizedUrl: `${parsed.origin}${parsed.pathname}`,
  };
}

export function buildAppsScriptGetUrl(
  baseUrl: string,
  action: string,
  extraParams?: Record<string, string>
): string {
  const url = new URL(baseUrl);
  url.searchParams.set('action', action);
  if (extraParams) {
    for (const [k, v] of Object.entries(extraParams)) {
      url.searchParams.set(k, v);
    }
  }
  return url.toString();
}

export function parseAppsScriptJsonResponse<T extends Record<string, unknown>>(
  rawText: string
): { ok: true; data: T } | { ok: false; error: string } {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return { ok: false, error: 'Respons dari Google Apps Script kosong.' };
  }

  if (trimmed.startsWith('<!DOCTYPE') || trimmed.startsWith('<html')) {
    return {
      ok: false,
      error:
        'Google Apps Script mengembalikan halaman HTML, bukan JSON. Pastikan akses Web App diatur ke "Siapa saja (Anyone)" dan menggunakan URL /exec.',
    };
  }

  try {
    const parsed = JSON.parse(trimmed) as T & { ok?: boolean; error?: string };
    if (parsed && parsed.ok === false) {
      return {
        ok: false,
        error: String(parsed.error || 'Google Apps Script melaporkan kegagalan pemrosesan.'),
      };
    }
    return { ok: true, data: parsed };
  } catch {
    return {
      ok: false,
      error: 'Respons Google Apps Script bukan format JSON yang valid.',
    };
  }
}

export const APPS_SCRIPT_CODE_GS = `/**
 * ============================================================================
 * DIPSI TAMANTRI — API Database Online & Menu Google Spreadsheet (Code.gs)
 * SDN Kotalama 3 · Deteksi Perundungan Sejak Dini
 * ============================================================================
 * Fitur terintegrasi sesuai menu aplikasi DIPSI Tamantri:
 * - Menu kustom "DIPSI Tamantri" di bilah atas Google Spreadsheet (onOpen)
 * - 5 Tab otomatis: Laporan_Curhat, Transkrip_Pesan, Statistik_Ringkas,
 *   Pengaturan_TPPK, dan Daftar_Admin
 * - Validasi dropdown otomatis untuk Kategori AI, Progress Tindak Lanjut, & Peran
 * - API Online GET (baca data) & POST text/plain (simpan bebas CORS)
 * ============================================================================
 */

var SHEET_NAMES = {
  LAPORAN: 'Laporan_Curhat',
  TRANSKRIP: 'Transkrip_Pesan',
  STATISTIK: 'Statistik_Ringkas',
  PENGATURAN: 'Pengaturan_TPPK',
  ADMIN: 'Daftar_Admin'
};

var BULLYING_CATEGORIES = [
  'Aman/Menyenangkan',
  'Perundungan Verbal',
  'Perundungan Sosial',
  'Perundungan Fisik',
  'Perundungan Digital (Cyberbullying)',
  'Indikasi Pelecehan Seksual'
];

var MOOD_LIST = [
  'Senang',
  'Sedih',
  'Takut',
  'Kesal',
  'Sakit/Tidak Nyaman'
];

var FOLLOW_UP_STATUSES = [
  'Diproses',
  'Selesai',
  'Butuh Bantuan Eksternal'
];

var ADMIN_ROLES = [
  'Ketua TPPK',
  'Kepala Sekolah',
  'Guru BK',
  'Ahli Psikologi'
];

var HEADERS = {
  LAPORAN: [
    'ID',
    'Kode_Sesi',
    'Waktu_Dibuat',
    'Mode_Identitas',
    'Nama_Pelapor',
    'Peran',
    'Kelas',
    'Usia',
    'Suasana_Hati',
    'Kategori_Deteksi_AI',
    'Urgensi_TPPK',
    'Ringkasan_Psikologis',
    'Progress_Tindak_Lanjut',
    'Catatan_TPPK',
    'Terakhir_Diperbarui'
  ],
  TRANSKRIP: [
    'ID_Pesan',
    'ID_Laporan',
    'Kode_Sesi',
    'Pengirim',
    'Kategori_Terdeteksi',
    'Isi_Pesan',
    'Waktu'
  ],
  STATISTIK: ['Metrik', 'Nilai', 'Keterangan'],
  PENGATURAN: ['Kunci', 'Nilai'],
  ADMIN: ['ID', 'Username', 'Nama_Lengkap', 'Peran', 'Dibuat_Pada']
};

/**
 * ============================================================================
 * MENU KUSTOM DI GOOGLE SPREADSHEET (DISESUAIKAN DENGAN MENU APLIKASI)
 * ============================================================================
 */
function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('DIPSI Tamantri')
    .addItem('Statistik & Rekap Curhat', 'openLaporanSheet')
    .addItem('Transkrip Percakapan DIPSI', 'openTranskripSheet')
    .addItem('Perbarui Ringkasan Statistik & Mood', 'refreshAndOpenStatistik')
    .addSeparator()
    .addItem('Manajemen Admin TPPK', 'openAdminSheet')
    .addItem('Pengaturan Tampilan & TPPK', 'openPengaturanSheet')
    .addSeparator()
    .addItem('Inisialisasi / Perbaiki 5 Tab Database', 'setupDatabaseFromMenu')
    .addItem('Panduan Koneksi Web App', 'showConnectionHelp')
    .addToUi();
}

function openLaporanSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureDatabaseSheets(ss);
  ss.setActiveSheet(ss.getSheetByName(SHEET_NAMES.LAPORAN));
}

function openTranskripSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureDatabaseSheets(ss);
  ss.setActiveSheet(ss.getSheetByName(SHEET_NAMES.TRANSKRIP));
}

function refreshAndOpenStatistik() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureDatabaseSheets(ss);
  refreshStatisticsSheet(ss, new Date().toISOString());
  ss.setActiveSheet(ss.getSheetByName(SHEET_NAMES.STATISTIK));
  ss.toast('Statistik kategori deteksi AI & suasana hati berhasil diperbarui.', 'DIPSI Tamantri', 4);
}

function openAdminSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureDatabaseSheets(ss);
  ss.setActiveSheet(ss.getSheetByName(SHEET_NAMES.ADMIN));
}

function openPengaturanSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureDatabaseSheets(ss);
  ss.setActiveSheet(ss.getSheetByName(SHEET_NAMES.PENGATURAN));
}

function setupDatabaseFromMenu() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var created = ensureDatabaseSheets(ss);
  refreshStatisticsSheet(ss, new Date().toISOString());
  var msg = created.length > 0
    ? 'Berhasil membuat tab baru: ' + created.join(', ') + ' beserta validasi dropdown & data awal.'
    : 'Seluruh 5 tab database, validasi dropdown, dan statistik sudah siap digunakan.';
  SpreadsheetApp.getUi().alert('Inisialisasi Database DIPSI Tamantri', msg, SpreadsheetApp.getUi().ButtonSet.OK);
}

function showConnectionHelp() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var text = [
    'Spreadsheet: ' + ss.getName(),
    'URL Spreadsheet: ' + ss.getUrl(),
    '',
    'Langkah koneksi ke aplikasi DIPSI Tamantri:',
    '1. Klik Ekstensi -> Apps Script -> Terapkan (Deploy) -> Deployment baru -> Aplikasi web.',
    '2. Jalankan sebagai: Saya (Me) | Yang memiliki akses: Siapa saja (Anyone).',
    '3. Salin URL Web App (.../exec) lalu tempel di Menu Admin -> Database Spreadsheet.',
    '4. Jika di-deploy di Vercel, tambahkan juga env var APPS_SCRIPT_WEB_APP_URL dan GEMINI_API_KEY.'
  ].join('\\n');
  SpreadsheetApp.getUi().alert('Panduan Koneksi Web App — DIPSI Tamantri', text, SpreadsheetApp.getUi().ButtonSet.OK);
}

/**
 * Mengembalikan respons JSON bersih (mendukung akses lintas domain / bebas CORS)
 */
function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Memastikan seluruh 5 tab database, header, dropdown validasi, dan nilai awal tersedia
 */
function ensureDatabaseSheets(ss) {
  var createdTabs = [];
  var definitions = [
    { name: SHEET_NAMES.LAPORAN, headers: HEADERS.LAPORAN },
    { name: SHEET_NAMES.TRANSKRIP, headers: HEADERS.TRANSKRIP },
    { name: SHEET_NAMES.STATISTIK, headers: HEADERS.STATISTIK },
    { name: SHEET_NAMES.PENGATURAN, headers: HEADERS.PENGATURAN },
    { name: SHEET_NAMES.ADMIN, headers: HEADERS.ADMIN }
  ];

  for (var i = 0; i < definitions.length; i++) {
    var def = definitions[i];
    var sheet = ss.getSheetByName(def.name);
    if (!sheet) {
      sheet = ss.insertSheet(def.name);
      createdTabs.push(def.name);
    }

    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, def.headers.length).setValues([def.headers]);
    }
    formatHeaderRow(sheet, def.headers.length);
  }

  seedDefaultRowsIfEmpty(ss);
  applySheetValidations(ss);
  return createdTabs;
}

function seedDefaultRowsIfEmpty(ss) {
  var now = new Date().toISOString();

  var settingsSheet = ss.getSheetByName(SHEET_NAMES.PENGATURAN);
  if (settingsSheet && settingsSheet.getLastRow() <= 1) {
    var defaultSettingsRows = [
      ['schoolName', 'SDN Kotalama 3'],
      ['tppkChairName', 'Bapak Fajar'],
      ['tppkPhone', '082334660789'],
      ['dipsyImageUrl', '/images/dipsy_mascot.jpg'],
      ['meadowImageUrl', '/images/meadow_backdrop.jpg']
    ];
    settingsSheet.getRange(2, 1, defaultSettingsRows.length, 2).setValues(defaultSettingsRows);
  }

  var adminSheet = ss.getSheetByName(SHEET_NAMES.ADMIN);
  if (adminSheet && adminSheet.getLastRow() <= 1) {
    adminSheet.getRange(2, 1, 1, HEADERS.ADMIN.length).setValues([
      [1, 'tamantri', 'Bapak Fajar (Ketua Tim TPPK)', 'Ketua TPPK', now]
    ]);
  }
}

function applySheetValidations(ss) {
  var lapSheet = ss.getSheetByName(SHEET_NAMES.LAPORAN);
  if (lapSheet) {
    var catRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(BULLYING_CATEGORIES, true)
      .setAllowInvalid(true)
      .build();
    lapSheet.getRange('J2:J500').setDataValidation(catRule);

    var statusRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(FOLLOW_UP_STATUSES, true)
      .setAllowInvalid(false)
      .build();
    lapSheet.getRange('M2:M500').setDataValidation(statusRule);
  }

  var adminSheet = ss.getSheetByName(SHEET_NAMES.ADMIN);
  if (adminSheet) {
    var roleRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(ADMIN_ROLES, true)
      .setAllowInvalid(false)
      .build();
    adminSheet.getRange('D2:D200').setDataValidation(roleRule);
  }
}

function formatHeaderRow(sheet, colCount) {
  var headerRange = sheet.getRange(1, 1, 1, colCount);
  headerRange
    .setBackground('#065F46')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold');
  sheet.setFrozenRows(1);
}

/**
 * ============================================================================
 * METODE GET — MEMBACA DATA DARI GOOGLE SPREADSHEET
 * ============================================================================
 */
function doGet(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    ensureDatabaseSheets(ss);

    var action = (e && e.parameter && e.parameter.action) ? String(e.parameter.action) : 'getAll';

    if (action === 'ping') {
      return jsonResponse({
        ok: true,
        spreadsheetName: ss.getName(),
        spreadsheetUrl: ss.getUrl(),
        sheets: ss.getSheets().map(function(s) { return s.getName(); }),
        timestamp: new Date().toISOString(),
        message: 'Koneksi API Google Apps Script DIPSI Tamantri aktif.'
      });
    }

    if (action === 'getSettings') {
      return jsonResponse({
        ok: true,
        settings: readSettingsObject(ss),
        timestamp: new Date().toISOString()
      });
    }

    if (action === 'getReports') {
      return jsonResponse({
        ok: true,
        reports: readReportsWithMessages(ss),
        timestamp: new Date().toISOString()
      });
    }

    if (action === 'getAdmins') {
      return jsonResponse({
        ok: true,
        admins: readAdminsList(ss),
        timestamp: new Date().toISOString()
      });
    }

    // Default: getAll
    return jsonResponse({
      ok: true,
      spreadsheetName: ss.getName(),
      spreadsheetUrl: ss.getUrl(),
      reports: readReportsWithMessages(ss),
      settings: readSettingsObject(ss),
      admins: readAdminsList(ss),
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: 'Gagal membaca database Spreadsheet: ' + String(err)
    });
  }
}

/**
 * ============================================================================
 * METODE POST (Content-Type: text/plain) — MENYIMPAN DATA BEBAS CORS
 * ============================================================================
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var createdTabs = ensureDatabaseSheets(ss);

    var rawBody = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var body = JSON.parse(rawBody);
    var action = String(body.action || '');
    var now = new Date().toISOString();

    if (action === 'initDatabase') {
      refreshStatisticsSheet(ss, now);
      return jsonResponse({
        ok: true,
        spreadsheetName: ss.getName(),
        spreadsheetUrl: ss.getUrl(),
        createdTabs: createdTabs,
        lastSyncAt: now
      });
    }

    if (action === 'createReport') {
      var report = body.report;
      if (!report || !report.sessionCode) {
        return jsonResponse({ ok: false, error: 'Data laporan curhat tidak lengkap.' });
      }
      upsertReportRow(ss, report, now);
      if (report.messages && report.messages.length) {
        for (var i = 0; i < report.messages.length; i++) {
          appendMessageRowIfMissing(ss, report, report.messages[i]);
        }
      }
      refreshStatisticsSheet(ss, now);
      return jsonResponse({ ok: true, report: report, lastSyncAt: now });
    }

    if (action === 'appendMessage') {
      var updatedReport = body.report;
      if (!updatedReport || !updatedReport.sessionCode) {
        return jsonResponse({ ok: false, error: 'Data sesi curhat tidak valid.' });
      }
      upsertReportRow(ss, updatedReport, now);
      if (updatedReport.messages && updatedReport.messages.length) {
        for (var m = 0; m < updatedReport.messages.length; m++) {
          appendMessageRowIfMissing(ss, updatedReport, updatedReport.messages[m]);
        }
      }
      refreshStatisticsSheet(ss, now);
      return jsonResponse({ ok: true, report: updatedReport, lastSyncAt: now });
    }

    if (action === 'updateReport') {
      var targetId = Number(body.id);
      var sessionCode = String(body.sessionCode || '');
      var followUpStatus = String(body.followUpStatus || 'Diproses');
      var tppkNote = String(body.tppkNote || '');
      var found = updateReportProgressRow(ss, targetId, sessionCode, followUpStatus, tppkNote, now);
      if (!found) {
        return jsonResponse({ ok: false, error: 'Baris laporan tidak ditemukan di Spreadsheet.' });
      }
      refreshStatisticsSheet(ss, now);
      return jsonResponse({ ok: true, lastSyncAt: now });
    }

    if (action === 'updateSettings') {
      writeSettingsObject(ss, body.settings || {});
      return jsonResponse({
        ok: true,
        settings: readSettingsObject(ss),
        lastSyncAt: now
      });
    }

    if (action === 'createAdmin') {
      if (body.user) {
        upsertAdminRow(ss, body.user);
      }
      return jsonResponse({ ok: true, admins: readAdminsList(ss), lastSyncAt: now });
    }

    if (action === 'deleteAdmin') {
      deleteAdminRow(ss, Number(body.id), String(body.username || ''));
      return jsonResponse({ ok: true, admins: readAdminsList(ss), lastSyncAt: now });
    }

    if (action === 'syncAll') {
      var reportsList = Array.isArray(body.reports) ? body.reports : [];
      var settingsObj = body.settings || null;
      var adminsList = Array.isArray(body.admins) ? body.admins : null;

      rewriteReportsAndMessages(ss, reportsList);
      if (settingsObj) {
        writeSettingsObject(ss, settingsObj);
      }
      if (adminsList && adminsList.length > 0) {
        rewriteAdminsSheet(ss, adminsList);
      }
      applySheetValidations(ss);
      refreshStatisticsSheet(ss, now);

      var msgCount = 0;
      for (var rIdx = 0; rIdx < reportsList.length; rIdx++) {
        msgCount += (reportsList[rIdx].messages || []).length;
      }

      return jsonResponse({
        ok: true,
        spreadsheetName: ss.getName(),
        spreadsheetUrl: ss.getUrl(),
        syncedReportsCount: reportsList.length,
        syncedMessagesCount: msgCount,
        lastSyncAt: now
      });
    }

    return jsonResponse({
      ok: false,
      error: 'Aksi POST tidak dikenali: ' + action
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: 'Gagal menyimpan data ke Spreadsheet: ' + String(err)
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {}
  }
}

/* ========================= HELPER FUNCTIONS ========================= */

function readReportsWithMessages(ss) {
  var lapSheet = ss.getSheetByName(SHEET_NAMES.LAPORAN);
  var msgSheet = ss.getSheetByName(SHEET_NAMES.TRANSKRIP);

  var msgMap = {};
  if (msgSheet && msgSheet.getLastRow() > 1) {
    var msgRows = msgSheet.getRange(2, 1, msgSheet.getLastRow() - 1, HEADERS.TRANSKRIP.length).getValues();
    for (var i = 0; i < msgRows.length; i++) {
      var mr = msgRows[i];
      var codeKey = String(mr[2] || mr[1]);
      if (!msgMap[codeKey]) msgMap[codeKey] = [];
      msgMap[codeKey].push({
        id: mr[0] || ('msg-' + i),
        sender: String(mr[3]) === 'DIPSI' ? 'dipsy' : 'user',
        detectedCategory: mr[4] && String(mr[4]) !== '-' ? String(mr[4]) : undefined,
        content: String(mr[5] || ''),
        createdAt: String(mr[6] || '')
      });
    }
  }

  var reports = [];
  if (lapSheet && lapSheet.getLastRow() > 1) {
    var lapRows = lapSheet.getRange(2, 1, lapSheet.getLastRow() - 1, HEADERS.LAPORAN.length).getValues();
    for (var j = 0; j < lapRows.length; j++) {
      var r = lapRows[j];
      if (!r[1]) continue;
      var code = String(r[1]);
      reports.push({
        id: Number(r[0]) || (j + 1),
        sessionCode: code,
        createdAt: String(r[2] || new Date().toISOString()),
        identityMode: String(r[3]) === 'Anonim' ? 'Anonim' : 'Lengkap',
        reporterName: String(r[4] || 'Anonim'),
        role: String(r[5]) === 'Orang Tua' ? 'Orang Tua' : 'Siswa',
        grade: Number(r[6]) || 4,
        age: Number(r[7]) || 10,
        mood: String(r[8] || 'Sedih'),
        detectedCategory: String(r[9] || 'Aman/Menyenangkan'),
        needsUrgentTppk: String(r[10]).toUpperCase() === 'YA',
        psychologicalSummary: String(r[11] || ''),
        followUpStatus: String(r[12] || 'Diproses'),
        tppkNote: String(r[13] || ''),
        updatedAt: String(r[14] || r[2] || new Date().toISOString()),
        messages: msgMap[code] || []
      });
    }
  }

  reports.sort(function(a, b) {
    return (b.id || 0) - (a.id || 0);
  });
  return reports;
}

function upsertReportRow(ss, report, now) {
  var sheet = ss.getSheetByName(SHEET_NAMES.LAPORAN);
  var lastRow = sheet.getLastRow();
  var rowValues = [
    report.id,
    report.sessionCode,
    report.createdAt || now,
    report.identityMode || 'Anonim',
    report.reporterName || '',
    report.role || 'Siswa',
    Number(report.grade) || 4,
    Number(report.age) || 10,
    report.mood || 'Sedih',
    report.detectedCategory || 'Aman/Menyenangkan',
    report.needsUrgentTppk ? 'YA' : 'TIDAK',
    report.psychologicalSummary || '',
    report.followUpStatus || 'Diproses',
    report.tppkNote || '',
    report.updatedAt || now
  ];

  if (lastRow > 1) {
    var existingCodes = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
    for (var i = 0; i < existingCodes.length; i++) {
      if (String(existingCodes[i][0]) === String(report.sessionCode)) {
        sheet.getRange(i + 2, 1, 1, rowValues.length).setValues([rowValues]);
        return;
      }
    }
  }
  sheet.appendRow(rowValues);
}

function appendMessageRowIfMissing(ss, report, msg) {
  var sheet = ss.getSheetByName(SHEET_NAMES.TRANSKRIP);
  var lastRow = sheet.getLastRow();
  var msgId = String(msg.id);

  if (lastRow > 1) {
    var ids = sheet.getRange(2, 1, lastRow - 1, 3).getValues();
    for (var i = 0; i < ids.length; i++) {
      if (String(ids[i][0]) === msgId && String(ids[i][2]) === String(report.sessionCode)) {
        return;
      }
    }
  }

  sheet.appendRow([
    msg.id,
    report.id,
    report.sessionCode,
    msg.sender === 'dipsy' ? 'DIPSI' : report.reporterName,
    msg.detectedCategory || '-',
    msg.content || '',
    msg.createdAt || new Date().toISOString()
  ]);
}

function updateReportProgressRow(ss, id, sessionCode, status, note, now) {
  var sheet = ss.getSheetByName(SHEET_NAMES.LAPORAN);
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return false;

  var rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.LAPORAN.length).getValues();
  for (var i = 0; i < rows.length; i++) {
    if (
      (sessionCode && String(rows[i][1]) === sessionCode) ||
      (id && Number(rows[i][0]) === id)
    ) {
      sheet.getRange(i + 2, 13).setValue(status);
      sheet.getRange(i + 2, 14).setValue(note);
      sheet.getRange(i + 2, 15).setValue(now);
      return true;
    }
  }
  return false;
}

function rewriteReportsAndMessages(ss, reports) {
  var lapSheet = ss.getSheetByName(SHEET_NAMES.LAPORAN);
  var msgSheet = ss.getSheetByName(SHEET_NAMES.TRANSKRIP);

  lapSheet.clearContents();
  var lapRows = [HEADERS.LAPORAN];
  var msgRows = [HEADERS.TRANSKRIP];

  for (var i = 0; i < reports.length; i++) {
    var r = reports[i];
    lapRows.push([
      r.id,
      r.sessionCode,
      r.createdAt,
      r.identityMode,
      r.reporterName,
      r.role,
      r.grade,
      r.age,
      r.mood,
      r.detectedCategory,
      r.needsUrgentTppk ? 'YA' : 'TIDAK',
      r.psychologicalSummary || '',
      r.followUpStatus || 'Diproses',
      r.tppkNote || '',
      r.updatedAt || r.createdAt
    ]);

    var msgs = r.messages || [];
    for (var j = 0; j < msgs.length; j++) {
      var m = msgs[j];
      msgRows.push([
        m.id,
        r.id,
        r.sessionCode,
        m.sender === 'dipsy' ? 'DIPSI' : r.reporterName,
        m.detectedCategory || '-',
        m.content || '',
        m.createdAt || r.createdAt
      ]);
    }
  }

  lapSheet.getRange(1, 1, lapRows.length, HEADERS.LAPORAN.length).setValues(lapRows);
  formatHeaderRow(lapSheet, HEADERS.LAPORAN.length);

  msgSheet.clearContents();
  msgSheet.getRange(1, 1, msgRows.length, HEADERS.TRANSKRIP.length).setValues(msgRows);
  formatHeaderRow(msgSheet, HEADERS.TRANSKRIP.length);
}

function readSettingsObject(ss) {
  var sheet = ss.getSheetByName(SHEET_NAMES.PENGATURAN);
  var map = {};
  if (sheet && sheet.getLastRow() > 1) {
    var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).getValues();
    for (var i = 0; i < rows.length; i++) {
      if (rows[i][0]) {
        map[String(rows[i][0])] = String(rows[i][1] || '');
      }
    }
  }
  return {
    schoolName: map['schoolName'] || map['Sekolah'] || 'SDN Kotalama 3',
    tppkChairName: map['tppkChairName'] || map['Ketua Tim TPPK'] || 'Bapak Fajar',
    tppkPhone: map['tppkPhone'] || map['Nomor HP/WA TPPK'] || '082334660789',
    dipsyImageUrl: map['dipsyImageUrl'] || '',
    meadowImageUrl: map['meadowImageUrl'] || ''
  };
}

function writeSettingsObject(ss, settings) {
  var sheet = ss.getSheetByName(SHEET_NAMES.PENGATURAN);
  var current = readSettingsObject(ss);
  var merged = {
    schoolName: settings.schoolName || current.schoolName || 'SDN Kotalama 3',
    tppkChairName: settings.tppkChairName || current.tppkChairName || 'Bapak Fajar',
    tppkPhone: settings.tppkPhone || current.tppkPhone || '082334660789',
    dipsyImageUrl: settings.dipsyImageUrl !== undefined ? settings.dipsyImageUrl : current.dipsyImageUrl,
    meadowImageUrl: settings.meadowImageUrl !== undefined ? settings.meadowImageUrl : current.meadowImageUrl
  };

  sheet.clearContents();
  var rows = [
    HEADERS.PENGATURAN,
    ['schoolName', merged.schoolName],
    ['tppkChairName', merged.tppkChairName],
    ['tppkPhone', merged.tppkPhone],
    ['dipsyImageUrl', merged.dipsyImageUrl],
    ['meadowImageUrl', merged.meadowImageUrl]
  ];
  sheet.getRange(1, 1, rows.length, 2).setValues(rows);
  formatHeaderRow(sheet, 2);
}

function readAdminsList(ss) {
  var sheet = ss.getSheetByName(SHEET_NAMES.ADMIN);
  var list = [];
  if (sheet && sheet.getLastRow() > 1) {
    var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, HEADERS.ADMIN.length).getValues();
    for (var i = 0; i < rows.length; i++) {
      if (!rows[i][1]) continue;
      list.push({
        id: Number(rows[i][0]) || (i + 1),
        username: String(rows[i][1]),
        fullName: String(rows[i][2] || ''),
        role: String(rows[i][3] || 'Guru BK'),
        createdAt: String(rows[i][4] || '')
      });
    }
  }
  return list;
}

function upsertAdminRow(ss, user) {
  var sheet = ss.getSheetByName(SHEET_NAMES.ADMIN);
  var lastRow = sheet.getLastRow();
  var vals = [user.id, user.username, user.fullName, user.role, user.createdAt || new Date().toISOString()];

  if (lastRow > 1) {
    var usernames = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
    for (var i = 0; i < usernames.length; i++) {
      if (String(usernames[i][0]).toLowerCase() === String(user.username).toLowerCase()) {
        sheet.getRange(i + 2, 1, 1, vals.length).setValues([vals]);
        return;
      }
    }
  }
  sheet.appendRow(vals);
}

function deleteAdminRow(ss, id, username) {
  var sheet = ss.getSheetByName(SHEET_NAMES.ADMIN);
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return;
  var rows = sheet.getRange(2, 1, lastRow - 1, 2).getValues();
  for (var i = rows.length - 1; i >= 0; i--) {
    var uname = String(rows[i][1]).toLowerCase();
    if (uname === 'tamantri') continue;
    if ((id && Number(rows[i][0]) === id) || (username && uname === username.toLowerCase())) {
      sheet.deleteRow(i + 2);
    }
  }
}

function rewriteAdminsSheet(ss, admins) {
  var sheet = ss.getSheetByName(SHEET_NAMES.ADMIN);
  sheet.clearContents();
  var rows = [HEADERS.ADMIN];
  for (var i = 0; i < admins.length; i++) {
    var u = admins[i];
    rows.push([u.id, u.username, u.fullName, u.role, u.createdAt || '']);
  }
  sheet.getRange(1, 1, rows.length, HEADERS.ADMIN.length).setValues(rows);
  formatHeaderRow(sheet, HEADERS.ADMIN.length);
}

function refreshStatisticsSheet(ss, timestamp) {
  var reports = readReportsWithMessages(ss);
  var total = reports.length;
  var risky = 0;
  var statusCounts = { 'Diproses': 0, 'Selesai': 0, 'Butuh Bantuan Eksternal': 0 };
  var categoryCounts = {};
  var moodCounts = {};

  for (var c = 0; c < BULLYING_CATEGORIES.length; c++) {
    categoryCounts[BULLYING_CATEGORIES[c]] = 0;
  }
  for (var m = 0; m < MOOD_LIST.length; m++) {
    moodCounts[MOOD_LIST[m]] = 0;
  }

  for (var i = 0; i < reports.length; i++) {
    var r = reports[i];
    if (r.detectedCategory !== 'Aman/Menyenangkan') risky++;
    if (statusCounts[r.followUpStatus] !== undefined) statusCounts[r.followUpStatus]++;
    categoryCounts[r.detectedCategory] = (categoryCounts[r.detectedCategory] || 0) + 1;
    moodCounts[r.mood] = (moodCounts[r.mood] || 0) + 1;
  }

  var rows = [
    HEADERS.STATISTIK,
    ['Total Curhat Masuk', total, 'Seluruh sesi curhat tersimpan online'],
    ['Indikasi Perundungan', risky, 'Selain kategori Aman/Menyenangkan'],
    ['Status: Diproses', statusCounts['Diproses'], 'Dalam pendampingan TPPK'],
    ['Status: Selesai', statusCounts['Selesai'], 'Tindak lanjut tuntas'],
    ['Status: Butuh Bantuan Eksternal', statusCounts['Butuh Bantuan Eksternal'], 'Rujukan psikolog/ahli eksternal']
  ];

  for (var k = 0; k < BULLYING_CATEGORIES.length; k++) {
    var catName = BULLYING_CATEGORIES[k];
    rows.push(['Kategori AI: ' + catName, categoryCounts[catName] || 0, 'Distribusi Kategori Deteksi AI']);
  }

  for (var j = 0; j < MOOD_LIST.length; j++) {
    var moodName = MOOD_LIST[j];
    rows.push(['Suasana Hati: ' + moodName, moodCounts[moodName] || 0, 'Distribusi Suasana Hati Awal Pelapor']);
  }

  rows.push(['Terakhir Diperbarui', timestamp, 'Sinkronisasi API Google Apps Script']);

  var sheet = ss.getSheetByName(SHEET_NAMES.STATISTIK);
  sheet.clearContents();
  sheet.getRange(1, 1, rows.length, HEADERS.STATISTIK.length).setValues(rows);
  formatHeaderRow(sheet, HEADERS.STATISTIK.length);
}
`;
