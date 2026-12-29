import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { initDB, getDB } from './db.js';

const app = express();
const PORT = 3001;
const JWT_SECRET = loadJwtSecret();

// Uses JWT_SECRET if set. Otherwise makes a random secret on first run and
// keeps it in server/.jwt-secret, so logins survive a restart.
function loadJwtSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  const file = fileURLToPath(new URL('./.jwt-secret', import.meta.url));
  if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8').trim();
  const secret = crypto.randomBytes(48).toString('hex');
  fs.writeFileSync(file, secret, { mode: 0o600 });
  return secret;
}

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// ─── Auth Middleware ───────────────────────────────────────────────────────────
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// ─── Auth Routes ───────────────────────────────────────────────────────────────
app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ error: 'All fields required' });

  try {
    const db = getDB();
    const existing = await db.get('SELECT id FROM users WHERE email = ?', email);
    if (existing) return res.status(409).json({ error: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const result = await db.run(
      'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
      name, email, hashed
    );

    const token = jwt.sign({ id: result.lastID, name, email }, JWT_SECRET, { expiresIn: '30d' });
    res.json({ token, user: { id: result.lastID, name, email } });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: 'Email and password required' });

  try {
    const db = getDB();
    const user = await db.get('SELECT * FROM users WHERE email = ?', email);
    if (!user) return res.status(401).json({ error: 'Invalid email or password' });

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return res.status(401).json({ error: 'Invalid email or password' });

    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email },
      JWT_SECRET,
      { expiresIn: '30d' }
    );
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/me', authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

// ─── Assessment Routes ─────────────────────────────────────────────────────────
app.post('/api/assessments', authMiddleware, async (req, res) => {
  const { type, score, riskLevel, answers } = req.body;
  try {
    const db = getDB();
    const result = await db.run(
      'INSERT INTO assessments (user_id, type, score, risk_level, answers) VALUES (?, ?, ?, ?, ?)',
      req.user.id, type, score, riskLevel, JSON.stringify(answers)
    );
    const saved = await db.get('SELECT * FROM assessments WHERE id = ?', result.lastID);
    res.json(formatAssessment(saved));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/assessments', authMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const rows = await db.all('SELECT * FROM assessments WHERE user_id = ? ORDER BY created_at DESC', req.user.id);
    res.json(rows.map(formatAssessment));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── Reflection Routes ─────────────────────────────────────────────────────────
app.post('/api/reflections', authMiddleware, async (req, res) => {
  const { content, sentiment } = req.body;
  try {
    const db = getDB();
    const result = await db.run(
      'INSERT INTO reflections (user_id, content, sentiment) VALUES (?, ?, ?)',
      req.user.id, content, sentiment || 'neutral'
    );
    const saved = await db.get('SELECT * FROM reflections WHERE id = ?', result.lastID);
    res.json(formatReflection(saved));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/reflections', authMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const rows = await db.all('SELECT * FROM reflections WHERE user_id = ? ORDER BY created_at DESC', req.user.id);
    res.json(rows.map(formatReflection));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── Mood Check-In Routes ──────────────────────────────────────────────────────
app.post('/api/moods', authMiddleware, async (req, res) => {
  const { mood } = req.body;
  try {
    const db = getDB();
    const result = await db.run(
      'INSERT INTO mood_checkins (user_id, mood) VALUES (?, ?)',
      req.user.id, mood
    );
    const saved = await db.get('SELECT * FROM mood_checkins WHERE id = ?', result.lastID);
    res.json(formatMood(saved));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/moods', authMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const rows = await db.all('SELECT * FROM mood_checkins WHERE user_id = ? ORDER BY created_at DESC LIMIT 60', req.user.id);
    res.json(rows.map(formatMood));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── Badges / Streaks ──────────────────────────────────────────────────────────
app.get('/api/badges', authMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const rows = await db.all('SELECT * FROM badges WHERE user_id = ?', req.user.id);
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/badges/:badgeId', authMiddleware, async (req, res) => {
  try {
    const db = getDB();
    await db.run(
      'INSERT OR IGNORE INTO badges (user_id, badge_id, earned_at) VALUES (?, ?, CURRENT_TIMESTAMP)',
      req.user.id, req.params.badgeId
    );
    res.json({ success: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── Formatters ───────────────────────────────────────────────────────────────
function formatAssessment(row) {
  return {
    id: String(row.id),
    type: row.type,
    score: row.score,
    riskLevel: row.risk_level,
    answers: JSON.parse(row.answers || '[]'),
    timestamp: new Date(row.created_at),
  };
}

function formatReflection(row) {
  return {
    id: String(row.id),
    content: row.content,
    sentiment: row.sentiment,
    timestamp: new Date(row.created_at),
  };
}

function formatMood(row) {
  return {
    id: String(row.id),
    mood: row.mood,
    timestamp: new Date(row.created_at),
  };
}

// ─── Start Server ─────────────────────────────────────────────────────────────
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`\n✅ Mental Well-Being backend running at http://localhost:${PORT}`);
    console.log(`   Your data is saved in: server/wellbeing.db\n`);
  });
}).catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});