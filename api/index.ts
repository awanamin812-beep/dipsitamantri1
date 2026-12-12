import crypto from 'node:crypto';
import express, { NextFunction, Request, Response } from 'express';
import { analyzeAndRespondTurn, generateOpeningPrompt } from '../server/ai';
import {
  ADMIN_ROLES,
  AdminAccessStatus,
  AdminRole,
  AdminUser,
  AppSettings,
  AppsScriptConfig,
  BullyingCategory,
  ChatMessage,
  CounselingReport,
  DEFAULT_DIPSY_IMAGE,
  DEFAULT_MEADOW_IMAGE,
  FOLLOW_UP_STATUSES,
  FollowUpStatus,
  MOOD_OPTIONS,
  MoodType,
} from '../src/types';
import {
  buildAppsScriptGetUrl,
  parseAppsScriptJsonResponse,
  validateAppsScriptUrl,
} from '../src/utils/appsScriptConfig';
import { computeAdminStats, validateProfileInput } from '../src/utils/counselingLogic';

const app = express();
app.use(express.json({ limit: '10mb' }));

const PRIMARY_ADMIN_USERNAME = (process.env.ADMIN_USERNAME || 'tamantri').trim().toLowerCase();
const PRIMARY_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'kolam3yes';
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET ||
  crypto
    .createHash('sha256')
    .update(`dipsi-tamantri:${PRIMARY_ADMIN_USERNAME}:${PRIMARY_ADMIN_PASSWORD}`)
    .digest('hex');

const PRIORITY_ORDER: BullyingCategory[] = [
  'Indikasi Pelecehan Seksual',
  'Perundungan Fisik',
  'Perundungan Digital (Cyberbullying)',
  'Perundungan Sosial',
  'Perundungan Verbal',
  'Aman/Menyenangkan',
];

function getDefaultAppsScriptUrl(): string {
  const envUrl = (process.env.APPS_SCRIPT_WEB_APP_URL || '').trim();
  if (!envUrl || envUrl === 'MY_APPS_SCRIPT_WEB_APP_URL') return '';
  return envUrl;
}

let runtimeAppsScriptConfig: AppsScriptConfig = {
  webAppUrl: getDefaultAppsScriptUrl(),
  spreadsheetUrl: '',
  spreadsheetTitle: '',
  autoSync: true,
  lastSyncAt: '',
};

let runtimeSettings: AppSettings = {
  dipsyImageUrl: DEFAULT_DIPSY_IMAGE,
  meadowImageUrl: DEFAULT_MEADOW_IMAGE,
  tppkChairName: 'Bapak Fajar',
  tppkPhone: '082334660789',
  schoolName: 'SDN Kotalama 3',
  appsScriptUrl: runtimeAppsScriptConfig.webAppUrl,
  appsScriptAutoSync: runtimeAppsScriptConfig.autoSync,
};

interface RuntimeAdminRecord {
  id: number;
  username: string;
  passwordHash: string;
  fullName: string;
  role: AdminRole;
  status: AdminAccessStatus;
  isPrimary: boolean;
  updatedAt: string;
  createdAt: string;
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, key] = parts;
  const keyBuf = Buffer.from(key, 'hex');
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

function safeEqualStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

