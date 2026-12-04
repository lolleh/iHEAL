import { getDb } from './db';
import type { AuditRow, ContentRow, DashboardStats, ProviderRow, ReferralRow } from './types';

function makeProvider(
  id: number,
  name: string,
  category: string,
  description: string,
  address: string,
  district: string,
  phone: string,
  hours: string,
  lat: number,
  lng: number,
  openNow: number,
  services: string,
): ProviderRow {
  return {
    id,
    name,
    category,
    description,
    address,
    district,
    community: null,
    phone,
    email: null,
    hours,
    distance_km: null,
    open_now: openNow,
    lat,
    lng,
    services,
    languages: 'English, Krio',
    eligibility: 'Open to women and girls; call ahead for eligibility details.',
    referral_procedure: 'Walk in or call to arrange an appointment.',
    verification_status: 'verified',
    verification_date: '2026-01-15',
    verified_by: 'iHEAL review team',
    is_online: id % 3 === 0 ? 0 : 1,
    last_seen: new Date(Date.UTC(2026, 10, 27, id % 3 === 0 ? 8 : 11, (id * 7) % 60)).toISOString(),
    created_at: '2026-01-15T09:00:00Z',
  };
}

const SAMPLE_PROVIDERS: ProviderRow[] = [
  makeProvider(1, 'Freetown Women’s Health Centre', 'Healthcare', 'General women’s health, antenatal care and family planning services.', '12 Kissy Road', 'Western Area Urban', '+232 76 000 101', 'Mon–Fri 8am–5pm', 8.493, -13.234, 1, 'Antenatal care, family planning, STI screening'),
  makeProvider(2, 'Bo Maternal Health Clinic', 'Healthcare', 'Maternal health checks, delivery care and postnatal support.', 'Station Road', 'Bo', '+232 76 000 108', 'Mon–Sat 8am–6pm', 7.964, -11.733, 1, 'Antenatal care, delivery, postnatal care'),
  makeProvider(3, 'Kenema District Hospital', 'Healthcare', 'District hospital providing gynaecology and emergency women’s health care.', 'Golah Road', 'Kenema', '+232 76 000 116', '24 hours', 7.877, -11.641, 1, 'Gynaecology, emergency care, laboratory services'),
  makeProvider(4, 'Rights & Legal Aid Office', 'Legal', 'Free legal advice on rights, property, employment and family matters.', '4 Spur Road', 'Western Area Urban', '+232 76 000 102', 'Mon–Fri 9am–4pm', 8.479, -13.228, 1, 'Legal advice, court support, documentation'),
  makeProvider(5, 'Kono Legal Support Desk', 'Legal', 'Community legal guidance and referral for gender-related cases.', 'Koidu Town', 'Kono', '+232 76 000 117', 'Mon–Fri 9am–4pm', 8.642, -10.983, 0, 'Legal advice, case referral'),
  makeProvider(6, 'Safe House Counselling Centre', 'Counselling', 'Confidential counselling for women experiencing violence or distress.', 'Private address', 'Western Area Urban', '+232 76 000 103', '24 hours', 8.487, -13.241, 1, 'Trauma counselling, safety planning'),
  makeProvider(7, 'Makeni Family Counselling Service', 'Counselling', 'Individual and family counselling with child-friendly spaces.', 'Bombali Road', 'Bombali', '+232 76 000 118', 'Mon–Sat 9am–5pm', 8.874, -12.047, 1, 'Family counselling, child support'),
  makeProvider(8, 'GBV Response Unit', 'GBV Response', 'First-line response for survivors of gender-based violence, including medical and legal referrals.', 'Emergency Department', 'Western Area Urban', '+232 76 000 104', '24 hours', 8.478, -13.226, 1, 'GBV response, forensic referral, safety planning'),
  makeProvider(9, 'Bonthe GBV Support Point', 'GBV Response', 'Confidential support and referral for survivors in Bonthe district.', 'Bonthe Town', 'Bonthe', '+232 76 000 119', 'Mon–Sat 8am–5pm', 7.527, -12.212, 0, 'GBV support, referral'),
  makeProvider(10, 'Community Family Planning Centre', 'Family Planning', 'Contraception counselling, methods and follow-up care.', 'Wilberforce Street', 'Western Area Urban', '+232 76 000 105', 'Mon–Sat 8am–5pm', 8.472, -13.212, 1, 'Contraception, fertility awareness, STI screening'),
  makeProvider(11, 'Port Loko Family Planning Point', 'Family Planning', 'Family planning information and method provision for rural communities.', 'Port Loko Town', 'Port Loko', '+232 76 000 120', 'Mon–Fri 9am–4pm', 8.766, -13.033, 1, 'Contraception, counselling'),
  makeProvider(12, 'Child Protection Service', 'Child Protection', 'Reporting and support pathway for children at risk.', 'Social Welfare Office', 'Western Area Urban', '+232 76 000 106', 'Mon–Fri 8am–5pm', 8.482, -13.219, 1, 'Child protection, case management'),
  makeProvider(13, 'Kailahun Child Welfare Desk', 'Child Protection', 'Community-based child protection and family support.', 'Kailahun Town', 'Kailahun', '+232 76 000 121', 'Mon–Fri 9am–4pm', 8.274, -10.575, 0, 'Child protection, referral'),
  makeProvider(14, 'Safe Shelter Makeni', 'Shelter', 'Temporary safe accommodation for women and children leaving unsafe homes.', 'Private address', 'Bombali', '+232 76 000 107', '24 hours', 8.869, -12.051, 1, 'Emergency shelter, case support'),
  makeProvider(15, 'Freetown Transition House', 'Shelter', 'Short-term accommodation with counselling and referrals.', 'Private address', 'Western Area Urban', '+232 76 000 122', '24 hours', 8.49, -13.236, 1, 'Emergency shelter, counselling'),
  makeProvider(16, 'Mental Health Wellness Clinic', 'Mental Health', 'Assessment, counselling and medication review for anxiety, depression and stress.', 'Hill Station', 'Western Area Urban', '+232 76 000 123', 'Mon–Fri 9am–5pm', 8.475, -13.215, 1, 'Mental health assessment, counselling, medication review'),
  makeProvider(17, 'Rainbo Initiative — Freetown Rainbo Centre', 'GBV Response', 'Free, confidential survivor-centred support for sexual and gender-based violence: medical treatment, psychosocial care, counselling and referrals.', 'Freetown', 'Western Area Urban', '599', 'Mon–Fri 8am–5pm; emergency support available', 8.465, -13.233, 1, 'Medical treatment, psychosocial care, counselling, legal referral, economic empowerment referral'),
  makeProvider(18, 'Rainbo Initiative — Freetown Rainbo Centre (PCMH)', 'GBV Response', 'Free, confidential SGBV survivor support embedded at Princess Christian Maternity Hospital, providing medical care, psychosocial support and referrals.', 'Princess Christian Maternity Hospital, Freetown', 'Western Area Urban', '599', 'Mon–Fri 8am–5pm; emergency support available', 8.488, -13.218, 1, 'Medical treatment, psychosocial care, counselling, referral support'),
  makeProvider(19, 'Rainbo Initiative — Bo Rainbo Centre', 'GBV Response', 'Free, confidential SGBV survivor support through Rainbo Initiative’s national network: medical care, psychosocial support and referrals.', 'Bo Town, Southern Province', 'Bo', '599', 'Mon–Fri 8am–5pm', 7.964, -11.738, 1, 'Medical treatment, psychosocial care, counselling, referral support'),
  makeProvider(20, 'Rainbo Initiative — Kenema Rainbo Centre', 'GBV Response', 'Free, confidential SGBV survivor support embedded at Kenema Government Hospital: medical treatment, psychosocial care and referrals.', 'Kenema Government Hospital, Kenema', 'Kenema', '599', 'Mon–Fri 8am–5pm', 7.876, -11.19, 1, 'Medical treatment, psychosocial care, counselling, referral support'),
  makeProvider(21, 'Rainbo Initiative — Makeni Rainbo Centre', 'GBV Response', 'Free, confidential SGBV survivor support serving the Northern Province: medical treatment, psychosocial care and referrals.', 'Makeni, Bombali District', 'Bombali', '599', 'Mon–Fri 8am–5pm', 8.889, -12.044, 1, 'Medical treatment, psychosocial care, counselling, referral support'),
  makeProvider(22, 'Rainbo Initiative — Kono Rainbo Centre', 'GBV Response', 'Free, confidential SGBV survivor support embedded at Koidu Government Hospital: medical treatment, psychosocial care and referrals.', 'Koidu Government Hospital, Koidu', 'Kono', '599', 'Mon–Fri 8am–5pm', 8.644, -10.971, 1, 'Medical treatment, psychosocial care, counselling, referral support'),
];

