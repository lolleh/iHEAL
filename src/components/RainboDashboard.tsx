'use client';

import { useMemo, useState } from 'react';
import { Building2, FileCheck2, HeartPulse, Users } from 'lucide-react';
import { RAINBO_CENTERS, RAINBO_SERVICES } from '@/lib/rainbo/types';
import { aggregateCases, filterRainboCases, getRainboCases, getRainboUsersCount } from '@/lib/rainbo/dashboard';
import { getRainboForms } from '@/lib/rainbo/store';

type Row = { label: string; value: number; color?: string };
const COLORS = ['#6f42c1', '#0ea5a5', '#f59e0b', '#e93b74', '#8b5cf6', '#14b8a6'];

function BarChart({ rows, max }: { rows: Row[]; max?: number }) {
  const m = max ?? Math.max(1, ...rows.map((r) => r.value));
  return <div className="space-y-2.5">{rows.map((r, i) => (
    <div key={r.label}>
      <div className="flex items-center justify-between text-[10.5px] mb-1"><span className="text-ink-700 font-medium truncate pr-2">{r.label}</span><span className="font-semibold text-ink-900">{r.value}</span></div>
      <div className="h-2.5 rounded-full bg-[#efe9fb] overflow-hidden"><div className="h-full rounded-full" style={{ width: `${(r.value / m) * 100}%`, background: r.color || COLORS[i % COLORS.length] }} /></div>
    </div>))}</div>;
}

function Donut({ rows }: { rows: Row[] }) {
  const total = rows.reduce((s, r) => s + r.value, 0) || 1;
  let acc = 0;
  const stops = rows.map((r, i) => { const start = (acc / total) * 360; acc += r.value; return `${r.color || COLORS[i % COLORS.length]} ${start}deg ${(acc / total) * 360}deg`; }).join(', ');
  return <div className="flex items-center gap-4"><div className="relative h-28 w-28 shrink-0 rounded-full" style={{ background: `conic-gradient(${stops})` }}><div className="absolute inset-4 rounded-full bg-white flex items-center justify-center"><div className="text-center"><div className="text-lg font-bold text-ink-900">{total}</div><div className="text-[9px] text-ink-500">Total</div></div></div></div><div className="space-y-1.5 min-w-0 flex-1">{rows.map((r, i) => <div key={r.label} className="flex items-center gap-2 text-[10.5px]"><span className="h-2.5 w-2.5 rounded-sm shrink-0" style={{ background: r.color || COLORS[i % COLORS.length] }} /><span className="text-ink-600 truncate flex-1">{r.label}</span><span className="font-semibold text-ink-900">{r.value}</span></div>)}</div></div>;
}

function Kpi({ label, value, icon: Icon, hint }: { label: string; value: string | number; icon: any; hint?: string }) {
  return <div className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm"><div className="flex items-center justify-between"><span className="text-[11px] font-semibold text-ink-500">{label}</span><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f4f0fc] text-[#5426a4]"><Icon size={17} /></span></div><p className="mt-3 text-2xl font-bold text-ink-900">{value}</p>{hint && <p className="mt-1 text-[9px] text-ink-500">{hint}</p>}</div>;
}

// Simplified Sierra Leone district map (schematic positions for GIS visual)
const DISTRICT_POS: Record<string, { x: number; y: number; r: number }> = {
  'Western Area Urban': { x: 85, y: 235, r: 18 },
  'Western Area Rural': { x: 105, y: 215, r: 14 },
  'Bo': { x: 170, y: 210, r: 20 },
  'Bombali': { x: 170, y: 120, r: 20 },
  'Bonthe': { x: 140, y: 255, r: 18 },
  'Kailahun': { x: 295, y: 190, r: 18 },
  'Kambia': { x: 95, y: 95, r: 18 },
  'Kenema': { x: 245, y: 200, r: 20 },
  'Koinadugu': { x: 240, y: 70, r: 22 },
  'Kono': { x: 270, y: 150, r: 20 },
  'Moyamba': { x: 130, y: 190, r: 20 },
  'Port Loko': { x: 115, y: 140, r: 18 },
  'Pujehun': { x: 195, y: 255, r: 18 },
  'Tonkolili': { x: 175, y: 160, r: 20 },
  'Karene': { x: 130, y: 100, r: 16 },
  'Falaba': { x: 240, y: 35, r: 18 },
};

function SierraLeoneMap({ byDistrict }: { byDistrict: Row[] }) {
  const max = Math.max(1, ...byDistrict.map((d) => d.value));
  const lookup = new Map(byDistrict.map((d) => [d.label, d.value]));
  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox="0 0 360 300" className="w-full max-w-[520px] mx-auto h-auto">
        <defs>
          <linearGradient id="slbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#f7f4fe" /><stop offset="100%" stopColor="#ece7fd" /></linearGradient>
        </defs>
        <rect x="0" y="0" width="360" height="300" rx="18" fill="url(#slbg)" />
        <path d="M70,80 L120,40 L210,20 L280,30 L320,70 L330,140 L310,210 L270,250 L210,275 L150,280 L100,260 L70,230 L60,170 L55,120 Z" fill="#e9e2f8" stroke="#cbbce9" strokeWidth="2" />
        {Object.entries(DISTRICT_POS).map(([name, pos]) => {
          const value = lookup.get(name) || 0;
          const intensity = value / max;
          const fill = value === 0 ? '#ddd6ee' : `rgba(111,66,193,${0.25 + intensity * 0.7})`;
          return (
            <g key={name}>
              <circle cx={pos.x} cy={pos.y} r={pos.r} fill={fill} stroke="#5426a4" strokeOpacity="0.25" />
              <text x={pos.x} y={pos.y - 2} textAnchor="middle" fontSize="8" fill="#2d1b69" fontWeight="700">{value}</text>
              <text x={pos.x} y={pos.y + 8} textAnchor="middle" fontSize="5.5" fill="#4b3b77">{name.replace('Western Area ', 'W. Area ')}</text>
            </g>
          );
        })}
      </svg>
      <div className="mt-3 flex items-center justify-center gap-3 text-[9px] text-ink-500">
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-[#ddd6ee]" /> No cases</span>
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-[rgba(111,66,193,0.35)]" /> Lower</span>
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-[rgba(111,66,193,0.9)]" /> Higher</span>
      </div>
    </div>
  );
}