const runtimeAdmins: RuntimeAdminRecord[] = [
  {
    id: 1,
    username: PRIMARY_ADMIN_USERNAME,
    passwordHash: hashPassword(PRIMARY_ADMIN_PASSWORD),
    fullName: 'Bapak Fajar (Ketua Tim TPPK)',
    role: 'Ketua TPPK',
    status: 'Aktif',
    isPrimary: true,
    updatedAt: '2026-01-01T00:00:00.000Z',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
];

const runtimeReports: CounselingReport[] = [];

function toPublicAdmin(record: RuntimeAdminRecord): AdminUser {
  return {
    id: record.id,
    username: record.username,
    fullName: record.fullName,
    role: record.role,
    status: record.status,
    updatedAt: record.updatedAt,
    createdAt: record.createdAt,
  };
}

function signSessionToken(user: AdminUser): string {
  const payload = {
    id: user.id,
    username: user.username,
    fullName: user.fullName,
    role: user.role,
    createdAt: user.createdAt,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySessionToken(token: string): AdminUser | null {
  if (!token || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  if (!safeEqualStrings(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as AdminUser & {
      exp?: number;
    };
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    return {
      id: Number(parsed.id) || 1,
      username: String(parsed.username || PRIMARY_ADMIN_USERNAME),
      fullName: String(parsed.fullName || 'Bapak Fajar (Ketua Tim TPPK)'),
      role: (ADMIN_ROLES.includes(parsed.role) ? parsed.role : 'Ketua TPPK') as AdminRole,
      createdAt: String(parsed.createdAt || new Date().toISOString()),
    };
  } catch {
    return null;
  }
}

function extractToken(req: Request): string {
  const auth = req.headers.authorization;
  if (auth && auth.startsWith('Bearer ')) {
    return auth.slice(7).trim();
  }
  return '';
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = extractToken(req);
  const admin = verifySessionToken(token);
  if (!admin) {
    res.status(401).json({ error: 'Sesi admin tidak valid atau telah berakhir.' });
    return;
  }
  (req as Request & { adminUser: AdminUser }).adminUser = admin;
  next();
}

function sanitizeImageUrl(url: unknown, fallback: string): string {
  if (typeof url !== 'string') return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('data:image/')
  ) {
    return trimmed;
  }
  return fallback;
}

function sanitizeIncomingReport(raw: unknown, fallbackId: number): CounselingReport | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<CounselingReport>;
  const validMoods = MOOD_OPTIONS.map((m) => m.value);
  const mood: MoodType = validMoods.includes(r.mood as MoodType) ? (r.mood as MoodType) : 'Sedih';
  const grade = Number(r.grade);
  const age = Number(r.age);
  const now = new Date().toISOString();

  const messages: ChatMessage[] = Array.isArray(r.messages)
    ? r.messages.slice(-40).map((m, idx) => ({
        id: m?.id ?? idx + 1,
        sender: m?.sender === 'user' ? 'user' : 'dipsy',
        content: String(m?.content ?? '').slice(0, 4000),
        detectedCategory: m?.detectedCategory,
        createdAt: String(m?.createdAt ?? now),
      }))
    : [];

  return {
    id: Number(r.id) || fallbackId,
    sessionCode: String(r.sessionCode || `DSP-${fallbackId}`),
    identityMode: r.identityMode === 'Lengkap' ? 'Lengkap' : 'Anonim',
    reporterName: String(r.reporterName || 'Sahabat DIPSI').slice(0, 80),
    role: r.role === 'Orang Tua' ? 'Orang Tua' : 'Siswa',
    grade: Number.isInteger(grade) && grade >= 1 && grade <= 6 ? grade : 4,
    age: Number.isInteger(age) && age >= 6 && age <= 14 ? age : 10,
    mood,
    detectedCategory: PRIORITY_ORDER.includes(r.detectedCategory as BullyingCategory)
      ? (r.detectedCategory as BullyingCategory)
      : 'Aman/Menyenangkan',
    psychologicalSummary: String(r.psychologicalSummary || ''),
    followUpStatus: FOLLOW_UP_STATUSES.includes(r.followUpStatus as FollowUpStatus)
      ? (r.followUpStatus as FollowUpStatus)
      : 'Diproses',
    tppkNote: String(r.tppkNote || ''),
    needsUrgentTppk: Boolean(r.needsUrgentTppk),
    createdAt: String(r.createdAt || now),
    updatedAt: String(r.updatedAt || now),
    messages,
  };
}

function getEffectiveSettings(): AppSettings {
  return {
    ...runtimeSettings,
    appsScriptUrl: runtimeAppsScriptConfig.webAppUrl,
    appsScriptAutoSync: runtimeAppsScriptConfig.autoSync,
  };
}

async function fetchAppsScriptReportsIfConfigured(): Promise<CounselingReport[] | null> {
  if (!runtimeAppsScriptConfig.webAppUrl) return null;
  try {
    const url = buildAppsScriptGetUrl(runtimeAppsScriptConfig.webAppUrl, 'getAll');
    const res = await fetch(url, { method: 'GET', redirect: 'follow' });
    const parsed = parseAppsScriptJsonResponse<{ reports?: CounselingReport[] }>(await res.text());
    if (parsed.ok && Array.isArray(parsed.data.reports)) {
      return parsed.data.reports;
    }
  } catch {
    // Gracefully fall back to in-memory reports
  }
  return null;
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, runtime: 'vercel-serverless' });
});