function makeContent(
  id: number,
  title: string,
  slug: string,
  module: string,
  category: string,
  excerpt: string,
  body: string,
): ContentRow {
  return {
    id,
    title,
    slug,
    module,
    category,
    excerpt,
    body,
    status: 'published',
    author: 'iHEAL health team',
    reviewer: 'iHEAL clinical review team',
    review_date: '2026-01-20',
    next_review_date: '2027-01-20',
    read_minutes: 4,
    icon: null,
    tone: null,
    views: 120 + id * 7,
    published_at: '2026-01-21T09:00:00Z',
    updated_at: '2026-01-21T09:00:00Z',
  };
}

const SAMPLE_CONTENT: ContentRow[] = [
  makeContent(1, 'Understanding Your Menstrual Cycle', 'understanding-your-menstrual-cycle', 'CARE_WELLNESS', 'Menstrual Health', 'What is typical, what varies, and when to seek care.', '## Your cycle\nCycles commonly last 21–35 days. Track what is normal for you.\n\n## Seek care\nVery heavy bleeding, severe pain or sudden changes deserve a check-up.'),
  makeContent(2, 'Common Uterine Conditions', 'common-uterine-conditions', 'CARE_WELLNESS', 'Uterine Health', 'Fibroids, endometriosis, adenomyosis and other conditions explained.', '## When to seek care\nVery heavy periods, bleeding after sex, ongoing pelvic pain or trouble getting pregnant warrant evaluation.'),
  makeContent(3, 'Family Planning Options', 'family-planning-options', 'CARE_WELLNESS', 'Family Planning', 'A non-judgemental guide to contraception and reproductive choices.', '## Your choices\nCondoms, pills, injections, implants and IUDs are among the options. A health worker can help you compare them.'),
  makeContent(4, 'Staying Safe from Infections', 'staying-safe-from-infections', 'CARE_WELLNESS', 'Reproductive Health', 'Practical steps for prevention, screening and treatment.', '## Prevention\nUse condoms, avoid douching and seek screening when appropriate.'),
  makeContent(5, 'Pregnancy: Early Weeks', 'pregnancy-early-weeks', 'CARE_WELLNESS', 'Maternal Health', 'Early symptoms, testing and when to book care.', '## Early weeks\nA home test may be positive around the missed period. Confirm care with a health worker.'),
  makeContent(6, 'Know Your Legal Rights', 'know-your-legal-rights', 'RIGHTS_LEGAL', 'Legal Assistance', 'A plain-language introduction to rights and legal help.', '## Getting help\nLegal aid services can explain your options and support you with documentation.'),
  makeContent(7, 'Coping with Low Mood', 'coping-with-low-mood', 'FEEL_BETTER', 'Emotional Wellbeing', 'Small steps that can help when you feel low.', '## Small steps\nRest, connect with someone you trust, and seek professional help when symptoms persist.'),
];

