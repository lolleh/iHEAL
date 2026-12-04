'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import RainboShell from '../RainboShell';
import { currentRainboUser, getRainboForms, getReferredClients } from '@/lib/rainbo/store';
import type { RainboUser, ReferredClient } from '@/lib/rainbo/types';

function statusPill(status: string) {
  const styles = status === 'completed' ? 'bg-[#e5f7ee] text-[#237a53]' : status === 'in_progress' ? 'bg-[#fff2d8] text-[#9a6700]' : 'bg-[#fde7ef] text-[#b52a58]';
  return <span className={`px-2 py-1 rounded-full text-[9px] font-semibold ${styles}`}>{status}</span>;
}

export default function RainboReferralsPage() {
  const [me, setMe] = useState<RainboUser | null>(null);
  const [rows, setRows] = useState<ReferredClient[]>([]);
  const forms = useMemo(() => getRainboForms(), []);
  useEffect(() => { const u = currentRainboUser(); setMe(u); if (u) setRows(getReferredClients(u)); }, []);
  if (!me) return null;
  if (!(me.role === 'admin' || me.role === 'center' || me.role === 'field')) return <RainboShell title="Referrals"><div className="rounded-xl bg-white p-4 border">Access denied.</div></RainboShell>;

  return (
    <RainboShell title="Referred clients" subtitle={me.role === 'center' ? `Clients referred in ${me.district}` : 'View referred clients and complete service forms'}>
      <div className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm overflow-x-auto">
        <h2 className="text-[13px] font-bold text-ink-900 mb-1">Client list</h2>
        <p className="text-[10px] text-ink-500 mb-3">Field and app referrals appear here. Centre users can open a client and complete Medical, Psychosocial, Legal/referral, and Economic empowerment forms.</p>
        <table className="w-full text-[11px] min-w-[920px]">
          <thead><tr className="text-left text-ink-500 border-b"><th className="py-2 pr-2">Reference</th><th className="py-2 pr-2">Client</th><th className="py-2 pr-2">District</th><th className="py-2 pr-2">Service</th><th className="py-2 pr-2">Centre</th><th className="py-2 pr-2">Source</th><th className="py-2 pr-2">Status</th><th className="py-2 pr-2">Forms</th><th className="py-2">Action</th></tr></thead>
          <tbody>
            {rows.map((r) => {
              const count = forms.filter((f) => String(f.referralReference) === String(r.reference)).length;
              return (
                <tr key={r.source + r.reference} className="border-b border-[#f1edf8]">
                  <td className="py-2 pr-2 font-semibold text-ink-900">{r.reference}</td>
                  <td className="py-2 pr-2">{r.clientName}<div className="text-[9px] text-ink-500">{r.contact}</div></td>
                  <td className="py-2 pr-2">{r.district}</td>
                  <td className="py-2 pr-2">{r.service}</td>
                  <td className="py-2 pr-2">{r.center}</td>
                  <td className="py-2 pr-2 capitalize">{r.source}</td>
                  <td className="py-2 pr-2">{statusPill(r.status)}</td>
                  <td className="py-2 pr-2">{count}</td>
                  <td className="py-2"><Link href={`/rainbo/staff/referrals/${encodeURIComponent(String(r.reference))}`} className="btn btn-soft h-7 px-2.5 text-[9px]">Open</Link></td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {rows.length === 0 && <p className="p-6 text-center text-[11px] text-ink-500">No referred clients found for your district/account.</p>}
      </div>
    </RainboShell>
  );
}
