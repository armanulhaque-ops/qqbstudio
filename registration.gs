/**
 * QQB Studio registration — Google Apps Script.
 * 1. Open a new Google Sheet. 2. Extensions > Apps Script. 3. Paste this file and Save.
 * 4. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Deploy.
 * 5. Copy the Web app URL into REG_ENDPOINT in config.js.
 *
 * Developer dashboard (admin.html):
 * 6. In this editor, change the text inside setAdminKey() below to a long secret
 *    (at least 20 letters and numbers), choose setAdminKey in the toolbar and press Run once.
 * 7. Deploy > Manage deployments > Edit > Version: New version > Deploy.
 * 8. Open admin.html on your website and enter the Web app URL and the same secret.
 * Only someone who knows the secret can read the registrations. Never put the secret
 * in config.js or in any file on the website.
 */
const SHEET_NAME = 'Registrations';
const FIELDS = ['name', 'email', 'institution', 'country', 'role', 'module', 'lang', 'page'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.website) return out({ ok: false });               // bot trap
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) sh.appendRow(['Received', ...FIELDS]);
    // Text only, max 200 characters, and no spreadsheet formulas.
    const clean = v => String(v == null ? '' : v).slice(0, 200).replace(/^[=+\-@]/, "'$&");
    sh.appendRow([new Date(), ...FIELDS.map(f => clean(d[f]))]);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

// Read registrations for the developer dashboard. Needs the secret admin key.
function doGet(e) {
  const p = (e && e.parameter) || {};
  const key = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
  let res;
  if (!key || key.length < 12 || key.indexOf('CHANGE-THIS') === 0 || p.key !== key) {
    Utilities.sleep(1500);                                   // slows down guessing
    res = { ok: false, error: 'unauthorised' };
  } else {
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    const vals = sh && sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, FIELDS.length + 1).getValues() : [];
    const rows = vals.map(r => [r[0] instanceof Date ? r[0].toISOString() : String(r[0])].concat(r.slice(1).map(String)));
    res = { ok: true, fields: ['received'].concat(FIELDS), rows: rows, generated: new Date().toISOString() };
  }
  const txt = JSON.stringify(res);
  if (p.callback && /^[A-Za-z_$][\w$]{0,40}$/.test(p.callback)) {
    return ContentService.createTextOutput(p.callback + '(' + txt + ')').setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(txt).setMimeType(ContentService.MimeType.JSON);
}

// Run once from the editor after changing the text below to your own long secret.
function setAdminKey() {
  PropertiesService.getScriptProperties().setProperty('ADMIN_KEY', 'CHANGE-THIS-TO-YOUR-OWN-LONG-SECRET');
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
