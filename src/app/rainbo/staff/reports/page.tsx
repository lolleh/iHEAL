'use client';

import { useEffect, useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import RainboShell from '../RainboShell';
import { RAINBO_CENTERS, RAINBO_SERVICES } from '@/lib/rainbo/types';
import { currentRainboUser, getAppReferrals, getRainboFieldReferrals, getRainboForms } from '@/lib/rainbo/store';
import type { RainboUser } from '@/lib/rainbo/types';

function downloadExcel(filename: string, rows: Record<string, string | number>[]) {
  const headers = rows.length ? Object.keys(rows[0]) : ['No Data'];
  const esc = (v: unknown) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const table = `\ufeff<html><head><meta charset="UTF-8"></head><body><table border="1"><thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${headers.map((h) => `<td>${esc(r[h])}</td>`).join('')}</tr>`).join('')}</tbody></table></body></html>`;
  const blob = new Blob([table], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

export default function RainboReportsPage() {
  const [me, setMe] = useState<RainboUser | null>(null);
  const [district, setDistrict] = useState('all');
  const [center, setCenter] = useState('all');
  const [service, setService] = useState('all');
  useEffect(() => { setMe(currentRainboUser()); }, []);
  const referrals = useMemo(() => getAppReferrals().filter((r) => String(r.provider_name || '').toLowerCase().includes('rainbo')), []);
  const forms = useMemo(() => getRainboForms(), []);
  const field = useMemo(() => getRainboFieldReferrals(), []);
  if (!me) return null;
  if (me.role !== 'admin') return <RainboShell title="Reports" subtitle="Admin only"><div className="rounded-xl bg-white p-4 border">Access denied.</div></RainboShell>;

  const filteredReferrals = referrals.filter((r) => {
    const c = RAINBO_CENTERS.find((x) => String(r.provider_name || '').toLowerCase().includes(x.name.toLowerCase().replace(' rainbo centre', '').split(' (')[0]));
    if (district !== 'all' && c?.district !== district) return false;
    if (center !== 'all' && c?.id !== center) return false;
    if (service !== 'all' && r.service !== service && !(service === 'Legal' && r.service === 'Legal Aid')) return false;
    return true;
  });
  const filteredForms = forms.filter((f) => (district === 'all' || f.district === district) && (center === 'all' || f.center === RAINBO_CENTERS.find((c) => c.id === center)?.name) && (service === 'all' || f.service === service));
  const filteredField = field.filter((f) => (district === 'all' || f.district === district) && (center === 'all' || f.nearestCenter === RAINBO_CENTERS.find((c) => c.id === center)?.name) && (service === 'all' || f.service === service));

  const kpis = [
    { label: 'Referrals', value: filteredReferrals.length },
    { label: 'Completed referrals', value: filteredReferrals.filter((r) => r.status === 'completed').length },
    { label: 'Service forms completed', value: filteredForms.length },
    { label: 'Field referrals', value: filteredField.length },
  ];

  const byService = RAINBO_SERVICES.map((s) => ({
    service: s,
    referrals: filteredReferrals.filter((r) => r.service === s || (s === 'Legal' && r.service === 'Legal Aid')).length,
    forms: filteredForms.filter((f) => f.service === s).length,
    field: filteredField.filter((f) => f.service === s).length,
  }));

  function exportReport() {
    const rows = filteredReferrals.map((r) => {
      const c = RAINBO_CENTERS.find((x) => String(r.provider_name || '').toLowerCase().includes(x.name.toLowerCase().replace(' rainbo centre', '').split(' (')[0]));
      const related = filteredForms.filter((f) => String(f.referralReference) === String(r.reference));
      return {
        Reference: r.reference,
        Date: r.date,
        Client: r.user_name,
        Service: r.service,
        Status: r.status,
        District: c?.district || '',
        Center: c?.name || r.provider_name || '',
        FormsCompleted: related.map((f) => f.formType).join(', '),
      };
    });
    downloadExcel(`rainbo-report-${new Date().toISOString().slice(0,10)}.xls`, rows.length ? rows : [{ Message: 'No data for selected filters' }]);
  }

  return (
    <RainboShell title="Reports & KPIs" subtitle="Filter by district, centre, and service">
      <div className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm mb-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <select className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" value={district} onChange={(e) => setDistrict(e.target.value)} aria-label="Filter by district"><option value="all">All Districts</option>{[...new Set(RAINBO_CENTERS.map((c) => c.district))].map((d) => <option key={d} value={d}>{d}</option>)}</select>
        <select className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" value={center} onChange={(e) => setCenter(e.target.value)} aria-label="Filter by center"><option value="all">All Centres</option>{RAINBO_CENTERS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        <select className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" value={service} onChange={(e) => setService(e.target.value)} aria-label="Filter by service"><option value="all">All Services</option>{RAINBO_SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}</select>
        <div className="xl:col-span-2 flex justify-end"><button onClick={exportReport} className="btn btn-primary h-10 text-[11px]"><Download size={14} /> Export Excel</button></div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-6">
        {kpis.map((k) => <div key={k.label} className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm"><p className="text-[11px] text-ink-500 font-semibold">{k.label}</p><p className="mt-2 text-2xl font-bold text-ink-900">{k.value}</p></div>)}
      </div>
      <div className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm overflow-x-auto">
        <h2 className="text-[13px] font-bold text-ink-900 mb-3">KPI by service</h2>
        <table className="w-full text-[11px] min-w-[520px]"><thead><tr className="text-left text-ink-500 border-b"><th className="py-2 pr-2">Service</th><th className="py-2 pr-2">Referrals</th><th className="py-2 pr-2">Forms completed</th><th className="py-2">Field referrals</th></tr></thead><tbody>
          {byService.map((r) => <tr key={r.service} className="border-b border-[#f1edf8]"><td className="py-2 pr-2 font-semibold text-ink-900">{r.service}</td><td className="py-2 pr-2">{r.referrals}</td><td className="py-2 pr-2">{r.forms}</td><td className="py-2">{r.field}</td></tr>)}
        </tbody></table>
      </div>
    </RainboShell>
  );
}
