require('dotenv').config();
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const db = require('./db');

const app = express();
const PORT = Number(process.env.PORT || 3000);
const SESSION_SECRET = process.env.SESSION_SECRET || 'dev-msn-session-secret-change-me';
const ROOT_DIR = path.resolve(__dirname, '..');
const ALLOWED_ORIGINS = new Set([
  `http://localhost:${PORT}`,
  `http://127.0.0.1:${PORT}`,
  process.env.APP_ORIGIN
].filter(Boolean));

app.use(cors({
  origin(origin, cb) {
    if (!origin || ALLOWED_ORIGINS.has(origin)) return cb(null, true);
    return cb(new Error('Origin not allowed by CORS'));
  },
  credentials: true
}));

app.use(express.json({ limit: '512kb' }));

app.use(session({
  name: 'msn.sid',
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 1000 * 60 * 60 * 24 * 7
  }
}));

function requireAuth(req, res, next) {
  if (!req.session || !req.session.userId) {
    return res.status(401).json({ ok: false, error: 'Authentication required' });
  }
  return next();
}

function getSafeUserById(userId) {
  return db.prepare(`
    SELECT id, member_code, full_name, email, phone, province_code, role, created_at
    FROM users
    WHERE id = ?
  `).get(userId);
}

function generateMemberCode() {
  const row = db.prepare('SELECT MAX(id) AS maxId FROM users').get();
  const nextNum = 169 + (row?.maxId || 0);
  return `MSN-${String(nextNum).padStart(6, '0')}`;
}

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

// POST /api/auth/register
app.post('/api/auth/register', (req, res) => {
  try {
    const fullName = String(req.body.fullName || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const phone = String(req.body.phone || '').trim();
    const provinceCode = String(req.body.provinceCode || '12').trim();
    const password = String(req.body.password || '');

    if (!fullName || fullName.length < 2) {
      return res.status(400).json({ ok: false, error: 'សូមបញ្ចូលឈ្មោះពេញយ៉ាងហោចណាស់ ២ តួអក្សរ' });
    }
    if (!email || !email.includes('@')) {
      return res.status(400).json({ ok: false, error: 'សូមបញ្ចូលអ៊ីមែលត្រឹមត្រូវ' });
    }
    if (password.length < 8) {
      return res.status(400).json({ ok: false, error: 'ពាក្យសម្ងាត់ត្រូវមានយ៉ាងហោចណាស់ ៨ តួអក្សរ' });
    }

    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) {
      return res.status(409).json({ ok: false, error: 'អ៊ីមែលនេះមានគណនីរួចហើយ' });
    }

    const passwordHash = bcrypt.hashSync(password, 10);
    const memberCode = generateMemberCode();

    const insertUser = db.prepare(`
      INSERT INTO users (member_code, full_name, email, phone, province_code, role, password_hash)
      VALUES (?, ?, ?, ?, ?, 'member', ?)
    `);
    const info = insertUser.run(memberCode, fullName, email, phone, provinceCode, passwordHash);

    const defaultState = JSON.stringify({
      academyForm: null,
      calcAmount: 120000,
      calcEduPercent: '0.05',
      preferredLang: 'km',
      theme: 'light'
    });
    db.prepare('INSERT OR IGNORE INTO user_states (user_id, state_json) VALUES (?, ?)').run(info.lastInsertRowid, defaultState);

    req.session.userId = info.lastInsertRowid;
    const user = getSafeUserById(info.lastInsertRowid);

    return res.status(201).json({ ok: true, user, state: JSON.parse(defaultState) });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ ok: false, error: 'មិនអាចចុះឈ្មោះគណនីបានទេ' });
  }
});

// POST /api/auth/login
app.post('/api/auth/login', (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!email || !password) {
      return res.status(400).json({ ok: false, error: 'សូមបញ្ចូលអ៊ីមែល និងពាក្យសម្ងាត់' });
    }

    const record = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!record || !bcrypt.compareSync(password, record.password_hash)) {
      return res.status(401).json({ ok: false, error: 'អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវ' });
    }

    req.session.userId = record.id;
    const user = getSafeUserById(record.id);
    const stateRow = db.prepare('SELECT state_json FROM user_states WHERE user_id = ?').get(record.id);

    let state = {};
    try {
      state = stateRow ? JSON.parse(stateRow.state_json) : {};
    } catch {
      state = {};
    }

    return res.json({ ok: true, user, state });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ ok: false, error: 'មានបញ្ហាក្នុងការចូលប្រព័ន្ធ' });
  }
});

// POST /api/auth/logout
app.post('/api/auth/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ ok: false, error: 'មិនអាចចាកចេញបានទេ' });
    }
    res.clearCookie('msn.sid');
    return res.json({ ok: true });
  });
});

