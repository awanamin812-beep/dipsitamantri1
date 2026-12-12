import assert from 'node:assert/strict';
import test from 'node:test';
import {
  APPS_SCRIPT_CODE_GS,
  APPS_SCRIPT_CUSTOM_MENU_ITEMS,
  APPS_SCRIPT_SETUP_STEPS,
  APPS_SCRIPT_SHEET_SCHEMA,
  buildAppsScriptGetUrl,
  parseAppsScriptJsonResponse,
  validateAppsScriptUrl,
} from './appsScriptConfig';

test('validateAppsScriptUrl accepts valid /exec Web App URLs (consumer and Workspace)', () => {
  const consumer = validateAppsScriptUrl(
    'https://script.google.com/macros/s/AKfycbz1234567890abcdef/exec'
  );
  assert.equal(consumer.ok, true);
  if (consumer.ok) {
    assert.equal(
      consumer.normalizedUrl,
      'https://script.google.com/macros/s/AKfycbz1234567890abcdef/exec'
    );
  }

  const workspace = validateAppsScriptUrl(
    'https://script.google.com/a/macros/sdnkotalama3.sch.id/s/AKfycbz1234567890abcdef/exec?foo=bar'
  );
  assert.equal(workspace.ok, true);
  if (workspace.ok) {
    assert.equal(
      workspace.normalizedUrl,
      'https://script.google.com/a/macros/sdnkotalama3.sch.id/s/AKfycbz1234567890abcdef/exec'
    );
  }
});

test('validateAppsScriptUrl rejects /dev URLs, Spreadsheet URLs, non-HTTPS, and arbitrary hosts', () => {
  const devUrl = validateAppsScriptUrl(
    'https://script.google.com/macros/s/AKfycbz1234567890abcdef/dev'
  );
  assert.equal(devUrl.ok, false);

  const sheetUrl = validateAppsScriptUrl(
    'https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit'
  );
  assert.equal(sheetUrl.ok, false);

  const httpUrl = validateAppsScriptUrl(
    'http://script.google.com/macros/s/AKfycbz1234567890abcdef/exec'
  );
  assert.equal(httpUrl.ok, false);

  const ssrfUrl = validateAppsScriptUrl('https://127.0.0.1/macros/s/AKfycbz1234567890/exec');
  assert.equal(ssrfUrl.ok, false);
});

test('buildAppsScriptGetUrl appends action and extra params cleanly', () => {
  const url = buildAppsScriptGetUrl(
    'https://script.google.com/macros/s/AKfycbz1234567890abcdef/exec',
    'getAll',
    { source: 'admin' }
  );
  assert.equal(
    url,
    'https://script.google.com/macros/s/AKfycbz1234567890abcdef/exec?action=getAll&source=admin'
  );
});

test('parseAppsScriptJsonResponse handles valid JSON, HTML auth pages, and error JSON', () => {
  const ok = parseAppsScriptJsonResponse('{"ok":true,"spreadsheetName":"DB DIPSI"}');
  assert.equal(ok.ok, true);

  const html = parseAppsScriptJsonResponse('<!DOCTYPE html><html><body>Sign in</body></html>');
  assert.equal(html.ok, false);

  const appErr = parseAppsScriptJsonResponse('{"ok":false,"error":"Sheet terkunci"}');
  assert.equal(appErr.ok, false);
});

test('APPS_SCRIPT_CODE_GS aligns custom Google Spreadsheet menu, two-way admin login, validations, moods, and 6 tabs with app', () => {
  assert.ok(APPS_SCRIPT_SETUP_STEPS.length >= 7);
  assert.equal(APPS_SCRIPT_SHEET_SCHEMA.length, 6);
  assert.ok(APPS_SCRIPT_CUSTOM_MENU_ITEMS.length >= 8);
  assert.ok(APPS_SCRIPT_CODE_GS.includes('function onOpen()'));
  assert.ok(APPS_SCRIPT_CODE_GS.includes("ui.createMenu('DIPSI Tamantri')"));
  assert.ok(APPS_SCRIPT_CODE_GS.includes('function openAddEditAdminDialog()'));
  assert.ok(APPS_SCRIPT_CODE_GS.includes('function doGet(e)'));
  assert.ok(APPS_SCRIPT_CODE_GS.includes('function doPost(e)'));
  assert.ok(APPS_SCRIPT_CODE_GS.includes('LockService.getScriptLock()'));
  assert.ok(APPS_SCRIPT_CODE_GS.includes('ContentService.MimeType.JSON'));
  assert.ok(APPS_SCRIPT_CODE_GS.includes('newDataValidation()'));
  assert.ok(APPS_SCRIPT_CODE_GS.includes("'Password_Login'"));
  assert.ok(APPS_SCRIPT_CODE_GS.includes("'Status_Akses'"));
  assert.ok(APPS_SCRIPT_CODE_GS.includes("action === 'verifyAdminLogin'"));
  assert.ok(APPS_SCRIPT_CODE_GS.includes("action === 'updateAdmin'"));
  assert.ok(APPS_SCRIPT_CODE_GS.includes('function hashAdminPassword('));
  assert.ok(APPS_SCRIPT_CODE_GS.includes("'tamantri'"));
  assert.ok(APPS_SCRIPT_CODE_GS.includes("'Sakit/Tidak Nyaman'"));
  assert.ok(APPS_SCRIPT_CODE_GS.includes('Edukasi_Perundungan'));
  for (const tab of APPS_SCRIPT_SHEET_SCHEMA) {
    assert.ok(tab.appMenu.length > 0, `Missing appMenu for ${tab.name}`);
    assert.ok(APPS_SCRIPT_CODE_GS.includes(tab.name), `Missing tab ${tab.name} in Code.gs`);
  }
});
