import {
  LAPORAN_HEADERS,
  PENGATURAN_HEADERS,
  STATISTIK_HEADERS,
  TRANSKRIP_HEADERS,
} from './sheetsParser';

export const ADMIN_SHEET_HEADERS = [
  'ID',
  'Username',
  'Password_Login',
  'Nama_Lengkap',
  'Peran',
  'Status_Akses',
  'Terakhir_Diperbarui',
  'Dibuat_Pada',
];

export const EDUKASI_SHEET_HEADERS = [
  'No',
  'Jenis_Perundungan',
  'Penjelasan_Singkat',
  'Contoh_Perilaku',
  'Langkah_Aman_Siswa',
];

export const APPS_SCRIPT_SHEET_SCHEMA = [
  {
    name: 'Laporan_Curhat',
    appMenu: 'Curhat Aman · Admin Statistik & Rekap',
    desc: 'Database utama seluruh sesi Curhat Aman, hasil deteksi AI, urgensi TPPK, dan status tindak lanjut dengan dropdown validasi.',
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
    desc: 'Ringkasan KPI, distribusi 6 kategori deteksi AI, 5 suasana hati awal pelapor, dan progres tindak lanjut TPPK otomatis.',
    columns: STATISTIK_HEADERS,
  },
  {
    name: 'Edukasi_Perundungan',
    appMenu: 'Mengenali Perundungan (Edukasi)',
    desc: 'Referensi 5 jenis perundungan dan langkah aman siswa agar seluruh menu utama aplikasi tersedia lengkap di Google Spreadsheet.',
    columns: EDUKASI_SHEET_HEADERS,
  },
  {
    name: 'Pengaturan_TPPK',
    appMenu: 'Admin · Pengaturan Tampilan',
    desc: 'Pengaturan online sekolah, kontak Ketua Tim TPPK, serta tautan gambar tokoh DIPSI dan latar belakang padang rumput.',
    columns: PENGATURAN_HEADERS,
  },
  {
    name: 'Daftar_Admin',
    appMenu: 'Admin · Login & Manajemen Admin (2 Arah)',
    desc: 'Kelola username, Password_Login, peran, dan Status_Akses (Aktif/Nonaktif) untuk akses masuk admin aplikasi dua arah.',
    columns: ADMIN_SHEET_HEADERS,
  },
];

