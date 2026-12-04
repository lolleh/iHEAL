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

const DEFAULT_RAINBO_USERS: Array<Omit<RainboUser, 'passwordHash'> & { password: string }> = [
  {
    id: 'rbu-admin',
    fullName: 'Rainbo Administrator',
    username: 'rainbo-admin',
    password: 'password',
    role: 'admin',
    district: 'Western Area Urban',
    center: 'All Centres',
    active: true,
    createdAt: '2026-11-01T08:00:00.000Z',
    updatedAt: '2026-11-01T08:00:00.000Z',
  },
  {
    id: 'rbu-jsessay',
    fullName: 'John Sessay',
    username: 'jsessay',
    password: 'password',
    role: 'center',
    district: 'Kono',
    center: 'Kono Rainbo Centre',
    active: true,
    createdAt: '2026-11-01T08:10:00.000Z',
    updatedAt: '2026-11-01T08:10:00.000Z',
  },
  {
    id: 'rbu-vlolleh',
    fullName: 'Vamba Lolleh',
    username: 'vlolleh',
    password: 'password',
    role: 'field',
    district: 'Kenema',
    center: 'Kenema Rainbo Centre',
    active: true,
    createdAt: '2026-11-01T08:20:00.000Z',
    updatedAt: '2026-11-01T08:20:00.000Z',
  },
];

function seedRainboFieldReferrals() {
  if (getRainboFieldReferrals().length > 0) return;
  const rows: RainboFieldReferral[] = [
    {
      id: 'fr-seed-001', reference: 'FR-001', clientName: 'Aminata Conteh', clientContact: '+232 76 200 101', district: 'Kono', community: 'Koidu Town', nearestCenter: 'Kono Rainbo Centre', service: 'GBV Response',
      screening: { survivorType: 'Adult survivor', incidentType: 'Physical violence', riskLevel: 'High', needsImmediateMedical: 'Yes', needsPoliceReferral: 'Yes', consentToRefer: 'Yes', responseProvided: 'Safety planning and immediate referral to Kono Rainbo Centre.' },
      notes: 'Field screening completed. Client consented to referral.', status: 'pending', staffId: 'rbu-vlolleh', staffName: 'Vamba Lolleh', createdAt: '2026-11-20T09:30:00.000Z',
    },
    {
      id: 'fr-seed-002', reference: 'FR-002', clientName: 'Mariama Koroma', clientContact: '+232 77 300 202', district: 'Kenema', community: 'Nyandeyama', nearestCenter: 'Kenema Rainbo Centre', service: 'Counselling',
      screening: { survivorType: 'Adult survivor', incidentType: 'Emotional abuse', riskLevel: 'Medium', needsImmediateMedical: 'No', needsPoliceReferral: 'No', consentToRefer: 'Yes', responseProvided: 'Provided psychosocial first aid and referred for counselling.' },
      notes: 'Client requested confidential counselling support.', status: 'received', staffId: 'rbu-vlolleh', staffName: 'Vamba Lolleh', createdAt: '2026-11-21T11:15:00.000Z',
    },
    {
      id: 'fr-seed-003', reference: 'FR-003', clientName: 'Hawa Bangura', clientContact: '+232 78 400 303', district: 'Kono', community: 'Motema', nearestCenter: 'Kono Rainbo Centre', service: 'Healthcare',
      screening: { survivorType: 'Child survivor', incidentType: 'Sexual violence', riskLevel: 'High', needsImmediateMedical: 'Yes', needsPoliceReferral: 'Yes', consentToRefer: 'Yes', responseProvided: 'Urgent medical referral and child safeguarding escalation initiated.' },
      notes: 'Child safeguarding protocol observed.', status: 'pending', staffId: 'rbu-vlolleh', staffName: 'Vamba Lolleh', createdAt: '2026-11-22T14:00:00.000Z',
    },
  ];
  saveRainboFieldReferrals(rows);
}

function seedRainboForms() {
  if (getRainboForms().length > 0) return;
  const rows: RainboReferralForm[] = [
    { id: 'rf-seed-001', referralId: 'FR-002', referralReference: 'FR-002', formType: 'psychosocial', district: 'Kenema', center: 'Kenema Rainbo Centre', clientName: 'Mariama Koroma', service: 'Counselling', staffId: 'rbu-jsessay', staffName: 'John Sessay', staffRole: 'center', createdAt: '2026-11-22T10:00:00.000Z', updatedAt: '2026-11-22T10:00:00.000Z', data: { status: 'completed', notes: 'Initial counselling session completed. Follow-up scheduled.', sessionType: 'Individual', presentingIssue: 'Emotional distress', outcome: 'Stabilised and follow-up planned' } },
    { id: 'rf-seed-002', referralId: 'REF-004', referralReference: 'REF-004', formType: 'medical', district: 'Western Area Urban', center: 'Freetown (Main) Rainbo Centre', clientName: 'Zainab B.', service: 'Healthcare', staffId: 'rbu-admin', staffName: 'Rainbo Administrator', staffRole: 'admin', createdAt: '2026-11-23T15:00:00.000Z', updatedAt: '2026-11-23T15:00:00.000Z', data: { status: 'in_progress', notes: 'Medical intake recorded.', intakeDate: '2026-11-23', clinicalFinding: 'Assessment in progress' } },
  ];
  saveRainboForms(rows);
}

function seedRainboActivity() {
  if (getRainboActivity().length > 0) return;
  const rows: RainboActivity[] = [
    { id: 'act-seed-001', actorId: 'rbu-admin', actorName: 'Rainbo Administrator', actorRole: 'admin', action: 'seed', entityType: 'system', entityId: 'rainbo', district: 'Western Area Urban', center: 'All Centres', createdAt: '2026-11-01T08:00:00.000Z', details: 'Default Rainbo demo data initialized.' },
    { id: 'act-seed-002', actorId: 'rbu-vlolleh', actorName: 'Vamba Lolleh', actorRole: 'field', action: 'create', entityType: 'field_referral', entityId: 'FR-001', district: 'Kono', center: 'Kenema Rainbo Centre', createdAt: '2026-11-20T09:30:00.000Z', details: 'Submitted field referral FR-001.' },
    { id: 'act-seed-003', actorId: 'rbu-jsessay', actorName: 'John Sessay', actorRole: 'center', action: 'create', entityType: 'form', entityId: 'rf-seed-001', district: 'Kono', center: 'Kono Rainbo Centre', createdAt: '2026-11-22T10:00:00.000Z', details: 'Completed psychosocial form for FR-002.' },
  ];
  saveRainboActivity(rows);
}

export async function ensureDefaultRainboData() {
  seedRainboFieldReferrals();
  seedRainboForms();
  seedRainboActivity();

  const users = getRainboUsers();
  let changed = false;
  const next = [...users];
  for (const seed of DEFAULT_RAINBO_USERS) {
    const existing = next.find((u) => u.username.toLowerCase() === seed.username.toLowerCase());
    if (existing) {
      if (!existing.passwordHash) {
        existing.passwordHash = await hashValue(seed.password);
        existing.updatedAt = nowIso();
        changed = true;
      }
      continue;
    }
    next.push({
      id: seed.id,
      fullName: seed.fullName,
      username: seed.username,
      passwordHash: await hashValue(seed.password),
      role: seed.role,
      district: seed.district,
      center: seed.center,
      active: seed.active,
      createdAt: seed.createdAt,
      updatedAt: seed.updatedAt,
    });
    changed = true;
  }
  if (changed || users.length === 0) saveRainboUsers(next);
}

export async function ensureDefaultRainboAdmin() {
  await ensureDefaultRainboData();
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
