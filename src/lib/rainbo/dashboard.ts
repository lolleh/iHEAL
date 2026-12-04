import { RAINBO_CENTERS, RAINBO_SERVICES, type RainboServiceType } from './types';
import { getAppReferrals, getRainboFieldReferrals, getRainboForms, getRainboUsers } from './store';

export type RainboCase = {
  id: string;
  district: string;
  center: string;
  service: RainboServiceType;
  ageGroup: '0-12' | '13-17' | '18-24' | '25-34' | '35-49' | '50+';
  status: 'open' | 'in_progress' | 'completed';
  month: string;
};

const AGE_GROUPS: RainboCase['ageGroup'][] = ['0-12', '13-17', '18-24', '25-34', '35-49', '50+'];

// Deterministic seeded cases so totals align across dashboard/filters
function seededCases(): RainboCase[] {
  const rows: RainboCase[] = [];
  const plan: Array<{ centerId: string; counts: Partial<Record<RainboServiceType, number>> }> = [
    { centerId: 'freetown-main', counts: { Healthcare: 28, Legal: 20, Counselling: 32, 'GBV Response': 36, 'Economic Empowerment': 12 } },
    { centerId: 'freetown-pcmh', counts: { Healthcare: 24, Legal: 14, Counselling: 22, 'GBV Response': 30, 'Economic Empowerment': 10 } },
    { centerId: 'bo', counts: { Healthcare: 18, Legal: 12, Counselling: 20, 'GBV Response': 22, 'Economic Empowerment': 8 } },
    { centerId: 'kenema', counts: { Healthcare: 16, Legal: 11, Counselling: 18, 'GBV Response': 21, 'Economic Empowerment': 7 } },
    { centerId: 'makeni', counts: { Healthcare: 15, Legal: 10, Counselling: 17, 'GBV Response': 19, 'Economic Empowerment': 7 } },
    { centerId: 'kono', counts: { Healthcare: 14, Legal: 9, Counselling: 16, 'GBV Response': 18, 'Economic Empowerment': 6 } },
  ];
  let i = 0;
  for (const p of plan) {
    const center = RAINBO_CENTERS.find((c) => c.id === p.centerId)!;
    for (const service of RAINBO_SERVICES) {
      const n = p.counts[service] ?? 0;
      for (let j = 0; j < n; j++) {
        rows.push({
          id: `seed-${center.id}-${service}-${j}`,
          district: center.district,
          center: center.name,
          service,
          ageGroup: AGE_GROUPS[(i + j) % AGE_GROUPS.length],
          status: j % 5 === 0 ? 'open' : j % 5 === 1 ? 'in_progress' : 'completed',
          month: `2026-${String((j % 12) + 1).padStart(2, '0')}`,
        });
        i++;
      }
    }
  }
  return rows;
}

const SEEDED = seededCases();

function normalizeService(service: string): RainboServiceType | null {
  if (service === 'Healthcare' || service === 'Medical treatment') return 'Healthcare';
  if (service === 'Legal' || service === 'Legal Aid' || service === 'Legal & referral support') return 'Legal';
  if (service === 'Counselling' || service === 'Psychosocial care') return 'Counselling';
  if (service === 'GBV Response') return 'GBV Response';
  if (service === 'Economic Empowerment' || service === 'Economic empowerment') return 'Economic Empowerment';
  return null;
}

export function getRainboCases() {
  const forms = getRainboForms();
  const field = getRainboFieldReferrals();
  const appRefs = getAppReferrals().filter((r) => String(r.provider_name || '').toLowerCase().includes('rainbo'));
  const real: RainboCase[] = [];
  for (const f of forms) {
    const service = normalizeService(f.service);
    if (!service) continue;
    real.push({ id: `form-${f.id}`, district: f.district || RAINBO_CENTERS.find(c=>c.name===f.center)?.district || 'Unknown', center: f.center, service, ageGroup: '18-24', status: 'completed', month: f.createdAt.slice(0,7) });
  }
  for (const f of field) {
    const fst = String(f.status); const service = normalizeService(f.service);
    if (!service) continue;
    real.push({ id: `field-${f.id}`, district: f.district, center: f.nearestCenter, service, ageGroup: '18-24', status: fst === 'completed' ? 'completed' : 'open', month: f.createdAt.slice(0,7) });
  }
  for (const r of appRefs) {
    const c = RAINBO_CENTERS.find((x) => String(r.provider_name || '').toLowerCase().includes(x.name.toLowerCase().replace(' rainbo centre', '').split(' (')[0]));
    if (!c) continue;
    const service = normalizeService(r.service);
    if (!service) continue;
    const st = String(r.status); real.push({ id: `app-${r.reference}`, district: c.district, center: c.name, service, ageGroup: '25-34', status: st === 'completed' ? 'completed' : st === 'in_progress' ? 'in_progress' : 'open', month: (r.date || r.created_at || '').slice(0,7) || '2026-01' });
  }
  const map = new Map<string, RainboCase>();
  for (const r of [...SEEDED, ...real]) map.set(r.id, r);
  return [...map.values()];
}

export function filterRainboCases(cases: RainboCase[], district: string, center: string) {
  return cases.filter((c) => (district === 'all' || c.district === district) && (center === 'all' || c.center === center));
}

export function aggregateCases(cases: RainboCase[]) {
  const byService = RAINBO_SERVICES.map((s) => ({ label: s, value: cases.filter((c) => c.service === s).length }));
  const districts = [...new Set(RAINBO_CENTERS.map((c) => c.district))];
  const byDistrict = districts.map((d) => ({ label: d, value: cases.filter((c) => c.district === d).length }));
  const byAge = AGE_GROUPS.map((a) => ({ label: a, value: cases.filter((c) => c.ageGroup === a).length }));
  const byCenter = RAINBO_CENTERS.map((c) => ({ label: c.name, value: cases.filter((x) => x.center === c.name).length }));
  const byStatus = [
    { label: 'Open', value: cases.filter((c) => c.status === 'open').length },
    { label: 'In progress', value: cases.filter((c) => c.status === 'in_progress').length },
    { label: 'Completed', value: cases.filter((c) => c.status === 'completed').length },
  ];
  const districtServiceRows = districts.map((d) => {
    const row: any = { district: d };
    for (const s of RAINBO_SERVICES) row[s] = cases.filter((c) => c.district === d && c.service === s).length;
    row.total = RAINBO_SERVICES.reduce((sum, s) => sum + row[s], 0);
    return row;
  });
  return { byService, byDistrict, byAge, byCenter, byStatus, districtServiceRows, total: cases.length };
}

export function getRainboUsersCount() { return getRainboUsers().filter(u=>u.active).length; }
