'use client';

import { useMemo, useState } from 'react';
import { FileText, X } from 'lucide-react';
import { getReferrals } from '@/lib/data';
import type { ReferralRow } from '@/lib/types';
import { Toast } from '@/components/ui';

const TABS = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'In Progress', value: 'in_progress' },
  { label: 'Completed', value: 'completed' },
] as const;

function shortDate(value: string) {
  return new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
}

function statusPill(status: string) {
  const styles =
    status === 'completed'
      ? 'bg-[#e5f7ee] text-[#237a53]'
      : status === 'in_progress'
        ? 'bg-[#fff2d8] text-[#9a6700]'
        : 'bg-[#fde7ef] text-[#b52a58]';
  const label = status === 'in_progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1);
  return <span className={`status-pill ${styles}`}>{label}</span>;
}

export default function AdminReferralsPage() {
  const [tab, setTab] = useState<string>('all');
  const [referrals, setReferrals] = useState<ReferralRow[]>(() => getReferrals());
  const [selected, setSelected] = useState<ReferralRow | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const visible = useMemo(
    () =>
      referrals.filter((referral) => {
        if (tab === 'all') return true;
        if (tab === 'pending') return ['pending', 'received'].includes(referral.status);
        return referral.status === tab;
      }),
    [referrals, tab],
  );

  function markCompleted(referral: ReferralRow) {
    setReferrals((rows) => rows.map((row) => (row.id === referral.id ? { ...row, status: 'completed' } : row)));
    setSelected(null);
    setToast('Referral successfully updated!');
  }

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-5">
      <div>
        <h1 className="text-[21px] font-bold tracking-tight text-ink-900">Referrals Management</h1>
        <p className="mt-1 text-[11px] text-ink-500">Track referrals and update their progress.</p>
      </div>

      <div className="admin-card overflow-hidden">
        <div className="flex gap-1 overflow-x-auto border-b border-[#eeeaf7] px-3 py-3 no-scrollbar">
          {TABS.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setTab(item.value)}
              className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[10.5px] font-semibold transition-colors ${
                tab === item.value ? 'bg-[#5426a4] text-white' : 'text-ink-500 hover:bg-[#f6f3fc]'
              }`}
              aria-pressed={tab === item.value}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hidden overflow-x-auto lg:block">
          <table className="admin-table w-full min-w-[680px]">
            <thead>
              <tr>
                <th>User</th>
                <th>Service</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((referral) => (
                <tr key={referral.id}>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f1ecfb] text-[10px] font-bold text-[#5426a4]">
                        {referral.user_name.split(' ').map((part) => part[0]).join('').slice(0, 2)}
                      </span>
                      <div>
                        <p className="font-semibold text-ink-900">{referral.user_name}</p>
                        <p className="mt-0.5 text-[9px] text-ink-500">{referral.reference}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-ink-600">{referral.service}</td>
                  <td>{statusPill(referral.status)}</td>
                  <td className="whitespace-nowrap text-ink-500">{shortDate(referral.date)}</td>
                  <td>
                    <button type="button" className="btn btn-soft h-7 px-2.5 text-[9px]" onClick={() => setSelected(referral)}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-[#f1eef8] lg:hidden">
          {visible.map((referral) => (
            <div key={referral.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11.5px] font-semibold text-ink-900">{referral.user_name}</p>
                  <p className="mt-0.5 text-[9.5px] text-ink-500">{referral.service} · {shortDate(referral.date)}</p>
                </div>
                {statusPill(referral.status)}
              </div>
              <button type="button" className="btn btn-soft mt-3 h-8 w-full text-[9.5px]" onClick={() => setSelected(referral)}>
                View details
              </button>
            </div>
          ))}
        </div>

        {visible.length === 0 && <p className="p-8 text-center text-[10.5px] text-ink-500">No referrals found.</p>}
      </div>

      {selected && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#180c37]/45 p-4 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-label="Referral details">
          <div className="w-full max-w-[420px] rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-1.5 text-[10px] font-semibold text-brand-700"><FileText size={13} /> Referral details</p>
                <h2 className="mt-1 text-[16px] font-bold text-ink-900">{selected.user_name}</h2>
                <p className="mt-0.5 text-[10px] text-ink-500">{selected.reference} · {shortDate(selected.date)}</p>
              </div>
              <button type="button" className="icon-btn text-ink-500 hover:bg-[#f4f1fb]" aria-label="Close" onClick={() => setSelected(null)}>
                <X size={17} />
              </button>
            </div>
            <div className="mt-4 space-y-2.5 rounded-xl bg-[#faf8ff] p-3 text-[10.5px]">
              <p><span className="text-ink-500">Service:</span> <span className="font-semibold text-ink-800">{selected.service}</span></p>
              <p><span className="text-ink-500">Provider:</span> <span className="font-semibold text-ink-800">{selected.provider_name}</span></p>
              <p><span className="text-ink-500">Contact:</span> <span className="font-semibold text-ink-800">{selected.contact_value}</span></p>
              <p><span className="text-ink-500">Status:</span> {statusPill(selected.status)}</p>
              {selected.notes && <p><span className="text-ink-500">Notes:</span> {selected.notes}</p>}
            </div>
            <button type="button" className="btn btn-primary mt-4 h-10 w-full text-[10.5px]" onClick={() => markCompleted(selected)}>
              Mark as completed
            </button>
          </div>
        </div>
      )}

      <Toast message={toast} onDone={() => setToast(null)} />
    </div>
  );
}
