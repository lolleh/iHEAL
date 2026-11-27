import { cookies } from 'next/headers';
import { randomBytes } from 'node:crypto';
import { getDb } from './db';

export const SESSION_COOKIE = 'iheal_session';

export type SessionUser = {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'user';
};

export function createSession(userId: number, role: string, hours = 8): string {
  const token = randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + hours * 60 * 60 * 1000);
  const db = getDb();
  db.prepare('INSERT INTO sessions (token, user_id, role, expires_at) VALUES (?, ?, ?, ?)').run(
    token,
    userId,
    role,
    expires.toISOString(),
  );
  return token;
}

export function destroySession(token: string) {
  const db = getDb();
  db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
}

export async function getSession(): Promise<SessionUser | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const db = getDb();
  const row = db
    .prepare(
      `SELECT u.id, u.name, u.email, u.role, s.expires_at
       FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token = ?`,
    )
    .get(token) as
    | { id: number; name: string; email: string; role: string; expires_at: string }
    | undefined;
  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
    return null;
  }
  return { id: row.id, name: row.name, email: row.email, role: row.role as SessionUser['role'] };
}

export function isAdminRole(role: string | undefined | null) {
  return role === 'admin' || role === 'editor';
}

export function audit(actor: string, action: string, entity: string | null, detail: string) {
  const db = getDb();
  db.prepare(
    'INSERT INTO audit_logs (actor, action, entity, detail) VALUES (?, ?, ?, ?)',
  ).run(actor, action, entity, detail);
}