app.get('/api/settings', (_req, res) => {
  res.json({ settings: getEffectiveSettings() });
});

app.post('/api/curhat/start', async (req, res) => {
  try {
    const validation = validateProfileInput(req.body);
    if (!validation.valid || !validation.sanitized) {
      res.status(400).json({ error: validation.errors.join(' ') });
      return;
    }

    const opening = await generateOpeningPrompt(validation.sanitized);
    const now = new Date().toISOString();
    const id = Date.now();
    const sessionCode = `DSP-${Math.floor(1000 + Math.random() * 9000)}-${String(id).slice(-3)}`;

    const report: CounselingReport = {
      id,
      sessionCode,
      identityMode: validation.sanitized.identityMode,
      reporterName: validation.sanitized.reporterName,
      role: validation.sanitized.role,
      grade: validation.sanitized.grade,
      age: validation.sanitized.age,
      mood: validation.sanitized.mood,
      detectedCategory: 'Aman/Menyenangkan',
      psychologicalSummary: 'Sesi curhat dimulai, menunggu cerita pelapor.',
      followUpStatus: 'Diproses',
      tppkNote: '',
      needsUrgentTppk: false,
      createdAt: now,
      updatedAt: now,
      messages: [
        {
          id: `${id}-open`,
          sender: 'dipsy',
          content: opening,
          createdAt: now,
        },
      ],
    };

    runtimeReports.unshift(report);
    if (runtimeReports.length > 100) runtimeReports.pop();

    res.status(201).json({ report });
  } catch (err) {
    console.error('Vercel /api/curhat/start error:', err);
    res.status(500).json({ error: 'Gagal memulai sesi Curhat Aman. Silakan coba lagi.' });
  }
});

app.post('/api/curhat/message', async (req, res) => {
  try {
    const reportId = Number(req.body?.reportId);
    const message = String(req.body?.message ?? '').trim();

    if (!Number.isFinite(reportId) || reportId <= 0) {
      res.status(400).json({ error: 'ID sesi curhat tidak valid.' });
      return;
    }
    if (!message || message.length < 2) {
      res.status(400).json({ error: 'Pesan curhat tidak boleh kosong.' });
      return;
    }

    const existing =
      sanitizeIncomingReport(req.body?.report, reportId) ||
      runtimeReports.find((r) => r.id === reportId) ||
      null;

    if (!existing) {
      res.status(404).json({ error: 'Sesi curhat tidak ditemukan. Silakan mulai sesi baru.' });
      return;
    }

    const profile = {
      identityMode: existing.identityMode,
      reporterName: existing.reporterName,
      role: existing.role,
      grade: existing.grade,
      age: existing.age,
      mood: existing.mood,
    };

    const analysis = await analyzeAndRespondTurn(profile, existing.messages, message);
    const now = new Date().toISOString();
    const turnTs = Date.now();

    const prevIdx = PRIORITY_ORDER.indexOf(existing.detectedCategory);
    const newIdx = PRIORITY_ORDER.indexOf(analysis.category);
    const finalCategory =
      prevIdx !== -1 && prevIdx < newIdx && existing.detectedCategory !== 'Aman/Menyenangkan'
        ? existing.detectedCategory
        : analysis.category;

    const updated: CounselingReport = {
      ...existing,
      detectedCategory: finalCategory,
      psychologicalSummary: analysis.psychologicalSummary,
      needsUrgentTppk: existing.needsUrgentTppk || analysis.needsUrgentTppk,
      updatedAt: now,
      messages: [
        ...existing.messages,
        {
          id: `${turnTs}-u`,
          sender: 'user',
          content: message,
          detectedCategory: analysis.category,
          createdAt: now,
        },
        {
          id: `${turnTs}-d`,
          sender: 'dipsy',
          content: analysis.reply,
          detectedCategory: analysis.category,
          createdAt: now,
        },
      ],
    };

    const idx = runtimeReports.findIndex(
      (r) => r.id === updated.id || r.sessionCode === updated.sessionCode
    );
    if (idx >= 0) runtimeReports[idx] = updated;
    else runtimeReports.unshift(updated);

    res.json({
      report: updated,
      latestAnalysis: analysis,
    });
  } catch (err) {
    console.error('Vercel /api/curhat/message error:', err);
    res.status(500).json({ error: 'Gagal memproses pesan curhat. Silakan coba lagi.' });
  }
});