export default function RainboDashboard({ lockedCenter }: { lockedCenter?: string }) {
  const [district, setDistrict] = useState('all');
  const [center, setCenter] = useState(lockedCenter || 'all');
  const cases = useMemo(() => getRainboCases(), []);
  const filtered = useMemo(() => filterRainboCases(cases, district, lockedCenter || center), [cases, district, center, lockedCenter]);
  const agg = useMemo(() => aggregateCases(filtered), [filtered]);
  const forms = useMemo(() => getRainboForms(), []);
  const activeUsers = getRainboUsersCount();

  const kpis = [
    { label: 'Total clients/cases', value: agg.total, icon: HeartPulse, hint: 'All recorded cases in scope' },
    { label: 'Active centres', value: lockedCenter ? 1 : RAINBO_CENTERS.length, icon: Building2, hint: lockedCenter ? lockedCenter : 'Rainbo centres' },
    { label: 'Completed cases', value: agg.byStatus.find(s=>s.label==='Completed')?.value || 0, icon: FileCheck2, hint: 'Completed service pathways' },
    { label: 'Active staff accounts', value: activeUsers, icon: Users, hint: 'Active Rainbo staff users' },
  ];

  const centersInDistrict = district === 'all' ? RAINBO_CENTERS : RAINBO_CENTERS.filter(c => c.district === district);

  return (
    <div>
      <div className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm mb-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <label className="block"><span className="mb-1 block text-[10px] font-semibold text-ink-600">Filter by district</span>
          <select className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px]" value={district} onChange={(e) => { setDistrict(e.target.value); if (!lockedCenter) setCenter('all'); }}>
            <option value="all">All Districts</option>
            {[...new Set(RAINBO_CENTERS.map(c=>c.district))].map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </label>
        <label className="block"><span className="mb-1 block text-[10px] font-semibold text-ink-600">Filter by centre</span>
          <select className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px]" value={lockedCenter || center} disabled={!!lockedCenter} onChange={(e) => setCenter(e.target.value)}>
            <option value="all">All Centres</option>
            {centersInDistrict.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </label>
        <div className="sm:col-span-2 flex items-end"><div className="rounded-xl bg-[#f7f4fe] px-3 py-2.5 text-[10.5px] text-ink-600 w-full">Showing <span className="font-semibold text-ink-900">{agg.total}</span> cases {lockedCenter ? `for ${lockedCenter}` : center !== 'all' ? `for ${center}` : district !== 'all' ? `in ${district}` : 'across all districts and centres'}.</div></div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => <Kpi key={k.label} {...k} />)}
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        <div className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm"><h2 className="text-[13px] font-bold text-ink-900">Cases by service</h2><p className="text-[10px] text-ink-500 mb-4">Disaggregated by service</p><Donut rows={agg.byService.map((r,i)=>({ ...r, color: COLORS[i] }))} /></div>
        <div className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm"><h2 className="text-[13px] font-bold text-ink-900">Cases by district</h2><p className="text-[10px] text-ink-500 mb-4">Disaggregated by district</p><BarChart rows={agg.byDistrict.map((r,i)=>({ ...r, color: COLORS[i % COLORS.length] }))} /></div>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <div className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm"><h2 className="text-[13px] font-bold text-ink-900">Survivors by age group</h2><p className="text-[10px] text-ink-500 mb-4">Age-disaggregated service reach</p><BarChart rows={agg.byAge.map((r,i)=>({ ...r, color: COLORS[i % COLORS.length] }))} /></div>
        <div className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm"><h2 className="text-[13px] font-bold text-ink-900">GIS case distribution</h2><p className="text-[10px] text-ink-500 mb-3">Sierra Leone district case distribution</p><SierraLeoneMap byDistrict={agg.byDistrict} /></div>
      </div>

      <div className="mt-4 rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm overflow-x-auto">
        <h2 className="text-[13px] font-bold text-ink-900">District by service breakdown</h2>
        <p className="text-[10px] text-ink-500 mb-3">Disaggregated by district and service</p>
        <table className="w-full text-[11px] min-w-[640px]">
          <thead><tr className="text-left text-ink-500 border-b"><th className="py-2 pr-2">District</th>{RAINBO_SERVICES.map(s=><th key={s} className="py-2 pr-2">{s}</th>)}<th className="py-2">Total</th></tr></thead>
          <tbody>{agg.districtServiceRows.map((r:any) => <tr key={r.district} className="border-b border-[#f1edf8]"><td className="py-2 pr-2 font-semibold text-ink-900">{r.district}</td>{RAINBO_SERVICES.map(s=><td key={s} className="py-2 pr-2">{r[s]}</td>)}<td className="py-2 font-semibold">{r.total}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
