'use client';

import { useEffect, useState, type FormEvent } from 'react';
import RainboShell from '../RainboShell';
import { DISTRICTS } from '@/lib/accounts';
import { RAINBO_CENTERS, RAINBO_SERVICES, type RainboFieldReferral, type RainboUser } from '@/lib/rainbo/types';
import { currentRainboUser, getRainboFieldReferrals, logActivity, saveRainboFieldReferrals, uid, nowIso } from '@/lib/rainbo/store';
import { Toast } from '@/components/ui';

export default function FieldReferralPage() {
  const [me, setMe] = useState<RainboUser | null>(null);
  const [rows, setRows] = useState<RainboFieldReferral[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [form, setForm] = useState({ clientName: '', clientContact: '', community: '', district: DISTRICTS[0] as string, nearestCenterId: RAINBO_CENTERS[0].id, service: RAINBO_SERVICES[0], notes: '', screeningType: 'GBV', immediateDanger: 'no', safetyPlan: '' });
  useEffect(() => { setMe(currentRainboUser()); setRows(getRainboFieldReferrals()); }, []);
  if (!me) return null;
  if (me.role !== 'field') return <RainboShell title="Field Referral" subtitle="Field staff only"><div className="rounded-xl bg-white p-4 border">Access denied.</div></RainboShell>;

  function submit(e: FormEvent) {
    e.preventDefault();
    const center = RAINBO_CENTERS.find((c) => c.id === form.nearestCenterId) ?? RAINBO_CENTERS[0];
    const row: RainboFieldReferral = {
      id: uid('field-ref'), reference: `FR-${Date.now().toString().slice(-6)}`, clientName: form.clientName, clientContact: form.clientContact,
      district: form.district, community: form.community, nearestCenter: center.name, service: form.service, notes: form.notes,
      staffId: me!.id, staffName: me!.fullName, createdAt: nowIso(), status: 'pending',
      screening: { screeningType: form.screeningType, immediateDanger: form.immediateDanger, safetyPlan: form.safetyPlan },
    };
    const next = [row, ...rows];
    setRows(next); saveRainboFieldReferrals(next);
    logActivity(me!, 'created_field_referral', 'field_referral', row.id, `${row.service} -> ${row.district}`);
    setForm({ clientName: '', clientContact: '', community: '', district: form.district, nearestCenterId: form.nearestCenterId, service: RAINBO_SERVICES[0], notes: '', screeningType: 'GBV', immediateDanger: 'no', safetyPlan: '' });
    setToast('Referral submitted. District centre users can now see this client.');
  }

  const mine = rows.filter((r) => r.staffId === me.id);
  return (
    <RainboShell title="Community Referral" subtitle="Refer people to the nearest Rainbo Centre">
      <div className="grid gap-6 xl:grid-cols-[460px_1fr]">
        <form onSubmit={submit} className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm space-y-3">
          <h2 className="text-[13px] font-bold text-ink-900">General referral form</h2>
          <input className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" placeholder="Client name" value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} required />
          <input className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" placeholder="Client contact" value={form.clientContact} onChange={(e) => setForm({ ...form, clientContact: e.target.value })} required />
          <select className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} required>{DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}</select>
          <input className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" placeholder="Community / location" value={form.community} onChange={(e) => setForm({ ...form, community: e.target.value })} required />
          <select className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" value={form.nearestCenterId} onChange={(e) => setForm({ ...form, nearestCenterId: e.target.value as typeof form.nearestCenterId })}>{RAINBO_CENTERS.map((c) => <option key={c.id} value={c.id}>{c.name} — {c.district}</option>)}</select>
          <select className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value as any })}>{RAINBO_SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}</select>
          <div className="rounded-xl bg-[#faf8ff] p-3 space-y-2">
            <p className="text-[11px] font-semibold text-ink-900">GBV screening / response</p>
            <select className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" value={form.screeningType} onChange={(e) => setForm({ ...form, screeningType: e.target.value })}><option value="GBV">GBV screening/response</option><option value="General">General community referral</option></select>
            <select className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" value={form.immediateDanger} onChange={(e) => setForm({ ...form, immediateDanger: e.target.value })}><option value="no">Immediate danger: No</option><option value="yes">Immediate danger: Yes</option></select>
            <textarea className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20 min-h-[70px]" placeholder="Safety plan / immediate response" value={form.safetyPlan} onChange={(e) => setForm({ ...form, safetyPlan: e.target.value })} />
          </div>
          <textarea className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20 min-h-[90px]" placeholder="Notes / reason for referral" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          <button type="submit" className="btn btn-primary w-full">Submit referral</button>
        </form>
        <div className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm">
          <h2 className="text-[13px] font-bold text-ink-900 mb-3">My referrals</h2>
          <div className="space-y-2">
            {mine.map((r) => (
              <div key={r.id} className="rounded-xl bg-[#faf8ff] p-3 text-[11px]">
                <div className="flex items-center justify-between gap-2"><p className="font-semibold text-ink-900">{r.reference} · {r.clientName}</p><span className="text-[9px] px-2 py-1 rounded-full bg-[#fff2d8] text-[#9a6700]">{r.status}</span></div>
                <p className="text-ink-500 mt-1">{r.service} · {r.nearestCenter}</p>
                <p className="text-ink-500">{r.community}, {r.district}</p>
              </div>
            ))}
            {mine.length === 0 && <p className="text-[11px] text-ink-500">No field referrals yet.</p>}
          </div>
        </div>
      </div>
      <Toast message={toast} onDone={() => setToast(null)} />
    </RainboShell>
  );
}