function makeReferral(
  id: number,
  reference: string,
  status: string,
  service: string,
  provider: string,
): ReferralRow {
  return {
    id,
    reference,
    user_name: 'Fatmata Kamara',
    service,
    provider_id: id,
    provider_name: provider,
    status,
    preferred_contact: 'Phone call',
    contact_value: '+232 76 111 231',
    notes: null,
    consent: 1,
    date: '2026-11-20',
    created_at: '2026-11-20T10:00:00Z',
    updated_at: '2026-11-20T10:00:00Z',
  };
}

const SAMPLE_REFERRALS: ReferralRow[] = [
  { ...makeReferral(1, 'REF-001', 'pending', 'Counselling', 'Safe House Counselling Centre'), user_name: 'Fatmata K.', date: '2026-11-26', created_at: '2026-11-26T09:30:00Z', updated_at: '2026-11-26T09:30:00Z' },
  { ...makeReferral(2, 'REF-002', 'in_progress', 'Legal Aid', 'Rights & Legal Aid Office'), user_name: 'Aminata S.', date: '2026-11-25', created_at: '2026-11-25T11:15:00Z', updated_at: '2026-11-25T11:15:00Z' },
  { ...makeReferral(3, 'REF-003', 'completed', 'Healthcare', 'Freetown Women’s Health Centre'), user_name: 'Mariam T.', date: '2026-11-24', created_at: '2026-11-24T08:20:00Z', updated_at: '2026-11-24T08:20:00Z' },
  { ...makeReferral(4, 'REF-004', 'pending', 'Shelter', 'Safe Shelter Makeni'), user_name: 'Zainab B.', date: '2026-11-23', created_at: '2026-11-23T14:00:00Z', updated_at: '2026-11-23T14:00:00Z' },
  { ...makeReferral(5, 'REF-005', 'completed', 'Family Planning', 'Community Family Planning Centre'), user_name: 'Hawa M.', date: '2026-11-22', created_at: '2026-11-22T10:45:00Z', updated_at: '2026-11-22T10:45:00Z' },
];

