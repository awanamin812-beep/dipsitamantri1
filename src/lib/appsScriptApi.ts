import {
  AdminUser,
  AppSettings,
  AppsScriptPingResult,
  AppsScriptSyncSummary,
  CounselingReport,
  FollowUpStatus,
} from '../types';
import {
  buildAppsScriptGetUrl,
  parseAppsScriptJsonResponse,
  validateAppsScriptUrl,
} from '../utils/appsScriptConfig';

/**
 * Online API client for Google Apps Script Web App.
 * - Uses HTTP GET to read data from Google Spreadsheet.
 * - Uses HTTP POST with Content-Type: text/plain;charset=utf-8 to avoid CORS preflight.
 * - Zero localStorage usage.
 */

export async function appsScriptGet<T extends Record<string, unknown>>(
  webAppUrl: string,
  action: string,
  params?: Record<string, string>
): Promise<T> {
  const valid = validateAppsScriptUrl(webAppUrl);
  if (!valid.ok) {
    throw new Error((valid as { ok: false; error: string }).error);
  }

  const targetUrl = buildAppsScriptGetUrl(valid.normalizedUrl, action, params);
  const res = await fetch(targetUrl, {
    method: 'GET',
    redirect: 'follow',
  });

  if (!res.ok) {
    throw new Error(`Google Apps Script mengembalikan status HTTP ${res.status}.`);
  }

  const text = await res.text();
  const parsed = parseAppsScriptJsonResponse<T>(text);
  if (!parsed.ok) {
    throw new Error((parsed as { ok: false; error: string }).error);
  }
  return parsed.data;
}

export async function appsScriptPost<T extends Record<string, unknown>>(
  webAppUrl: string,
  payload: Record<string, unknown>
): Promise<T> {
  const valid = validateAppsScriptUrl(webAppUrl);
  if (!valid.ok) {
    throw new Error((valid as { ok: false; error: string }).error);
  }

  const res = await fetch(valid.normalizedUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(payload),
    redirect: 'follow',
  });

  if (!res.ok) {
    throw new Error(`Google Apps Script mengembalikan status HTTP ${res.status}.`);
  }

  const text = await res.text();
  const parsed = parseAppsScriptJsonResponse<T>(text);
  if (!parsed.ok) {
    throw new Error((parsed as { ok: false; error: string }).error);
  }
  return parsed.data;
}

export async function pingAppsScriptDatabase(
  webAppUrl: string
): Promise<AppsScriptPingResult> {
  const data = await appsScriptGet<{
    ok: boolean;
    spreadsheetName?: string;
    spreadsheetUrl?: string;
    sheets?: string[];
    timestamp?: string;
    message?: string;
  }>(webAppUrl, 'ping');

  return {
    ok: Boolean(data.ok),
    spreadsheetName: data.spreadsheetName || 'Google Spreadsheet DIPSI Tamantri',
    spreadsheetUrl: data.spreadsheetUrl || '',
    sheets: Array.isArray(data.sheets) ? data.sheets : [],
    timestamp: data.timestamp || new Date().toISOString(),
    message: data.message,
  };
}

export async function initAppsScriptDatabase(
  webAppUrl: string
): Promise<{ spreadsheetName: string; spreadsheetUrl: string; createdTabs: string[]; lastSyncAt: string }> {
  const data = await appsScriptPost<{
    spreadsheetName?: string;
    spreadsheetUrl?: string;
    createdTabs?: string[];
    lastSyncAt?: string;
  }>(webAppUrl, { action: 'initDatabase' });

  return {
    spreadsheetName: data.spreadsheetName || 'Google Spreadsheet DIPSI Tamantri',
    spreadsheetUrl: data.spreadsheetUrl || '',
    createdTabs: Array.isArray(data.createdTabs) ? data.createdTabs : [],
    lastSyncAt: data.lastSyncAt || new Date().toISOString(),
  };
}

export async function fetchAllFromAppsScript(webAppUrl: string): Promise<{
  spreadsheetName: string;
  spreadsheetUrl: string;
  reports: CounselingReport[];
  settings: Partial<AppSettings>;
  admins: AdminUser[];
  timestamp: string;
}> {
  const data = await appsScriptGet<{
    spreadsheetName?: string;
    spreadsheetUrl?: string;
    reports?: CounselingReport[];
    settings?: Partial<AppSettings>;
    admins?: AdminUser[];
    timestamp?: string;
  }>(webAppUrl, 'getAll');

  return {
    spreadsheetName: data.spreadsheetName || '',
    spreadsheetUrl: data.spreadsheetUrl || '',
    reports: Array.isArray(data.reports) ? data.reports : [],
    settings: data.settings || {},
    admins: Array.isArray(data.admins) ? data.admins : [],
    timestamp: data.timestamp || new Date().toISOString(),
  };
}