app.post('/api/admin/login', async (req, res) => {
  const username = String(req.body?.username ?? '').trim().toLowerCase();
  const password = String(req.body?.password ?? '');
  if (!username || !password) {
    res.status(400).json({ error: 'Username dan password admin wajib diisi.' });
    return;
  }

  // Two-way authentication against Google Spreadsheet Daftar_Admin when Web App URL is configured
  if (runtimeAppsScriptConfig.webAppUrl) {
    const validUrl = validateAppsScriptUrl(runtimeAppsScriptConfig.webAppUrl);
    if (validUrl.ok) {
      try {
        const sheetRes = await fetch(validUrl.normalizedUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'verifyAdminLogin',
            username,
            password,
          }),
          redirect: 'follow',
        });
        const parsed = parseAppsScriptJsonResponse<{
          found?: boolean;
          authenticated?: boolean;
          error?: string;
          user?: AdminUser;
        }>(await sheetRes.text());

        if (parsed.ok) {
          if (parsed.data.authenticated && parsed.data.user?.username) {
            const role = ADMIN_ROLES.includes(parsed.data.user.role)
              ? parsed.data.user.role
              : 'Guru BK';
            const user: AdminUser = {
              id: Number(parsed.data.user.id) || Date.now(),
              username: parsed.data.user.username.trim().toLowerCase(),
              fullName: parsed.data.user.fullName || parsed.data.user.username,
              role,
              status: parsed.data.user.status === 'Nonaktif' ? 'Nonaktif' : 'Aktif',
              updatedAt: parsed.data.user.updatedAt || new Date().toISOString(),
              createdAt: parsed.data.user.createdAt || new Date().toISOString(),
            };
            res.json({ token: signSessionToken(user), user });
            return;
          }
          if (parsed.data.found && parsed.data.authenticated === false) {
            res.status(401).json({
              error:
                parsed.data.error ||
                'Username/password tidak sesuai atau akun dinonaktifkan di Google Spreadsheet.',
            });
            return;
          }
        }
      } catch {
        // Fall back smoothly if external Apps Script is unreachable
      }
    }
  }

  if (
    safeEqualStrings(username, PRIMARY_ADMIN_USERNAME) &&
    safeEqualStrings(password, PRIMARY_ADMIN_PASSWORD)
  ) {
    const primary = runtimeAdmins[0];
    const user = toPublicAdmin(primary);
    res.json({ token: signSessionToken(user), user });
    return;
  }

  const found = runtimeAdmins.find((a) => a.username.toLowerCase() === username);
  if (!found || found.status === 'Nonaktif' || !verifyPassword(password, found.passwordHash)) {
    res.status(401).json({ error: 'Username atau password admin salah.' });
    return;
  }

  const user = toPublicAdmin(found);
  res.json({ token: signSessionToken(user), user });
});

app.post('/api/admin/logout', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/admin/me', requireAdmin, (req, res) => {
  const adminUser = (req as Request & { adminUser: AdminUser }).adminUser;
  res.json({ user: adminUser });
});

app.get('/api/admin/events', requireAdmin, (_req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.write(`event: connected\ndata: ${JSON.stringify({ ok: true })}\n\n`);
  res.end();
});

app.get('/api/admin/reports', requireAdmin, async (_req, res) => {
  const sheetReports = await fetchAppsScriptReportsIfConfigured();
  const reports = sheetReports && sheetReports.length > 0 ? sheetReports : runtimeReports;
  res.json({ reports, stats: computeAdminStats(reports) });
});