export function getContent(options?: {
  module?: string;
  status?: string;
  category?: string;
  search?: string;
  limit?: number;
}): ContentRow[] {
  const db = getDb();
  const clauses: string[] = [];
  const params: (string | number)[] = [];
  if (options?.module) {
    clauses.push('module = ?');
    params.push(options.module);
  }
  if (options?.status) {
    clauses.push('status = ?');
    params.push(options.status);
  }
  if (options?.category) {
    clauses.push('category = ?');
    params.push(options.category);
  }
  if (options?.search) {
    clauses.push('(title LIKE ? OR excerpt LIKE ? OR category LIKE ?)');
    const q = `%${options.search}%`;
    params.push(q, q, q);
  }
  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const limit = options?.limit ? `LIMIT ${Math.max(1, Math.min(200, options.limit))}` : '';
  const rows = db
    .prepare(`SELECT * FROM content ${where} ORDER BY datetime(published_at) DESC ${limit}`)
    .all(...params) as ContentRow[];
  const source = rows.length ? rows : SAMPLE_CONTENT;
  const search = options?.search?.toLowerCase();
  return source
    .filter((row) => {
      if (options?.module && row.module !== options.module) return false;
      if (options?.status && row.status !== options.status) return false;
      if (options?.category && row.category !== options.category) return false;
      if (search && !`${row.title} ${row.excerpt} ${row.category}`.toLowerCase().includes(search)) return false;
      return true;
    })
    .slice(0, options?.limit ?? 200);
}

export function getContentBySlug(slug: string): ContentRow | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM content WHERE slug = ?').get(slug) as ContentRow | undefined;
  return row ?? SAMPLE_CONTENT.find((item) => item.slug === slug) ?? null;
}

