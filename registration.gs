/**
 * QQB Studio — registrations and developer dashboard (Google Apps Script).
 *
 * Set up once:
 * 1. Open a new Google Sheet. Extensions > Apps Script. Paste this file and Save.
 * 2. Add the dashboard sign-in: paste the setupDashboardLogin() function you received
 *    privately (it holds the developers' e-mails and the dashboard password) at the end of
 *    this file, choose setupDashboardLogin in the toolbar and press Run once. Allow access.
 *    Then DELETE that function from the editor and Save again, so the password is not kept here.
 * 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Deploy.
 * 4. Copy the Web app URL into REG_ENDPOINT in config.js on the website.
 * After any later change to this file: Deploy > Manage deployments > Edit > Version: New version.
 *
 * The password is stored only as a SHA-256 hash in this script's private properties.
 * It is never in the website files or in this public file.
 */
const SHEET_NAME = 'Registrations';
const FIELDS = ['name', 'email', 'institution', 'country', 'role', 'module', 'lang', 'page'];
const SESSION_HOURS = 6;
const MAX_FAILS_PER_HOUR = 10;

function doPost(e) {
  let d = {};
  try { d = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { return out({ ok: false }); }
  if (d.action === 'login') return login(d);
  if (d.action === 'data') return dashboardData(d);
  if (d.action === 'logout') { if (d.token) CacheService.getScriptCache().remove('tok_' + d.token); return out({ ok: true }); }
  return register(d);
}

function doGet() {
  return out({ ok: true, service: 'QQB Studio registration' });
}

// --- Public registration form ---
function register(d) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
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

// --- Developer dashboard sign-in ---
function sha256(s) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(s), Utilities.Charset.UTF_8)
    .map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');
}

function login(d) {
  const props = PropertiesService.getScriptProperties();
  const cache = CacheService.getScriptCache();
  const fails = Number(cache.get('fails') || 0);
  if (fails >= MAX_FAILS_PER_HOUR) return out({ ok: false, error: 'locked' });
  const emails = JSON.parse(props.getProperty('ADMIN_EMAILS') || '[]');
  const hash = props.getProperty('ADMIN_PASSWORD_SHA256');
  const email = String(d.email || '').trim().toLowerCase();
  if (!hash || !emails.length) return out({ ok: false, error: 'not_set_up' });
  if (emails.indexOf(email) < 0 || sha256(d.password || '') !== hash) {
    cache.put('fails', String(fails + 1), 3600);
    Utilities.sleep(1500);                                   // slows down guessing
    return out({ ok: false, error: 'unauthorised' });
  }
  const token = Utilities.getUuid() + Utilities.getUuid();
  cache.put('tok_' + token, email, SESSION_HOURS * 3600);
  return out({ ok: true, token: token, email: email });
}

function dashboardData(d) {
  const email = d.token ? CacheService.getScriptCache().get('tok_' + d.token) : null;
  if (!email) return out({ ok: false, error: 'session_expired' });
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const vals = sh && sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, FIELDS.length + 1).getValues() : [];
  const rows = vals.map(r => [r[0] instanceof Date ? r[0].toISOString() : String(r[0])].concat(r.slice(1).map(String)));
  return out({ ok: true, email: email, fields: ['received'].concat(FIELDS), rows: rows, generated: new Date().toISOString() });
}

// Called by setupDashboardLogin(). Stores the e-mails and only a hash of the password.
function saveDashboardLogin_(emails, password) {
  if (!Array.isArray(emails) || !emails.length) throw new Error('Add at least one e-mail.');
  if (!password || String(password).length < 10) throw new Error('Use a password of at least 10 characters.');
  PropertiesService.getScriptProperties().setProperties({
    ADMIN_EMAILS: JSON.stringify(emails.map(x => String(x).trim().toLowerCase())),
    ADMIN_PASSWORD_SHA256: sha256(password)
  });
  PropertiesService.getScriptProperties().deleteProperty('ADMIN_KEY');
  Logger.log('Dashboard sign-in saved for: ' + emails.join(', '));
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