app.patch('/api/admin/reports/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const followUpStatus = String(req.body?.followUpStatus ?? '') as FollowUpStatus;
  const tppkNote = String(req.body?.tppkNote ?? '');

  if (!FOLLOW_UP_STATUSES.includes(followUpStatus)) {
    res.status(400).json({ error: 'Status tindak lanjut tidak valid.' });
    return;
  }

  const idx = runtimeReports.findIndex((r) => r.id === id);
  if (idx >= 0) {
    const updated: CounselingReport = {
      ...runtimeReports[idx],
      followUpStatus,
      tppkNote,
      updatedAt: new Date().toISOString(),
    };
    runtimeReports[idx] = updated;
    res.json({ report: updated, stats: computeAdminStats(runtimeReports) });
    return;
  }

  // On stateless serverless, report may originate from Google Spreadsheet
  res.json({
    ok: true,
    updatedFields: { id, followUpStatus, tppkNote, updatedAt: new Date().toISOString() },
  });
});

app.get('/api/admin/users', requireAdmin, (_req, res) => {
  res.json({ users: runtimeAdmins.map(toPublicAdmin) });
});

app.post('/api/admin/users', requireAdmin, (req, res) => {
  const username = String(req.body?.username ?? '').trim().toLowerCase();
  const password = String(req.body?.password ?? '');
  const fullName = String(req.body?.fullName ?? '').trim();
  const role = String(req.body?.role ?? '') as AdminRole;
  const status: AdminAccessStatus = req.body?.status === 'Nonaktif' ? 'Nonaktif' : 'Aktif';

  if (!ADMIN_ROLES.includes(role)) {
    res.status(400).json({ error: 'Pilihan peran admin tidak valid.' });
    return;
  }
  if (username.length < 3) {
    res.status(400).json({ error: 'Username minimal 3 karakter.' });
    return;
  }
  if (password.length < 5) {
    res.status(400).json({ error: 'Password minimal 5 karakter.' });
    return;
  }
  if (fullName.length < 2) {
    res.status(400).json({ error: 'Nama lengkap wajib diisi.' });
    return;
  }
  if (runtimeAdmins.some((a) => a.username.toLowerCase() === username)) {
    res.status(400).json({ error: 'Username sudah terdaftar.' });
    return;
  }

  const now = new Date().toISOString();
  const created: RuntimeAdminRecord = {
    id: Date.now(),
    username,
    passwordHash: hashPassword(password),
    fullName,
    role,
    status,
    isPrimary: false,
    updatedAt: now,
    createdAt: now,
  };
  runtimeAdmins.push(created);
  res.status(201).json({ user: toPublicAdmin(created) });
});

app.patch('/api/admin/users/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const fullName = req.body?.fullName !== undefined ? String(req.body.fullName).trim() : undefined;
  const role = req.body?.role !== undefined ? (String(req.body.role) as AdminRole) : undefined;
  const status: AdminAccessStatus | undefined =
    req.body?.status !== undefined
      ? req.body.status === 'Nonaktif'
        ? 'Nonaktif'
        : 'Aktif'
      : undefined;
  const password = req.body?.password !== undefined ? String(req.body.password) : undefined;

  if (role !== undefined && !ADMIN_ROLES.includes(role)) {
    res.status(400).json({ error: 'Pilihan peran admin tidak valid.' });
    return;
  }
  if (fullName !== undefined && fullName.length < 2) {
    res.status(400).json({ error: 'Nama lengkap minimal 2 karakter.' });
    return;
  }
  if (password && password.length < 5) {
    res.status(400).json({ error: 'Password baru minimal 5 karakter.' });
    return;
  }

  const idx = runtimeAdmins.findIndex((a) => a.id === id);
  const now = new Date().toISOString();
  if (idx >= 0) {
    const current = runtimeAdmins[idx];
    runtimeAdmins[idx] = {
      ...current,
      fullName: fullName ?? current.fullName,
      role: role ?? current.role,
      status: current.isPrimary ? 'Aktif' : status ?? current.status,
      passwordHash: password ? hashPassword(password) : current.passwordHash,
      updatedAt: now,
    };
    res.json({ user: toPublicAdmin(runtimeAdmins[idx]) });
    return;
  }

  // Stateless serverless: user may originate directly from Google Spreadsheet
  res.json({
    ok: true,
    user: {
      id,
      username: String(req.body?.username || ''),
      fullName: fullName || '',
      role: role || 'Guru BK',
      status: status || 'Aktif',
      updatedAt: now,
      createdAt: now,
    },
  });
});