export function getProviders(options?: { category?: string; search?: string; status?: string; district?: string }): ProviderRow[] {
  const db = getDb();
  const clauses: string[] = [];
  const params: string[] = [];
  if (options?.category) {
    clauses.push('category = ?');
    params.push(options.category);
  }
  if (options?.status) {
    clauses.push('verification_status = ?');
    params.push(options.status);
  }
  if (options?.district) {
    clauses.push('district = ?');
    params.push(options.district);
  }
  if (options?.search) {
    clauses.push('(name LIKE ? OR services LIKE ? OR address LIKE ?)');
    const q = `%${options.search}%`;
    params.push(q, q, q);
  }
  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const rows = db
    .prepare(`SELECT * FROM providers ${where} ORDER BY distance_km IS NULL, distance_km ASC, name ASC`)
    .all(...params) as ProviderRow[];
  const source = rows.length ? rows : SAMPLE_PROVIDERS;
  const search = options?.search?.toLowerCase();
  return source
    .filter((row) => {
      if (options?.category && options.category !== 'all' && row.category !== options.category) return false;
      if (options?.status && row.verification_status !== options.status) return false;
      if (options?.district && options.district !== 'all' && row.district !== options.district) return false;
      if (search && !`${row.name} ${row.services} ${row.address} ${row.district}`.toLowerCase().includes(search)) return false;
      return true;
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getProvider(id: number): ProviderRow | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM providers WHERE id = ?').get(id) as ProviderRow | undefined;
  return row ?? SAMPLE_PROVIDERS.find((provider) => provider.id === id) ?? null;
}

export function getReferrals(status?: string): ReferralRow[] {
  const db = getDb();
  const rows = status && status !== 'all'
    ? db.prepare('SELECT * FROM referrals WHERE status = ? ORDER BY date DESC, id DESC').all(status) as ReferralRow[]
    : db.prepare('SELECT * FROM referrals ORDER BY date DESC, id DESC').all() as ReferralRow[];
  const source = rows.length ? rows : SAMPLE_REFERRALS;
  return status && status !== 'all' ? source.filter((row) => row.status === status) : source;
}

export function getReferral(id: number): ReferralRow | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM referrals WHERE id = ?').get(id) as ReferralRow | undefined;
  return row ?? SAMPLE_REFERRALS.find((referral) => referral.id === id) ?? null;
}

export function getSettings(): Record<string, string> {
  const db = getDb();
  const rows = db.prepare('SELECT key, value FROM settings').all() as { key: string; value: string }[];
  return Object.fromEntries(rows.map((row) => [row.key, row.value]));
}

export function getAuditLogs(limit = 40): AuditRow[] {
  const db = getDb();
  return db
    .prepare('SELECT * FROM audit_logs ORDER BY datetime(created_at) DESC LIMIT ?')
    .all(limit) as AuditRow[];
}

export function getDashboardStats(): DashboardStats {
  const db = getDb();
  const settings = getSettings();
  const count = (query: string): number => {
    const row = db.prepare(query).get() as { c?: number } | undefined;
    return Number(row?.c ?? 0);
  };
  const publishedContent = count("SELECT COUNT(*) AS c FROM content WHERE status = 'published'") || SAMPLE_CONTENT.filter((row) => row.status === 'published').length;
  const pendingContent = count("SELECT COUNT(*) AS c FROM content WHERE status != 'published'");
  const providers = count('SELECT COUNT(*) AS c FROM providers') || SAMPLE_PROVIDERS.length;
  const pendingProviders = count("SELECT COUNT(*) AS c FROM providers WHERE verification_status != 'verified'");
  const verifiedProviders = count("SELECT COUNT(*) AS c FROM providers WHERE verification_status = 'verified'") || SAMPLE_PROVIDERS.length;
  const openReferrals = count("SELECT COUNT(*) AS c FROM referrals WHERE status IN ('pending','received','in_progress')") || SAMPLE_REFERRALS.filter((row) => ['pending', 'received', 'in_progress', 'open'].includes(row.status)).length;
  return {
    totalUsers: Number(settings.base_total_users ?? 12540),
    totalReferrals: Number(settings.base_total_referrals ?? 284),
    totalProviders: Number(settings.base_total_providers ?? 120),
    totalReports: Number(settings.base_total_reports ?? 36),
    publishedContent,
    pendingContent,
    pendingProviders,
    openReferrals,
    verifiedRate: providers ? Math.round((verifiedProviders / providers) * 100) : 0,
    userGrowth: '+12%',
    referralGrowth: '+7%',
    providerGrowth: '+8%',
    reportGrowth: '+14%',
  };
}

export function getTopServices() {
  return [
    { label: 'Health Info', value: 35, color: '#3b82f6' },
    { label: 'Safe Support', value: 30, color: '#2fa36b' },
    { label: 'Legal Help', value: 20, color: '#b84bd3' },
    { label: 'Others', value: 15, color: '#8b7bd8' },
  ];
}

export function getEngagementSeries() {
  return [
    { label: 'Jan', value: 6200 },
    { label: 'Feb', value: 7300 },
    { label: 'Mar', value: 6800 },
    { label: 'Apr', value: 8200 },
    { label: 'May', value: 7600 },
    { label: 'Jun', value: 8540 },
  ];
}

export function getModuleUsage() {
  return [
    { label: 'Care & Wellness', value: 38, color: '#e93b74' },
    { label: 'Safe Support', value: 26, color: '#7b4bc9' },
    { label: 'Find Support', value: 19, color: '#3b82f6' },
    { label: 'Rights & Legal', value: 11, color: '#f0a32a' },
    { label: 'Feel Better', value: 6, color: '#2fa36b' },
  ];
}