export const APPS_SCRIPT_CUSTOM_MENU_ITEMS = [
  {
    label: 'Curhat Aman — Rekap Laporan',
    targetSheet: 'Laporan_Curhat',
    appMatch: 'Curhat Aman & Statistik Rekap',
  },
  {
    label: 'Curhat Aman — Transkrip DIPSI',
    targetSheet: 'Transkrip_Pesan',
    appMatch: 'Curhat Aman → Riwayat Percakapan',
  },
  {
    label: 'Mengenali Perundungan — Edukasi',
    targetSheet: 'Edukasi_Perundungan',
    appMatch: 'Menu Mengenali Perundungan',
  },
  {
    label: 'Admin — Perbarui Statistik & Mood',
    targetSheet: 'Statistik_Ringkas',
    appMatch: 'Admin → Grafik Kategori & Suasana Hati',
  },
  {
    label: 'Admin — Daftar Login & Akses TPPK',
    targetSheet: 'Daftar_Admin',
    appMatch: 'Admin → Manajemen Admin (2 Arah)',
  },
  {
    label: 'Admin — Tambah / Edit User & Password',
    targetSheet: 'Dialog Form → Daftar_Admin',
    appMatch: 'Buat/Edit Login Admin langsung dari Sheet',
  },
  {
    label: 'Admin — Pengaturan Tampilan & TPPK',
    targetSheet: 'Pengaturan_TPPK',
    appMatch: 'Admin → Pengaturan Tampilan',
  },
  {
    label: 'Setup — Inisialisasi Semua Menu & 6 Tab',
    targetSheet: 'Semua 6 Tab + Dropdown + Akun tamantri',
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
      'Biarkan kosong — skrip Code.gs akan otomatis membuat seluruh 6 tab, kolom login admin, dropdown validasi, dan bilah menu DIPSI Tamantri.',
    ],
  },
  {
    stepNumber: 2,
    title: 'Buka Editor Google Apps Script',
    summary: 'Masuk ke editor skrip yang terikat langsung dengan file Spreadsheet tersebut.',
    details: [
      'Pada bilah menu atas Google Spreadsheet, klik Ekstensi (Extensions) → Apps Script.',
      'Tab baru akan terbuka menampilkan berkas bawaan bernama Code.gs.',
    ],
  },
  {
    stepNumber: 3,
    title: 'Salin, Tempel & Simpan Kode Code.gs',
    summary: 'Ganti seluruh isi editor dengan kode API database online & menu kustom DIPSI Tamantri.',
    details: [
      'Klik tombol "Salin Kode (.gs)" pada panel Kode Google Apps Script di bawah halaman ini.',
      'Pilih semua (Ctrl+A) lalu hapus kode bawaan di editor Apps Script, kemudian tempel (Ctrl+V / Cmd+V).',
      'Beri judul proyek (misal: API Database DIPSI Tamantri) lalu klik ikon Simpan (Ctrl+S).',
    ],
  },
  {
    stepNumber: 4,
    title: 'Jalankan Setup Awal agar Semua Menu & 6 Tab Masuk ke Spreadsheet',
    summary: 'Aktifkan bilah menu kustom "DIPSI Tamantri" dan bangun seluruh 6 tab secara otomatis.',
    details: [
      'Di bilah atas editor Apps Script, pilih fungsi "setupDatabaseFromMenu" pada dropdown fungsi di sebelah tombol Jalankan (Run), lalu klik Jalankan (Run).',
      'Setujui izin akses (Review permissions → pilih akun Google → Lanjutan / Advanced → Buka proyek → Izinkan / Allow).',
      'Kembali ke tab Google Spreadsheet lalu muat ulang halaman (F5 / Refresh): bilah menu "DIPSI Tamantri" akan muncul di sebelah menu Bantuan (Help), dan 6 tab (termasuk Daftar_Admin dengan kolom Password_Login & Status_Akses serta Edukasi_Perundungan) langsung tersedia.',
    ],
  },
  {
    stepNumber: 5,
    title: 'Deploy sebagai Aplikasi Web (Web App)',
    summary: 'Publikasikan skrip menjadi endpoint API online GET & POST (text/plain) bebas CORS.',
    details: [
      'Di editor Apps Script, klik tombol biru Terapkan (Deploy) di pojok kanan atas → pilih Deployment baru (New deployment).',
      'Klik ikon roda gigi di samping "Pilih jenis" (Select type) → pilih Aplikasi web (Web app).',
      'Isi deskripsi: Database Online & Login Admin 2 Arah DIPSI Tamantri.',
      'Atur "Jalankan sebagai" (Execute as): Saya (Me).',
      'Atur "Yang memiliki akses" (Who has access): Siapa saja (Anyone) agar aplikasi dapat membaca/menulis data dan memverifikasi login admin secara online.',
      'Jika sebelumnya sudah pernah deploy lalu memperbarui Code.gs, klik Terapkan → Kelola deployment → klik ikon pensil (Edit) → pilih Versi baru (New version) → Terapkan.',
    ],
  },
  {
    stepNumber: 6,
    title: 'Hubungkan URL Web App (/exec) ke Aplikasi & Vercel',
    summary: 'Tempelkan URL hasil deploy agar aplikasi dan Google Spreadsheet tersambung dua arah.',
    details: [
      'Salin URL Aplikasi Web (Web app URL) yang berawalan https://script.google.com/macros/s/... dan berakhiran /exec.',
      'Tempelkan ke kolom "URL Google Apps Script Web App" di atas, lalu klik "Uji & Simpan Koneksi Online".',
      'Jika aplikasi di-deploy di Vercel (*.vercel.app), tambahkan GEMINI_API_KEY dan APPS_SCRIPT_WEB_APP_URL pada Project Settings → Environment Variables di Vercel lalu Redeploy.',
    ],
  },
  {
    stepNumber: 7,
    title: 'Kelola User & Password Admin Dua Arah (Spreadsheet ↔ Aplikasi)',
    summary: 'Tambah atau ubah akun admin dari Spreadsheet maupun dari aplikasi secara otomatis tersinkronisasi.',
    details: [
      'Dari Google Spreadsheet: buka menu DIPSI Tamantri → Admin — Tambah / Edit User & Password, atau ketik langsung baris baru di tab Daftar_Admin (Username, Password_Login, Nama_Lengkap, Peran, Status_Akses = Aktif).',
      'Saat user baru tersebut login di menu Admin aplikasi, server otomatis memverifikasi ke Google Spreadsheet dan mengizinkan masuk (atau menolak jika Status_Akses = Nonaktif).',
      'Dari Aplikasi: tambah, edit nama/peran/status, atau ubah password di tab Manajemen Admin — perubahan langsung dikirim ke tab Daftar_Admin via POST text/plain.',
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
 * DIPSI TAMANTRI — API Database Online, Login Admin 2 Arah & Menu Sheet (Code.gs)
 * SDN Kotalama 3 · Deteksi Perundungan Sejak Dini
 * ============================================================================
 * Fitur Lengkap Terhubung 2 Arah dengan Aplikasi:
 * 1. Menu kustom "DIPSI Tamantri" di bilah atas Google Spreadsheet (onOpen)
 *    mencakup seluruh menu aplikasi: Curhat Aman, Mengenali Perundungan,
 *    Statistik & Mood, Manajemen User & Password Admin, serta Pengaturan TPPK.
 * 2. Tab "Daftar_Admin" dilengkapi kolom Username, Password_Login (terhash SHA-256
 *    otomatis saat disimpan/diverifikasi), Nama_Lengkap, Peran, & Status_Akses.
 * 3. Buat/edit user & password langsung di Spreadsheet atau dari aplikasi ->
 *    langsung bisa login ke menu Admin aplikasi (dua arah).
 * 4. API Online GET (baca data aman tanpa membocorkan password) & POST text/plain
 *    (simpan data bebas CORS).
 * ============================================================================
 */

var SHEET_NAMES = {
  LAPORAN: 'Laporan_Curhat',
  TRANSKRIP: 'Transkrip_Pesan',
  STATISTIK: 'Statistik_Ringkas',
  EDUKASI: 'Edukasi_Perundungan',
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

var ACCESS_STATUSES = [
  'Aktif',
  'Nonaktif'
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
  EDUKASI: [
    'No',
    'Jenis_Perundungan',
    'Penjelasan_Singkat',
    'Contoh_Perilaku',
    'Langkah_Aman_Siswa'
  ],
  PENGATURAN: ['Kunci', 'Nilai'],
  ADMIN: [
    'ID',
    'Username',
    'Password_Login',
    'Nama_Lengkap',
    'Peran',
    'Status_Akses',
    'Terakhir_Diperbarui',
    'Dibuat_Pada'
  ]
};

/**
 * ============================================================================
 * MENU KUSTOM DI GOOGLE SPREADSHEET (SELURUH MENU APLIKASI MASUK KE SHEET)
 * ============================================================================
 */
function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('DIPSI Tamantri')
    .addItem('Curhat Aman — Rekap Laporan', 'openLaporanSheet')
    .addItem('Curhat Aman — Transkrip DIPSI', 'openTranskripSheet')
    .addItem('Mengenali Perundungan — Materi Edukasi', 'openEdukasiSheet')
    .addSeparator()
    .addItem('Admin — Perbarui Statistik & Mood', 'refreshAndOpenStatistik')
    .addItem('Admin — Daftar Login & Akses TPPK', 'openAdminSheet')
    .addItem('Admin — Tambah / Edit User & Password', 'openAddEditAdminDialog')
    .addItem('Admin — Amankan (Hash) Password di Sheet', 'hashPlainPasswordsFromMenu')
    .addItem('Admin — Pengaturan Tampilan & TPPK', 'openPengaturanSheet')
    .addSeparator()
    .addItem('Setup — Inisialisasi Semua Menu & 6 Tab', 'setupDatabaseFromMenu')
    .addItem('Setup — Panduan Deploy & Koneksi Web App', 'showConnectionHelp')
    .addToUi();
}

/**
 * Jalankan fungsi ini dari Editor Apps Script (Run -> setupDatabaseFromMenu)
 * untuk membuat seluruh 6 tab, validasi dropdown, akun admin awal, dan menu.
 */
function setupDatabaseFromMenu() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var created = ensureDatabaseSheets(ss);
  refreshStatisticsSheet(ss, new Date().toISOString());
  try {
    onOpen();
  } catch (_) {}
  var msg = created.length > 0
    ? 'Berhasil membuat tab baru: ' + created.join(', ') + '. Muat ulang (Refresh) Google Spreadsheet agar menu DIPSI Tamantri tampil di bilah atas.'
    : 'Seluruh 6 tab database, kolom login admin (Password_Login & Status_Akses), validasi dropdown, dan statistik sudah lengkap.';
  try {
    SpreadsheetApp.getUi().alert('Inisialisasi Database DIPSI Tamantri', msg, SpreadsheetApp.getUi().ButtonSet.OK);
  } catch (_) {
    Logger.log(msg);
  }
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

function openEdukasiSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureDatabaseSheets(ss);
  ss.setActiveSheet(ss.getSheetByName(SHEET_NAMES.EDUKASI));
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

/**
 * Dialog interaktif langsung di Google Spreadsheet untuk menambah atau mengedit
 * user & password admin yang terhubung 2 arah dengan login aplikasi.
 */
function openAddEditAdminDialog() {
  var ui = SpreadsheetApp.getUi();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureDatabaseSheets(ss);

  var uRes = ui.prompt(
    'Tambah / Edit Admin TPPK (1/4)',
    'Masukkan Username login (huruf kecil, minimal 3 karakter).\\nJika username sudah ada, data & password akan diperbarui:',
    ui.ButtonSet.OK_CANCEL
  );
  if (uRes.getSelectedButton() !== ui.Button.OK) return;
  var username = String(uRes.getResponseText() || '').trim().toLowerCase();
  if (username.length < 3) {
    ui.alert('Username minimal 3 karakter.');
    return;
  }

  var pRes = ui.prompt(
    'Tambah / Edit Admin TPPK (2/4)',
    'Masukkan Password baru untuk "' + username + '" (minimal 5 karakter; kosongkan jika hanya ingin mengubah nama/peran akun lama):',
    ui.ButtonSet.OK_CANCEL
  );
  if (pRes.getSelectedButton() !== ui.Button.OK) return;
  var rawPassword = String(pRes.getResponseText() || '');

  var nRes = ui.prompt(
    'Tambah / Edit Admin TPPK (3/4)',
    'Masukkan Nama Lengkap admin (contoh: Ibu Siti - Guru BK):',
    ui.ButtonSet.OK_CANCEL
  );
  if (nRes.getSelectedButton() !== ui.Button.OK) return;
  var fullName = String(nRes.getResponseText() || '').trim();
  if (fullName.length < 2) {
    ui.alert('Nama lengkap wajib diisi.');
    return;
  }

  var rRes = ui.prompt(
    'Tambah / Edit Admin TPPK (4/4)',
    'Masukkan Peran (pilih salah satu: Ketua TPPK / Kepala Sekolah / Guru BK / Ahli Psikologi):',
    ui.ButtonSet.OK_CANCEL
  );
  if (rRes.getSelectedButton() !== ui.Button.OK) return;
  var roleInput = String(rRes.getResponseText() || '').trim();
  var role = ADMIN_ROLES.indexOf(roleInput) !== -1 ? roleInput : 'Guru BK';

  var existingRow = findAdminRowByUsername(ss, username);
  if (!existingRow && rawPassword.length < 5) {
    ui.alert('Untuk akun baru, password wajib minimal 5 karakter.');
    return;
  }
  if (rawPassword && rawPassword.length < 5) {
    ui.alert('Password baru minimal 5 karakter.');
    return;
  }

  var now = new Date().toISOString();
  upsertAdminRow(ss, {
    id: existingRow ? existingRow.id : Date.now(),
    username: username,
    password: rawPassword || undefined,
    fullName: fullName,
    role: role,
    status: 'Aktif',
    updatedAt: now,
    createdAt: existingRow ? existingRow.createdAt : now
  });

  ss.setActiveSheet(ss.getSheetByName(SHEET_NAMES.ADMIN));
  ss.toast('Akun admin "' + username + '" berhasil disimpan dan langsung aktif untuk login aplikasi.', 'DIPSI Tamantri', 5);
}

/**
 * Mengamankan (hash SHA-256 + salt) seluruh password teks biasa yang diketik manual di tab Daftar_Admin
 */
function hashPlainPasswordsFromMenu() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureDatabaseSheets(ss);
  var count = hashAllPlainPasswordsInSheet(ss);
  ss.toast(
    count > 0
      ? count + ' password di Daftar_Admin berhasil diamankan (SHA-256).'
      : 'Semua password di Daftar_Admin sudah dalam format aman.',
    'DIPSI Tamantri',
    4
  );
}

function showConnectionHelp() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var text = [
    'Spreadsheet: ' + ss.getName(),
    'URL Spreadsheet: ' + ss.getUrl(),
    '',
    'Panduan singkat memasang & menghubungkan ke aplikasi DIPSI Tamantri:',
    '1. Klik Ekstensi -> Apps Script -> Terapkan (Deploy) -> Deployment baru -> Aplikasi web.',
    '2. Jalankan sebagai: Saya (Me) | Yang memiliki akses: Siapa saja (Anyone).',
    '3. Salin URL Web App (.../exec) lalu tempel di Menu Admin -> Database Spreadsheet.',
    '4. User & Password di tab Daftar_Admin (Status_Akses = Aktif) otomatis terhubung 2 arah dengan form Login Admin aplikasi.',
    '5. Jika di-deploy di Vercel, set juga env var GEMINI_API_KEY dan APPS_SCRIPT_WEB_APP_URL.'
  ].join('\\n');
  SpreadsheetApp.getUi().alert('Panduan Deploy & Koneksi Web App — DIPSI Tamantri', text, SpreadsheetApp.getUi().ButtonSet.OK);
}

