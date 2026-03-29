import Database from 'better-sqlite3';
import path from 'path';
import crypto from 'crypto';

const DB_PATH = path.join(process.cwd(), 'data', 'formhook.db');

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!_db) {
    const fs = require('fs');
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    _db = new Database(DB_PATH);
    _db.pragma('journal_mode = WAL');
    _db.pragma('foreign_keys = ON');

    // Create tables
    _db.exec(`
      CREATE TABLE IF NOT EXISTS forms (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        redirect_url TEXT DEFAULT '',
        webhook_url TEXT DEFAULT '',
        allowed_origins TEXT DEFAULT '*',
        email_notification INTEGER DEFAULT 1,
        spam_protection INTEGER DEFAULT 1,
        submission_count INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS submissions (
        id TEXT PRIMARY KEY,
        form_id TEXT NOT NULL,
        data TEXT NOT NULL,
        ip TEXT DEFAULT '',
        user_agent TEXT DEFAULT '',
        referrer TEXT DEFAULT '',
        is_spam INTEGER DEFAULT 0,
        read INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (form_id) REFERENCES forms(id) ON DELETE CASCADE
      );

      CREATE INDEX IF NOT EXISTS idx_submissions_form ON submissions(form_id, created_at DESC);
    `);
  }
  return _db;
}

function genId(): string {
  return crypto.randomBytes(8).toString('hex');
}

// Forms
export function createForm(name: string, email: string): string {
  const id = genId();
  getDb().prepare('INSERT INTO forms (id, name, email) VALUES (?, ?, ?)').run(id, name, email);
  return id;
}

export function getForm(id: string): Record<string, unknown> | undefined {
  return getDb().prepare('SELECT * FROM forms WHERE id = ?').get(id) as Record<string, unknown> | undefined;
}

export function getFormsByEmail(email: string): Record<string, unknown>[] {
  return getDb().prepare('SELECT * FROM forms WHERE email = ? ORDER BY created_at DESC').all(email) as Record<string, unknown>[];
}

export function updateForm(id: string, updates: Record<string, unknown>): void {
  const allowed = ['name', 'redirect_url', 'webhook_url', 'allowed_origins', 'email_notification', 'spam_protection'];
  const fields = Object.keys(updates).filter(k => allowed.includes(k));
  if (fields.length === 0) return;
  const set = fields.map(f => `${f} = ?`).join(', ');
  getDb().prepare(`UPDATE forms SET ${set} WHERE id = ?`).run(...fields.map(f => updates[f]), id);
}

export function deleteForm(id: string): void {
  getDb().prepare('DELETE FROM forms WHERE id = ?').run(id);
}

// Submissions
export function createSubmission(formId: string, data: Record<string, unknown>, meta: { ip: string; userAgent: string; referrer: string }): string {
  const id = genId();
  getDb().prepare(
    'INSERT INTO submissions (id, form_id, data, ip, user_agent, referrer) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(id, formId, JSON.stringify(data), meta.ip, meta.userAgent, meta.referrer);

  // Increment submission count
  getDb().prepare('UPDATE forms SET submission_count = submission_count + 1 WHERE id = ?').run(formId);

  return id;
}

export function getSubmissions(formId: string, limit = 50, offset = 0): Record<string, unknown>[] {
  return getDb().prepare(
    'SELECT * FROM submissions WHERE form_id = ? ORDER BY created_at DESC LIMIT ? OFFSET ?'
  ).all(formId, limit, offset) as Record<string, unknown>[];
}

export function getSubmissionCount(formId: string): number {
  const row = getDb().prepare('SELECT COUNT(*) as count FROM submissions WHERE form_id = ?').get(formId) as { count: number };
  return row.count;
}

export function deleteSubmission(id: string): void {
  getDb().prepare('DELETE FROM submissions WHERE id = ?').run(id);
}