export async function fetchSettingsFromAppsScript(
  webAppUrl: string
): Promise<Partial<AppSettings>> {
  const data = await appsScriptGet<{ settings?: Partial<AppSettings> }>(
    webAppUrl,
    'getSettings'
  );
  return data.settings || {};
}

export async function saveReportToAppsScript(
  webAppUrl: string,
  report: CounselingReport
): Promise<void> {
  await appsScriptPost(webAppUrl, {
    action: 'createReport',
    report,
  });
}

export async function saveMessageTurnToAppsScript(
  webAppUrl: string,
  report: CounselingReport
): Promise<void> {
  await appsScriptPost(webAppUrl, {
    action: 'appendMessage',
    report,
  });
}

export async function updateReportProgressInAppsScript(
  webAppUrl: string,
  id: number,
  sessionCode: string,
  followUpStatus: FollowUpStatus,
  tppkNote: string
): Promise<void> {
  await appsScriptPost(webAppUrl, {
    action: 'updateReport',
    id,
    sessionCode,
    followUpStatus,
    tppkNote,
  });
}

export async function saveSettingsToAppsScript(
  webAppUrl: string,
  settings: AppSettings
): Promise<void> {
  await appsScriptPost(webAppUrl, {
    action: 'updateSettings',
    settings: {
      schoolName: settings.schoolName,
      tppkChairName: settings.tppkChairName,
      tppkPhone: settings.tppkPhone,
      dipsyImageUrl: settings.dipsyImageUrl,
      meadowImageUrl: settings.meadowImageUrl,
    },
  });
}

export async function fetchAdminsFromAppsScript(webAppUrl: string): Promise<AdminUser[]> {
  const data = await appsScriptGet<{ admins?: AdminUser[] }>(webAppUrl, 'getAdmins');
  return Array.isArray(data.admins) ? data.admins : [];
}

export async function saveAdminUserToAppsScript(
  webAppUrl: string,
  user: AdminUser,
  password?: string
): Promise<AdminUser[]> {
  const data = await appsScriptPost<{ admins?: AdminUser[] }>(webAppUrl, {
    action: 'createAdmin',
    user,
    password: password || undefined,
  });
  return Array.isArray(data.admins) ? data.admins : [];
}

export async function updateAdminUserInAppsScript(
  webAppUrl: string,
  user: AdminUser,
  password?: string
): Promise<AdminUser[]> {
  const data = await appsScriptPost<{ admins?: AdminUser[] }>(webAppUrl, {
    action: 'updateAdmin',
    user,
    password: password || undefined,
  });
  return Array.isArray(data.admins) ? data.admins : [];
}

export async function deleteAdminUserInAppsScript(
  webAppUrl: string,
  id: number,
  username: string
): Promise<void> {
  await appsScriptPost(webAppUrl, {
    action: 'deleteAdmin',
    id,
    username,
  });
}

export async function syncAllToAppsScript(
  webAppUrl: string,
  payload: {
    reports: CounselingReport[];
    settings: AppSettings;
    admins: AdminUser[];
  }
): Promise<AppsScriptSyncSummary> {
  const data = await appsScriptPost<{
    spreadsheetName?: string;
    spreadsheetUrl?: string;
    syncedReportsCount?: number;
    syncedMessagesCount?: number;
    lastSyncAt?: string;
  }>(webAppUrl, {
    action: 'syncAll',
    reports: payload.reports,
    settings: {
      schoolName: payload.settings.schoolName,
      tppkChairName: payload.settings.tppkChairName,
      tppkPhone: payload.settings.tppkPhone,
      dipsyImageUrl: payload.settings.dipsyImageUrl,
      meadowImageUrl: payload.settings.meadowImageUrl,
    },
    admins: payload.admins,
  });

  return {
    spreadsheetName: data.spreadsheetName || 'Database DIPSI Tamantri',
    spreadsheetUrl: data.spreadsheetUrl || '',
    syncedReportsCount:
      typeof data.syncedReportsCount === 'number'
        ? data.syncedReportsCount
        : payload.reports.length,
    syncedMessagesCount:
      typeof data.syncedMessagesCount === 'number'
        ? data.syncedMessagesCount
        : payload.reports.reduce((s, r) => s + r.messages.length, 0),
    lastSyncAt: data.lastSyncAt || new Date().toISOString(),
  };
}
