const path = require('path');
const crypto = require('crypto');
const express = require('express');
const { db, adminKey } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '32kb' }));

app.post('/api/validate', (req, res) => {
  const code = String(req.body?.code || '').trim().toUpperCase();
  if (!code) return res.json({ ok: false, reason: 'empty' });
  const row = db.getCode(code);
  if (!row) return res.json({ ok: false, reason: 'invalid' });
  if (row.remaining <= 0) return res.json({ ok: false, reason: 'exhausted' });
  db.logEvent(code, 'validate');
  return res.json({ ok: true, remaining: row.remaining });
});

app.post('/api/consume', (req, res) => {
  const code = String(req.body?.code || '').trim().toUpperCase();
  if (!code) return res.json({ ok: false, reason: 'empty' });
  const result = db.consumeCode(code);
  if (result.ok) db.logEvent(code, 'consume');
  return res.json(result);
});

app.post('/api/admin/generate', (req, res) => {
  const key = String(req.body?.adminKey || '');
  if (key !== adminKey) return res.status(403).json({ ok: false, reason: 'forbidden' });
  const count = Math.min(Math.max(parseInt(req.body?.count || 10, 10), 1), 200);
  const prefix = String(req.body?.prefix || 'MP-').slice(0, 8);
  const label = String(req.body?.label || '批量生成').slice(0, 40);
  const codes = db.generateCodes(count, prefix, label);
  return res.json({ ok: true, codes });
});

app.get('/api/admin/stats', (req, res) => {
  const key = String(req.query?.adminKey || '');
  if (key !== adminKey) return res.status(403).json({ ok: false, reason: 'forbidden' });
  const stats = db.stats();
  return res.json({ ok: true, ...stats });
});

app.get('/api/admin/codes', (req, res) => {
  const key = String(req.query?.adminKey || '');
  if (key !== adminKey) return res.status(403).json({ ok: false, reason: 'forbidden' });
  return res.json({ ok: true, codes: db.listCodes() });
});

app.post('/api/admin/reset', (req, res) => {
  const key = String(req.body?.adminKey || '');
  if (key !== adminKey) return res.status(403).json({ ok: false, reason: 'forbidden' });
  const code = String(req.body?.code || '').trim().toUpperCase();
  const remaining = req.body?.remaining;
  const result = db.resetCode(code, remaining);
  if (result.ok) db.logEvent(code, 'reset');
  return res.json(result);
});

app.use(express.static(path.join(__dirname, 'public')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`金钱人格测试已启动：http://localhost:${PORT}`);
  console.log(`演示密码：MONEY001 ~ MONEY010（每个可测 3 次）`);
  console.log(`管理员密钥已写入 data/admin-key.txt，请勿泄露。`);
});