app.delete('/api/admin/users/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const idx = runtimeAdmins.findIndex((a) => a.id === id);
  if (idx < 0) {
    // Allow deletion of sheet-only admin on stateless serverless
    res.json({ ok: true });
    return;
  }
  if (runtimeAdmins[idx].isPrimary) {
    res.status(400).json({ error: 'Akun utama Tim TPPK tidak dapat dihapus.' });
    return;
  }
  runtimeAdmins.splice(idx, 1);
  res.json({ ok: true });
});

app.put('/api/admin/settings', requireAdmin, (req, res) => {
  runtimeSettings = {
    ...runtimeSettings,
    dipsyImageUrl:
      req.body?.dipsyImageUrl !== undefined
        ? sanitizeImageUrl(req.body.dipsyImageUrl, DEFAULT_DIPSY_IMAGE)
        : runtimeSettings.dipsyImageUrl,
    meadowImageUrl:
      req.body?.meadowImageUrl !== undefined
        ? sanitizeImageUrl(req.body.meadowImageUrl, DEFAULT_MEADOW_IMAGE)
        : runtimeSettings.meadowImageUrl,
    tppkChairName:
      typeof req.body?.tppkChairName === 'string' && req.body.tppkChairName.trim()
        ? req.body.tppkChairName.trim()
        : runtimeSettings.tppkChairName,
    tppkPhone:
      typeof req.body?.tppkPhone === 'string' && req.body.tppkPhone.trim()
        ? req.body.tppkPhone.trim()
        : runtimeSettings.tppkPhone,
    schoolName:
      typeof req.body?.schoolName === 'string' && req.body.schoolName.trim()
        ? req.body.schoolName.trim()
        : runtimeSettings.schoolName,
  };
  res.json({ settings: getEffectiveSettings() });
});

app.get('/api/admin/apps-script/config', requireAdmin, (_req, res) => {
  res.json({ config: runtimeAppsScriptConfig });
});

app.put('/api/admin/apps-script/config', requireAdmin, (req, res) => {
  const rawUrl = String(req.body?.webAppUrl ?? '').trim();
  if (rawUrl) {
    const check = validateAppsScriptUrl(rawUrl);
    if (!check.ok) {
      res.status(400).json({ error: (check as { ok: false; error: string }).error });
      return;
    }
  }

  const rawSheetUrl = String(req.body?.spreadsheetUrl ?? '').trim();
  if (rawSheetUrl && !/^https:\/\/docs\.google\.com\/spreadsheets\//i.test(rawSheetUrl)) {
    res.status(400).json({
      error: 'Link Google Spreadsheet opsional harus berawalan https://docs.google.com/spreadsheets/.',
    });
    return;
  }

  runtimeAppsScriptConfig = {
    webAppUrl: rawUrl,
    spreadsheetUrl: rawSheetUrl || runtimeAppsScriptConfig.spreadsheetUrl,
    spreadsheetTitle:
      typeof req.body?.spreadsheetTitle === 'string'
        ? req.body.spreadsheetTitle.slice(0, 120)
        : runtimeAppsScriptConfig.spreadsheetTitle,
    autoSync:
      typeof req.body?.autoSync === 'boolean'
        ? req.body.autoSync
        : runtimeAppsScriptConfig.autoSync,
    lastSyncAt:
      typeof req.body?.lastSyncAt === 'string'
        ? req.body.lastSyncAt.slice(0, 64)
        : runtimeAppsScriptConfig.lastSyncAt,
  };

  res.json({ config: runtimeAppsScriptConfig, settings: getEffectiveSettings() });
});

app.post('/api/admin/apps-script/unlink', requireAdmin, (_req, res) => {
  runtimeAppsScriptConfig = {
    webAppUrl: '',
    spreadsheetUrl: '',
    spreadsheetTitle: '',
    autoSync: true,
    lastSyncAt: '',
  };
  res.json({ config: runtimeAppsScriptConfig, settings: getEffectiveSettings() });
});

export default app;