/* ========================= SECURITY & PASSWORD HASHING ========================= */

function hashAdminPassword(plainPassword) {
  var salt = Utilities.getUuid().replace(/-/g, '').slice(0, 16);
  var digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    salt + ':' + String(plainPassword),
    Utilities.Charset.UTF_8
  );
  var hex = bytesToHex(digest);
  return 'sha256$' + salt + '$' + hex;
}

function verifyStoredAdminPassword(plainPassword, storedValue) {
  var stored = String(storedValue || '').trim();
  if (!stored) return { matched: false, needsUpgrade: false };

  if (stored.indexOf('sha256$') === 0) {
    var parts = stored.split('$');
    if (parts.length !== 3) return { matched: false, needsUpgrade: false };
    var salt = parts[1];
    var expectedHex = parts[2];
    var computedHex = bytesToHex(
      Utilities.computeDigest(
        Utilities.DigestAlgorithm.SHA_256,
        salt + ':' + String(plainPassword),
        Utilities.Charset.UTF_8
      )
    );
    return { matched: constantTimeEqual(computedHex, expectedHex), needsUpgrade: false };
  }

  // Mendukung password yang baru diketik manual di sel Google Spreadsheet lalu otomatis di-hash saat login
  var matchedPlain = constantTimeEqual(String(plainPassword), stored);
  return { matched: matchedPlain, needsUpgrade: matchedPlain };
}

