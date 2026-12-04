'use client';

import { DISTRICTS } from '@/lib/accounts';
import { getProviders } from '@/lib/data';
import type { ReferralRow } from '@/lib/types';
import {
  RAINBO_CENTERS,
  type RainboActivity,
  type RainboFieldReferral,
  type RainboReferralForm,
  type RainboRole,
  type RainboUser,
  type ReferredClient,
} from './types';

const USERS_KEY = 'iheal_rainbo_users';
const FORMS_KEY = 'iheal_rainbo_forms';
const FIELD_REFERRALS_KEY = 'iheal_rainbo_field_referrals';
const ACTIVITY_KEY = 'iheal_rainbo_activity';
const SESSION_KEY = 'iheal_rainbo_session';

function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export async function hashValue(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function nowIso() { return new Date().toISOString(); }
export function uid(prefix: string) { return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`; }

export function getRainboUsers(): RainboUser[] { return read<RainboUser[]>(USERS_KEY, []); }
export function saveRainboUsers(users: RainboUser[]) { write(USERS_KEY, users); }
export function getRainboForms(): RainboReferralForm[] { return read<RainboReferralForm[]>(FORMS_KEY, []); }
export function saveRainboForms(forms: RainboReferralForm[]) { write(FORMS_KEY, forms); }
export function getRainboFieldReferrals(): RainboFieldReferral[] { return read<RainboFieldReferral[]>(FIELD_REFERRALS_KEY, []); }
export function saveRainboFieldReferrals(rows: RainboFieldReferral[]) { write(FIELD_REFERRALS_KEY, rows); }
export function getRainboActivity(): RainboActivity[] { return read<RainboActivity[]>(ACTIVITY_KEY, []); }
export function saveRainboActivity(rows: RainboActivity[]) { write(ACTIVITY_KEY, rows.slice(0, 500)); }

export function getSession(): { userId: string } | null { return read<{ userId: string } | null>(SESSION_KEY, null); }
export function setSession(userId: string) { write(SESSION_KEY, { userId }); }
export function clearSession() { if (typeof window !== 'undefined') window.localStorage.removeItem(SESSION_KEY); }

export async function ensureDefaultRainboAdmin() {
  const users = getRainboUsers();
  if (users.some((u) => u.role === 'admin')) return;
  const passwordHash = await hashValue('Rainbo@2026');
  const admin: RainboUser = {
    id: uid('rbu'),
    fullName: 'Rainbo Administrator',
    username: 'rainbo-admin',
    passwordHash,
    role: 'admin',
    district: 'Western Area Urban',
    center: 'All Centres',
    active: true,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
  saveRainboUsers([admin, ...users]);
}

export function currentRainboUser(): RainboUser | null {
  const session = getSession();
  if (!session) return null;
  return getRainboUsers().find((u) => u.id === session.userId) ?? null;
}

export function logActivity(actor: RainboUser, action: string, entityType: string, entityId: string, details?: string) {
  const activity: RainboActivity = {
    id: uid('act'),
    actorId: actor.id,
    actorName: actor.fullName,
    actorRole: actor.role,
    action,
    entityType,
    entityId,
    district: actor.district,
    center: actor.center,
    createdAt: nowIso(),
    details,
  };
  saveRainboActivity([activity, ...getRainboActivity()]);
}

export function getRainboCenters() { return RAINBO_CENTERS; }
export function getRainboDistricts() { return [...new Set(RAINBO_CENTERS.map((c) => c.district))].sort(); }

export function getAppReferrals(): ReferralRow[] {
  const seeded: ReferralRow[] = [
    { id: 1, reference: 'REF-001', user_name: 'Fatmata K.', service: 'Counselling', provider_id: 6, provider_name: 'Safe House Counselling Centre', status: 'pending', preferred_contact: 'Phone call', contact_value: '+232 76 111 231', notes: null, consent: 1, date: '2026-11-26', created_at: '2026-11-26T09:30:00Z', updated_at: '2026-11-26T09:30:00Z' },
    { id: 2, reference: 'REF-002', user_name: 'Aminata S.', service: 'Legal Aid', provider_id: 4, provider_name: 'Rights & Legal Aid Office', status: 'in_progress', preferred_contact: 'Phone call', contact_value: '+232 76 111 232', notes: null, consent: 1, date: '2026-11-25', created_at: '2026-11-25T11:15:00Z', updated_at: '2026-11-25T11:15:00Z' },
    { id: 3, reference: 'REF-003', user_name: 'Mariam T.', service: 'Healthcare', provider_id: 1, provider_name: 'Freetown Women’s Health Centre', status: 'completed', preferred_contact: 'Phone call', contact_value: '+232 76 111 233', notes: null, consent: 1, date: '2026-11-24', created_at: '2026-11-24T08:20:00Z', updated_at: '2026-11-24T08:20:00Z' },
    { id: 4, reference: 'REF-004', user_name: 'Zainab B.', service: 'GBV Response', provider_id: 17, provider_name: 'Rainbo Initiative — Freetown Rainbo Centre', status: 'pending', preferred_contact: 'Phone call', contact_value: '+232 76 111 234', notes: 'Needs urgent support', consent: 1, date: '2026-11-23', created_at: '2026-11-23T14:00:00Z', updated_at: '2026-11-23T14:00:00Z' },
    { id: 5, reference: 'REF-005', user_name: 'Hawa M.', service: 'Counselling', provider_id: 20, provider_name: 'Rainbo Initiative — Kenema Rainbo Centre', status: 'pending', preferred_contact: 'Phone call', contact_value: '+232 76 111 235', notes: null, consent: 1, date: '2026-11-22', created_at: '2026-11-22T10:45:00Z', updated_at: '2026-11-22T10:45:00Z' },
  ];
  let local: ReferralRow[] = [];
  try { const raw = localStorage.getItem('iheal_referrals'); local = raw ? JSON.parse(raw) : []; if (!Array.isArray(local)) local = []; } catch { local = []; }
  const map = new Map<string, ReferralRow>();
  for (const r of [...seeded, ...local]) map.set(String(r.reference || r.id), r);
  return [...map.values()].sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

export function getVisibleReferrals(user: RainboUser): ReferralRow[] {
  const all = getAppReferrals();
  if (user.role === 'admin') return all.filter((r) => String(r.provider_name || '').toLowerCase().includes('rainbo'));
  return all.filter((r) => {
    const center = providerToCenter(r.provider_name);
    if (!center) return false;
    if (user.role === 'center') return center.district === user.district;
    return center.name === user.center;
  });
}

export function getVisibleFieldReferrals(user: RainboUser): RainboFieldReferral[] {
  const all = getRainboFieldReferrals();
  if (user.role === 'admin') return all;
  if (user.role === 'center') return all.filter((r) => r.district === user.district);
  return all.filter((r) => r.staffId === user.id);
}

export function providerToCenter(providerName: string | null | undefined) {
  const n = String(providerName || '').toLowerCase();
  return RAINBO_CENTERS.find((c) => n.includes(c.name.toLowerCase().replace(' rainbo centre', '').split(' (')[0]) || (n.includes('pcmh') && c.id === 'freetown-pcmh') || (n.includes('koidu') && c.id === 'kono'));
}

function appReferralToClient(r: ReferralRow): ReferredClient | null {
  const center = providerToCenter(r.provider_name);
  if (!center) return null;
  return {
    id: String(r.reference),
    source: 'app',
    reference: String(r.reference),
    clientName: r.user_name,
    district: center.district,
    center: center.name,
    service: r.service,
    contact: r.contact_value || 'Not provided',
    notes: r.notes || '',
    status: r.status,
    createdAt: r.date || r.created_at,
    submittedBy: 'iHEAL app',
  };
}

function fieldReferralToClient(r: RainboFieldReferral): ReferredClient {
  return {
    id: r.reference,
    source: 'field',
    reference: r.reference,
    clientName: r.clientName,
    district: r.district,
    center: r.nearestCenter,
    service: r.service,
    contact: r.clientContact,
    notes: [r.community && `Community: ${r.community}`, r.notes].filter(Boolean).join(' · '),
    status: r.status,
    createdAt: r.createdAt,
    submittedBy: r.staffName,
  };
}

export function getReferredClients(user: RainboUser): ReferredClient[] {
  const app = getVisibleReferrals(user).map(appReferralToClient).filter((r): r is ReferredClient => r !== null);
  const field = getVisibleFieldReferrals(user).map(fieldReferralToClient);
  return [...app, ...field].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
}

export function getReferredClient(user: RainboUser, reference: string): ReferredClient | null {
  return getReferredClients(user).find((r) => r.reference === reference || r.id === reference) ?? null;
}