// GET /api/auth/me
app.get('/api/auth/me', (req, res) => {
  if (!req.session || !req.session.userId) {
    return res.json({ ok: true, authenticated: false, user: null, state: null });
  }
  const user = getSafeUserById(req.session.userId);
  if (!user) {
    return res.json({ ok: true, authenticated: false, user: null, state: null });
  }
  const stateRow = db.prepare('SELECT state_json FROM user_states WHERE user_id = ?').get(user.id);
  let state = {};
  try {
    state = stateRow ? JSON.parse(stateRow.state_json) : {};
  } catch {
    state = {};
  }
  return res.json({ ok: true, authenticated: true, user, state });
});

// POST /api/auth/forgot-password
app.post('/api/auth/forgot-password', (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    if (!email) {
      return res.status(400).json({ ok: false, error: 'សូមបញ្ចូលអ៊ីមែល' });
    }

    const user = db.prepare('SELECT id, email FROM users WHERE email = ?').get(email);
    if (!user) {
      return res.json({
        ok: true,
        message: 'ប្រសិនបើអ៊ីមែលនេះមានក្នុងប្រព័ន្ធ លេខកូដកំណត់ពាក្យសម្ងាត់ថ្មីត្រូវបានបង្កើត។'
      });
    }

    const rawToken = crypto.randomBytes(24).toString('hex');
    const tokenHash = hashToken(rawToken);
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

    db.prepare(`
      INSERT INTO password_resets (user_id, token_hash, expires_at)
      VALUES (?, ?, ?)
    `).run(user.id, tokenHash, expiresAt);

    // In production, send rawToken via email instead of returning it in JSON.
    const responsePayload = {
      ok: true,
      message: 'លេខកូដកំណត់ពាក្យសម្ងាត់ថ្មីមានសុពលភាព ១៥ នាទី។'
    };
    if (process.env.NODE_ENV !== 'production') {
      responsePayload.devResetToken = rawToken;
    }

    return res.json(responsePayload);
  } catch (err) {
    console.error('Forgot password error:', err);
    return res.status(500).json({ ok: false, error: 'មិនអាចបង្កើតលេខកូដកំណត់ឡើងវិញបានទេ' });
  }
});

// POST /api/auth/reset-password
app.post('/api/auth/reset-password', (req, res) => {
  try {
    const token = String(req.body.token || '').trim();
    const newPassword = String(req.body.newPassword || '');

    if (!token || newPassword.length < 8) {
      return res.status(400).json({
        ok: false,
        error: 'សូមបញ្ចូល Token និងពាក្យសម្ងាត់ថ្មីយ៉ាងហោចណាស់ ៨ តួអក្សរ'
      });
    }

    const tokenHash = hashToken(token);
    const resetRow = db.prepare(`
      SELECT * FROM password_resets
      WHERE token_hash = ? AND used_at IS NULL
      ORDER BY id DESC LIMIT 1
    `).get(tokenHash);

    if (!resetRow || new Date(resetRow.expires_at).getTime() < Date.now()) {
      return res.status(400).json({ ok: false, error: 'Token មិនត្រឹមត្រូវ ឬផុតកំណត់ហើយ' });
    }

    const passwordHash = bcrypt.hashSync(newPassword, 10);
    const tx = db.transaction(() => {
      db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(passwordHash, resetRow.user_id);
      db.prepare('UPDATE password_resets SET used_at = CURRENT_TIMESTAMP WHERE id = ?').run(resetRow.id);
    });
    tx();

    return res.json({ ok: true, message: 'បានកំណត់ពាក្យសម្ងាត់ថ្មីដោយជោគជ័យ។ សូមចូលប្រព័ន្ធម្ដងទៀត។' });
  } catch (err) {
    console.error('Reset password error:', err);
    return res.status(500).json({ ok: false, error: 'មិនអាចកំណត់ពាក្យសម្ងាត់ថ្មីបានទេ' });
  }
});

// GET /api/user/state
app.get('/api/user/state', requireAuth, (req, res) => {
  const row = db.prepare('SELECT state_json, updated_at FROM user_states WHERE user_id = ?').get(req.session.userId);
  let state = {};
  try {
    state = row ? JSON.parse(row.state_json) : {};
  } catch {
    state = {};
  }
  return res.json({ ok: true, state, updatedAt: row?.updated_at || null });
});

// PUT /api/user/state
app.put('/api/user/state', requireAuth, (req, res) => {
  const incoming = req.body && typeof req.body.state === 'object' ? req.body.state : {};
  const serialized = JSON.stringify(incoming);
  db.prepare(`
    INSERT INTO user_states (user_id, state_json, updated_at)
    VALUES (?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(user_id) DO UPDATE SET
      state_json = excluded.state_json,
      updated_at = CURRENT_TIMESTAMP
  `).run(req.session.userId, serialized);
  return res.json({ ok: true });
});

// Serve static frontend files (index.html, css/, js/)
app.use(express.static(ROOT_DIR, {
  index: 'index.html',
  dotfiles: 'ignore'
}));

app.use((req, res) => {
  const indexPath = path.join(ROOT_DIR, 'index.html');
  if (fs.existsSync(indexPath)) {
    return res.sendFile(indexPath);
  }
  return res.status(404).send('Not found');
});

app.listen(PORT, () => {
  console.log(`MSN Super Apps server running at http://localhost:${PORT}`);
});