function bytesToHex(bytes) {
  var out = [];
  for (var i = 0; i < bytes.length; i++) {
    var b = bytes[i];
    if (b < 0) b += 256;
    var h = b.toString(16);
    if (h.length === 1) h = '0' + h;
    out.push(h);
  }
  return out.join('');
}

function constantTimeEqual(a, b) {
  var strA = String(a || '');
  var strB = String(b || '');
  if (strA.length !== strB.length) return false;
  var diff = 0;
  for (var i = 0; i < strA.length; i++) {
    diff |= strA.charCodeAt(i) ^ strB.charCodeAt(i);
  }
  return diff === 0;
}

function hashAllPlainPasswordsInSheet(ss) {
  var sheet = ss.getSheetByName(SHEET_NAMES.ADMIN);
  if (!sheet || sheet.getLastRow() <= 1) return 0;
  var range = sheet.getRange(2, 3, sheet.getLastRow() - 1, 1);
  var vals = range.getValues();
  var upgraded = 0;
  for (var i = 0; i < vals.length; i++) {
    var raw = String(vals[i][0] || '').trim();
    if (raw && raw.indexOf('sha256$') !== 0) {
      vals[i][0] = hashAdminPassword(raw);
      upgraded++;
    }
  }
  if (upgraded > 0) {
    range.setValues(vals);
  }
  return upgraded;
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
 * Memastikan seluruh 6 tab database, header (termasuk upgrade kolom Daftar_Admin),
 * dropdown validasi, dan data awal tersedia.
 */
function ensureDatabaseSheets(ss) {
  var createdTabs = [];
  var definitions = [
    { name: SHEET_NAMES.LAPORAN, headers: HEADERS.LAPORAN },
    { name: SHEET_NAMES.TRANSKRIP, headers: HEADERS.TRANSKRIP },
    { name: SHEET_NAMES.STATISTIK, headers: HEADERS.STATISTIK },
    { name: SHEET_NAMES.EDUKASI, headers: HEADERS.EDUKASI },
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

    if (def.name === SHEET_NAMES.ADMIN && sheet.getLastRow() >= 1) {
      migrateLegacyAdminSheetIfNeeded(sheet);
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

/**
 * Upgrade otomatis tab Daftar_Admin versi lama (5 kolom) menjadi 8 kolom dengan Password_Login & Status_Akses
 */
function migrateLegacyAdminSheetIfNeeded(sheet) {
  var firstRow = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), HEADERS.ADMIN.length)).getValues()[0];
  if (String(firstRow[2]) === 'Password_Login') {
    return;
  }
  var now = new Date().toISOString();
  var migrated = [HEADERS.ADMIN];
  if (sheet.getLastRow() > 1) {
    var oldRows = sheet.getRange(2, 1, sheet.getLastRow() - 1, Math.min(sheet.getLastColumn(), 5)).getValues();
    for (var i = 0; i < oldRows.length; i++) {
      var uname = String(oldRows[i][1] || '').trim().toLowerCase();
      if (!uname) continue;
      migrated.push([
        Number(oldRows[i][0]) || (i + 1),
        uname,
        uname === 'tamantri' ? hashAdminPassword('kolam3yes') : '',
        String(oldRows[i][2] || ''),
        String(oldRows[i][3] || 'Guru BK'),
        'Aktif',
        now,
        String(oldRows[i][4] || now)
      ]);
    }
  }
  sheet.clearContents();
  sheet.getRange(1, 1, migrated.length, HEADERS.ADMIN.length).setValues(migrated);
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
      [
        1,
        'tamantri',
        hashAdminPassword('kolam3yes'),
        'Bapak Fajar (Ketua Tim TPPK)',
        'Ketua TPPK',
        'Aktif',
        now,
        now
      ]
    ]);
  }

  var eduSheet = ss.getSheetByName(SHEET_NAMES.EDUKASI);
  if (eduSheet && eduSheet.getLastRow() <= 1) {
    var defaultEduRows = [
      [1, 'Perundungan Verbal', 'Menyakiti hati melalui kata-kata, ejekan, julukan buruk, atau ancaman.', 'Mengejek fisik/nama orang tua, membentak, menertawakan kekurangan teman.', 'Katakan tegas "Aku tidak suka diejek!", menjauh, lalu lapor guru/DIPSI.'],
      [2, 'Perundungan Sosial', 'Sengaja mengucilkan, menjauhi, atau menyebarkan gosip agar seseorang tidak punya teman.', 'Melarang teman lain bermain bersama, menyebar fitnah, mengabaikan dengan sengaja.', 'Dekati teman yang baik, ceritakan ke Wali Kelas atau Tim TPPK.'],
      [3, 'Perundungan Fisik', 'Menyakiti tubuh atau merusak/mengambil barang milik teman secara paksa.', 'Memukul, mendorong, menjegal, mencubit, menyembunyikan tas atau memalak.', 'Segera cari tempat aman dekat guru/UKS dan laporkan ke Bapak Fajar (TPPK).'],
      [4, 'Perundungan Digital (Cyberbullying)', 'Ejekan, ancaman, atau penyebaran foto memalukan lewat HP, WhatsApp, atau game online.', 'Komentar jahat di grup WA, mengedit foto teman, mengeluarkan paksa dari grup.', 'Jangan balas, simpan tangkapan layar (screenshot), lalu tunjukkan ke orang tua & TPPK.'],
      [5, 'Indikasi Pelecehan Seksual', 'Sentuhan tidak aman pada area pribadi tubuh atau paksaan melihat/mengirim konten tidak pantas.', 'Menyentuh area tertutup pakaian dalam, memaksa membuka baju, memaksa rahasia buruk.', 'Teriak "TIDAK!", segera lari ke tempat ramai, dan lapor segera ke Orang Tua & TPPK (082334660789).']
    ];
    eduSheet.getRange(2, 1, defaultEduRows.length, HEADERS.EDUKASI.length).setValues(defaultEduRows);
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
    adminSheet.getRange('E2:E200').setDataValidation(roleRule);

    var accessRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(ACCESS_STATUSES, true)
      .setAllowInvalid(false)
      .build();
    adminSheet.getRange('F2:F200').setDataValidation(accessRule);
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
 * METODE GET — MEMBACA DATA DARI GOOGLE SPREADSHEET (TANPA PASSWORD)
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
        message: 'Koneksi API Google Apps Script DIPSI Tamantri aktif (6 tab & login admin 2 arah).'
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
 * METODE POST (Content-Type: text/plain) — SIMPAN DATA & LOGIN ADMIN 2 ARAH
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

    /**
     * Verifikasi login admin dari aplikasi langsung terhadap tab Daftar_Admin di Spreadsheet.
     * Password yang baru diketik manual di Spreadsheet otomatis diamankan (hash SHA-256).
     */
    if (action === 'verifyAdminLogin') {
      var reqUser = String(body.username || '').trim().toLowerCase();
      var reqPass = String(body.password || '');
      if (!reqUser || !reqPass) {
        return jsonResponse({ ok: false, authenticated: false, error: 'Username dan password wajib diisi.' });
      }
      var authResult = verifyAdminCredentialsInSheet(ss, reqUser, reqPass, now);
      return jsonResponse(authResult);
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

    if (action === 'createAdmin' || action === 'updateAdmin') {
      if (!body.user || !body.user.username) {
        return jsonResponse({ ok: false, error: 'Data akun admin tidak lengkap.' });
      }
      var adminPayload = {
        id: body.user.id || Date.now(),
        username: String(body.user.username).trim().toLowerCase(),
        password: body.password ? String(body.password) : (body.user.password ? String(body.user.password) : undefined),
        fullName: String(body.user.fullName || ''),
        role: String(body.user.role || 'Guru BK'),
        status: String(body.user.status || 'Aktif'),
        updatedAt: now,
        createdAt: body.user.createdAt || now
      };
      upsertAdminRow(ss, adminPayload);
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
        mergeAdminsIntoSheet(ss, adminsList, now);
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
        admins: readAdminsList(ss),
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

/**
 * Membaca daftar admin (tanpa mengembalikan kolom Password_Login demi keamanan)
 */
function readAdminsList(ss) {
  var sheet = ss.getSheetByName(SHEET_NAMES.ADMIN);
  var list = [];
  if (sheet && sheet.getLastRow() > 1) {
    var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, HEADERS.ADMIN.length).getValues();
    for (var i = 0; i < rows.length; i++) {
      var uname = String(rows[i][1] || '').trim().toLowerCase();
      if (!uname) continue;
      list.push({
        id: Number(rows[i][0]) || (i + 1),
        username: uname,
        fullName: String(rows[i][3] || uname),
        role: ADMIN_ROLES.indexOf(String(rows[i][4])) !== -1 ? String(rows[i][4]) : 'Guru BK',
        status: String(rows[i][5]) === 'Nonaktif' ? 'Nonaktif' : 'Aktif',
        updatedAt: String(rows[i][6] || rows[i][7] || ''),
        createdAt: String(rows[i][7] || '')
      });
    }
  }
  return list;
}

function findAdminRowByUsername(ss, username) {
  var sheet = ss.getSheetByName(SHEET_NAMES.ADMIN);
  if (!sheet || sheet.getLastRow() <= 1) return null;
  var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, HEADERS.ADMIN.length).getValues();
  var target = String(username || '').trim().toLowerCase();
  for (var i = 0; i < rows.length; i++) {
    if (String(rows[i][1] || '').trim().toLowerCase() === target) {
      return {
        rowIndex: i + 2,
        id: Number(rows[i][0]) || (i + 1),
        username: target,
        passwordCell: String(rows[i][2] || ''),
        fullName: String(rows[i][3] || target),
        role: ADMIN_ROLES.indexOf(String(rows[i][4])) !== -1 ? String(rows[i][4]) : 'Guru BK',
        status: String(rows[i][5]) === 'Nonaktif' ? 'Nonaktif' : 'Aktif',
        updatedAt: String(rows[i][6] || ''),
        createdAt: String(rows[i][7] || '')
      };
    }
  }
  return null;
}

function verifyAdminCredentialsInSheet(ss, username, password, now) {
  var found = findAdminRowByUsername(ss, username);
  if (!found) {
    return { ok: true, found: false, authenticated: false, error: 'Username admin tidak ditemukan di Spreadsheet.' };
  }
  if (found.status === 'Nonaktif') {
    return { ok: true, found: true, authenticated: false, error: 'Akun admin ini sedang berstatus Nonaktif di Google Spreadsheet.' };
  }
  var check = verifyStoredAdminPassword(password, found.passwordCell);
  if (!check.matched) {
    return { ok: true, found: true, authenticated: false, error: 'Password admin salah.' };
  }
  // Jika password diketik manual (plain text) di Spreadsheet, amankan otomatis menjadi hash SHA-256
  if (check.needsUpgrade) {
    var sheet = ss.getSheetByName(SHEET_NAMES.ADMIN);
    sheet.getRange(found.rowIndex, 3).setValue(hashAdminPassword(password));
    sheet.getRange(found.rowIndex, 7).setValue(now);
  }
  return {
    ok: true,
    found: true,
    authenticated: true,
    user: {
      id: found.id,
      username: found.username,
      fullName: found.fullName,
      role: found.role,
      status: found.status,
      updatedAt: found.updatedAt || now,
      createdAt: found.createdAt || now
    }
  };
}

function upsertAdminRow(ss, user) {
  var sheet = ss.getSheetByName(SHEET_NAMES.ADMIN);
  var now = user.updatedAt || new Date().toISOString();
  var uname = String(user.username || '').trim().toLowerCase();
  if (!uname) return;

  var existing = findAdminRowByUsername(ss, uname);
  var passwordCell = existing ? existing.passwordCell : '';
  if (user.password && String(user.password).trim()) {
    var rawPass = String(user.password).trim();
    passwordCell = rawPass.indexOf('sha256$') === 0 ? rawPass : hashAdminPassword(rawPass);
  }

  var safeStatus = uname === 'tamantri'
    ? 'Aktif'
    : (String(user.status || (existing ? existing.status : 'Aktif')) === 'Nonaktif' ? 'Nonaktif' : 'Aktif');

  var vals = [
    Number(user.id) || (existing ? existing.id : Date.now()),
    uname,
    passwordCell,
    String(user.fullName || (existing ? existing.fullName : uname)),
    ADMIN_ROLES.indexOf(String(user.role)) !== -1 ? String(user.role) : (existing ? existing.role : 'Guru BK'),
    safeStatus,
    now,
    String(user.createdAt || (existing ? existing.createdAt : now))
  ];

  if (existing) {
    sheet.getRange(existing.rowIndex, 1, 1, HEADERS.ADMIN.length).setValues([vals]);
    return;
  }
  sheet.appendRow(vals);
}

function deleteAdminRow(ss, id, username) {
  var sheet = ss.getSheetByName(SHEET_NAMES.ADMIN);
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return;
  var rows = sheet.getRange(2, 1, lastRow - 1, 2).getValues();
  for (var i = rows.length - 1; i >= 0; i--) {
    var uname = String(rows[i][1]).trim().toLowerCase();
    if (uname === 'tamantri') continue;
    if ((id && Number(rows[i][0]) === id) || (username && uname === username.toLowerCase())) {
      sheet.deleteRow(i + 2);
    }
  }
}

/**
 * Sinkronisasi 2 arah daftar admin tanpa menghapus password yang tersimpan di Spreadsheet
 */
function mergeAdminsIntoSheet(ss, admins, now) {
  for (var i = 0; i < admins.length; i++) {
    var u = admins[i];
    if (!u || !u.username) continue;
    upsertAdminRow(ss, {
      id: u.id,
      username: u.username,
      fullName: u.fullName,
      role: u.role,
      status: u.status || 'Aktif',
      updatedAt: u.updatedAt || now,
      createdAt: u.createdAt || now
    });
  }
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
