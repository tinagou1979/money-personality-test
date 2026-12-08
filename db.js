const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const dataDir = path.join(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'store.json');

function emptyStore() {
  return { codes: {}, events: [] };
}

let store;
try {
  store = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  if (!store || typeof store !== 'object') store = emptyStore();
} catch (e) {
  store = emptyStore();
}
if (!store.codes || typeof store.codes !== 'object') store.codes = {};
if (!Array.isArray(store.events)) store.events = [];

function persist() {
  const tmp = dbPath + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(store), 'utf8');
  fs.renameSync(tmp, dbPath);
}

const keyPath = path.join(dataDir, 'admin-key.txt');
if (!fs.existsSync(keyPath)) {
  fs.writeFileSync(keyPath, crypto.randomBytes(16).toString('hex'), 'utf8');
}
const adminKey = fs.readFileSync(keyPath, 'utf8').trim();

const demoCodes = [
  'MONEY001', 'MONEY002', 'MONEY003', 'MONEY004', 'MONEY005',
  'MONEY006', 'MONEY007', 'MONEY008', 'MONEY009', 'MONEY010'
];
for (const code of demoCodes) {
  if (!Object.prototype.hasOwnProperty.call(store.codes, code)) {
    store.codes[code] = {
      remaining: 3,
      label: '演示密码',
      created_at: new Date().toISOString()
    };
  }
}
persist();

function getCode(code) {
  return Object.prototype.hasOwnProperty.call(store.codes, code)
    ? store.codes[code]
    : null;
}

function consumeCode(code) {
  const row = getCode(code);
  if (!row) return { ok: false, reason: 'invalid' };
  if (row.remaining <= 0) return { ok: false, reason: 'exhausted' };
  row.remaining -= 1;
  persist();
  return { ok: true, remaining: row.remaining };
}

function logEvent(code, action) {
  store.events.push({ code, action, created_at: new Date().toISOString() });
  if (store.events.length > 20000) store.events = store.events.slice(-20000);
  persist();
}

function generateCodes(count, prefix, label) {
  const codes = [];
  for (let i = 0; i < count; i += 1) {
    const code = prefix + crypto.randomBytes(4).toString('hex').toUpperCase();
    store.codes[code] = {
      remaining: 3,
      label,
      created_at: new Date().toISOString()
    };
    codes.push(code);
  }
  persist();
  return codes;
}

function stats() {
  const total = Object.keys(store.codes).length;
  const unused = Object.values(store.codes).filter((c) => c.remaining > 0).length;
  const consumed = store.events.filter((e) => e.action === 'consume').length;
  return { total, unused, consumed };
}

function listCodes() {
  return Object.keys(store.codes)
    .map((code) => ({
      code,
      remaining: store.codes[code].remaining,
      label: store.codes[code].label || '',
      created_at: store.codes[code].created_at || ''
    }))
    .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
}

function resetCode(code, remaining) {
  const normalized = String(code || '').trim().toUpperCase();
  const row = getCode(normalized);
  if (!row) return { ok: false, reason: 'invalid' };
  const value = Math.min(Math.max(parseInt(remaining || 3, 10), 0), 999);
  row.remaining = value;
  persist();
  return { ok: true, remaining: value };
}

const db = { getCode, consumeCode, logEvent, generateCodes, stats, listCodes, resetCode };

module.exports = { db, adminKey, dataDir };
